/* Dmezures site redesign for Bandzoogle.
   Changes the look and adds a searchable library. It never handles payments,
   downloads or form entries: those buttons press Bandzoogle's own controls. */
(function () {
  'use strict';
  var tag = document.currentScript;
  // Licensing, membership and DJ are on. Adding data-shop="off" to the pasted line hides them.
  var SHOP = !!tag && tag.dataset.shop !== 'off';
  var LIVE = !!tag && tag.dataset.live === 'yes'; // otherwise only people using /?look=new see it
  // Pages that exist in Bandzoogle, e.g. data-pages="dj,booking". Others show at /?view=dj.
  var MADE = ((tag && tag.dataset.pages) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  var BASE = tag && tag.src ? tag.src.replace(/[^\/]*$/, '') : '/';

  if (window.__dmz) return;
  window.__dmz = true;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var look = new URLSearchParams(location.search).get('look');
  if (look === 'new' || look === 'old') store.set('dmz-look', look);
  var chosen = look || store.get('dmz-look');
  if (chosen === 'old' || (!LIVE && chosen !== 'new')) return;

  var CSS = __CSS__.split('__BASE__').join(BASE);
  var PAGES = __PAGES__;
  var root = document.documentElement;
  var GENRES = ['r&b', 'hiphop', 'hiphop soul', 'pop', 'trap', 'soul', 'tropical', 'reggae', 'house', 'deep house', 'edm', 'dubstep', 'funk', 'goth choral', 'jazz', 'rock', 'gospel', 'lofi', 'afrobeat', 'latin'];
  var TEMPOS = { slowtempo: 'Slow', midtempo: 'Mid', uptempo: 'Up' };
  var ICON = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3h4.5v14H4zM11.500 3H16v14h-4.500z"/></svg>',
    save: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5 2.500h12v17l-6-5-6 5z"/></svg>'
  };
  var cleanup = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function on(node, type, fn, opt) {
    node.addEventListener(type, fn, opt);
    cleanup.push(function () { node.removeEventListener(type, fn, opt); });
  }

  function dress() {
    root.classList.add('dmz');
    if (!$('#dmz-css')) {
      var st = el('style'); st.id = 'dmz-css'; st.textContent = CSS; document.head.appendChild(st);
    }
  }

  function saved() {
    try { return JSON.parse(store.get('dmz-saved')) || []; } catch (e) { return []; }
  }

  /* ---- header, page content and footer from the approved design ---- */
  // Featured releases, in card order. To add one: copy a line and change the details (id is the number in its Apple Music link).
  var ART = 'https://is1-ssl.mzstatic.com/image/thumb/';
  var ALBUMS = [
    { name: 'World On Fire', id: 1854646033, tag: 'Pop \u00b7 2025', text: 'A conceptual project \u2014 sound as storytelling.', art: 'Music221/v4/48/2c/3c/482c3c3d-49de-dfa3-f6be-76cd1be55347/7300347144195.jpg' },
    { name: 'A.D.rastic Christmas', id: 1855888333, tag: 'Christmas \u00b7 2025', text: 'The Christmas album \u2014 17 tracks.', art: 'Music211/v4/ab/d0/37/abd037b8-de32-d89b-2a79-506a6bae96c4/7300347218537.jpg' },
    { name: 'A.D.rastic Christmas Remixed', id: 1857629198, tag: 'Christmas \u00b7 2025', text: 'The Christmas album, remixed \u2014 13 tracks.', art: 'Music211/v4/f8/32/cd/f832cdf4-8bbf-44f5-941b-3a9e66b5e398/7300347302298.jpg' },
    { name: 'Lounge & Listen, Vol. 3', id: 1851153274, tag: 'Neo-soul \u00b7 2025', text: 'Walking Edition \u2014 a soundtrack for moving at your own pace.', art: 'Music221/v4/14/e1/2e/14e12eb3-8dcd-302a-53e3-374fc70111ed/7300346907586.jpg' },
    { name: 'Drastik Mezures', id: 1826752764, tag: 'Hip-hop / Rap \u00b7 2012', text: 'An earlier chapter in the Dmezures catalog.', art: 'Music221/v4/ca/91/13/ca9113db-e68e-376f-dfd2-af69a81684b1/7300345340858.jpg' }
  ];
  // Music worlds: each is a Bandzoogle page that gets a menu link under Experiences, a card on the Experiences page and a header
  // made from its album artwork (images/<art>.jpg, set in site.css). intro is used unless the page's own opening text says otherwise.
  var WORLDS = [
    { slug: 'listen', art: 'onfire', name: 'World News on Fire', title: 'World News<br><em>on Fire.</em>', card: 'An album and companion novel about systems, power and what happens after the headlines.',
      intro: 'Music and a companion novel explore the relationship between systems, power and human experience.' },
    { slug: 'drastik-mezures', art: 'drastik', name: 'Drastik Mezures', title: 'Drastik<br><em>Mezures.</em>', card: 'Faith meets fearless hip-hop, with hard-hitting rap and expressive hooks.',
      intro: 'Faith meets fearless hip-hop. Explore the original collection and its hard-hitting rap, expressive hooks and gospel-influenced production.' },
    { slug: 'a-drastic-christmas', art: 'christmas', name: 'A.Drastic Christmas', title: 'A.Drastic<br><em>Christmas.</em>', card: 'Original holiday music, warm soul and festive hip-hop, with a remixed companion and gifts.',
      intro: 'Christmas with a fresh groove. Celebrate the season with original holiday music, warm soul, faith and festive hip-hop.' }
  ];
  function world(slug) { return WORLDS.filter(function (w) { return w.slug === slug; })[0]; }
  PAGES.experiences = PAGES.experiences.replace('<!--worlds-->', function () {
    return '<section class="section events" id="worlds"><div class="section-head"><div><p class="eyebrow">Music worlds</p><h2>Explore the <em>projects.</em></h2></div><p>Each one is its own world of music, video and things to keep.</p></div><div class="event-grid worlds">' +
      WORLDS.map(function (w) { return '<a href="/' + w.slug + '" class="event-card"><div class="event-image world-' + w.art + '"></div><div class="event-card-copy"><h3>' + w.name + '</h3><p>' + w.card + '</p><span class="textlink">Explore the project</span></div></a>'; }).join('') + '</div></section>';
  });
  // Short banners for the other pages whose content comes from Bandzoogle.
  var BANNERS = {
    library: ['Original music', 'Music for<br><em>every mood.</em>', 'Browse the original Dmezures music library for inspiration. <a class="textlink" href="/licensing">See how licensing works</a>'],
    archives: ['Original music', 'The <em>archives.</em>', '']
  };
  var TITLES = { dj: 'DJ & Events', 'family-events': 'Family & Private Events', churches: 'Churches & Organizations', 'private-events': 'Corporate & Special Events', booking: 'Contact & Booking' };

__SHOP_UI__
  function to(page) { return page === 'home' ? '/' : MADE.indexOf(page) > -1 ? '/' + page : '/?view=' + page; }
  function view() {
    var root = $('#page-root'), slug = root ? root.dataset.slug : '';
    var asked = new URLSearchParams(location.search).get('view');
    if (location.pathname === '/') return { page: asked && PAGES[asked] ? asked : 'home', own: true };
    if (MADE.indexOf(slug) > -1 && PAGES[slug]) return { page: slug, own: slug !== 'booking' };
    return { page: '', own: false, slug: slug };
  }
  function part(id, html) {
    var n = el('div', 'dz'); n.id = id; n.innerHTML = html;
    $$('a[href^="/"]', n).forEach(function (a) {
      var m = a.getAttribute('href').match(/^\/([a-z-]*)(?:\?(.*))?$/);
      if (m && (m[1] === '' || PAGES[m[1]])) {
        var url = to(m[1] || 'home');
        a.setAttribute('href', m[2] ? url + (url.indexOf('?') > -1 ? '&' : '?') + m[2] : url);
      }
    });
    return n;
  }
  // A music world's page opens with its own title and text in Bandzoogle. The header shows them, so the original is tucked away.
  function ownIntro(w) {
    var first = $('#page-content-wrap moda-section'), h = first && $('.text_feature h1', first);
    if (!h || squash(h.textContent) !== squash(w.name)) return '';
    var text = $$('.text_feature h1 ~ p', first).map(function (p) { return p.textContent.trim(); }).filter(Boolean).join(' ');
    first.classList.add('dmz-src');
    cleanup.push(function () { first.classList.remove('dmz-src'); });
    return el('i', '', text).innerHTML;
  }
  function links(list) { return list.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join(''); }
  var LOGO = '<span>DME<span class="logo-z">Z</span>URES<span class="dot">.</span></span>';
  var MENU = [
    ['/music', 'Music', [['/production', 'Production']]],
    ['/library', 'Licensing', [[SHOP ? '/membership' : '/archives-search', 'Membership']]], ['/experiences', 'Experiences', WORLDS.map(function (w) { return ['/' + w.slug, w.name]; }).concat([['/archives', 'Archives']])],
    ['/dj', 'DJ &amp; Events', [['/weddings', 'Weddings'], ['/family-events', 'Family &amp; private events'], ['/churches', 'Churches &amp; organizations'], ['/private-events', 'Corporate &amp; special events']]], ['/about', 'About']
  ];

  function shell() {
    if ($('#dmz-top')) return;
    var v = view(), body = document.body, site = $('.usersite-container-wrap');
    if (!site || !$('#page-root')) return;
    root.classList.toggle('dz-own', v.own);
    root.classList.toggle('dz-home', v.page === 'home');
    root.classList.toggle('dz-native', !v.own);

    var top = part('dmz-top', '<header class="site-header"><a class="wordmark" href="/" aria-label="Dmezures home">' + LOGO +
      '<small>MUSIC &middot; ENTERTAINMENT &middot; CREATIVE</small></a><button type="button" class="mobile-menu" aria-label="Open navigation" aria-expanded="false">Menu</button>' +
      '<nav class="nav" aria-label="Main navigation">' + MENU.map(function (m) {
        return m[2] ? '<div class="has-sub"><a href="' + m[0] + '">' + m[1] + '</a><div class="sub">' + links(m[2]) + '</div></div>' : links([m]);
      }).join('') + '<a href="/booking" class="btn nav-book">Check availability</a></nav></header>');
    var btn = $('.mobile-menu', top), nav = $('.nav', top);
    function menu(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' navigation');
    }
    btn.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
    top.addEventListener('keydown', function (e) { if (e.key === 'Escape') { menu(false); btn.focus(); } });
    body.insertBefore(top, site);

    var html = v.page ? PAGES[v.page] : '', b = BANNERS[v.slug], w = world(v.slug);
    if (w) b = ['Music worlds', w.title, ownIntro(w) || w.intro];
    if (b) html = '<section class="sub-hero ' + (w ? 'world world-' + w.art : 'music') + '"><div><p class="eyebrow">' + b[0] + '</p><h1>' + b[1] + '</h1>' + (b[2] ? '<p>' + b[2] + '</p>' : '') + '</div></section>';
    if (html) body.insertBefore(part('dmz-main', html), site);
    if (v.page && v.page !== 'home') {
      document.title = (TITLES[v.page] || v.page.charAt(0).toUpperCase() + v.page.slice(1)) + ' | DMEZURES';
    } else if (v.page) document.title = 'DMEZURES | Music That Moves People';
    if (v.page === 'home') $$('#page-content-wrap moda-section').forEach(function (s) { if ($('.mailing_list_feature', s)) s.classList.add('dmz-keep'); });

    var foot = part('dmz-foot', '<footer><div class="footer-main"><div><a class="wordmark" href="/">' + LOGO +
      '</a><p>For music lovers, music creators,<br>and lovers of music creators.</p><p class="muted">Greater Houston, Texas &middot; Est. 2010</p></div><div><h4>Explore</h4>' +
      links([['/dj', 'DJ &amp; Events'], ['/music', 'Original Music'], ['/library', 'Music Library'], ['/production', 'Music Production'], ['/licensing', 'Licensing']]) + '</div><div><h4>Dmezures</h4>' +
      links([['/experiences', 'Experiences'], ['/about', 'Our Story'], ['/booking', 'Contact &amp; Booking']].concat(SHOP ? [['/membership', 'Membership'], ['/claim-support', 'Claim support']] : [], [ ['https://www.instagram.com/dmezures', 'Instagram']])) +
      '<span data-member></span></div><div><h4>Let\'s connect</h4><p>Bring the right sound to your next moment.</p><a class="btn btn-outline" href="/booking">Start a conversation</a></div></div>' +
      '<div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + ' Dmezures.</span><span>Independent music. Intentional experiences.</span><span><a href="/site-terms">Terms</a> &nbsp; <a href="/privacy">Privacy</a></span></div>' +
      '<p class="footer-legal">DMEZURES is a registered Trademark of Harris &amp; Harris Innovations LLC. Published by Thaber Music Publishing.</p></footer>');
    // Bandzoogle's own member log-in link, so member access keeps working.
    var member = $('[data-member]', foot), a = el('a', '', root.classList.contains('not-logged-in') ? 'Member log in' : 'My account');
    a.href = root.classList.contains('not-logged-in') ? '/user_sessions/new' : '/go/member/edit';
    a.dataset.turbo = 'false'; member.replaceWith(a);
    body.insertBefore(foot, site.nextSibling);
  }

  /* ---- album explorer: World On Fire plays from Bandzoogle, the others from Apple Music ---- */
  // Bandzoogle plays everything through one audio element, so changing songs is: fade out, switch, fade in.
  // (iPhones don't let websites change the volume, so there the songs simply switch.)
  var fadeTimer = 0, FADE = 700;
  function sound() { return (window.soundManager && window.soundManager.audio) || null; }
  function ramp(to, done) {
    clearInterval(fadeTimer);
    var a = sound(), from = a ? a.volume : 0, t0 = Date.now();
    if (!a) { if (done) done(); return; }
    fadeTimer = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / FADE);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k === 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 30);
  }
  function fadeInto(play) {
    var a = sound();
    function go() { play(); var n = sound(); if (n) { n.volume = 0; ramp(1); } }
    if (a && !a.paused) ramp(0, go); else go();
  }
  function fadeAway() {
    var a = sound();
    if (!a || a.paused) return;
    ramp(0, function () {
      var b = $('.zoogle-music-player.playing .player .play-button');
      if (b) b.click(); else a.pause();
      a.volume = 1;
    });
  }

  function player() {
    var box = $('#dmz-main .music-explorer');
    if (!box || box.dataset.ready) return;
    box.dataset.ready = '1';
    var panel = $('.embed-panel', box), rows = [], list = $('.music-list', box);
    // An album also added to the Listen page in Bandzoogle plays from there; the rest play from Apple Music.
    function onSite(name) {
      return $$('#page-root .display-album').filter(function (a) { var t = $('.heading-album', a); return t && t.textContent.trim() === name; })[0];
    }
    list.textContent = '';
    ALBUMS.forEach(function (al, i) {
      var b = el('button', 'album-select' + (i ? '' : ' selected')), art = el('span', 'art'), words = el('span'), c = el('span', 'play-circle');
      b.type = 'button'; b.setAttribute('aria-pressed', String(!i));
      art.appendChild(el('span', '', 'DM')); // shows only if the cover can't load
      var img = el('img'); img.alt = ''; img.width = img.height = 200;
      img.addEventListener('error', function () { img.remove(); });
      img.src = ART + al.art + '/300x300bb.jpg'; art.appendChild(img);
      words.appendChild(el('small', '', al.tag)); words.appendChild(el('strong', '', al.name)); words.appendChild(el('span', 'album-desc', al.text));
      c.innerHTML = ICON.play; c.setAttribute('aria-hidden', 'true');
      [art, words, c].forEach(function (n) { b.appendChild(n); });
      b.addEventListener('click', function () {
        $$('.album-select', box).forEach(function (o) { o.classList.toggle('selected', o === b); o.setAttribute('aria-pressed', String(o === b)); });
        show(al);
        if (matchMedia('(max-width:900px)').matches) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      list.appendChild(b);
    });
    function apple(name, id) {
      var f = el('iframe');
      f.title = 'Apple Music preview - ' + name; f.allow = 'autoplay *; encrypted-media *; fullscreen *; clipboard-write';
      f.height = 450; f.style.cssText = 'width:100%;border:0;border-radius:12px'; f.loading = 'lazy';
      f.src = 'https://embed.music.apple.com/us/album/' + id + '?theme=dark';
      return f;
    }
    function show(al) {
      var name = al.name, source = onSite(name);
      rows = [];
      panel.textContent = '';
      panel.appendChild(el('p', 'eyebrow', 'Featured release'));
      panel.appendChild(el('h3', '', name));
      var acts = el('div', 'actions');
      if (source) {
        var ol = el('ol', 'bz-list');
        $$('.track-list-item', source).forEach(function (li) {
          var a = $('a[data-zoogle-track]', li);
          if (!a) return;
          var b = el('button'), c = el('span', 'play-circle');
          b.type = 'button'; c.innerHTML = ICON.play;
          b.appendChild(c); b.appendChild(el('span', '', a.dataset.title)); b.appendChild(el('small', '', a.dataset.duration));
          b.addEventListener('click', function () {
            var w = li.closest('.zoogle-music-player');
            if (li.classList.contains('current') && w.classList.contains('playing')) $('.player .play-button', w).click(); else fadeInto(function () { a.click(); });
          });
          rows.push({ li: li, b: b, c: c });
          var item = el('li'); item.appendChild(b); ol.appendChild(item);
        });
        panel.appendChild(ol);
        var form = $('.album-download form', source), add = form && $('.add-to-cart', form);
        if (add) {
          var buy = el('button', 'btn', add.textContent.trim());
          buy.type = 'button';
          buy.addEventListener('click', function () { (form.classList.contains('in-cart') ? $('.if-in-cart', form) : add).click(); });
          acts.appendChild(buy);
        }
      } else panel.appendChild(apple(name, al.id));
      var link = el('a', 'textlink', 'Open in Apple Music');
      link.href = 'https://music.apple.com/us/album/' + al.id; link.target = '_blank'; link.rel = 'noreferrer';
      acts.appendChild(link); panel.appendChild(acts);
      paint();
    }
    function paint() {
      rows.forEach(function (r) {
        var on = r.li.classList.contains('current') && r.li.closest('.zoogle-music-player').classList.contains('playing');
        if (r.on === on) return;
        r.on = on; r.b.classList.toggle('on', on); r.c.innerHTML = on ? ICON.pause : ICON.play;
        r.b.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + r.b.children[1].textContent.trim());
      });
    }
    show(ALBUMS[0]);
    // Apple's player can't be controlled from here, but clicking into it moves the focus there: fade our music away.
    var inApple = false;
    on(window, 'blur', function () {
      setTimeout(function () {
        var f = $('iframe', panel);
        if (f && document.activeElement === f) { inApple = true; fadeAway(); }
      }, 0);
    });
    // ...and if the visitor then starts the main player, reload Apple's player so the two never overlap.
    on(document, 'click', function (e) {
      var f = $('iframe', panel);
      if (!inApple || !f || !e.target.closest('.zoogle-music-player')) return;
      inApple = false; f.src = f.src;
    }, true);
    var timer = setInterval(paint, 400);
    cleanup.push(function () { clearInterval(timer); });
  }

  /* ---- booking: Bandzoogle's own contact form, so entries land where they do today ---- */
  function booking() {
    var spot = $('#dmz-main [data-dmz-booking]');
    if (!spot || spot.dataset.ready) return;
    spot.dataset.ready = '1';
    if (!view().own) { spot.closest('.form-panel').remove(); return; } // a real Bandzoogle booking page brings its own form
    var backup = el('p', 'form-note'), link = el('a', '', 'Use the simple contact page instead.');
    link.href = '/go/help'; link.dataset.turbo = 'false';
    spot.appendChild(el('p', 'muted', 'Loading the form...'));
    fetch('/go/help', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
      var src = new DOMParser().parseFromString(html, 'text/html').querySelector('.contact-form form');
      if (!src) throw 0;
      var name = $('input[type=text]', src), email = $('input[type=email]', src), msg = $('textarea', src), submit = $('[type=submit]', src);
      if (!name || !email || !msg || !submit) throw 0;
      var form = document.importNode(src, true), grid = el('div', 'form-grid');
      name = $('input[type=text]', form); email = $('input[type=email]', form); msg = $('textarea', form); submit = $('[type=submit]', form);
      name.required = email.required = true;
      name.autocomplete = 'name'; email.autocomplete = 'email';
      name.placeholder = 'Your full name'; email.placeholder = 'you@example.com';
      function label(text, node, full, must) {
        var l = el('label', full ? 'full' : '', text + ' ');
        if (must) l.appendChild(el('span', '', '*'));
        l.appendChild(node); grid.appendChild(l); return node;
      }
      label('Name', name, false, true);
      label('Email', email, false, true);
      var phone = el('input'); phone.type = 'tel'; phone.autocomplete = 'tel'; phone.placeholder = '(555) 000-0000';
      label('Phone', phone);
      var type = el('select'); type.required = true;
      ['Select inquiry type', 'Wedding / reception', 'Family celebration', 'Church / ministry', 'School / youth event', 'Corporate / organization', 'Private / other event', 'Music production', 'Licensing', 'Creative collaboration', 'General inquiry'].concat(SHOP ? MORE_TYPES : [], SHOP && (pack.get() || {}).type === REGISTER ? [REGISTER] : []).forEach(function (t, i) {
        var o = el('option', '', t); o.value = i ? t : ''; type.appendChild(o);
      });
      type.value = spot.dataset.dmzBooking || new URLSearchParams(location.search).get('type') || '';
      if (type.selectedIndex < 0) type.selectedIndex = 0;
      label('What are you planning?', type, false, true);
      var more = el('div', 'form-grid full'), extra = null;
      if (SHOP) grid.appendChild(more);
      var details = el('textarea'); details.rows = 4; details.placeholder = 'What are you creating, and how can music help?';
      label('Tell us about your project', details, true);
      msg.hidden = true; msg.style.display = 'none';
      // Phone and type have no field of their own in Bandzoogle's form, so they go at the top of the message.
      function write() { msg.value = 'Inquiry type: ' + type.value + (phone.value ? '\nPhone: ' + phone.value : '') + (extra ? '\n' + extra.lines().join('\n') : '') + '\n\n' + details.value; }
      if (SHOP) {
        var ask = function () { extra = extraFields(more, type.value, write); };
        ask(); type.addEventListener('change', ask);
        var kept = pack.get();
        if (kept && kept.type === type.value) { name.value = kept.name || ''; email.value = kept.email || ''; details.value = kept.note || ''; }
        form.addEventListener('submit', function () {
          if (type.value === REGISTER && kept && kept.order) due.set(kept.order);
          pack.set(null);
        });
        if (type.value === REGISTER) name.readOnly = email.readOnly = type.disabled = true;
      }
      [phone, type, details].forEach(function (n) { n.addEventListener('input', write); n.addEventListener('change', write); });
      write();
      submit.value = SHOP && type.value === REGISTER ? 'Send registration' : 'Send inquiry'; submit.className = 'btn form-submit'; submit.dataset.disableWith = 'Sending...';
      $$('.field', form).forEach(function (f) { if (!f.contains(msg)) f.remove(); else { grid.appendChild(msg); f.remove(); } });
      form.insertBefore(grid, form.firstChild);
      var note = el('p', 'form-note', 'By submitting, you agree that Dmezures may use your information to respond to this inquiry. '), pl = el('a', '', 'Privacy details.');
      pl.href = to('privacy'); note.appendChild(pl);
      form.insertBefore(note, $('.buttons', form) || submit);
      form.appendChild(el('p', 'form-note', SHOP && type.value === REGISTER ? 'Nothing is charged yet. Your license starts once payment goes through.' : 'No commitment. Availability and details are confirmed after review.'));
      $$('script', form).forEach(function (s) { var n = el('script', '', s.textContent); s.replaceWith(n); }); // the spam check's callback
      spot.textContent = '';
      spot.appendChild(form);
      backup.textContent = 'Trouble sending? '; backup.appendChild(link); spot.appendChild(backup);
    }).catch(function () {
      spot.textContent = '';
      var b = el('a', 'btn form-submit', 'Open the contact form'); b.href = '/go/help'; b.dataset.turbo = 'false'; spot.appendChild(b);
    });
  }

  /* ---- track descriptions ---- */
  // Each track's description, ISRC and album are only on its own Bandzoogle page, so the library reads those pages.
  // A copy is kept in the browser and refreshed hourly, so edits made in Bandzoogle show up by themselves.
  var FRESH = 36e5;
  // Mood words to look for in descriptions, on top of the mood tags already in use.
  var MOODS = ['aggressive', 'angry', 'atmospheric', 'calm', 'cheerful', 'chill', 'cinematic', 'confident', 'dark', 'dramatic', 'dreamy', 'emotional', 'energetic', 'epic', 'ethereal', 'funky', 'fun', 'groovy', 'happy', 'haunting', 'hopeful', 'inspirational', 'intense', 'intimate', 'introspective', 'joyful', 'laid back', 'meditative', 'melancholy', 'mellow', 'moody', 'motivational', 'mysterious', 'nostalgic', 'peaceful', 'playful', 'powerful', 'reflective', 'relaxed', 'relaxing', 'romantic', 'sad', 'sensual', 'serene', 'sexy', 'smooth', 'soothing', 'sophisticated', 'soulful', 'suspenseful', 'tense', 'triumphant', 'uplifting', 'warm', 'whimsical', 'wistful'];
  var SOUNDS = { piano: 'piano|keys|rhodes', guitar: 'guitar', bass: 'bass|sub bass|808', drums: 'drum|percussion|kick|snare|hihat', synth: 'synth', strings: 'strings|violin|cello|pizzicato|pizzacato', horns: 'horn|brass|trumpet|trombone', woodwinds: 'sax|flute|reed|clarinet|woodwind', bells: 'bell|chime', harp: 'harp|harps', choir: 'choir|choral', vocals: 'vocal|vocals|voice|singer' };
  // Licensing instructions repeated on nearly every track. Left in, words like "people" or "membership" would match everything.
  var LEGAL = [/https?:\/\/\S+/gi, /\bwww\.\S+/gi, /use this licen[sc]e for projects[^.]*\.?/gi, /downloading this track means[^.:]*(listed at)?[:.]?/gi,
    /you must register your use[^.]*\.?/gi, /the track is available for unlimited[^.]*\.?/gi, /start a membership by going to:?/gi, /please send us a request at/gi, /licensing info:/gi, /delivery:\s*individual track purchases[\s\S]*?beat pack\.?/gi];
  function norm(s) {
    return ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2018\u2019']/g, '')
      .replace(/\br\s*(&|and|n)\s*b\b/g, 'rnb').replace(/hip[\s-]*hop/g, 'hiphop').replace(/\blo[\s-]*fi\b/g, 'lofi').replace(/hi[\s-]*hat/g, 'hihat')
      .replace(/\bbmp\b/g, 'bpm').replace(/\bagressive/g, 'aggressive').replace(/(\d)\s*bpm\b/g, '$1 bpm').replace(/\bbpm(\d)/g, 'bpm $1').replace(/licence/g, 'license')
      .replace(/\b(slow|mid|up)[\s-]*tempo/g, '$1tempo').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  }
  function codes(s) { return (String(s || '').toUpperCase().match(/\b[A-Z]{2}[- ]?[A-Z0-9]{3}[- ]?\d{2}[- ]?\d{5}\b/g) || []).map(squash); }
  function squash(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }
  // Words match from their start ("synth" finds "synths"); numbers match whole, so 95 is never found inside 1995.
  function has(text, word) { return text.indexOf(' ' + word + (/^\d+$/.test(word) ? ' ' : '')) > -1; }
  function hasTerm(text, term) { return text.indexOf(' ' + term + ' ') > -1; }
  function readInfo(html) {
    var d = new DOMParser().parseFromString(html, 'text/html'), album = $('.track-credits a[href*="/album/"]', d);
    $$('.track-description br', d).forEach(function (b) { b.replaceWith('\n'); });
    // Bare web addresses say nothing about the music.
    $$('.track-description a', d).forEach(function (a) { if (/^(https?:|www\.|\/)/i.test(a.textContent.trim())) a.textContent = ''; });
    return {
      text: $$('.track-description', d).filter(function (n) { return !n.classList.contains('track-credits'); }).map(function (n) { return n.textContent.trim(); }).join('\n'),
      album: album ? album.textContent.trim() : ''
    };
  }
  // Fills in everything that search and the filters look at.
  function describe(t, info) {
    var text = info.text;
    LEGAL.forEach(function (r) { text = text.replace(r, ' '); });
    t.show = text.replace(/\b(standard|premium) licen[sc]e included:?/gi, ' ').replace(/for exclusive rights:/gi, ' ').replace(/\bBMP\b/g, 'BPM')
      .replace(/[ \t]+/g, ' ').replace(/\s*\n[\s.]*/g, '\n').replace(/([:,-])\n/g, '$1 ').replace(/^[\s.,:-]+|[\s,]+$/g, '');
    t.isrc = codes(t.title + '\n' + info.text);
    t.about = norm([t.tags.join(' . '), text].join(' . '));
    t.text = norm([t.title, t.by, t.sets.join(' . '), info.album, t.tags.join(' . '), text, t.isrc.join(' ')].join(' . '));
    var bpm = t.text.match(/ bpm (\d{2,3}) /) || t.text.match(/ (\d{2,3}) bpm /);
    t.bpm = bpm ? +bpm[1] : 0;
    t.tempo = Object.keys(TEMPOS).filter(function (k) { return t.tags.indexOf(k) > -1; })[0] ||
      Object.keys(TEMPOS).filter(function (k) { return hasTerm(t.about, k); })[0] ||
      (t.bpm ? t.bpm < 90 ? 'slowtempo' : t.bpm < 120 ? 'midtempo' : 'uptempo' : '');
    t.sounds = Object.keys(SOUNDS).filter(function (k) { return SOUNDS[k].split('|').some(function (w) { return has(t.about, w); }); });
  }
  function searchFor(query) {
    var code = squash(query).replace(/^isrc/, ''), skip = ' a an and by for in isrc of on or the to with ';
    var words = norm(query).trim().split(' ').filter(Boolean);
    var main = words.filter(function (w) { return skip.indexOf(' ' + w + ' ') < 0; });
    if (main.length || words.join() === 'isrc') words = main;
    // "horns" should also find "french horn"
    words = words.map(function (w) { return w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w; });
    function asked(t) {
      return (code.length > 4 && /\d/.test(code) && t.isrc.some(function (c) { return c.indexOf(code) > -1; })) ||
        words.every(function (w) { return has(t.text, w); });
    }
    // Should this word of a description be marked as a match?
    asked.hit = function (word) {
      var n = norm(word), c = squash(word);
      return words.some(function (w) { return has(n, w); }) || (code.length > 4 && /\d/.test(code) && c.length > 11 && c.indexOf(code) > -1);
    };
    return asked;
  }
  // The part of the description that fits in a result: the start, or the part around the first match.
  function excerpt(box, t, asked) {
    var parts = t.show.replace(/\n/g, ' \u00b7 ').split(/(\s+)/), hits = [], from = 0, used = 0;
    box.textContent = '';
    box.hidden = !t.show;
    parts.forEach(function (w, i) { if (i % 2 === 0 && asked.hit(w)) hits.push(i); });
    if (hits.length && parts.slice(0, hits[0] + 1).join('').length > 150) { from = Math.max(0, hits[0] - 12); from -= from % 2; }
    if (from) box.appendChild(document.createTextNode('\u2026 '));
    for (var i = from; i < parts.length; i++) {
      used += parts[i].length;
      if (used > 180) { box.appendChild(document.createTextNode('\u2026')); break; }
      box.appendChild(hits.indexOf(i) > -1 ? el('mark', '', parts[i]) : document.createTextNode(parts[i]));
    }
  }
  // Calls each(track, info) as pages arrive, then done(number that could not be read).
  function loadInfo(tracks, each, done) {
    var kept = {}, live = true, left = 0, failed = 0, now = Date.now();
    try { kept = JSON.parse(store.get('dmz-info')) || {}; } catch (e) {}
    var queue = tracks.filter(function (t) {
      var k = kept[t.id];
      if (k) each(t, k);
      return t.href && !(k && now - k.at < FRESH);
    });
    function next() {
      var t = queue.shift();
      if (!t) { if (!left && live) { live = false; store.set('dmz-info', JSON.stringify(kept)); done(failed); } return; }
      left++;
      fetch(new URL(t.href, location.href).pathname, { credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function (html) {
        var i = readInfo(html); i.at = now; kept[t.id] = i;
        if (live) each(t, i);
      }).catch(function () { if (!kept[t.id]) failed++; }).then(function () { left--; if (live) next(); });
    }
    cleanup.push(function () { if (live) store.set('dmz-info', JSON.stringify(kept)); live = false; });
    for (var i = 0; i < 5; i++) next();
  }

  /* ---- library ---- */
  function readTracks(sections) {
    var byId = {}, list = [];
    sections.forEach(function (sec) {
      var name = $('.row-title', sec);
      // The player at the bottom of the site has no title: its tracks are filed under their album once that is read.
      name = name ? name.textContent.trim() : sec.id === 'sticky-footer' ? '' : 'Library';
      $$('.track-list-item', sec).forEach(function (li) {
        var a = $('a[data-zoogle-track]', li);
        if (!a) return;
        var id = a.dataset.id;
        if (byId[id]) { if (name && byId[id].sets.indexOf(name) < 0) byId[id].sets.push(name); return; }
        var raw = (a.dataset.artist || '').trim(), tags = [], by = '';
        // The artist field holds either a comma list of tags or a real artist name.
        if (raw.indexOf(',') > -1 || raw[0] === '#') {
          tags = raw.split(',').map(function (t) { return t.replace('#', '').trim().toLowerCase(); }).filter(Boolean);
        } else by = raw;
        var link = $('.track-title a', li), bits = (a.dataset.duration || '0:00').split(':');
        var t = {
          id: id, li: li, a: a, title: a.dataset.title, by: by, tags: tags, sets: name ? [name] : [],
          len: a.dataset.duration || '', secs: bits.reduce(function (s, n) { return s * 60 + (+n || 0); }, 0),
          href: link ? link.href : '', form: $('.track-action form', li), free: $('.track-action a.download', li), n: list.length
        };
        t.price = t.form ? parseFloat(t.form.dataset.minPrice) : t.free ? 0 : null;
        if (isNaN(t.price)) t.price = null;
        byId[id] = t;
        list.push(t);
      });
    });
    list.forEach(function (t) { describe(t, { text: '', album: '' }); });
    return list;
  }

  function buyControl(t) {
    var b;
    if (t.form && $('.add-to-cart', t.form)) {
      b = el('button', 'dmz-buy');
      b.type = 'button';
      var paint = function () {
        var inCart = t.form.classList.contains('in-cart');
        var sums = $('.add-to-cart', t.form).textContent.match(/[^\s\d]?\d[\d,]*(\.\d+)?/g) || [];
        b.className = 'dmz-buy' + (inCart ? ' got' : '');
        b.textContent = '';
        if (inCart) b.textContent = 'In cart';
        else {
          b.appendChild(el('span', '', sums.length ? sums[sums.length - 1] : $('.add-to-cart', t.form).textContent.trim()));
          if (sums.length > 1) b.appendChild(el('s', '', sums[0]));
        }
        b.setAttribute('aria-label', inCart ? 'In cart, open cart' : 'Add ' + t.title.trim() + ' to cart, ' + (sums[sums.length - 1] || ''));
      };
      paint();
      // Bandzoogle's own form does the work, so cart and checkout are untouched.
      b.addEventListener('click', function () {
        var target = t.form.classList.contains('in-cart') ? $('.if-in-cart', t.form) : $('.add-to-cart', t.form);
        if (target) target.click();
      });
      var mo = new MutationObserver(paint);
      mo.observe(t.form, { attributes: true, attributeFilter: ['class'] });
      cleanup.push(function () { mo.disconnect(); });
      return b;
    }
    if (t.free) {
      b = el('button', 'dmz-buy', t.free.textContent.trim() || 'Free');
      b.type = 'button';
      b.setAttribute('aria-label', 'Free download, ' + t.title.trim());
      b.addEventListener('click', function () { t.free.click(); });
      return b;
    }
    b = el('a', 'dmz-buy ask', 'Track info');
    b.href = t.href;
    b.setAttribute('aria-label', 'Track info, ' + t.title.trim());
    return b;
  }

  function crate() {
    var wrap = $('.website-page-library #page-content-wrap') || (SHOP && $('script[data-dmz-catalogue]') && $('#page-content-wrap'));
    if (view().own || !wrap || $('#dmz-crate')) return;
    var sections = $$('moda-section', wrap).filter(function (s) { return $('.display-mini-player .track-list-item', s); });
    if (!sections.length) return;
    var dock = $('#sticky-footer');
    var tracks = readTracks(dock ? sections.concat(dock) : sections);
    if (!tracks.length) return;
    var more = null, clip = null;
    if (SHOP) {
      var details = {}, there = {};
      tracks.forEach(function (t) { there[t.id] = 1; });
      readCatalogue().forEach(function (r) { details[r.trackId] = r; });
      // Licensed recordings come first, whether or not Bandzoogle also lists them on this page.
      tracks = Object.keys(details).filter(function (id) { return !there[id]; }).map(function (id) {
        var r = details[id];
        return { id: id, li: null, a: null, title: r.title, by: '', tags: [], sets: [r.album], len: Core.clock(r.duration), secs: r.duration, href: r.page === false ? '' : '/track/' + id, form: null, free: null };
      }).concat(tracks);
      tracks.forEach(function (t, i) { t.n = i; 
        if (!details[t.id]) t.lic = basic(t.id, t.title, t.by || t.tags.join(','), t.secs, '');
        if (t.lic) { t.title = t.lic.title; t.form = t.free = null; }
        if (details[t.id] || t.lic) t.price = CFG.tiers[0].price.standard / 100;
      });
      tracks.forEach(function (t) {
        if (details[t.id]) adopt(t, details[t.id]);
        indexTrack(t);
      });
      more = finder(tracks, function () { draw(); });
    }

    var params = new URLSearchParams(location.search);
    var shared = (params.get('shortlist') || '').split(',').filter(Boolean);
    var state = { q: '', mood: '', genre: '', tempo: '', sound: '', set: '', sort: '', only: shared.length ? 'shared' : '' };
    var box = el('div'); box.id = 'dmz-crate';
    var top = el('div', 'dmz-top');
    var head = el('h2'); head.innerHTML = 'Find your next <em>soundtrack.</em>'; top.appendChild(head);
    var find = el('div', 'dmz-find');
    var q = el('input', 'dmz-q');
    q.type = 'search'; q.id = 'dmz-q'; q.placeholder = 'Title, ISRC or any keyword';
    q.setAttribute('aria-label', 'Search the library');
    find.appendChild(q);

    function picker(key, label, options, place) {
      var s = el('select'); s.id = 'dmz-' + key; s.setAttribute('aria-label', label);
      [['', label]].concat(options).forEach(function (o) {
        var n = el('option', '', o[1]); n.value = o[0]; s.appendChild(n);
      });
      s.addEventListener('change', function () { state[key] = s.value; draw(); });
      (place || find).appendChild(s);
      return s;
    }
    var setPick = picker('set', 'All collections', []), genrePick = picker('genre', 'Any genre', []);
    picker('tempo', 'Any tempo', Object.keys(TEMPOS).map(function (k) { return [k, TEMPOS[k] + 'tempo']; }));
    var soundPick = picker('sound', 'Any instrument', []);
    top.appendChild(find);
    var chips = el('div', 'dmz-chips'), moods = [];
    chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Mood');
    function fill(s, names, key) {
      while (s.options.length > 1) s.remove(1);
      names.forEach(function (o) { var n = el('option', '', o); n.value = o; s.appendChild(n); });
      s.hidden = !names.length;
      s.value = state[key];
    }
    // Offers only choices that lead somewhere; runs again once the descriptions have been read.
    function options() {
      var count = {}, sets = [];
      tracks.forEach(function (t) {
        t.tags.forEach(function (g) { count[g] = (count[g] || 0) + 1; });
        t.sets.forEach(function (s) { if (sets.indexOf(s) < 0) sets.push(s); });
      });
      var known = Object.keys(count).sort(function (a, b) { return count[b] - count[a] || (a < b ? -1 : 1); });
      moods = known.filter(function (g) { return GENRES.indexOf(g) < 0 && !TEMPOS[g] && !/^\d+$/.test(g); });
      moods = moods.concat(MOODS.filter(function (m) { return moods.indexOf(m) < 0; }));
      tracks.forEach(function (t) {
        t.genres = GENRES.filter(function (g) { return t.tags.indexOf(g) > -1 || hasTerm(t.about, norm(g).trim()); });
        t.moods = moods.filter(function (m) { return t.tags.indexOf(m) > -1 || hasTerm(t.about, norm(m).trim()); });
      });
      function rank(names, key) {
        var n = {};
        tracks.forEach(function (t) { t[key].forEach(function (g) { n[g] = (n[g] || 0) + 1; }); });
        return names.filter(function (g) { return n[g]; }).sort(function (a, b) { return n[b] - n[a]; });
      }
      fill(setPick, sets, 'set');
      fill(genrePick, rank(GENRES, 'genres'), 'genre');
      fill(soundPick, rank(Object.keys(SOUNDS), 'sounds'), 'sound');
      moods = rank(moods, 'moods').slice(0, 14);
      if (state.mood && moods.indexOf(state.mood) < 0) moods.push(state.mood);
      chips.textContent = '';
      moods.forEach(function (m) {
        var b = el('button', '', m); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { state.mood = state.mood === m ? '' : m; draw(); });
        chips.appendChild(b);
      });
    }
    options();
    top.appendChild(chips);
    if (more) { top.appendChild(more.box); q.placeholder = 'Describe the scene, mood or sound'; }
    box.appendChild(top);

    var bar = el('div', 'dmz-bar'), tally = el('span'), clear = el('button', '', 'Clear filters');
    var mine = el('button'), copy = el('button', '', 'Copy shortlist link');
    tally.setAttribute('role', 'status');
    [clear, mine, copy].forEach(function (b) { b.type = 'button'; });
    clear.addEventListener('click', reset);
    mine.addEventListener('click', function () { state.only = state.only === 'mine' ? '' : 'mine'; draw(); });
    copy.addEventListener('click', function () {
      var url = location.origin + (SHOP ? location.pathname : '/library') + '?shortlist=' + saved().join(',');
      var done = function () { copy.textContent = 'Link copied'; setTimeout(function () { copy.textContent = 'Copy shortlist link'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('Copy this link', url); });
      else prompt('Copy this link', url);
    });
    [tally, clear, copy, mine].forEach(function (n) { bar.appendChild(n); });
    picker('sort', 'Library order', [['title', 'Title A to Z'], ['short', 'Shortest first'], ['cheap', 'Lowest price']], bar);
    box.appendChild(bar);
    var reading = true, missed = 0;
    var ol = el('ol', 'dmz-rows'), none = el('p', 'dmz-none', 'No tracks match. Try fewer filters or a different word.');
    box.appendChild(ol); box.appendChild(none);

    tracks.forEach(function (t) {
      var r = t.row = el('li', 'dmz-row');
      var p = t.btn = el('button', 'dmz-play'); p.type = 'button';
      p.addEventListener('click', function () {
        if (!t.li) { sample(t); return; }
        var w = t.li.closest('.zoogle-music-player');
        if (t.li.classList.contains('current') && w && w.classList.contains('playing')) $('.player .play-button', w).click();
        else t.a.click();
        setTimeout(tick, 60);
      });
      var n = el('div', 'dmz-name'), a = el('a', '', t.title); if (t.href) a.href = t.href; n.appendChild(a); // no link while the track's own page is switched off in Bandzoogle
      if (t.by) n.appendChild(el('small', '', t.by));
      var s = el('button', 'dmz-save'); s.type = 'button'; s.innerHTML = ICON.save; s.appendChild(el('span', '', 'Save'));
      s.addEventListener('click', function () {
        var ids = saved(), i = ids.indexOf(t.id);
        if (i < 0) ids.push(t.id); else ids.splice(i, 1);
        store.set('dmz-saved', JSON.stringify(ids)); draw();
      });
      t.save = s;
      var tags = el('div', 'dmz-tags', t.brief || t.tags.join(', '));
      if (t.rec) t.show = t.rec.summary || t.rec.description || t.show;
      t.note = el('p', 'dmz-desc'); tags.appendChild(t.note);
      var rule = el('div', 'dmz-rule'); t.fill = el('i'); rule.appendChild(t.fill);
      if (t.secs) rule.style.setProperty('--tick', (1500 / t.secs) + '%');
      [p, n, tags, el('div', 'dmz-len', t.len), t.rec || t.lic ? licenseButton(t.rec || t.lic, 'dmz-buy') : buyControl(t), s, rule]
        .forEach(function (c) { r.appendChild(c); });
      if (t.rec) {
        var d = el('button', 'dmz-info', 'Details'); d.type = 'button'; d.setAttribute('aria-expanded', 'false'); d.setAttribute('aria-label', 'Details for ' + t.title);
        d.addEventListener('click', function () { if (!t.facts) r.insertBefore(t.facts = facts(t.rec), rule); else t.facts.hidden = !t.facts.hidden; d.setAttribute('aria-expanded', String(!t.facts.hidden)); });
        n.appendChild(d);
      }
    });

    function match(t, ids, asked) {
      return (SHOP || asked(t)) &&
        (!state.mood || t.moods.indexOf(state.mood) > -1) && (!state.genre || t.genres.indexOf(state.genre) > -1) &&
        (!state.sound || t.sounds.indexOf(state.sound) > -1) && (!state.tempo || t.tempo === state.tempo) && (!state.set || t.sets.indexOf(state.set) > -1) &&
        (state.only !== 'mine' || ids.indexOf(t.id) > -1) && (state.only !== 'shared' || shared.indexOf(t.id) > -1);
    }
    function draw() {
      var ids = saved(), asked = searchFor(state.q);
      var show = tracks.filter(function (t) { return match(t, ids, asked); }), found = null;
      if (SHOP) {
        var pool = show.map(function (t) { return { rec: t.rec || {}, ix: t.ix, t: t }; }), wanted = more ? more.f : {}, code = squash(state.q).replace(/^isrc/, '');
        // Part of an ISRC, with or without dashes, wins over a word search.
        var coded = code.length > 4 && /\d/.test(code) ? pool.filter(function (x) { return x.t.isrc.some(function (c) { return c.indexOf(code) > -1; }); }) : [];
        found = coded.length ? Core.search(coded, '', wanted) : Core.search(pool, state.q, wanted);
        show = found.items.map(function (x) { return x.t; });
      }
      var price = function (t) { return t.price == null ? 1e9 : t.price; };
      show.sort({
        title: function (a, b) { return a.title.localeCompare(b.title); },
        short: function (a, b) { return a.secs - b.secs; },
        cheap: function (a, b) { return price(a) - price(b) || a.n - b.n; }
      }[state.sort] || function (a, b) { return SHOP && state.q ? 0 : a.n - b.n; });
      ol.textContent = '';
      show.forEach(function (t) { excerpt(t.note, t, asked); ol.appendChild(t.row); });
      tracks.forEach(function (t) {
        var kept = ids.indexOf(t.id) > -1;
        t.save.setAttribute('aria-pressed', String(kept));
        t.save.setAttribute('aria-label', (kept ? 'Saved, remove ' : 'Save ') + t.title.trim() + (kept ? ' from' : ' to') + ' shortlist');
        t.save.lastChild.textContent = kept ? 'Saved' : 'Save';
      });
      $$('button', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === state.mood)); });
      none.hidden = !!show.length || reading;
      tally.textContent = (state.only === 'shared' ? 'Shared shortlist: ' : '') + show.length + (show.length === 1 ? ' track' : ' tracks') + (found && found.partial ? ', closest matches' : '') + (reading ? ', still reading descriptions\u2026' : missed ? '. ' + missed + ' descriptions could not be read' : '');
      clear.hidden = !(state.q || state.mood || state.genre || state.tempo || state.sound || state.set || state.only || (more && more.active()));
      mine.textContent = state.only === 'mine' ? 'Show all tracks' : 'My shortlist (' + ids.length + ')';
      copy.hidden = !ids.length;
      tick();
    }
    function reset() {
      ['q', 'mood', 'genre', 'tempo', 'sound', 'set', 'only'].forEach(function (k) { state[k] = ''; });
      q.value = '';
      if (more) more.reset();
      $$('select', find).forEach(function (s) { s.value = ''; });
      draw();
    }
    // Plays Bandzoogle's own preview clip for a recording that has no player on this page.
    function others() { return $$('.zoogle-music-player.playing'); }
    function sample(t) {
      if (!clip) { clip = new Audio(); ['play', 'pause', 'ended', 'timeupdate', 'error'].forEach(function (n) { clip.addEventListener(n, tick); }); cleanup.push(function () { clip.pause(); }); }
      if (clip.dmzId === t.id && !clip.paused) { clip.pause(); return; }
      others().forEach(function (w) { var b = $('.player .play-button', w); if (b) b.click(); });
      if (clip.dmzId !== t.id) { clip.src = '/player/tracks/' + t.id + '.mp3'; clip.dmzId = t.id; }
      clip.dmzFrom = Date.now();
      var go = clip.play(); if (go && go.catch) go.catch(function () { tick(); });
    }
    function tick() {
      // Music started anywhere else on the site takes over from a preview.
      if (clip && !clip.paused && Date.now() - clip.dmzFrom > 1000 && others().length) clip.pause();
      tracks.forEach(function (t) {
        var w = t.li && t.li.closest('.zoogle-music-player');
        if (!t.li) {
          var on = !!clip && clip.dmzId === t.id, run = on && !clip.paused && !clip.ended;
          t.row.classList.toggle('on', on && (run || clip.currentTime > 0));
          if (t.going !== run) { t.going = run; t.btn.innerHTML = run ? ICON.pause : ICON.play; t.btn.setAttribute('aria-label', (run ? 'Pause ' : 'Play preview of ') + t.title.trim()); }
          t.fill.style.width = on && clip.duration ? 100 * clip.currentTime / clip.duration + '%' : '0';
          return;
        }
        var cur = !!w && t.li.classList.contains('current') && (w.classList.contains('playing') || w.dataset.dmzUsed === '1');
        var going = cur && w.classList.contains('playing');
        if (going) w.dataset.dmzUsed = '1';
        t.row.classList.toggle('on', cur);
        if (t.going !== going) {
          t.going = going;
          t.btn.innerHTML = going ? ICON.pause : ICON.play;
          t.btn.setAttribute('aria-label', (going ? 'Pause ' : 'Play ') + t.title.trim());
        }
        if (cur) {
          var pos = $('.player .position', w);
          t.fill.style.width = pos ? pos.style.width : '0';
        }
      });
    }
    // The menu's collection links used to scroll to a section; now they filter the list.
    function fromHash(hash) {
      var target = hash && hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
      var sec = target && sections.filter(function (s) { return s === target || s.contains(target); })[0];
      if (!sec) return false;
      var name = $('.row-title', sec);
      reset();
      state.set = setPick.value = name ? name.textContent.trim() : '';
      draw();
      box.scrollIntoView();
      return true;
    }

    q.addEventListener('input', function () { state.q = q.value; draw(); });
    on(document, 'keydown', function (e) {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); q.focus(); }
    });
    on(document, 'click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || box.contains(a)) return;
      var u = new URL(a.href, location.href);
      if (u.pathname === location.pathname && fromHash(u.hash)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    var timer = setInterval(tick, 400);
    cleanup.push(function () { clearInterval(timer); box.remove(); });

    wrap.insertBefore(box, wrap.firstChild);
    sections.forEach(function (s) { s.classList.add('dmz-src'); });
    cleanup.push(function () { sections.forEach(function (s) { s.classList.remove('dmz-src'); }); });
    draw();
    fromHash(location.hash);
    // Recordings with a full catalogue record already have better details than their page.
    loadInfo(tracks.filter(function (t) { return !t.rec; }), function (t, info) {
      if (!t.sets.length && info.album) t.sets.push(info.album);
      describe(t, info);
      if (t.lic) { t.lic.album = info.album; t.lic.isrc = (t.isrc[0] || '').toUpperCase(); }
      if (SHOP) indexTrack(t);
      if (state.q) draw();
    }, function (failed) { reading = false; missed = failed; options(); draw(); });
  }

  function safely(fn) { try { fn(); } catch (e) { if (window.console) console.warn('Dmezures redesign skipped a step:', e); } }
  function undo() { cleanup.splice(0).forEach(safely); $$('#dmz-top,#dmz-main,#dmz-foot,.dmz-dialog').forEach(function (n) { n.remove(); }); }
  function start() { dress(); if (!document.body) return; safely(shell); safely(player); safely(booking); safely(crate); safely(heldBack); if (SHOP) { safely(membership); safely(retired); safely(trackPage); safely(oldOffers); safely(payStep); safely(productPage); } }

  dress();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // Bandzoogle swaps pages without a full reload so music keeps playing.
  document.addEventListener('turbo:before-cache', undo);
  document.addEventListener('turbo:before-render', undo);
  document.addEventListener('turbo:render', start);
  document.addEventListener('turbo:load', start);
})();
