  /* ==== licensing, membership and DJ. Every price, limit and agreement comes from CFG (src/commerce.config.json). ==== */
  var CFG = __CONFIG__;
  // Only recordings marked Yes under "Approved to publish" in the master sheet. Everything here is public.
  var CATALOGUE = __CATALOGUE__;
  // Older library tracks Ryan approved for the same licenses. Their details are read from their own Bandzoogle pages, so edits there show up without a new version of this file.
  var APPROVED = __APPROVED__;
  function plain(title) { return String(title || '').replace(/\s*-?\s*(standard|premium) licen[sc]e\s*$/i, '').trim(); }
  // artist: the field holds either search tags or a real name, and only a name may be shown.
  function basic(id, title, artist, secs, album) {
    if (APPROVED.indexOf(id) < 0) return null;
    var by = String(artist || '').trim();
    return { basic: true, trackId: id, title: plain(title), version: '', artist: by && !/[,#]/.test(by) ? by : 'Dmezures', album: album || '', isrc: '', duration: secs || 0 };
  }
  __CORE__
  var Core = DmzCore, cash = Core.money;
  var safe = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var pack = { get: function () { try { return JSON.parse(sessionStorage.getItem('dmz-quote')) || null; } catch (e) { return null; } }, set: function (v) { try { if (v) sessionStorage.setItem('dmz-quote', JSON.stringify(v)); else sessionStorage.removeItem('dmz-quote'); } catch (e) {} } };

  // A registered license waiting to be paid for. It only shows the pay button: Bandzoogle sets the price, and no WAV is sent until the registration has been checked.
  var due = { get: function () { try { return JSON.parse(sessionStorage.getItem('dmz-due')) || null; } catch (e) { return null; } }, set: function (v) { try { if (v) sessionStorage.setItem('dmz-due', JSON.stringify(v)); else sessionStorage.removeItem('dmz-due'); } catch (e) {} } };
  var REGISTER = 'License registration';

  /* ---- who is a member: Bandzoogle decides. The member page only sends this block to active subscribers. ---- */
  var memberCheck = null;
  function member() {
    if (memberCheck) return memberCheck;
    var out = { active: false, pass: '', records: [] };
    // Member prices stay off everywhere until membership opens and Bandzoogle charges them.
    if (!CFG.membership.enabled || root.classList.contains('not-logged-in')) return (memberCheck = Promise.resolve(out));
    memberCheck = fetch(CFG.catalogue.memberPage, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      var d = new DOMParser().parseFromString(html, 'text/html'), m = $('script[data-dmz-member]', d);
      if (m) { var j = JSON.parse(m.textContent); out.active = j.active === true; out.pass = j.pass || ''; out.records = readCatalogue(d); }
      return out;
    }).catch(function () { return out; });
    return memberCheck;
  }
  function readCatalogue(doc) {
    var list = CATALOGUE.slice();
    $$('script[data-dmz-catalogue]', doc || document).forEach(function (s) { try { list = list.concat(JSON.parse(s.textContent)); } catch (e) { if (window.console) console.warn('Catalogue block could not be read', e); } });
    return Core.unique(list);
  }
  function findRecord(id) {
    var here = readCatalogue().filter(function (r) { return r.trackId === id; })[0];
    if (here) return Promise.resolve(here);
    return member().then(function (m) { return m.records.filter(function (r) { return r.trackId === id; })[0] || null; });
  }

  /* ---- page content ---- */
  var LATER = CFG.membership.enabled ? '' : ' once membership opens';
  function claimHelp() {
    return '<aside class="claim-box"><p class="eyebrow">YouTube Content ID</p><h3>Got a claim on your video?</h3><p>Send us a screenshot of the claim, the recording name, your video link and how you are using the music, plus your order or license ID if you have it. We review your license and ask YouTube or its claiming administrator to release valid claims. Release timing is up to them.</p>' +
      '<a class="textlink" href="/claim-support">Get claim support</a></aside>';
  }
  function tierRows() {
    var T = CFG.tiers, k = function (n) { return cash(n * 100); }, lim = function (t, u) { return t.limits[u]; };
    var rows = [
      ['Organic website, YouTube and social, client videos, podcast', function (t) { return lim(t, 'organic') ? 'Worldwide' : 'Not covered'; }],
      ['Independent film and festival', function (t) { var l = lim(t, 'film'); return l ? 'Budget up to ' + k(l.maxBudget) + (l.theatrical ? '; theatrical included' : '') : 'Not covered'; }],
      ['Paid digital advertising', function (t) { var l = lim(t, 'paid_digital'); return l ? 'Total spend up to ' + k(l.maxSpend) : 'Not covered'; }],
      ['TV, radio, OTT/CTV/VOD, theatrical and out-of-home', function (t) { var l = lim(t, 'broadcast_ads'); return lim(t, 'broadcast') ? 'One named country or territory' + (l ? '; all paid ads share one ' + k(l.maxSpend) + ' spend limit' : '') : 'Not covered'; }],
      ['Games and apps', function (t) { var l = lim(t, 'games'); return l ? 'Up to ' + k(l.maxBudget) + ' production budget and ' + l.maxDownloads.toLocaleString('en-US') + ' downloads' : 'Not covered'; }],
      ['Larger projects, multi-territory broadcast, exclusivity, buyout', function () { return 'Custom quote'; }]
    ];
    return '<div class="scope" role="region" aria-label="What each license covers" tabindex="0"><table><thead><tr><th scope="col">Intended use</th>' + T.map(function (t) { return '<th scope="col">' + t.name + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + T.map(function (t) { return '<td data-tier="' + t.name + '">' + r[1](t) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  // Shown until the Bandzoogle products are linked, so nobody looks for a pay button that isn't there yet.
  function soon() {
    var open = CFG.checkout.mode === 'service' || CFG.tiers.every(function (t) { return CFG.checkout.products[t.id]; });
    return open ? '' : '<div class="claim-box"><h3>Online license checkout opens soon</h3><p>To license a track now, tell us the recording and your project, and we\u2019ll reply with the next steps. Nothing is charged when you send a request.</p><a class="textlink" href="/booking?type=Licensing">Request a license</a></div>';
  }
  function licensingPage() {
    return '<section class="sub-hero licensing"><div><p class="eyebrow">Music licensing</p><h1>Find it. License it.<br><em>Use it.</em></h1><p>Pick a recording, tell us about your project and get the right rights package.</p><div class="actions"><a class="btn" href="/library">Explore the music library</a><a class="btn btn-outline" href="/booking?type=Custom+license">Request a custom quote</a></div></div></section>' +
      '<section class="section"><h2>Two licenses. <em>Clear limits.</em></h2>' + soon() + '<div class="price-grid">' + CFG.tiers.map(function (t) {
        return '<article class="price-card"><h3>' + t.name + '</h3><p class="price">' + cash(t.price.standard) + '</p><p class="member-price">' + cash(t.price.member) + ' for ' + (LATER ? 'members' + LATER : 'active members') + '</p><p>' + t.summary + '</p></article>';
      }).join('') + '<article class="price-card quiet"><h3>Custom license</h3><p class="price">Quote</p><p class="member-price">Same for members</p><p>For larger projects, exclusivity, buyouts and commissioned music.</p><a class="textlink" href="/booking?type=Custom+license">Tell us what you need</a></article></div>' +
      tierRows() + '<ul class="detail-list">' + CFG.terms.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></section>' +
      '<section class="section claim-wrap">' + claimHelp() + '</section>' +
      '<section class="section detail-content"><div><p class="eyebrow">Separate agreements</p><h2>Making something <em>new?</em></h2><p>A sync license does not let you release a new song built on our recording, and it does not transfer copyright. These start with a conversation, not a payment.</p></div><div class="ask-list">' +
      '<a href="/booking?type=Derivative+work"><strong>Derivative works</strong><span>Remixes, new vocals or new songs built on a Dmezures recording. Dmezures keeps 50% of the new master and 50% of the new composition\'s publishing, and all rights in the original.</span></a>' +
      '<a href="/booking?type=Work+for+hire"><strong>Work for hire</strong><span>New music commissioned for your project, under its own signed agreement.</span></a>' +
      '<a href="/booking?type=Custom+license"><strong>Exclusivity and buyouts</strong><span>Exclusive use or copyright assignment of existing music, by signed agreement only.</span></a>' +
      '<a href="/booking?type=Stems+request"><strong>Stems</strong><span>Request stems after you buy a license. They depend on availability.</span></a></div></section>';
  }
  function membershipPage() {
    var M = CFG.membership, D = CFG.dj, li = function (s) { return '<li>' + s + '</li>'; };
    var perMonth = cash(Math.round(M.yearly.price / 12));
    function rates(kind) { return CFG.tiers.map(function (t) { return '<div><dt>' + t.name + '</dt><dd>' + cash(t.price[kind]) + '</dd></div>'; }).join('') + '<div><dt>DJ entertainment</dt><dd>' + cash(D[kind]) + '/hr</dd></div>'; }
    return '<section class="sub-hero music"><div><p class="eyebrow">Membership</p><h1>More music.<br>More possibilities.<br><em>Better pricing.</em></h1><p>Use the library as you go, or join for preferred pricing and the archive.</p><div class="actions"><a class="btn" href="#join" data-jump="join">Become a member</a><a class="btn btn-outline" href="/library">Explore the music library</a></div></div></section>' +
      '<section class="section" id="join"><div class="plans"><article class="plan"><h2>Pay as you go</h2><p class="price">Free</p><p class="per">No subscription</p><dl class="rates">' + rates('standard') + '</dl><ul class="ticks">' + li('Full public music library') + li('Buy a license for each project') + '</ul><a class="btn btn-outline" href="/library">Explore the music library</a></article>' +
      '<article class="plan best"><h2>Membership</h2><div class="bill" role="radiogroup" aria-label="Billing"><button type="button" role="radio" data-term="monthly" aria-checked="true">Monthly</button><button type="button" role="radio" data-term="yearly" aria-checked="false" tabindex="-1">Yearly, save ' + cash(Core.yearlySaving(CFG)) + '</button></div>' +
      '<div data-for="monthly"><p class="price">' + cash(M.monthly.price) + '<small>/month</small></p><p class="per">Billed ' + cash(M.monthly.price) + ' every month</p></div>' +
      '<div data-for="yearly" hidden><p class="price">' + cash(M.yearly.price) + '<small>/year</small></p><p class="per">Billed ' + cash(M.yearly.price) + ' once a year. Works out to ' + perMonth + ' a month.</p></div>' +
      '<dl class="rates">' + rates('member') + '</dl><ul class="ticks">' + M.benefits.map(li).join('') + '</ul><button type="button" class="btn" data-join>Become a member</button><p class="form-note" data-join-note role="status"></p></article></div>' +
      '<ul class="detail-list fine">' + M.disclosures.map(li).join('') + '</ul></section>';
  }
  function djRates() {
    var D = CFG.dj;
    return '<section class="section dj-rate"><div><p class="eyebrow">' + D.line + '</p><h2>Professional DJ entertainment <em>from ' + cash(D.standard) + '/hr.</em></h2><p>For weddings, churches, family celebrations and community events. Final equipment, travel, larger-event and wedding quotes are confirmed with you directly.</p></div>' +
      '<article class="price-card"><p class="price">' + cash(D.standard) + '<small>/hr</small></p><p>' + D.minHours + '-hour minimum, from ' + cash(D.standard * D.minHours) + '</p><p class="member-price">' + (LATER ? cash(D.member) + '/hr for members' + LATER + ', from ' : 'Members enjoy ' + cash(D.member) + '/hr, from ') + cash(D.member * D.minHours) + '</p><a class="btn" href="/booking?type=Private+%2F+other+event">Check availability &amp; request a quote</a><p class="form-note">No deposit is taken here. Your date is held only once we confirm it.</p></article></section>';
  }
  function claimPage() {
    return '<section class="section booking-layout"><div class="booking-intro"><p class="eyebrow">YouTube Content ID</p><h1>Claim <em>support.</em></h1><p>If your licensed video gets a claim, send us the details. We review your license and ask YouTube or its claiming administrator to release valid claims.</p><div class="booking-notice"><h3>What to have ready</h3><p>A screenshot of the claim, the recording name, your video link, how you use the music, and your order or license ID if you have it.</p></div><p class="micro">YouTube and its administrators decide when a claim is released, so we can\'t promise timing or claim-free uploads.</p></div>' +
      '<div class="form-panel"><h2>Send claim details</h2><p class="muted">Fields marked * are required.</p><div data-dmz-booking="Content ID claim"></div></div></section>';
  }
  if (SHOP) {
    PAGES.licensing = licensingPage(); PAGES.membership = membershipPage(); PAGES['claim-support'] = claimPage();
    PAGES.dj = PAGES.dj.replace('<section class="section detail-content">', function (s) { return djRates() + s; });
    TITLES['claim-support'] = 'Claim support';
  }

  /* ---- extra questions on the contact form, by inquiry type ---- */
  var EVENT = [['Event date', 'date', 1], ['Venue or location', 'text', 1], ['Estimated guest count', 'number', 1], ['Hours needed', 'hours', 1], ['Special setup needs', 'text', 0]];
  var PROJECT = [['Recording', 'text', 0], ['Legal purchaser', 'text', 1], ['Organization', 'text', 0], ['Project or campaign name', 'text', 1], ['Intended use and media', 'text', 1], ['Territory', 'text', 1], ['Production budget', 'text', 0], ['Paid-media budget', 'text', 0], ['Duration or term', 'text', 0]];
  var ASK = {
    'Custom license': PROJECT, 'Licensing': PROJECT,
    'Derivative work': [['Recording', 'text', 1], ['Legal purchaser', 'text', 1], ['Organization', 'text', 0], ['Intended derivative use', 'text', 1], ['Planned release and distribution', 'text', 1], ['Credits and contributors', 'text', 0]],
    'Work for hire': [['Legal purchaser', 'text', 1], ['Organization', 'text', 0], ['Project or campaign name', 'text', 1], ['Scope of the commission', 'text', 1], ['Deadline', 'date', 0]],
    'Stems request': [['Recording', 'text', 1], ['Order or license ID', 'text', 1], ['Stems needed', 'text', 1]],
    'Content ID claim': [['Recording', 'text', 1], ['Video link', 'url', 1], ['Link to a screenshot of the claim', 'url', 0], ['Intended use', 'text', 1], ['Order or license ID', 'text', 0]]
  };
  ['Wedding / reception', 'Family celebration', 'Church / ministry', 'School / youth event', 'Corporate / organization', 'Private / other event'].forEach(function (t) { ASK[t] = EVENT; });
  var MORE_TYPES = ['Custom license', 'Derivative work', 'Work for hire', 'Stems request', 'Content ID claim'];
  function extraFields(box, type, changed) {
    box.textContent = '';
    var kept = pack.get(), list = ASK[type] || [], reads = [];
    if (kept && kept.type !== type) kept = null;
    if (type === REGISTER && kept) { // already checked against the license limits, so shown but not editable here
      var facts = el('dl', 'full dmz-reg');
      Object.keys(kept.fields).forEach(function (k) { if (!kept.fields[k]) return; facts.appendChild(el('dt', '', k)); facts.appendChild(el('dd', '', kept.fields[k])); });
      box.appendChild(facts);
      return { lines: function () { return Object.keys(kept.fields).filter(function (k) { return kept.fields[k]; }).map(function (k) { return k + ': ' + kept.fields[k]; }); }, note: '' };
    }
    list.forEach(function (f) {
      var l = el('label', '', f[0] + ' '), i = el('input');
      if (f[2]) l.appendChild(el('span', '', '*'));
      i.type = f[1] === 'hours' ? 'number' : f[1]; i.required = !!f[2]; i.maxLength = 300;
      if (f[1] === 'hours') { i.min = CFG.dj.minHours; i.step = 0.5; i.placeholder = CFG.dj.minHours + '-hour minimum'; }
      if (f[1] === 'number') i.min = 1;
      if (f[1] === 'url') i.placeholder = 'https://';
      if (kept && kept.fields[f[0]]) i.value = kept.fields[f[0]];
      i.addEventListener('input', changed); l.appendChild(i); box.appendChild(l);
      reads.push([f[0], i]);
    });
    if (list === EVENT) {
      var note = el('p', 'form-note full'); box.appendChild(note);
      member().then(function (m) { var r = m.active ? CFG.dj.member : CFG.dj.standard; note.textContent = 'From ' + cash(r) + '/hr with a ' + CFG.dj.minHours + '-hour minimum (' + cash(r * CFG.dj.minHours) + ').' + (m.active ? ' Your member rate is checked again at booking.' : ''); });
    }
    if (type === 'Content ID claim') box.appendChild(el('p', 'form-note full', 'We need your screenshot, but this form can\u2019t take files. Add a link above, or email it to ' + CFG.support.email + ' with your video link.'));
    return {
      lines: function () { return reads.filter(function (r) { return r[1].value; }).map(function (r) { return r[0] + ': ' + r[1].value; }); },
      note: kept ? kept.note : ''
    };
  }

  /* ---- track details ---- */
  function facts(r) {
    var d = el('div', 'dmz-facts');
    d.appendChild(el('p', 'lead', r.description));
    var dl = el('dl');
    [['Version', r.version], ['Album', r.album], ['Genre', r.genres.join(', ')], ['Mood', r.moods.join(', ')], ['Tempo', r.bpm + ' BPM' + (r.bpmDouble ? (r.bpmDouble > r.bpm ? ' (double-time ' : ' (half-time ') + r.bpmDouble + ')' : '')],
      ['Key', r.key.confirmed ? r.key.name : 'Not confirmed'], ['Energy', r.energy + ' of 10'], ['Vocals', r.vocal], ['Length', Core.clock(r.duration)], ['Sounds like', r.instrumentation], ['Good for', r.placement], ['ISRC', r.isrc]]
      .forEach(function (x) { var w = el('div'); w.appendChild(el('dt', '', x[0])); w.appendChild(el('dd', '', x[1])); dl.appendChild(w); });
    d.appendChild(dl);
    return d;
  }
  function licenseButton(r, cls) {
    var b = el('button', cls || 'btn', 'License track'); b.type = 'button';
    b.setAttribute('aria-label', 'License ' + Core.fullTitle(r)); b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', function () { openLicense(r); });
    return b;
  }
  // Where Bandzoogle still shows its own buy button for a licensed track, the license takes its place. Bandzoogle's record is left as it is.
  function oldOffers() {
    if (/^\/(library|track)(\/|$)/.test(location.pathname)) return;
    $$('#page-content-wrap .track-list-item').forEach(function (li) {
      var a = $('a[data-zoogle-track]', li), spot = $('.track-action', li);
      if (!a || !spot || li.dataset.dmzOffer) return;
      var id = a.dataset.id, r = CATALOGUE.filter(function (x) { return x.trackId === id; })[0] || basic(id, a.dataset.title, a.dataset.artist, 0, '');
      if (!r) return;
      li.dataset.dmzOffer = '1'; spot.classList.add('dmz-src');
      var b = el('span', 'dz dmz-offer'); b.appendChild(licenseButton(r)); spot.parentNode.insertBefore(b, spot);
      cleanup.push(function () { b.remove(); spot.classList.remove('dmz-src'); delete li.dataset.dmzOffer; });
    });
  }
  // Recordings whose rights or details are not cleared yet: Bandzoogle's old per-track buy button is hidden on this site, and its record is left as it is.
  // On the pages in CFG.held.pages that is every track without a new license; CFG.held.tracks also covers those tracks' own pages and album pages.
  // A track gets its License button as soon as it is approved.
  function heldBack() {
    var wrap = $('#page-content-wrap') || $('#content'), page = $('#page-root'), m = location.pathname.match(/^\/track\/(\d+)/);
    if (!wrap) return;
    var whole = !!page && CFG.held.pages.indexOf(page.dataset.slug) > -1;
    function held(id) { return APPROVED.indexOf(id) < 0 && !CATALOGUE.some(function (r) { return r.trackId === id; }) && (whole || CFG.held.tracks.indexOf(id) > -1); }
    var hide = m ? (held(m[1]) ? $$('.track-action', wrap) : []) : $$('.track-list-item', wrap).map(function (li) {
      var a = $('a[data-zoogle-track]', li); return a && held(a.dataset.id) ? $('.track-action', li) : null;
    }).filter(Boolean);
    hide.forEach(function (n) { n.classList.add('dmz-src'); });
    cleanup.push(function () { hide.forEach(function (n) { n.classList.remove('dmz-src'); }); });
  }
  function basicPage(id, wrap) {
    var a = $$('a[data-zoogle-track]', wrap).filter(function (n) { return n.dataset.id === id; })[0], r = a && basic(id, a.dataset.title, a.dataset.artist, 0, '');
    if (!r) return;
    var t = { title: r.title, by: r.artist, tags: [], sets: [] }, info = readInfo('<div>' + wrap.innerHTML + '</div>'); describe(t, info);
    r.isrc = (t.isrc[0] || '').toUpperCase(); r.album = info.album;
    var outer = el('div', 'dz'), s = el('section', 'section'), dl = el('dl'), box = el('div', 'dmz-facts'); outer.id = 'dmz-track'; outer.appendChild(s);
    s.appendChild(el('p', 'eyebrow', r.artist)); s.appendChild(el('h2', '', r.title)); s.appendChild(licenseButton(r));
    if (t.show) { var p = el('p', 'lead', t.show); p.style.whiteSpace = 'pre-line'; box.appendChild(p); }
    [['Album', r.album], ['Tempo', t.bpm ? t.bpm + ' BPM' : ''], ['Length', a.dataset.duration], ['ISRC', r.isrc]].forEach(function (x) { if (!x[1]) return; var w = el('div'); w.appendChild(el('dt', '', x[0])); w.appendChild(el('dd', '', x[1])); dl.appendChild(w); });
    box.appendChild(dl); s.appendChild(box);
    var old = $$('form.salable-item, .track-action, .track-description:not(.track-credits)', wrap); old.forEach(function (n) { n.classList.add('dmz-src'); });
    wrap.insertBefore(outer, wrap.firstChild);
    cleanup.push(function () { old.forEach(function (n) { n.classList.remove('dmz-src'); }); outer.remove(); });
  }
  function trackPage() {
    var m = SHOP && location.pathname.match(/^\/track\/(\d+)/), wrap = $('#page-content-wrap') || $('#content');
    if (!m || !wrap || $('#dmz-track')) return;
    if (APPROVED.indexOf(m[1]) > -1) { basicPage(m[1], wrap); return; }
    var gone = false; cleanup.push(function () { gone = true; $$('#dmz-track').forEach(function (n) { n.remove(); }); });
    findRecord(m[1]).then(function (r) {
      if (!r || gone || $('#dmz-track')) return;
      var outer = el('div', 'dz'), s = el('section', 'section'); outer.id = 'dmz-track'; outer.appendChild(s);
      s.appendChild(el('p', 'eyebrow', 'Dmezures')); s.appendChild(el('h2', '', Core.fullTitle(r)));
      s.appendChild(licenseButton(r)); s.appendChild(facts(r)); wrap.insertBefore(outer, wrap.firstChild);
      // The license above is the only offer for this recording. Bandzoogle's own record is left as it is.
      $$('form.salable-item, .track-action, .track-description:not(.track-credits)', wrap).forEach(function (n) { n.classList.add('dmz-src'); });
      cleanup.push(function () { $$('.dmz-src', wrap).forEach(function (n) { n.classList.remove('dmz-src'); }); });
    });
  }

  /* ---- license picker ---- */
  function openLicense(r) {
    var dlg = el('dialog', 'dz dmz-dialog'), form = el('form'), who = { active: false, pass: '' }, chosen = '', result = null;
    dlg.setAttribute('aria-labelledby', 'dmz-lic-title');
    var head = el('header'), x = el('button', 'close', 'Close'); x.type = 'button';
    x.addEventListener('click', function () { dlg.close(); });
    head.appendChild(el('p', 'eyebrow', 'License track')); var h = el('h2', '', Core.fullTitle(r)); h.id = 'dmz-lic-title'; head.appendChild(h);
    head.appendChild(el('p', 'micro', [r.artist || 'Dmezures', r.album].filter(Boolean).join(', ') + ' \u00b7 ' + (r.isrc || 'track ' + r.trackId))); head.appendChild(x);
    dlg.appendChild(head); dlg.appendChild(form);
    var priceRow = el('div', 'tier-pick'), sum = el('div', 'verdict'), ask = el('div', 'form-grid'), last = el('div', 'review');
    sum.setAttribute('role', 'status');
    var F = {};
    function field(key, label, type, must, full, hint) {
      var l = el('label', full ? 'full' : '', label + ' '), i = el('input');
      if (must) l.appendChild(el('span', '', '*'));
      i.type = 'text'; if (type === 'num') i.inputMode = 'numeric'; if (type === 'email' || type === 'date') i.type = type; i.name = key; i.required = !!must; i.maxLength = 200; if (hint) i.placeholder = hint;
      l.appendChild(i); ask.appendChild(l); F[key] = { l: l, i: i }; return i;
    }
    field('licensee', 'Legal purchaser name', 'text', true); field('organization', 'Organization, if any', 'text');
    field('email', 'Email for delivery', 'email', true); field('project', 'Project or campaign name', 'text', true);
    function checks(title, list, name) {
      var fs = el('fieldset', 'full'), lg = el('legend', '', title); fs.appendChild(lg);
      list.forEach(function (u) { var l = el('label', 'check'), i = el('input'); i.type = 'checkbox'; i.name = name; i.value = u.id; l.appendChild(i); l.appendChild(el('span', '', u.label)); fs.appendChild(l); });
      ask.appendChild(fs); return function () { return $$('input:checked', fs).map(function (i) { return i.value; }); };
    }
    var uses = checks('How will you use it? Choose all that apply.', CFG.uses, 'uses');
    var special = checks('Do you also need any of these?', CFG.customOnly, 'special');
    field('filmBudget', 'Film production budget (USD)', 'num', false, false, 'e.g. 75000'); field('adSpend', 'Total ad spend, all media (USD)', 'num', false, false, 'e.g. 3000');
    field('territories', 'How many countries or territories?', 'num', false, false, 'e.g. 1'); field('territoryName', 'Country or territory name', 'text');
    field('startDate', 'Date paid ads start', 'date'); field('months', 'Campaign length in months', 'num', false, false, 'e.g. 6'); field('gameBudget', 'Game or app budget (USD)', 'num'); field('downloads', 'Expected downloads', 'num');
    form.appendChild(priceRow); form.appendChild(ask); form.appendChild(sum); form.appendChild(last);

    function answers() {
      var a = { uses: uses(), special: special() };
      Object.keys(F).forEach(function (k) { a[k] = F[k].i.value.trim(); });
      Core.needs(CFG.uses.map(function (u) { return u.id; })).concat('territoryName').forEach(function (k) { if (F[k].l.hidden) a[k] = ''; });
      return a;
    }
    function draw() {
      var a0 = uses(), show = Core.needs(a0); if (show.indexOf('territories') > -1) show = show.concat('territoryName');
      ['filmBudget', 'adSpend', 'territories', 'territoryName', 'startDate', 'months', 'gameBudget', 'downloads'].forEach(function (k) { F[k].l.hidden = show.indexOf(k) < 0; });
      var a = answers(); result = Core.evaluate(CFG, a);
      if (result.options.indexOf(chosen) < 0) chosen = '';
      var pick = chosen || result.recommended || '';
      priceRow.textContent = '';
      CFG.tiers.forEach(function (t) {
        var known = result.status !== 'incomplete', ok = result.options.indexOf(t.id) > -1, b = el('button', 'tier' + (pick === t.id ? ' on' : '')); b.type = 'button';
        b.disabled = known && !ok; b.setAttribute('aria-pressed', String(pick === t.id));
        b.appendChild(el('strong', '', t.name));
        var p = el('span', 'price', cash(Core.price(CFG, t.id, who.active)));
        if (who.active) { p.appendChild(el('s', '', cash(t.price.standard))); }
        b.appendChild(p);
        b.appendChild(el('small', '', who.active ? 'Your member price' : 'Standard price'));
        b.appendChild(el('small', 'why', !known ? t.summary : ok ? (t.id === result.recommended ? 'Recommended for this project' : 'Covers this project, with more room') : (result.tiers[t.id] || result.reasons || []).join('. ')));
        b.addEventListener('click', function () { if (!known) { ask.querySelector('input').focus(); return; } chosen = t.id; draw(); $$('.tier', priceRow)[CFG.tiers.indexOf(t)].focus(); });
        priceRow.appendChild(b);
      });
      sum.textContent = ''; last.textContent = ''; sum.className = 'verdict ' + result.status;
      if (result.status === 'incomplete') { sum.appendChild(el('p', '', 'To match a license, add ' + result.missing.join(', ') + '.')); return; }
      if (result.status === 'custom') {
        sum.appendChild(el('h3', '', 'This needs a custom quote'));
        sum.appendChild(el('p', '', result.reasons.join('. ') + '. Nothing is charged. We\u2019ll carry your answers over.'));
        var go = el('button', 'btn', 'Request a custom quote'); go.type = 'button';
        go.addEventListener('click', function () { quote(a, result); });
        sum.appendChild(go); return;
      }
      review(a, pick);
    }
    function quote(a, res) {
      var labels = CFG.uses.filter(function (u) { return a.uses.indexOf(u.id) > -1; }).map(function (u) { return u.label; });
      var rec = Core.fullTitle(r) + (r.isrc ? ', ' + r.isrc : '') + ', track ' + r.trackId, spend = [a.adSpend && '$' + a.adSpend].join('');
      var budget = [a.filmBudget && 'film $' + a.filmBudget, a.gameBudget && 'game or app $' + a.gameBudget].filter(Boolean).join(', ');
      pack.set({ type: res.inquiry, fields: { 'Recording': rec, 'Legal purchaser': a.licensee, 'Organization': a.organization, 'Project or campaign name': a.project, 'Intended use and media': labels.join('; '), 'Intended derivative use': labels.join('; '),
        'Territory': a.territoryName || (a.territories ? a.territories + ' territories' : ''), 'Production budget': budget, 'Paid-media budget': spend, 'Duration or term': a.months ? a.months + ' months' + (a.startDate ? ' from ' + a.startDate : '') : '' },
        name: a.licensee, email: a.email, note: 'Why a custom quote: ' + res.reasons.join('; ') + (a.downloads ? '\nExpected downloads: ' + a.downloads : '') });
      dlg.close(); go('/?view=booking&type=' + encodeURIComponent(res.inquiry));
    }
    // Bandzoogle's cart has no place for project details, so they go through its form first, then the buyer pays.
    function register(a, pick) {
      var t = Core.tier(CFG, pick), g = CFG.agreements[pick], id = 'DMZ-' + new Date().getFullYear() + '-' + (dlg.dataset.request.replace(/[^a-z0-9]/gi, '').slice(0, 10)).toUpperCase();
      var price = cash(Core.price(CFG, pick, who.active));
      pack.set({ type: REGISTER, order: { id: id, url: product(pick), label: t.name + ': ' + Core.fullTitle(r), price: price }, name: a.licensee, email: a.email, note: '', fields: {
        'License ID': id, 'License': t.name + ', ' + price + (who.active ? ' member price' : ''), 'Recording': Core.fullTitle(r) + ', ' + (r.artist || 'Dmezures') + (r.isrc ? ', ' + r.isrc : '') + ', track ' + r.trackId,
        'Licensee': a.licensee, 'Organization': a.organization, 'Purchase email': a.email, 'Project or campaign': a.project, 'Covered use': Core.coverage(CFG, pick, a).join('; '),
        'Agreement': t.name + ', version ' + g.version, 'Accepted': new Date().toISOString() + ': ' + consent(pick) } });
      dlg.close(); go('/?view=booking&type=' + encodeURIComponent(REGISTER));
    }
    // One Bandzoogle product per license covers every recording; the registration names the recording.
    function product(pick) { return CFG.checkout.products[pick] || ''; }
    function consent(pick) { return CFG.consent.text.replace('{tier}', Core.tier(CFG, pick).name).replace('{version}', CFG.agreements[pick].version); }
    function review(a, pick) {
      var t = Core.tier(CFG, pick), g = CFG.agreements[pick], own = CFG.checkout.mode === 'bandzoogle', ready = CFG.checkout.mode !== 'off' && g.status === 'approved' && (!own || !!product(pick));
      last.appendChild(el('h3', '', 'Review your ' + t.name + ' license'));
      var ul = el('ul', 'detail-list');
      ['Recording: ' + Core.fullTitle(r) + ' (' + (r.isrc || 'track ' + r.trackId) + ')'].concat(Core.coverage(CFG, pick, a), CFG.terms.slice(0, 6)).forEach(function (s) { ul.appendChild(el('li', '', s)); });
      last.appendChild(ul);
      var doc = el('p', 'agreement');
      if (g.url) { var al = el('a', 'textlink', (g.status === 'approved' ? 'Read the ' + t.name + ' agreement (version ' : 'Read the ' + t.name + ' agreement (wording approved, final copy still to come, version ') + g.version + ')'); al.href = g.url; al.target = '_blank'; al.rel = 'noreferrer'; doc.appendChild(al); }
      else doc.textContent = 'The ' + t.name + ' agreement will appear here once its wording is approved.';
      last.appendChild(doc);
      var st = el('p', 'agreement'), sl = el('a', 'textlink', 'Read the site Terms'); sl.href = CFG.siteTerms; sl.target = '_blank'; sl.rel = 'noreferrer'; st.appendChild(sl); last.appendChild(st);
      var help = el('div'); help.innerHTML = claimHelp(); last.appendChild(help);
      $$('a', help).forEach(function (n) { n.href = to('claim-support'); n.target = '_blank'; });
      var c = el('label', 'check'), i = el('input'); i.type = 'checkbox'; i.required = true; i.disabled = !ready;
      c.appendChild(i); c.appendChild(el('span', '', consent(pick))); last.appendChild(c);
      var pay = el('button', 'btn', ready ? (own ? 'Register this project, then pay ' : 'Continue to payment, ') + cash(Core.price(CFG, pick, who.active)) + (CFG.tax.enabled ? ' plus any tax' : '') : 'Checkout is not open yet'); pay.type = 'submit'; pay.disabled = !ready;
      last.appendChild(pay); last.appendChild(el('p', 'form-note', own ? 'After you pay, we check your registration and email you the WAV master and the matching agreement.' : 'You get a receipt, the WAV master and the matching agreement after payment goes through.'));
      last.dataset.tier = pick;
    }
    form.addEventListener('input', function (e) { if (last.contains(e.target)) return; draw(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!result || result.status !== 'tier' || !last.dataset.tier) return;
      var pick = last.dataset.tier, a = answers(), pay = $('[type=submit]', last);
      if (CFG.checkout.mode === 'bandzoogle') { if (product(pick)) register(a, pick); return; }
      pay.disabled = true; pay.textContent = 'Opening checkout...';
      fetch(CFG.checkout.serviceUrl + '/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isrc: r.isrc, tier: pick, answers: a, consent: true, agreementVersion: CFG.agreements[pick].version, memberPass: who.pass, requestId: dlg.dataset.request }) })
        .then(function (q) { return q.json().then(function (j) { if (!q.ok) throw new Error(j.error); return j; }); })
        .then(function (j) { location.href = j.url; })
        .catch(function (err) { pay.disabled = false; pay.textContent = 'Try again'; sum.textContent = ''; sum.className = 'verdict custom'; sum.appendChild(el('p', '', (err && err.message) || 'Checkout could not open. Nothing was charged.')); });
    });
    dlg.dataset.request = window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
    dlg.addEventListener('close', function () { dlg.remove(); });
    document.body.appendChild(dlg); draw();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    member().then(function (m) { who = m; if (m.active) draw(); });
  }
  function go(url) { if (window.__dmzGo) window.__dmzGo(url); else location.href = url; }

  /* ---- membership: the button always opens the plan that is showing ---- */
  function membership() {
    var box = SHOP && $('#dmz-main .plan.best'); if (!box || box.dataset.ready) return; box.dataset.ready = '1';
    var M = CFG.membership, term = 'monthly', radios = $$('[data-term]', box), join = $('[data-join]', box), note = $('[data-join-note]', box);
    function url() {
      if (!M.enabled) return '';
      if (term === 'yearly') return M.yearly.checkoutUrl;
      return M.monthly.tierId ? '/go/subscriptions/new?amount=' + M.monthly.price / 100 + '&tier_id=' + encodeURIComponent(M.monthly.tierId) + '&return_url=' + encodeURIComponent(M.monthly.returnUrl) : '';
    }
    function draw() {
      radios.forEach(function (b) { var on = b.dataset.term === term; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
      $$('[data-for]', box).forEach(function (d) { d.hidden = d.dataset.for !== term; });
      join.disabled = !url();
      join.textContent = url() ? 'Become a member, ' + cash(M[term].price) + (term === 'yearly' ? '/year' : '/month') : 'Membership opens soon';
      note.textContent = !url() ? 'Nothing is charged yet. Member prices start when membership opens.' : 'You will be charged ' + cash(M[term].price) + (term === 'yearly' ? ' today and every year' : ' today and every month') + (CFG.tax.enabled ? ', plus any sales tax,' : '') + ' until you cancel.' + (term === 'yearly' ? ' We set up yearly access by hand after payment.' : '');
    }
    radios.forEach(function (b, i) {
      b.addEventListener('click', function () { term = b.dataset.term; draw(); });
      b.addEventListener('keydown', function (e) { if (/^Arrow/.test(e.key)) { e.preventDefault(); term = radios[1 - i].dataset.term; draw(); radios[1 - i].focus(); } });
    });
    join.addEventListener('click', function () { var u = url(); if (u) go(u); });
    $$('[data-jump]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); $('#join').scrollIntoView({ behavior: 'smooth' }); }); });
    draw();
    member().then(function (m) { if (m.active) { join.disabled = true; join.textContent = 'You are a member'; note.textContent = 'To switch between monthly and yearly, contact us first so you are never billed twice.'; radios.forEach(function (b) { b.disabled = true; }); } });
  }

  // After the registration form is sent, every page offers the payment step until the buyer closes it.
  function payStep() {
    var o = due.get(), old = $('#dmz-due'); if (old) old.remove();
    if (!SHOP || !o || new URLSearchParams(location.search).get('type') === REGISTER) return;
    var here = new URL(o.url, location.href).pathname === location.pathname;
    var n = el('aside', 'dz dmz-due' + (here ? ' here' : '')); n.id = 'dmz-due'; n.setAttribute('aria-label', 'Finish your license');
    var text = el('div'); text.appendChild(el('strong', '', 'Last step: pay for your license')); text.appendChild(el('p', '', o.label + '. License ID ' + o.id + '. Pay with the same email you registered. We then check your registration and email the WAV.'));
    var pay = el(here ? 'span' : 'button', here ? 'muted' : 'btn', here ? 'Add the license to your cart on this page, then check out.' : 'Pay ' + o.price); if (!here) { pay.type = 'button'; pay.addEventListener('click', function () { go(o.url); }); }
    var close = el('button', 'textlink', 'I\u2019ve paid, or close'); close.type = 'button'; close.addEventListener('click', function () { due.set(null); n.remove(); });
    [text, pay, close].forEach(function (x) { n.appendChild(x); });
    var spot = here && ($('#page-content-wrap') || $('#content'));
    if (spot) spot.parentNode.insertBefore(n, spot); else document.body.appendChild(n);
    cleanup.push(function () { n.remove(); });
  }

  // Someone who opens a license product without registering is told what is missing. Orders without a registration are held by hand.
  function productPage() {
    var P = CFG.checkout.products, mine = Object.keys(P).filter(function (k) { return P[k] && new URL(P[k], 'https://dmezures.com').pathname === location.pathname; })[0], wrap = $('#page-content-wrap') || $('#content');
    if (!mine || !wrap || $('#dmz-first')) return;
    var o = due.get(); if (o && new URL(o.url, location.href).pathname === location.pathname) return;
    var n = part('dmz-first', '<section class="section"><div class="claim-box"><h3>Register your project first</h3><p>This license covers one recording in one project. Choose the recording in the library, tell us about the project and accept the agreement. Then you come back here to pay. We hold any order that has no registration until we have those details.</p><a class="btn" href="/library">Choose a recording</a></div></section>');
    wrap.parentNode.insertBefore(n, wrap); cleanup.push(function () { n.remove(); });
  }

  // The earlier plans are retired, and Bandzoogle still lists them wherever a page needs a membership. Logged-in members never see this: Bandzoogle shows them the page itself.
  function retired() {
    var page = $('#page-root.subscriptions-splash'), wrap = $('#page-content-wrap');
    if (!page || !wrap || CFG.membership.retiredPages.indexOf(page.dataset.slug) < 0 || $('#dmz-retired')) return;
    var n = part('dmz-retired', '<section class="section"><p class="eyebrow">Backstage Pass</p><h1>' + (CFG.membership.enabled ? 'This page is for <em>members.</em>' : 'Membership <em>opens soon.</em>') + '</h1><p>This page is part of the Dmezures membership. The earlier Starter and Pro plans are retired.</p><div class="actions"><a class="btn" href="/user_sessions/new" data-turbo="false">Member log in</a><a class="btn btn-outline" href="/membership">See the membership</a></div></section>');
    wrap.parentNode.insertBefore(n, wrap); wrap.classList.add('dmz-src');
    cleanup.push(function () { n.remove(); wrap.classList.remove('dmz-src'); });
  }

  /* ---- library filters for recordings with full details ---- */
  function finder(tracks, changed) {
    var recs = tracks.filter(function (t) { return t.rec; }).map(function (t) { return t.rec; });
    if (!recs.length) return null;
    var f = {}, box = el('details', 'dmz-finder'), sm = el('summary', '', 'More filters'), grid = el('div', 'dmz-fgrid'); box.appendChild(sm); box.appendChild(grid);
    function all(k) { var o = []; recs.forEach(function (r) { [].concat(r[k] || []).forEach(function (v) { if (v && o.indexOf(v) < 0) o.push(v); }); }); return o.sort(); }
    // Only the most used labels get a button, or they would run to pages. The search box finds the rest.
    function common(k, most) {
      var n = {}; recs.forEach(function (r) { r[k].forEach(function (v) { n[v] = (n[v] || 0) + 1; }); });
      return Object.keys(n).filter(function (v) { return n[v] > 1; }).sort(function (a, b) { return n[b] - n[a] || (a < b ? -1 : 1); }).slice(0, most).sort();
    }
    function group(title, k, values) {
      var fs = el('fieldset'); fs.appendChild(el('legend', '', title));
      values.forEach(function (v) { var b = el('button', 'pick', v); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', function () { var l = f[k] || (f[k] = []), i = l.indexOf(v); if (i < 0) l.push(v); else l.splice(i, 1); b.setAttribute('aria-pressed', String(i < 0)); changed(); }); fs.appendChild(b); });
      grid.appendChild(fs);
    }
    function range(title, k, lo, hi) {
      var fs = el('fieldset', 'range'); fs.appendChild(el('legend', '', title));
      [['Min', lo], ['Max', hi]].forEach(function (p) { var i = el('input'); i.type = 'number'; i.min = 0; i.placeholder = p[1]; i.setAttribute('aria-label', title + (p[0] === 'Min' ? ', from' : ', to')); i.addEventListener('input', function () { f[k + p[0]] = i.value; changed(); }); fs.appendChild(i); });
      grid.appendChild(fs); return fs;
    }
    function choose(title, k, values) {
      var fs = el('fieldset'), s = el('select'); fs.appendChild(el('legend', '', title)); s.setAttribute('aria-label', title);
      [''].concat(values).forEach(function (v) { var o = el('option', '', v || 'Any'); o.value = v; s.appendChild(o); });
      s.addEventListener('change', function () { f[k] = s.value; changed(); }); fs.appendChild(s); grid.appendChild(fs);
    }
    group('Genre', 'genres', common('genreFamilies', 24)); group('Mood (matches every one you pick)', 'moods', common('moods', 40)); group('Sounds like', 'instruments', all('instruments'));
    var bpm = range('Tempo in BPM', 'bpm', 'from', 'to'), l = el('label', 'check'), c = el('input'); c.type = 'checkbox'; c.checked = true; l.appendChild(c); l.appendChild(el('span', '', 'Include half and double time')); bpm.appendChild(l);
    c.addEventListener('change', function () { f.doubleTime = c.checked; changed(); });
    range('Energy, 1 to 10', 'energy', 'from', 'to'); range('Length in seconds', 'secs', 'from', 'to');
    choose('Version', 'version', all('version')); choose('Vocals', 'vocal', all('vocal'));
    choose('Key (confirmed only)', 'key', recs.filter(function (r) { return r.key.confirmed; }).map(function (r) { return r.key.name; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    return {
      box: box, f: f,
      active: function () { return Object.keys(f).some(function (k) { return k !== 'doubleTime' && f[k] && f[k].length; }); },
      reset: function () { Object.keys(f).forEach(function (k) { delete f[k]; }); $$('input[type=number]', box).forEach(function (i) { i.value = ''; }); $$('select', box).forEach(function (s) { s.value = ''; }); $$('.pick', box).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); c.checked = true; }
    };
  }
  // What the search looks through: the catalogue record when there is one, otherwise the track's own page.
  function indexTrack(t) {
    t.ix = Core.index(t.rec || { title: t.title, isrc: t.isrc.join(' '), keywords: t.tags, description: t.text, other: t.by + ' ' + t.sets.join(' ') });
  }
  // Gives a detailed recording the same tags the existing genre, mood and tempo controls use.
  function adopt(t, r) {
    t.rec = r; t.by = 'Dmezures'; t.title = Core.fullTitle(r);
    t.tags = r.genreFamilies.map(function (g) { return g.toLowerCase().replace('hip-hop', 'hiphop').replace('r&b/soul', 'r&b').replace('lo-fi', 'lofi').replace('electronic dance music', 'edm'); }).concat(r.moods.map(function (m) { return m.toLowerCase(); }));
    ['house', 'edm', 'dubstep', 'trap'].forEach(function (g) { if (t.tags.indexOf(g) < 0 && new RegExp('\\b' + g + '\\b').test(t.tags.join(' '))) t.tags.push(g); });
    describe(t, { text: r.instruments.join(', ') + '. ' + r.instrumentation + '\n' + r.isrc, album: r.album });
    if (r.vocal === 'Instrumental') t.sounds = t.sounds.filter(function (x) { return x !== 'vocals' && x !== 'choir'; });
    if (!t.sets.length) t.sets.push(r.album);
    t.bpm = r.bpm; t.tempo = r.bpm < 90 ? 'slowtempo' : r.bpm <= 120 ? 'midtempo' : 'uptempo';
    t.brief = r.genreFamilies.slice(0, 4).join(', ') + ' \u00b7 ' + r.moods.slice(0, 2).join(', ') + ' \u00b7 ' + r.bpm + ' BPM';
  }
