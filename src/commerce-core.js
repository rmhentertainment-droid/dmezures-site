/* Pricing, eligibility and search rules. No page access here: the site, the checkout service and the tests all run this same file. */
var DmzCore = (function () {
  'use strict';
  function money(cents) {
    var s = (cents / 100).toFixed(2).replace(/\.00$/, '');
    return '$' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function tier(cfg, id) { return cfg.tiers.filter(function (t) { return t.id === id; })[0] || null; }
  function price(cfg, tierId, isMember) {
    var t = tier(cfg, tierId);
    if (!t) throw new Error('Unknown license');
    return isMember === true ? t.price.member : t.price.standard;
  }
  function yearlySaving(cfg) { return cfg.membership.monthly.price * 12 - cfg.membership.yearly.price; }

  /* ---- eligibility ---- */
  var NUM = { filmBudget: 'the film budget', adSpend: 'the total ad spend', months: 'the campaign length', startDate: 'the date paid ads start', gameBudget: 'the game or app budget', downloads: 'the expected downloads', territories: 'the number of countries or territories' };
  function num(v) {
    if (v === null || v === undefined || String(v).trim() === '') return null;
    var n = Number(String(v).replace(/[$,\s]/g, ''));
    return isFinite(n) && n >= 0 ? n : null;
  }
  // The figures each use needs before any tier can be offered.
  function needs(uses) {
    var out = [];
    if (uses.indexOf('film') > -1) out.push('filmBudget');
    var air = uses.indexOf('broadcast') > -1 || uses.indexOf('broadcast_ads') > -1, ads = uses.indexOf('paid_digital') > -1 || uses.indexOf('broadcast_ads') > -1;
    if (ads) out.push('adSpend');
    if (air) out.push('territories');
    if (ads) out.push('startDate', 'months');
    if (uses.indexOf('games') > -1) out.push('gameBudget', 'downloads');
    return out;
  }
  function checkTier(t, a) {
    var why = [], L = t.limits;
    function over(value, max, text) { if (max !== undefined && value > max) why.push(text); }
    a.uses.forEach(function (u) {
      var lim = L[u];
      if (!lim) {
        why.push({ broadcast: 'TV, radio, streaming TV, theatrical and out-of-home are not covered', broadcast_ads: 'TV, radio, streaming TV, theatrical and out-of-home are not covered', games: 'Games and apps are not covered' }[u] || 'This use is not covered');
        return;
      }
      if (u === 'film') over(num(a.filmBudget), lim.maxBudget, 'Film budget is over ' + money(lim.maxBudget * 100));
      if (u === 'paid_digital') {
        over(num(a.adSpend), lim.maxSpend, 'Total ad spend is over ' + money(lim.maxSpend * 100));
        over(num(a.months), lim.maxMonths, 'Campaign runs longer than ' + lim.maxMonths + ' months');
      }
      if (u === 'broadcast' || u === 'broadcast_ads') {
        if (u === 'broadcast_ads') over(num(a.adSpend), lim.maxSpend, 'Total ad spend is over ' + money(lim.maxSpend * 100)); // one total across every kind of paid ad
        over(num(a.territories), lim.maxTerritories, 'Broadcast covers more than one country or territory');
        over(num(a.months), lim.maxMonths, 'Campaign runs longer than ' + lim.maxMonths + ' months');
      }
      if (u === 'games') {
        over(num(a.gameBudget), lim.maxBudget, 'Game or app budget is over ' + money(lim.maxBudget * 100));
        over(num(a.downloads), lim.maxDownloads, 'More than ' + lim.maxDownloads.toLocaleString('en-US') + ' downloads');
      }
    });
    return why.filter(function (w, i) { return why.indexOf(w) === i; });
  }
  /* Returns status 'incomplete' (missing), 'tier' (recommended + options) or 'custom' (reasons + inquiry). */
  function evaluate(cfg, answers) {
    var a = Object.assign({}, answers || {});
    var known = cfg.uses.map(function (u) { return u.id; });
    a.uses = (a.uses || []).filter(function (u) { return known.indexOf(u) > -1; });
    var special = cfg.customOnly.filter(function (c) { return (a.special || []).indexOf(c.id) > -1; });
    if (special.length) {
      return { status: 'custom', inquiry: special[0].inquiry, reasons: special.map(function (c) { return c.label + ' needs its own agreement'; }), options: [], tiers: {} };
    }
    if (!a.uses.length) return { status: 'incomplete', missing: ['how you will use the music'], options: [], tiers: {} };
    var fields = needs(a.uses).filter(function (k) { if (k === 'startDate') return !/^\d{4}-\d{2}-\d{2}$/.test(a[k] || '') || isNaN(Date.parse(a[k])); return num(a[k]) === null || ((k === 'territories' || k === 'months') && num(a[k]) < 1); });
    if (fields.length) return { status: 'incomplete', fields: fields, missing: fields.map(function (k) { return NUM[k]; }), options: [], tiers: {} };
    var tiers = {}, options = [];
    cfg.tiers.forEach(function (t) {
      tiers[t.id] = checkTier(t, a);
      if (!tiers[t.id].length) options.push(t.id);
    });
    if (!options.length) return { status: 'custom', inquiry: 'Custom license', reasons: tiers[cfg.tiers[cfg.tiers.length - 1].id], options: [], tiers: tiers };
    return { status: 'tier', recommended: options[0], options: options, reasons: [], tiers: tiers };
  }
  // A plain-language record of what was approved, stored with the license and shown before payment.
  function coverage(cfg, tierId, a) {
    var out = [], paid = ', ' + num(a.months) + ' months from ' + a.startDate;
    (a.uses || []).forEach(function (u) {
      var label = cfg.uses.filter(function (x) { return x.id === u; })[0].label;
      if (u === 'organic') out.push(label + ': worldwide, no end date');
      if (u === 'film') out.push(label + ': budget ' + money(num(a.filmBudget) * 100));
      if (u === 'paid_digital') out.push(label + ': total spend ' + money(num(a.adSpend) * 100) + paid);
      if (u === 'broadcast') out.push(label + ': ' + (a.territoryName || 'one named territory') + ', no end date');
      if (u === 'broadcast_ads') out.push(label + ': ' + (a.territoryName || 'one named territory') + ', total spend ' + money(num(a.adSpend) * 100) + paid);
      if (u === 'games') out.push(label + ': budget ' + money(num(a.gameBudget) * 100) + ', ' + num(a.downloads).toLocaleString('en-US') + ' downloads');
    });
    return out;
  }

  /* ---- search ---- */
  function norm(s) {
    return ' ' + String(s || '').toLowerCase()
      .replace(/r\s*&\s*b/g, 'rnb').replace(/hip[\s-]*hop/g, 'hiphop').replace(/lo[\s-]*fi/g, 'lofi').replace(/boom[\s-]*bap/g, 'boombap')
      .replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9#.]+/g, ' ').replace(/\.(?!\d)/g, ' ').trim() + ' ';
  }
  var STOP = ' a an and any are as at be by for from i im in is it its like looking me my need needs of on or our some something sound sounds song songs that the their this to track tracks music want we with you your scene scenes ';
  var SAME = [
    ['cooking', 'culinary', 'chef', 'kitchen'], ['kids', 'children', 'childrens', 'animated', 'animation', 'cartoon'], ['funny', 'comedy', 'comic', 'humorous', 'playful'],
    ['scary', 'horror', 'ominous', 'eerie', 'dread'], ['suspense', 'suspenseful', 'thriller', 'tense', 'tension'], ['sad', 'melancholic', 'melancholy', 'somber', 'bittersweet'],
    ['chill', 'chillhop', 'chillout', 'relaxed', 'mellow', 'laid'], ['romantic', 'romance', 'love', 'sensual'], ['restaurant', 'cafe', 'dinner', 'dinners', 'hospitality'],
    ['spa', 'wellness', 'meditation', 'meditative', 'mindfulness'], ['ad', 'ads', 'advertising', 'commercial', 'advertisement'], ['film', 'movie', 'cinematic'],
    ['documentary', 'documentaries'], ['sax', 'saxophone'], ['strings', 'string', 'orchestral', 'pizzicato'], ['peaceful', 'calm', 'serene'], ['sneaky', 'sneaking', 'mischievous', 'mischief', 'heist'],
    ['city', 'urban'], ['night', 'nighttime', 'nocturnal'], ['remix', 'remixed']
  ];
  function stem(w) { return w.length > 4 ? w.replace(/(ies|ing|es|s|ed|y)$/, '') : w; }
  function forms(w) {
    var set = SAME.filter(function (g) { return g.indexOf(w) > -1; })[0] || [w];
    return set.map(stem).concat(stem(w));
  }
  var WEIGHT = { title: 8, version: 5, isrc: 9, album: 5, genres: 5, moods: 5, keywords: 3, placement: 3, instruments: 3, description: 2, vocal: 3, other: 3 };
  // Unconfirmed keys never enter the index.
  function index(r) {
    return {
      title: norm(r.title), version: norm(r.version), isrc: norm(r.isrc), album: norm(r.album),
      genres: norm([].concat(r.genreFamilies || [], r.genres || []).join(' ')), moods: norm([].concat(r.moods || [], r.moodText || '').join(' ')),
      keywords: norm((r.keywords || []).join(' ')), placement: norm(r.placement), instruments: norm([r.instrumentation].concat(r.instruments || []).join(' ')),
      description: norm([r.description, r.summary].join(' ')), vocal: norm(r.vocal),
      other: norm([r.key && r.key.confirmed ? r.key.name : '', r.bpm ? r.bpm + ' bpm' : '', r.bpmDouble || '', r.other || ''].join(' '))
    };
  }
  function hit(field, w) {
    if (/^[a-z0-9#.]{1,2}$/.test(w) || /\d/.test(w)) return field.indexOf(' ' + w + ' ') > -1; // short words and numbers match whole
    return field.indexOf(' ' + w) > -1;
  }
  function parse(q) {
    var phrases = [], not = [];
    function keep(_, p) { phrases.push(norm(p).trim()); return ' '; }
    var rest = String(q || '').replace(/"([^"]+)"/g, keep)
      .replace(/\b([a-g](?:#|b)? (?:major|minor))\b/gi, keep) // a key is matched whole, never word by word
      .replace(/\b(?:without|no)\s+(?:any\s+)?([a-z0-9]+)/gi, function (_, w) { not.push(norm(w).trim()); return ' '; });
    var words = norm(rest).trim().split(' ').filter(function (w) { return w && STOP.indexOf(' ' + w + ' ') < 0; });
    return { phrases: phrases.filter(Boolean), words: words, not: not };
  }
  // 0 = no match. full=false means only some of the words matched.
  function score(ix, p) {
    var total = 0, got = 0;
    var all = Object.keys(ix);
    if (p.not.some(function (w) { return forms(w).some(function (f) { return hit(ix.instruments, f); }); })) return { score: 0, full: false };
    for (var i = 0; i < p.phrases.length; i++) {
      var found = all.filter(function (k) { return ix[k].indexOf(' ' + p.phrases[i]) > -1; });
      if (!found.length) return { score: 0, full: false };
      total += 10;
    }
    p.words.forEach(function (w) {
      var best = 0, fs = forms(w);
      all.forEach(function (k) {
        if (hit(ix[k], w)) best = Math.max(best, WEIGHT[k] + 1);
        else if (fs.some(function (f) { return f.length > 2 && hit(ix[k], f); })) best = Math.max(best, WEIGHT[k]);
      });
      if (best) { got++; total += best; }
    });
    if (p.words.length && !got) return { score: 0, full: false };
    return { score: total || 1, full: got === p.words.length, share: p.words.length ? got / p.words.length : 1 };
  }
  function within(v, lo, hi) { return typeof v === 'number' && (lo === null || v >= lo) && (hi === null || v <= hi); }
  function passes(r, f) {
    function any(want, have) { return !want || !want.length || want.some(function (w) { return (have || []).indexOf(w) > -1; }); }
    function every(want, have) { return !want || !want.length || want.every(function (w) { return (have || []).indexOf(w) > -1; }); }
    function range(name, values) {
      var lo = num(f[name + 'Min']), hi = num(f[name + 'Max']);
      return (lo === null && hi === null) || values.some(function (v) { return within(v, lo, hi); });
    }
    return any(f.genres, r.genreFamilies) && every(f.moods, r.moods) && any(f.instruments, r.instruments) &&
      (!f.version || r.version === f.version) && (!f.vocal || r.vocal === f.vocal) && (!f.album || r.album === f.album) &&
      (!f.key || !!(r.key && r.key.confirmed && r.key.name === f.key)) &&
      range('bpm', f.doubleTime === false ? [r.bpm] : [r.bpm, r.bpmDouble]) && range('energy', [r.energy]) && range('secs', [r.duration]);
  }
  /* Best matches first. When nothing contains every word, returns the nearest partial matches and says so. */
  function search(items, q, filters) {
    var p = parse(q), pool = items.filter(function (it) { return passes(it.rec, filters || {}); });
    if (!p.words.length && !p.phrases.length && !p.not.length) return { items: pool, partial: false };
    var scored = pool.map(function (it, n) { return { it: it, n: n, s: score(it.ix, p) }; }).filter(function (x) { return x.s.score > 0; });
    var full = scored.filter(function (x) { return x.s.full; });
    var use = full.length ? full : scored.filter(function (x) { return x.s.share >= 0.5; });
    use.sort(function (a, b) { return b.s.score - a.s.score || a.n - b.n; });
    return { items: use.map(function (x) { return x.it; }), partial: !full.length && use.length > 0 };
  }
  // One row per recording: the same track ID or ISRC never appears twice.
  function unique(records) {
    var ids = {}, codes = {};
    return records.filter(function (r) {
      var id = r.trackId && String(r.trackId), code = r.isrc;
      if (!id && !code) return false;
      if ((id && ids[id]) || (code && codes[code])) return false;
      if (id) ids[id] = 1;
      if (code) codes[code] = 1;
      return true;
    });
  }
  function fullTitle(r) { return r.title + (r.version && r.version !== 'Original' ? ' (' + r.version + ')' : ''); }
  function clock(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  return { money: money, tier: tier, price: price, yearlySaving: yearlySaving, needs: needs, evaluate: evaluate, coverage: coverage, index: index, search: search, unique: unique, fullTitle: fullTitle, clock: clock, num: num };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DmzCore;
