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

  var CSS = "html.dmz{--bg:#0b0b0c;--panel:#151516;--border:#31302d;--text:#f7f4ed;--muted:#bdbab3;--gold:#e5bd7f;--gold2:#bb9055;--max:1320px;--pad:clamp(22px,5.3vw,90px)}.dz{&,& *{box-sizing:border-box}&{background:var(--bg);color:var(--text);margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55}button,input,select,textarea{font:inherit}button,a,input,select,textarea{-webkit-tap-highlight-color:transparent}a{color:inherit;text-decoration:none}:is(a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible){outline:3px solid var(--gold);outline-offset:4px}button{cursor:pointer}img{max-width:100%;display:block}p{color:var(--muted);margin:0 0 1.15rem}h1,h2,h3,h4{letter-spacing:-.045em;margin:0;line-height:1.03}h1{font-size:clamp(3.4rem,7.5vw,8.1rem);font-weight:800}h2{margin-bottom:20px;font-size:clamp(2.4rem,4.7vw,5rem);font-weight:760}h3{font-size:clamp(1.4rem,2.15vw,2rem);line-height:1.12}h4{letter-spacing:0;font-size:1rem}em{color:var(--gold);font-style:normal}.eyebrow{color:var(--gold);text-transform:uppercase;letter-spacing:.17em;margin:0 0 18px;font-size:.75rem;font-weight:700}.micro{letter-spacing:.02em;color:#a8a5a0;font-size:.82rem}.muted{color:var(--muted)}.btn{text-align:center;background:var(--gold);color:#13110f;letter-spacing:-.012em;border:1px solid var(--gold);white-space:nowrap;border-radius:3px;justify-content:center;align-items:center;min-height:51px;padding:15px 25px;font-weight:800;line-height:1.25;transition:background .2s,color .2s,transform .2s;display:inline-flex}.btn:hover{color:#111;background:#f7d69e;transform:translateY(-2px)}.btn:disabled{opacity:.6;cursor:wait}.btn-outline{color:var(--text);background:0 0;border-color:#8b8276}.btn-outline:hover{background:var(--text);border-color:var(--text);color:#111}.actions{flex-wrap:wrap;align-items:center;gap:12px;display:flex}.textlink{border-bottom:1px solid var(--gold2);color:var(--gold);padding-bottom:4px;font-weight:700;line-height:1.35;display:inline-block}.textlink:hover{color:#fff;border-color:#fff}.site-header{z-index:20;height:84px;padding:0 var(--pad);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);background:#0c0c0def;border-bottom:1px solid #292724;justify-content:space-between;align-items:center;gap:22px;display:flex;position:sticky;top:0}.wordmark{letter-spacing:-.09em;white-space:nowrap;flex-direction:column;font-size:1.75rem;font-weight:900;line-height:1.05;display:inline-flex}.logo-z{color:var(--gold);font-style:italic}.dot{color:var(--gold)}.wordmark small{letter-spacing:.12em;color:#b8b4ae;margin-top:6px;font-size:.48rem;font-weight:600}.nav{white-space:nowrap;align-items:center;gap:clamp(12px,1.65vw,29px);font-size:.88rem;font-weight:600;display:flex}.nav a:not(.btn):hover{color:var(--gold)}.nav-book{min-height:42px;padding:12px 18px}.mobile-menu{color:var(--text);background:0 0;border:1px solid #645c52;border-radius:3px;padding:8px 14px;display:none}.hero{isolation:isolate;min-height:650px;padding:105px var(--pad) 77px;align-items:center;display:flex;position:relative;overflow:hidden}.hero-photo{z-index:-1;background:linear-gradient(90deg,#0a0a0bf2 0%,#0a0a0bcb 27%,#0a0a0b55 64%,#0a0a0b20 100%),linear-gradient(#0000 68%,#0b0b0c 100%),url(__BASE__images/hero.jpg) 100%/cover no-repeat;position:absolute;inset:0}.hero-content{max-width:820px}.location{align-items:center;gap:10px;display:flex}.location span{background:var(--gold);border-radius:50%;width:7px;height:7px;box-shadow:0 0 10px #e5bd7f70}.hero h1{letter-spacing:-.077em;margin:28px 0 25px}.hero h1 em{font-weight:750}.hero-desc{color:#ddd8cd;max-width:580px;margin-bottom:32px;font-size:clamp(1.05rem,1.6vw,1.28rem)}.hero .micro{color:#d0ccc4;margin:32px 0 0;font-weight:500}.hero .micro b{color:var(--gold);padding:0 7px}.hero-side{right:var(--pad);letter-spacing:.23em;color:#ddd;align-items:center;gap:12px;font-size:.67rem;display:flex;position:absolute;bottom:42px}.hero-side span{background:var(--gold);width:40px;height:1px}.brand-strip{background:var(--gold);color:#1b1711;letter-spacing:.12em;text-align:center;flex-wrap:wrap;justify-content:center;align-items:center;gap:clamp(12px,3vw,48px);padding:15px 20px;font-size:clamp(.62rem,1vw,.84rem);font-weight:900;display:flex}.brand-strip i{background:#221c13;width:5px;height:5px;transform:rotate(45deg)}.section{max-width:var(--max);padding:clamp(66px,7.5vw,125px) var(--pad);margin:0 auto}.promise{border-bottom:1px solid var(--border);grid-template-columns:1fr 1fr;align-items:center;gap:8vw;display:grid}.promise h2{margin:0;font-size:clamp(3rem,5.5vw,6.5rem)}.big-copy{color:var(--text);letter-spacing:-.045em;font-size:clamp(1.35rem,2.3vw,2.1rem);font-weight:600;line-height:1.22}.section-head{justify-content:space-between;align-items:end;gap:40px;margin-bottom:30px;display:flex}.section-head h2{margin-bottom:0}.section-head>p{max-width:360px;margin:0 0 5px;font-size:1.08rem}.event-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;display:grid}.event-card{isolation:isolate;background:#282421;border:1px solid #45403a;border-radius:4px;align-items:end;min-height:355px;display:flex;position:relative;overflow:hidden}.event-image{z-index:-2;background-position:50%;background-size:cover;transition:transform .5s;position:absolute;inset:0}.wedding{background-image:url(__BASE__images/wedding.jpg)}.family{background-image:url(__BASE__images/family.jpg)}.church{background-image:url(__BASE__images/church.jpg)}.private{background-image:url(__BASE__images/private.jpg)}.event-card:after{content:\"\";z-index:-1;background:linear-gradient(#0000 24%,#090909c9 75%,#090909f5 98%);position:absolute;inset:0}.event-card:hover .event-image{transform:scale(1.045)}.event-card-copy{max-width:100%;padding:22px 20px}.event-card-copy h3{margin-bottom:7px;font-size:1.5rem;line-height:1.05}.event-card-copy p{color:#e2dcd3;margin-bottom:17px;font-size:.9rem}.event-card-copy .textlink{font-size:.88rem}.section-tail{justify-content:space-between;align-items:center;gap:20px;margin-top:20px;display:flex}.section-tail p{margin:0}.difference{grid-template-columns:1.05fr 1fr;align-items:stretch;gap:6vw;padding-top:0;display:grid}.studio-photo{background:linear-gradient(#0000 35%,#101011dc),url(__BASE__images/hero.jpg) 78%/cover no-repeat;border:1px solid #3e3932;border-radius:4px;align-items:end;min-height:420px;padding:30px;display:flex;position:relative}.studio-photo span{color:#ddd0b9;font-size:1.15rem;font-weight:600;line-height:1.25}.difference-copy{padding:25px 0}.difference-copy>p:not(.eyebrow){font-size:1.04rem}.principle{border-top:1px solid var(--border);gap:18px;margin-top:17px;padding-top:17px;display:flex}.principle>b{color:var(--gold);font-size:.9rem}.principle h3{letter-spacing:-.025em;margin-bottom:6px;font-size:1.2rem}.principle p{margin:0;font-size:.94rem}.music-section{border-top:1px solid var(--border)}.music-explorer{grid-template-columns:1fr 1fr;gap:28px;margin:24px 0;display:grid}.music-list{flex-direction:column;gap:10px;display:flex}.album-select{border:1px solid var(--border);color:var(--text);text-align:left;background:#131313;border-radius:5px;align-items:center;gap:16px;width:100%;min-height:110px;padding:15px;display:flex}.album-select:hover,.album-select.selected{border-color:var(--gold);background:#1e1b17}.album-select strong{font-size:1.16rem;line-height:1.3;display:block}.album-select small{color:var(--gold);margin-bottom:4px;font-size:.78rem;display:block}.album-desc{color:var(--muted);margin-top:5px;font-size:.88rem;line-height:1.3;display:block}.art{color:#f1d7ac;letter-spacing:-.15em;background:radial-gradient(circle at 23% 25%,#d99250,#291211 65%,#0f0907);border-radius:3px;flex:0 0 75px;place-items:center;width:75px;height:75px;font-size:1.1rem;font-weight:900;display:grid;position:relative;overflow:hidden}.art:before{content:\"\";border:1px solid #e5bd7f88;border-radius:50%;width:60px;height:60px;position:absolute}.art.lounge{background:radial-gradient(circle at 15% 0,#708072,#253e38 58%,#080f12)}.art.drastik{background:radial-gradient(circle at 25% 15%,#5d79a7,#282b45 55%,#090910)}.art>span{z-index:1}.play-circle{width:34px;height:34px;color:var(--gold);border:1px solid #706653;border-radius:50%;flex:0 0 34px;place-items:center;margin-left:auto;font-size:.72rem;display:grid}.embed-panel{border:1px solid var(--border);background:#141414;border-radius:5px;padding:22px}.embed-panel h3{margin-bottom:16px}.embed-panel .eyebrow{margin-bottom:8px}.embed-panel iframe{background:#1e1e1e;margin-bottom:12px;display:block}.creative{border-top:1px solid var(--border)}.service-grid{grid-template-columns:repeat(3,1fr);gap:14px;display:grid}.service-card{border:1px solid var(--border);background:#121212;border-radius:4px;flex-direction:column;align-items:start;min-height:260px;padding:30px;display:flex}.service-card h3{margin:24px 0 12px}.service-card p{flex:1}.service-icon{align-items:center;gap:5px;height:36px;display:flex}.service-icon i{background:var(--gold);border-radius:3px;width:4px;height:24px}.service-icon i:nth-child(2),.service-icon i:nth-child(4){height:36px}.service-icon i:nth-child(3){height:14px}.icon-1 i{height:28px;transform:rotate(30deg)}.icon-2 i{height:22px;transform:rotate(-30deg)}.founder{grid-template-columns:.8fr 1fr;align-items:center;gap:7vw;padding-top:0;display:grid}.founder-art{text-align:center;background:radial-gradient(at 0 0,#514333,#171410 45%,#111 75%);border:1px solid #4a4033;border-radius:4px;flex-direction:column;justify-content:center;align-items:center;gap:12px;min-height:340px;display:flex;position:relative;overflow:hidden}.founder-art:before{content:\"\";border:1px solid #9f805e45;border-radius:50%;width:280px;height:280px;position:absolute;transform:rotate(-30deg);box-shadow:0 0 0 22px #9f805e10,0 0 0 44px #9f805e0b}.founder-monogram{letter-spacing:-.13em;color:#e5bd7f;z-index:1;font-size:clamp(4rem,9vw,9rem);font-weight:900;line-height:1}.founder-monogram span{color:#f5f0e7}.founder-art>span:last-child{letter-spacing:.18em;color:#e5d6bf;z-index:1;font-size:.68rem}.cta{padding:64px var(--pad);background:var(--gold);color:#16110e;justify-content:space-between;align-items:center;gap:40px;display:flex}.cta h2{max-width:850px;margin-bottom:12px;font-size:clamp(2rem,4vw,4.2rem)}.cta p{color:#302a20;margin-bottom:0}.cta .eyebrow{color:#513b21;margin-bottom:10px}.cta .btn{color:#fff;background:#121212;border-color:#121212;min-width:180px}.cta .btn:hover{background:#2f271a}footer{max-width:var(--max);padding:60px var(--pad) 20px;margin:auto}.footer-main{grid-template-columns:1.45fr .8fr .9fr 1fr;gap:28px;display:grid}.footer-main h4{margin-bottom:18px}.footer-main a:not(.wordmark):not(.btn){color:var(--muted);margin:0 0 10px;font-size:.94rem;display:block}.footer-main a:hover{color:var(--gold)}.footer-main p{margin-top:14px;font-size:.94rem}.footer-bottom{border-top:1px solid var(--border);color:var(--muted);justify-content:space-between;gap:14px;margin-top:40px;padding-top:18px;font-size:.8rem;display:flex}.sub-hero{isolation:isolate;min-height:520px;padding:90px var(--pad);border-bottom:1px solid var(--border);background:radial-gradient(at 90% 30%,#63452766,#0000 65%),#141311;align-items:center;display:flex;position:relative}.sub-hero>div:last-child{max-width:850px}.sub-hero h1{letter-spacing:-.07em;margin-bottom:20px;font-size:clamp(3.3rem,7.2vw,7rem)}.sub-hero h1 span{color:var(--gold)}.sub-hero h2{letter-spacing:-.035em;max-width:700px;font-size:clamp(1.7rem,3vw,3rem)}.sub-hero p:not(.eyebrow){color:#ddd5c8;max-width:570px;margin-bottom:27px;font-size:1.15rem}.sub-hero.dj,.sub-hero.production,.sub-hero.music{background:linear-gradient(90deg,#0b0b0cf1,#0b0b0caa 50%,#0b0b0c33),url(__BASE__images/hero.jpg) 100%/cover no-repeat}.event-detail:after{content:\"\";z-index:-1;background:linear-gradient(90deg,#090909f7,#090909c2 40%,#09090945 100%);position:absolute;inset:0}.event-detail .detail-bg{filter:saturate(.85)}.detail-content{border-bottom:1px solid var(--border);grid-template-columns:1fr 1fr;align-items:center;gap:7vw;display:grid}.detail-list{margin:0;padding:0;list-style:none}.detail-list li{border-bottom:1px solid var(--border);padding:20px 15px 20px 26px;font-size:1.1rem;position:relative}.detail-list li:before{content:\"\";background:var(--gold);width:7px;height:7px;position:absolute;top:29px;left:0;transform:rotate(45deg)}.genre-tags{flex-wrap:wrap;gap:10px;display:flex}.genre-tags span{color:var(--gold);border:1px solid #5d5143;border-radius:3px;padding:9px 14px}.about-hero{padding-top:85px}.about-hero h1{font-size:clamp(3rem,5vw,5.8rem)}.acronym{grid-template-columns:1fr 1fr;gap:12px;font-size:1.5rem;display:grid}.acronym b{color:var(--gold);font-size:1.8rem}.booking-layout{grid-template-columns:.8fr 1.15fr;align-items:start;gap:6vw;max-width:1400px;padding-top:70px;display:grid}.booking-intro{position:sticky;top:120px}.booking-intro h1{margin-bottom:20px;font-size:clamp(3rem,5.8vw,6rem)}.booking-intro>p:not(.eyebrow){font-size:1.05rem}.booking-notice{border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin:28px 0;padding:24px 0}.booking-notice h3{margin-bottom:12px;font-size:1.25rem}.booking-notice p{margin-bottom:0}.form-panel{border:1px solid var(--border);background:#151515;border-radius:5px;padding:clamp(20px,3.7vw,42px)}.form-panel h2{margin-bottom:12px;font-size:clamp(1.75rem,3vw,2.7rem)}.form-grid{grid-template-columns:1fr 1fr;gap:17px 14px;margin-top:24px;display:grid}.form-grid label{color:#eee;font-size:.9rem;font-weight:600;line-height:1.4;display:block}.form-grid label span{color:var(--gold)}.form-grid input,.form-grid select,.form-grid textarea{width:100%;min-width:0;color:var(--text);--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;background:#0e0e0f;border:1px solid #4e4a43;border-radius:3px;margin-top:7px;padding:12px;font-size:1rem;font-weight:400;display:block}.form-grid textarea{resize:vertical}.form-grid .full{grid-column:1/-1}.honey{display:none!important}.form-note{margin-top:18px;margin-bottom:15px;font-size:.83rem;line-height:1.55}.form-note a{color:var(--gold);text-decoration:underline}.form-submit{width:100%}.form-error{color:#ffb8a5;font-size:.9rem}.success-box{background:#1c1e18;border:1px solid #867d45;border-radius:4px;margin-top:25px;padding:22px}.success-mark{color:var(--gold);font-size:2rem}.success-box h2{margin:12px 0;font-size:2rem}.simple-page{max-width:950px;margin:auto;padding:90px 24px}.simple-page h1{margin:25px 0;font-size:clamp(2rem,5vw,4rem)}.simple-page a{color:var(--gold)}.simple-page .btn{color:#111}.inquiry-card,.notice{background:#161616;border:1px solid #393939;margin:20px 0;padding:25px}.inquiry-card h2{font-size:1.5rem}.inquiry-card dl div{grid-template-columns:150px 1fr;gap:15px;margin:8px 0;display:grid}.inquiry-card dt{color:var(--gold)}.inquiry-card dd{white-space:pre-wrap;overflow-wrap:anywhere;margin:0}@media (min-width:1500px){.hero{min-height:750px}.section{padding-inline:0}.brand-strip{min-height:56px}}@media (max-width:1120px){.site-header{height:72px}.nav{gap:14px;font-size:.8rem}.wordmark{font-size:1.5rem}.nav-book{padding:9px 12px}.hero{min-height:600px}.event-grid{grid-template-columns:repeat(2,1fr)}.event-card{min-height:330px}.footer-main{grid-template-columns:1.3fr 1fr 1fr}.footer-main>div:last-child{grid-column:1/-1}.section{padding-inline:var(--pad)}}@media (max-width:900px){.mobile-menu{display:block}.nav{padding:18px var(--pad) 24px;background:#111;border-bottom:1px solid #444;flex-direction:column;align-items:stretch;gap:0;font-size:1rem;display:none;position:absolute;top:71px;left:0;right:0}.nav.open{display:flex}.nav a:not(.btn){border-bottom:1px solid #333;padding:14px 0}.nav-book{margin-top:15px}.hero{min-height:630px}.hero-photo{background-position:65%}.hero-side{display:none}.section-head{display:block}.section-head>p{max-width:580px;margin-top:20px}.music-explorer,.founder,.difference,.detail-content,.booking-layout{grid-template-columns:1fr;gap:30px}.booking-intro{position:static}.promise{grid-template-columns:1fr;gap:25px}.service-grid{grid-template-columns:1fr}.service-card{min-height:unset}.difference-copy{padding:0}.founder-art{min-height:300px}.cta{flex-direction:column;align-items:start}.footer-main{grid-template-columns:1fr 1fr}.footer-main>div:first-child{grid-column:1/-1}.footer-main>div:last-child{grid-column:auto}.sub-hero{min-height:450px}.studio-photo{min-height:330px}}@media (max-width:560px){.hero{min-height:620px;padding-top:80px;padding-bottom:70px}.hero h1{font-size:clamp(3.3rem,13vw,4.65rem)}.hero-photo{background:linear-gradient(90deg,#0b0b0ccf 0%,#0b0b0caa 45%,#0b0b0c55 100%),linear-gradient(#0000 50%,#0b0b0c),url(__BASE__images/hero.jpg) 68%/cover}.hero .actions .btn{width:100%;max-width:355px}.hero .micro{line-height:1.8}.eyebrow{letter-spacing:.11em;font-size:.69rem}.brand-strip{gap:10px;font-size:.62rem}.brand-strip i{width:3px;height:3px}.section{padding-block:55px}.section.promise{padding-block:60px}.event-grid{grid-template-columns:1fr}.event-card{min-height:320px}.section-tail{flex-direction:column;align-items:start}.section-tail .btn{width:100%}.difference,.founder{padding-top:0}.footer-main{grid-template-columns:1fr 1fr;gap:24px}.footer-main>div:first-child,.footer-main>div:last-child{grid-column:1/-1}.footer-bottom{flex-direction:column}.form-grid{grid-template-columns:1fr}.form-panel{padding:22px 16px}.sub-hero{padding-block:70px}.sub-hero h1{font-size:3.7rem}.album-select{gap:10px;padding:11px}.art{flex-basis:60px;width:60px;height:60px}.play-circle{flex-basis:28px;width:28px;height:28px}.album-select strong{font-size:1.05rem}.album-desc{font-size:.8rem}.embed-panel{padding:16px}.book-intro h1{font-size:3.8rem}.cta .btn{width:100%}}@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}}\nhtml.dmz{--sea:#0b0b0c;--deep:#111;--rise:#1e1b17;--line:#31302d;--paper:#f7f4ed;--mute:#bdbab3;--ember:#e5bd7f;--ink:#13110f;--glint:#f7d69e;--read:Arial,Helvetica,sans-serif;height:auto!important}\nhtml.dmz body{height:auto!important;min-height:100%;background:#0b0b0c!important;margin:0!important}\nhtml.dmz .usersite-container-wrap,html.dmz #usersite-container-inner-wrap,html.dmz #usersite-container,html.dmz #container{background:#0b0b0c!important;height:auto!important;min-height:0!important}\nhtml.dmz #container{padding:0!important}\nhtml.dmz :is(#page-header,#site-wide-footer,#page-footer,#site-terms){display:none!important}\nhtml.dmz nav#main-nav.mobile{display:none!important}\n#dmz-top{position:sticky;top:0;z-index:900}\n#dmz-foot{padding-bottom:64px}\n.dz :is(h1,h2,h3,h4,p,a,button,li,label,strong,small,span){text-transform:none;text-shadow:none}\n.dz :is(h1,h2,h3,h4){color:var(--text);font-family:Arial,Helvetica,sans-serif;padding:0}\n.dz .cta h2{color:#16110e}\n.dz .site-header .nav a{position:relative}\n.dz .has-sub{position:relative}\n.dz .sub{display:none}\n@media(min-width:901px){\n.dz .has-sub:is(:hover,:focus-within) .sub{display:block;position:absolute;left:-18px;top:100%;min-width:230px;background:#111;border:1px solid #31302d;border-radius:4px;padding:8px 0;box-shadow:0 18px 40px #000a}\n.dz .has-sub>a{display:block;padding:14px 0}\n.dz .sub a{display:block;padding:11px 18px}}\n@media(max-width:900px){.dz .sub{display:block;padding-left:18px}.dz .sub a{color:var(--muted);display:block}\n.dz .nav{max-height:calc(100dvh - 130px);overflow:auto}.dz .has-sub>a{display:block}.dz .mobile-menu{min-height:44px}}\n.dz .footer-legal{color:#8f8b84;font-size:.78rem;margin:14px 0 0}\n.dz .footer-main a{min-height:0}\n.dz .bz-list{color-scheme:dark;list-style:none;margin:0 0 16px;padding:0;max-height:450px;overflow:auto;border:1px solid var(--border);border-radius:5px}\n.dz .bz-list button{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:14px;align-items:center;width:100%;min-height:54px;padding:8px 14px;background:none;border:0;border-bottom:1px solid var(--border);color:var(--text);text-align:left;font-size:1rem}\n.dz .bz-list button:hover,.dz .bz-list button.on{background:#1e1b17}\n.dz .bz-list .play-circle{margin:0}\n.dz .bz-list button.on .play-circle{background:var(--gold);color:#13110f}\n.dz .bz-list small{color:var(--muted);font-size:.86rem;font-variant-numeric:tabular-nums}\n.dz .embed-panel .actions{justify-content:space-between}\n.dz .play-circle svg,.dz .bz-list svg{width:12px;height:12px;fill:currentColor}\n.dz .form-grid .field{margin:0}\n.dz .form-grid .field__label{color:#eee;font-size:.9rem;font-weight:600;line-height:1.4;display:block;margin:0}\n.dz .form-grid :is(.control,.field__control){display:block;margin:0;padding:0;border:0;background:none}\n.dz .form-grid :is(input,select,textarea){height:auto;min-height:47px;box-shadow:none;font-family:inherit}\n.dz .form-grid .g-recaptcha{grid-column:1/-1}\nhtml.dmz #content-wrap{font-family:var(--read)}\nhtml.dmz.dz-native #page-content-wrap{padding-bottom:40px}\nhtml.dmz.dz-own:not(.dz-home) #page-content-wrap{display:none!important}\nhtml.dmz.dz-home #page-content-wrap moda-section:not(.dmz-keep){display:none!important}\nhtml.dmz moda-section{background-color:#0b0b0c!important;border-top:1px solid #1d1c1b}\nhtml.dmz moda-section media-background{opacity:.12}\nhtml.dmz #page-content-wrap .site-wrap{max-width:1320px!important;padding-left:clamp(22px,5.3vw,90px)!important;padding-right:clamp(22px,5.3vw,90px)!important;box-sizing:border-box}\nhtml.dmz #page-content-wrap :is(p,li,label,input,textarea,select,td,a,h1,h2,h3,h4,.title){font-family:var(--read)!important}\nhtml.dmz #page-content-wrap :is(h1,h2,h3,.heading-primary,.heading-secondary,.heading-blog,.heading-blog a,.row-title,.subtitle){color:var(--paper)!important;font-weight:760!important;letter-spacing:-.045em!important;line-height:1.08!important;text-transform:none!important}\nhtml.dmz #page-content-wrap p{color:var(--mute)}\nhtml.dmz #page-content-wrap .mailing_list_feature h3{font-size:clamp(1.6rem,3vw,2.7rem)!important;margin:0 0 10px!important}\nhtml.dmz #usersite-container #content .button:not(.button-circle,.button-tertiary,.button-nav,.-icon-only){background:var(--ember)!important;border:1px solid var(--ember)!important;color:var(--ink)!important;border-radius:3px!important;font-family:var(--read)!important;font-weight:800!important;letter-spacing:-.012em!important;text-transform:none!important}\nhtml.dmz #usersite-container #content .button:not(.button-circle,.button-tertiary,.button-nav,.-icon-only):hover{background:var(--glint)!important}\nhtml.dmz :is(.button-circle,.button-nav){background:var(--ember)!important;color:var(--ink)!important}\nhtml.dmz .tier-card{background:#121212!important;border:1px solid var(--line);border-radius:4px}\nhtml.dmz #page-content-wrap :is(input[type=text],input[type=email],textarea){background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px!important}\nhtml.dmz .display-album .track-list-item{border-color:var(--line)!important}\nhtml.dmz .display-album .track-list-item.current{background:var(--rise)!important}\nhtml.dmz .music-player .progress{background:var(--line)!important}\nhtml.dmz .music-player .position{background:var(--ember)!important}\nhtml.dmz #page-content-wrap .heading-album{font-size:2rem!important;margin:0 0 6px!important}\n@media(min-width:900px){\nhtml.dmz .display-album .album{display:grid;grid-template-columns:minmax(280px,38%) minmax(0,1fr);gap:56px;align-items:start}\nhtml.dmz .display-album .album>.album-details{position:sticky;top:110px;width:auto!important;display:block!important;margin:0!important}\nhtml.dmz .display-album .album-details>aside{width:100%!important;max-width:none!important;float:none!important;margin:0 0 24px!important;padding:0!important}\nhtml.dmz .display-album .album-details .image-area,html.dmz .display-album .album-details .image-area :is(a,img){width:100%!important;max-width:none!important;height:auto!important;display:block}\nhtml.dmz .display-album .album-info{width:100%!important;float:none!important;margin:0!important;padding:0!important}}\nhtml.dmz .display-swmp{background:#0c0c0df7!important;border-top:1px solid #292724}\nhtml.dmz .display-swmp .player{background:transparent!important}\nhtml.dmz .display-swmp .player-title .title{font-family:var(--read)!important;font-weight:700!important;letter-spacing:-.02em!important;text-transform:none!important}\nhtml.dmz .display-swmp .progress{border-radius:0!important}\nhtml.dmz .dmz-src{height:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;overflow:hidden!important;visibility:hidden!important}\n#dmz-crate{font-family:var(--read);color:var(--paper);text-align:left}\n#dmz-crate *{box-sizing:border-box}\n#dmz-crate button,#dmz-crate select,#dmz-crate input{font-family:var(--read)}\n.dmz-top{background:var(--ember);color:var(--ink);padding:40px max(4vw,18px) 28px}\n.dmz-top h2{font:800 clamp(32px,5.4vw,60px)/1 var(--wide)!important;font-stretch:128%;letter-spacing:-.025em;margin:0 0 22px;color:var(--ink)!important;text-transform:none!important}\n.dmz-find{display:flex;flex-wrap:wrap;gap:10px}\n.dmz-q{flex:1 1 300px;min-width:0;height:54px!important;border:0!important;border-radius:4px;background:var(--paper)!important;color:var(--ink)!important;padding:0 18px!important;font-size:18px!important;margin:0!important}\n.dmz-q::placeholder{color:#6d5a4b;opacity:1}\n.dmz-find select{height:54px;border:2px solid var(--ink)!important;border-radius:4px;background:transparent!important;color:var(--ink)!important;padding:0 12px;font-size:16px;font-weight:600;width:auto;max-width:100%;margin:0;appearance:auto}\n.dmz-find select option{background:var(--paper);color:var(--ink)}\n.dmz-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}\n.dmz-chips button{min-height:44px;padding:0 15px;border:0;border-radius:4px;background:#ffb27f;color:var(--ink);font-size:16px;font-weight:550;cursor:pointer}\n.dmz-chips button:hover{background:var(--paper)}\n.dmz-chips button[aria-pressed=true]{background:var(--ink);color:var(--paper)}\n.dmz-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;padding:16px max(4vw,18px);border-bottom:1px solid var(--line)}\n.dmz-bar span{margin-right:auto;font-size:16px;color:var(--mute)}\n.dmz-bar button{min-height:44px;background:none;border:0;color:var(--paper);font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--ember);cursor:pointer;padding:0 2px}\n.dmz-rows{list-style:none;margin:0;padding:0 0 32px}\n.dmz-row{position:relative;display:grid;grid-template-columns:48px minmax(0,1.5fr) minmax(0,1fr) 52px 128px 44px;gap:18px;align-items:center;margin:0;padding:11px max(4vw,18px);border-bottom:1px solid var(--line)}\n.dmz-row:hover{background:#0f292e}\n.dmz-row.on{background:var(--rise)}\n.dmz-play{width:48px;height:48px;border-radius:50%;border:0;background:var(--rise);color:var(--paper);cursor:pointer;display:grid;place-items:center;padding:0}\n.dmz-row:hover .dmz-play,.dmz-row.on .dmz-play{background:var(--ember);color:var(--ink)}\n.dmz-play svg{width:20px;height:20px;fill:currentColor}\n.dmz-name{min-width:0;font-size:18px;font-weight:650;line-height:1.25;overflow-wrap:anywhere}\n.dmz-name a{color:var(--paper)!important;text-decoration:none}\n.dmz-name a:hover{text-decoration:underline}\n.dmz-name small{display:block;font-size:15px;font-weight:400;color:var(--mute);margin-top:2px}\n.dmz-tags{font-size:15px;line-height:1.4;color:var(--glint)}\nhtml.dmz #dmz-crate .dmz-desc{margin:3px 0 0!important;padding:0!important;font-size:14px!important;line-height:1.4!important;color:var(--mute)!important;overflow-wrap:break-word}\n.dmz-desc mark{background:none;color:var(--paper);font-weight:650;text-decoration:underline;text-decoration-color:var(--ember);text-underline-offset:3px}\n.dmz-len{font-size:15px;color:var(--mute);font-variant-numeric:tabular-nums;text-align:right}\n.dmz-buy{min-height:44px;width:100%;border-radius:4px;border:0;background:var(--paper);color:var(--ink);font-size:16px;font-weight:650;cursor:pointer;padding:0 8px;text-align:center;line-height:1.1;display:grid;place-items:center;text-decoration:none!important}\n.dmz-buy:hover{background:var(--ember)}\n.dmz-buy s{font-weight:400;font-size:13px;opacity:.75}\n.dmz-buy.ask{background:none;box-shadow:inset 0 0 0 1px var(--line);color:var(--paper)!important}\n.dmz-buy.ask:hover{box-shadow:inset 0 0 0 2px var(--ember)}\n.dmz-buy.got{background:var(--glint)}\n.dmz-save{width:44px;min-height:48px;border:0;background:none;color:var(--mute);cursor:pointer;padding:0;display:grid;justify-items:center;align-content:center;gap:3px}\n.dmz-save svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;display:block}\n.dmz-save span{font-size:13px;line-height:1.1;font-weight:600}\n.dmz-save[aria-pressed=true]{color:var(--ember)}\n.dmz-save[aria-pressed=true] svg{fill:currentColor}\n.dmz-rule{position:absolute;left:0;right:0;bottom:0;height:7px;display:none;background:repeating-linear-gradient(90deg,var(--mute) 0 1px,transparent 1px var(--tick,5%))}\n.dmz-row.on .dmz-rule{display:block}\n.dmz-rule i{display:block;height:100%;width:0;background:var(--ember);opacity:.9}\n.dmz-none{padding:48px max(4vw,18px);font-size:18px;color:var(--mute)}\n@media(max-width:760px){\n.dmz-top{padding-top:28px}\n.dmz-find select{flex:1 1 40%}\n.dmz-chips{flex-wrap:nowrap;overflow-x:auto;margin-right:calc(-1*max(4vw,18px));padding-bottom:4px}\n.dmz-chips button{flex:none}\n.dmz-row{grid-template-columns:48px minmax(0,1fr) 96px 44px;gap:4px 12px}\n.dmz-tags{grid-column:2;grid-row:2;font-size:14px}\n.dmz-len{display:none}\n.dmz-play,.dmz-buy,.dmz-save{grid-row:1/3}\n.dmz-buy{grid-column:3}.dmz-save{grid-column:4}\n}\nhtml.dmz .dmz-chips button{color:var(--ink)!important;margin:0!important}\nhtml.dmz .dmz-chips button[aria-pressed=true]{color:var(--paper)!important}\nhtml.dmz .dmz-bar button{color:var(--paper)!important}\nhtml.dmz .dmz-bar select{height:44px;border:1px solid var(--line)!important;border-radius:4px;background:var(--sea)!important;color:var(--paper)!important;font-size:16px;padding:0 10px;margin:0;width:auto}\nhtml.dmz button.dmz-buy{color:var(--ink)!important}\nhtml.dmz .dmz-save{color:var(--mute)!important}html.dmz .dmz-save[aria-pressed=true]{color:var(--ember)!important}\nhtml.dmz #dmz-crate [hidden]{display:none!important}\nhtml.dmz #dmz-crate ol.dmz-rows{padding:0 0 32px!important;margin:0!important;list-style:none!important}\nhtml.dmz #dmz-crate li.dmz-row{margin:0!important;padding:11px max(4vw,18px)!important;list-style:none!important}\nhtml.dmz #dmz-crate li.dmz-row::before{content:none!important}\nhtml.dmz #dmz-crate .dmz-name{overflow-wrap:break-word}\n@media(max-width:760px){\nhtml.dmz #dmz-crate li.dmz-row{grid-template-columns:44px minmax(0,1fr) 76px 32px;gap:2px 12px;padding:12px 10px 12px 18px!important}\n.dmz-play{width:44px;height:44px}.dmz-name{font-size:17px}.dmz-buy{font-size:15px}\n.dmz-save{width:44px;margin-left:-6px}\nhtml.dmz .dmz-bar span{flex:1 0 100%}}\nhtml.dmz .dmz-top{background:#0b0b0c!important;max-width:1320px;margin:0 auto;padding:clamp(40px,5vw,72px) clamp(22px,5.3vw,90px) 26px!important}\nhtml.dmz .dmz-top h2{color:var(--paper)!important;font:760 clamp(2.4rem,4.7vw,5rem)/1.03 var(--read)!important;font-stretch:normal!important;letter-spacing:-.045em!important}\nhtml.dmz .dmz-top h2 em{color:var(--ember);font-style:normal}\nhtml.dmz .dmz-q{background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px!important}\nhtml.dmz .dmz-q::placeholder{color:#a8a5a0}\nhtml.dmz .dmz-find select{background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px;color-scheme:dark;font-weight:400}\nhtml.dmz .dmz-find select option{background:#111;color:var(--paper)}\nhtml.dmz .dmz-chips button{background:none;border:1px solid #5d5143;border-radius:3px;color:var(--ember)!important;font-weight:400}\nhtml.dmz .dmz-chips button:hover{border-color:var(--ember);background:var(--rise)}\nhtml.dmz .dmz-chips button[aria-pressed=true]{background:var(--ember);color:var(--ink)!important}\nhtml.dmz :is(.dmz-bar,.dmz-none),html.dmz #dmz-crate li.dmz-row{padding-left:max(22px,calc((100vw - 1140px)/2))!important;padding-right:max(22px,calc((100vw - 1140px)/2))!important}\nhtml.dmz .dmz-row:hover{background:#151516}\nhtml.dmz .dmz-row.on{background:var(--rise)}\nhtml.dmz .dmz-name{letter-spacing:-.02em}\nhtml.dmz .dmz-tags{color:var(--mute)}\nhtml.dmz .dmz-play{background:none;border:1px solid #706653;color:var(--ember)}\nhtml.dmz button.dmz-buy{background:var(--ember);font-weight:800;border-radius:3px}\nhtml.dmz button.dmz-buy:hover{background:var(--glint)}\nhtml.dmz .dmz-top :is(button,select,input):focus-visible{outline-color:var(--ember)!important}\n@media(max-width:760px){html.dmz .dmz-top h2{font-size:2.4rem!important}html.dmz :is(.dmz-bar,.dmz-none){padding-left:22px!important;padding-right:22px!important}html.dmz #dmz-crate li.dmz-row{padding:12px 14px 12px 22px!important}}\nhtml.dmz .display-swmp{background:#0c0c0d!important}\nhtml.dmz.dz-native .dz .sub-hero{min-height:0;padding-block:clamp(48px,6vw,84px)}\nhtml.dmz.dz-native .dz .sub-hero h1{font-size:clamp(2.8rem,5.4vw,5.2rem);margin-bottom:14px}\nhtml.dmz.dz-native .dz .sub-hero p:last-child{margin-bottom:0}\nhtml.dmz .dmz-top{padding-top:clamp(32px,3.6vw,48px)!important}\nhtml.dmz .dmz-top h2{font-size:clamp(2rem,3.4vw,3.2rem)!important}\n.dz .album-select .art{flex:0 0 100px;width:100px;height:100px}\n.dz .art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2}\n.dz .embed-panel{scroll-margin-top:90px}\n@media(max-width:560px){.dz .album-select .art{flex-basis:76px;width:76px;height:76px}}\n.dz .simple-page ul{padding-left:20px;line-height:1.7}.dz .simple-page li{margin:8px 0}.dz .simple-page h2{margin:38px 0 12px;font-size:1.5rem}\n.dz :is(.price-grid,.plans){display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:16px;margin:34px 0}\n.dz :is(.price-card,.plan){background:var(--panel);border:1px solid var(--border);border-radius:5px;padding:clamp(22px,2.6vw,36px);display:flex;flex-direction:column;align-items:flex-start}\n.dz .plans{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))}\n.dz .plan h2{font-size:1.7rem;margin:0 0 14px}\n.dz .plan.best{border-color:var(--gold)}\n.dz .plan>.btn{margin-top:auto;width:100%;white-space:normal}\n.dz .price{color:var(--text);font-size:clamp(2.6rem,4vw,3.6rem);font-weight:760;letter-spacing:-.05em;line-height:1.05;margin:10px 0 6px}\n.dz .price small{font-size:1rem;font-weight:400;letter-spacing:0;color:var(--muted)}\n.dz .member-price{color:var(--gold);font-weight:700}\n.dz .per{margin-bottom:18px}\n.dz .rates{width:100%;margin:0 0 20px;border-top:1px solid var(--border)}\n.dz .rates>div{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid var(--border)}\n.dz .rates :is(dt,dd){margin:0;color:var(--text)}.dz .rates dd{font-weight:700;font-variant-numeric:tabular-nums}\n.dz .ticks{margin:0 0 24px;padding-left:18px;color:var(--muted)}.dz .ticks li{margin:7px 0}\n.dz .bill{display:flex;width:100%;border:1px solid #645c52;border-radius:4px;margin-bottom:12px}\n.dz .bill button{flex:1;min-height:46px;background:none;border:0;border-radius:3px;color:var(--text);font-weight:700;padding:6px 8px}\n.dz .bill [aria-checked=true]{background:var(--gold);color:#13110f}\n.dz .fine{font-size:.95rem}\n.dz .scope{overflow-x:auto;margin:0 0 34px}\n.dz .scope table{width:100%;border-collapse:collapse;text-align:left}\n.dz .scope :is(th,td){padding:15px 18px 15px 0;border-bottom:1px solid var(--border);vertical-align:top;color:var(--muted);font-weight:400}\n.dz .scope :is(thead,tbody) th{color:var(--text);font-weight:700}.dz .scope tbody th{width:40%}\n.dz .claim-box{border:1px solid var(--gold2);border-radius:5px;padding:clamp(20px,2.6vw,34px);background:#17130e}\n.dz .claim-box+.price-grid{margin-top:32px}.dz .claim-box h3{margin-bottom:10px}.dz .claim-box p:not(.eyebrow){max-width:70ch}\n.dz .claim-wrap{padding-block:0}\n.dz .ask-list a{display:block;padding:18px 0;border-bottom:1px solid var(--border)}\n.dz .ask-list strong{display:block;color:var(--gold);font-size:1.1rem}.dz .ask-list span{color:var(--muted)}\n.dz .dj-rate{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(28px,6vw,90px);align-items:center}\n.dz .dj-rate .btn{white-space:normal;width:100%}.dz .dj-rate .form-note{margin:14px 0 0}\n.dz [hidden]{display:none!important}\n.dz .btn:disabled{transform:none;background:#3a352d;border-color:#3a352d;color:#d6d0c5;opacity:1;cursor:not-allowed}\n.dz .form-grid .form-grid{margin:0}.dz .form-grid :is(.full,p.full){grid-column:1/-1}\nhtml.dmz .dmz-info{display:block;background:none;border:0;padding:7px 0;margin:0;color:var(--ember)!important;font-size:15px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}\nhtml.dmz .dmz-facts{grid-column:1/-1;padding:8px 0 18px;max-width:1000px}\nhtml.dmz .dmz-facts .lead{color:var(--paper);font-size:17px;line-height:1.5;max-width:70ch;margin:0 0 14px}\nhtml.dmz .dmz-facts dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px 26px;margin:0}\nhtml.dmz .dmz-facts dt{color:var(--mute);font-size:14px}html.dmz .dmz-facts dd{margin:2px 0 0;color:var(--paper);font-size:15px;line-height:1.45}\nhtml.dmz .dmz-finder{margin-top:18px}\nhtml.dmz .dmz-finder summary{color:var(--ember);font-weight:700;cursor:pointer;padding:11px 0;width:max-content}\nhtml.dmz .dmz-fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:20px 28px;padding-top:8px}\nhtml.dmz .dmz-fgrid fieldset{border:0;margin:0;padding:0;min-width:0;display:flex;flex-wrap:wrap;gap:7px;align-content:flex-start}\nhtml.dmz .dmz-fgrid legend{color:var(--paper);font-weight:700;margin-bottom:9px;padding:0}\nhtml.dmz .dmz-fgrid .pick{min-height:40px;padding:0 12px;background:none;border:1px solid #5d5143;border-radius:3px;color:var(--ember)!important;font-size:15px;cursor:pointer}\nhtml.dmz .dmz-fgrid .pick[aria-pressed=true]{background:var(--ember);color:var(--ink)!important}\nhtml.dmz .dmz-fgrid :is(input[type=number],select){width:96px;height:44px;background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px;padding:0 10px;font-size:16px;margin:0;color-scheme:dark}\nhtml.dmz .dmz-fgrid select{width:100%}\nhtml.dmz :is(.dmz-fgrid,.dz) .check{display:flex;align-items:flex-start;gap:10px;color:var(--paper);font-weight:400;font-size:15px;line-height:1.45;padding:7px 0;width:100%}\nhtml.dmz :is(.dmz-fgrid,.dz) .check input{flex:none;width:20px!important;height:20px!important;min-height:0!important;margin:1px 0 0;accent-color:#e5bd7f}\n.dmz-dialog{width:min(860px,100vw);max-width:none;max-height:100dvh;margin:auto;padding:0;border:1px solid #4e4a43;border-radius:6px;overflow:auto;color:var(--text)}\n.dmz-dialog::backdrop{background:#000c}\n.dmz-dialog header{position:relative;padding:28px clamp(18px,4vw,40px) 0}\n.dmz-dialog header h2{font-size:clamp(1.8rem,4vw,2.6rem);margin:0 90px 8px 0}.dmz-dialog .eyebrow{margin-bottom:10px}\n.dmz-dialog .close{position:absolute;top:18px;right:clamp(14px,3vw,30px);min-height:44px;background:none;border:0;color:var(--text);text-decoration:underline;text-underline-offset:4px}\n.dmz-dialog form{padding:18px clamp(18px,4vw,40px) 34px}\n.dmz-dialog .tier-pick{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:26px}\n.dmz-dialog .tier{text-align:left;background:var(--panel);border:1px solid var(--border);border-radius:5px;color:var(--text);padding:16px;display:flex;flex-direction:column;gap:3px}\n.dmz-dialog .tier.on{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}\n.dmz-dialog .tier:disabled{cursor:not-allowed;background:#0e0e0f}.dmz-dialog .tier:disabled :is(.price,strong){color:#8f8b84}\n.dmz-dialog .tier .price{font-size:2.1rem;margin:2px 0}.dmz-dialog .tier s{font-size:1rem;font-weight:400;margin-left:9px;letter-spacing:0;color:var(--muted)}\n.dmz-dialog .tier small{color:var(--muted);line-height:1.4}.dmz-dialog .tier.on .why{color:var(--gold)}\n.dmz-dialog fieldset{border:0;padding:0;margin:0}.dmz-dialog legend{font-weight:600;font-size:.95rem;margin-bottom:4px;padding:0}\n.dmz-dialog .verdict{margin:22px 0;padding:16px 18px;background:var(--panel);border-radius:4px}.dmz-dialog .verdict.tier{display:none}.dmz-dialog .verdict p:last-child{margin:0}\n.dmz-dialog .verdict h3{margin-bottom:8px}\n.dmz-dialog .review h3{margin:26px 0 12px}.dmz-dialog .review .claim-box{margin:18px 0}.dmz-dialog .review .btn{width:100%;margin-top:14px;white-space:normal}\n#dmz-track h2{margin:0 0 22px}#dmz-track .dmz-facts{padding-top:28px}\n@media(max-width:760px){\n.dz .dj-rate{grid-template-columns:1fr}\n.dz .scope thead{display:none}.dz .scope :is(tr,th,td,tbody,table){display:block;width:auto!important}.dz .scope tr{padding:14px 0;border-bottom:1px solid var(--border)}\n.dz .scope :is(th,td){border:0;padding:3px 0}.dz .scope td::before{content:attr(data-tier) \": \";color:var(--gold);font-weight:700}\nhtml.dmz .dmz-row .dmz-facts{grid-column:1/-1;grid-row:auto}\n.dmz-dialog{width:100vw;height:100dvh;border:0;border-radius:0}}\n@media(max-width:420px){.dmz-dialog .tier-pick{grid-template-columns:1fr}}\n.dz .form-grid .check span,.dz .review .check span{color:var(--text)!important}\n.dz .price small{margin-left:4px}\n.dmz-dialog .review .detail-list{margin-bottom:18px}\n.dz .dmz-reg{display:grid;grid-template-columns:minmax(110px,auto) 1fr;gap:8px 18px;margin:0;grid-column:1/-1}.dz .dmz-reg dt{color:var(--muted)}.dz .dmz-reg dd{margin:0;overflow-wrap:anywhere}\n.dmz-due{position:fixed;z-index:60;left:16px;right:16px;top:84px;max-width:760px;margin:auto;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;background:#17130e;border:1px solid var(--gold2);border-radius:5px;padding:16px 20px;box-shadow:0 8px 30px #000a}.dmz-due>div{flex:1 1 300px}.dmz-due p{margin:4px 0 0}.dmz-due .textlink{background:none;border:0;cursor:pointer;min-height:44px}\n.dmz-due.here{position:static;margin:24px 16px}\n".split('__BASE__').join(BASE);
  var PAGES = {"home":"<section class=\"hero\"><div class=\"hero-photo\"><\/div><div class=\"hero-content\"><p class=\"eyebrow location\"><span><\/span> Independent music &amp; entertainment \u00b7 Houston<\/p><h1>Music that<br><em>moves people.<\/em><\/h1><p class=\"hero-desc\">Exceptional music. Intentional experiences. From the studio to the dance floor \u2014 entertainment that brings people together.<\/p><div class=\"actions\"><a href=\"/booking\" class=\"btn\">Check availability<\/a><a href=\"/music\" class=\"btn btn-outline\">Explore the music<\/a><\/div><p class=\"micro\">DJ &amp; live events <b>\u00b7<\/b> Original music <b>\u00b7<\/b> Creative services<\/p><\/div><div class=\"hero-side\">DMEZURES <span><\/span> EST. 2010<\/div><\/section><div class=\"brand-strip\"><span>FOR MUSIC LOVERS<\/span><i><\/i> <span>MUSIC CREATORS<\/span><i><\/i><span>LOVERS OF MUSIC CREATORS<\/span><\/div><section class=\"section promise\"><div><p class=\"eyebrow\">The Dmezures philosophy<\/p><h2>Vibe without<br><em>vulgarity.<\/em><\/h2><\/div><div class=\"promise-copy\"><p class=\"big-copy\">You shouldn't have to choose between a great party and your personal values.<\/p><p>Music can be clean without being corny. Sophisticated without being boring. Faith-inspired without being preachy. We believe exceptional entertainment can elevate the people who experience it.<\/p><a href=\"/about\" class=\"textlink\">Get to know Dmezures<\/a><\/div><\/section><section class=\"section events\"><div class=\"section-head\"><div><p class=\"eyebrow\">DJ &amp; live entertainment<\/p><h2>Make the moment<br> <em>feel like yours.<\/em><\/h2><\/div><p>Thoughtfully curated music for the people, personalities and purpose of your celebration.<\/p><\/div><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><div class=\"section-tail\"><p class=\"micro\">Illustrative imagery. Explore event types to plan your own experience.<\/p><a class=\"btn btn-outline\" href=\"/dj\">Explore DJ services<\/a><\/div><\/section><section class=\"section difference\"><div class=\"studio-photo\"><span>Rooted in Trap &amp; Soul.<br>Built for more than one genre.<\/span><\/div><div class=\"difference-copy\"><p class=\"eyebrow\">Not just a playlist<\/p><h2>Music from<br>the <em>inside out.<\/em><\/h2><p>A producer's ear changes the way a room feels. We approach live entertainment as an opportunity to shape an experience, not just play tracks.<\/p><div class=\"principle\"><div><h3>Read the room.<\/h3><p>Music for the audience that's actually there.<\/p><\/div><\/div><div class=\"principle\"><div><h3>Build the energy.<\/h3><p>Intention in transitions, timing and mood.<\/p><\/div><\/div><div class=\"principle\"><div><h3>Honor your vision.<\/h3><p>Your people, your preferences, your standards.<\/p><\/div><\/div><\/div><\/section><section class=\"section music-section\"><div class=\"section-head\"><div><p class=\"eyebrow\">Original music<\/p><h2>Find your next <em>soundtrack.<\/em><\/h2><\/div><p>From soulful instrumentals to genre-bending projects, discover a catalog built for more than one mood.<\/p><\/div><div class=\"music-explorer\"><div class=\"music-list\" role=\"group\" aria-label=\"Select an album\"><button class=\"album-select selected\" aria-pressed=\"true\"><span class=\"art fire\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Pop \u00b7 2025<\/small><strong>World On Fire<\/strong><span class=\"album-desc\">A conceptual project \u2014 sound as storytelling.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art lounge\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Neo-soul \u00b7 2025<\/small><strong>Lounge &amp; Listen, Vol. 3<\/strong><span class=\"album-desc\">Walking Edition \u2014 a soundtrack for moving at your own pace.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art drastik\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Hip-hop / Rap \u00b7 2012<\/small><strong>Drastik Mezures<\/strong><span class=\"album-desc\">An earlier chapter in the Dmezures catalog.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><\/div><div class=\"embed-panel\"><p class=\"eyebrow\">Featured release<\/p><h3>World On Fire<\/h3><iframe title=\"Apple Music preview \u2014 World On Fire\" allow=\"autoplay *; encrypted-media *; fullscreen *; clipboard-write\" frameborder=\"0\" height=\"450\" style=\"width:100%;border-radius:12px\" sandbox=\"allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation\" loading=\"lazy\" src=\"https://embed.music.apple.com/us/album/1854646033?theme=dark\"><\/iframe><a class=\"textlink\" href=\"https://music.apple.com/us/album/1854646033\" target=\"_blank\" rel=\"noreferrer\">Open in Apple Music<\/a><\/div><\/div><a href=\"/music\" class=\"btn btn-outline\">Discover the music<\/a><\/section><section class=\"section creative\"><div class=\"section-head\"><div><p class=\"eyebrow\">For creators &amp; brands<\/p><h2>Make something <em>meaningful.<\/em><\/h2><\/div><p>Music is a creative tool, a language, and a way to tell your story.<\/p><\/div><div class=\"service-grid\"><article class=\"service-card\"><div class=\"service-icon icon-0\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Music production<\/h3><p>Custom songs, original instrumentals, brand anthems, songwriting and sonic identities.<\/p><a class=\"textlink\" href=\"/production\">Explore music production<\/a><\/article><article class=\"service-card\"><div class=\"service-icon icon-1\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Music licensing<\/h3><p>Original music for artists, filmmakers, creators, podcasts, businesses and more.<\/p><a class=\"textlink\" href=\"/licensing\">Explore music licensing<\/a><\/article><article class=\"service-card\"><div class=\"service-icon icon-2\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Creative experiences<\/h3><p>Music worlds brought to life through stories, visuals, podcasts and multimedia.<\/p><a class=\"textlink\" href=\"/experiences\">Explore creative experiences<\/a><\/article><\/div><\/section><section class=\"section founder\"><div class=\"founder-art\"><span class=\"founder-monogram\">RMH<span>.<\/span><\/span><span>FOUNDER \u00b7 PRODUCER \u00b7 CREATIVE<\/span><\/div><div><p class=\"eyebrow\">Established 2010<\/p><h2>Meet Ryan<br><em>McCormick Harris.<\/em><\/h2><p>Houston-area producer, songwriter, recording artist, entrepreneur and DJ. With more than two decades of combined experience across music, sales, marketing and creative development, Ryan approaches sound with a belief that music has the power to shape how we experience life.<\/p><a href=\"/about\" class=\"textlink\">The story behind Dmezures<\/a><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","dj":"<section class=\"sub-hero dj\"><div><p class=\"eyebrow\">Houston-area DJ &amp; live events<\/p><h1>All the energy.<br><em>None of the compromise.<\/em><\/h1><p>Creating an atmosphere that celebrates your people, respects your values and keeps the music moving.<\/p><a class=\"btn\" href=\"/booking\">Check availability<\/a><\/div><\/section><section class=\"section events\"><div class=\"section-head\"><h2>Find your <em>celebration.<\/em><\/h2><p>From weddings to family reunions, youth events, church anniversaries and company gatherings.<\/p><\/div><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The Dmezures difference<\/p><h2>A producer's ear.<br><em>A DJ's energy.<\/em><\/h2><p>Great music is about more than song choice. It is about pacing, understanding your audience, and bringing genres and generations together.<\/p><\/div><ul class=\"detail-list\"><li>Thoughtful, age-aware playlist development<\/li><li>Music shaped by your cultural and faith preferences<\/li><li>Intentional transitions and energy progression<\/li><li>Respect for the host's vision and audience<\/li><\/ul><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","music":"<section class=\"sub-hero music\"><div><p class=\"eyebrow\">Independent original releases<\/p><h1>Particular.<br><em>Not popular.<\/em><\/h1><p>Rooted in Trap &amp; Soul. Built across genres, moods and musical worlds. Discover original Dmezures music for listening, moving, reflecting and creating.<\/p><a href=\"https://music.apple.com/us/artist/dmezures/1473688553\" target=\"_blank\" rel=\"noreferrer\" class=\"btn\">Explore on Apple Music<\/a><\/div><\/section><section class=\"section music-section\"><h2>Featured <em>releases.<\/em><\/h2><div class=\"music-explorer\"><div class=\"music-list\" role=\"group\" aria-label=\"Select an album\"><button class=\"album-select selected\" aria-pressed=\"true\"><span class=\"art fire\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Pop \u00b7 2025<\/small><strong>World On Fire<\/strong><span class=\"album-desc\">A conceptual project \u2014 sound as storytelling.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art lounge\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Neo-soul \u00b7 2025<\/small><strong>Lounge &amp; Listen, Vol. 3<\/strong><span class=\"album-desc\">Walking Edition \u2014 a soundtrack for moving at your own pace.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art drastik\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Hip-hop / Rap \u00b7 2012<\/small><strong>Drastik Mezures<\/strong><span class=\"album-desc\">An earlier chapter in the Dmezures catalog.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><\/div><div class=\"embed-panel\"><p class=\"eyebrow\">Featured release<\/p><h3>World On Fire<\/h3><iframe title=\"Apple Music preview \u2014 World On Fire\" allow=\"autoplay *; encrypted-media *; fullscreen *; clipboard-write\" frameborder=\"0\" height=\"450\" style=\"width:100%;border-radius:12px\" sandbox=\"allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation\" loading=\"lazy\" src=\"https://embed.music.apple.com/us/album/1854646033?theme=dark\"><\/iframe><a class=\"textlink\" href=\"https://music.apple.com/us/album/1854646033\" target=\"_blank\" rel=\"noreferrer\">Open in Apple Music<\/a><\/div><\/div><div class=\"actions\"><a class=\"btn btn-outline\" href=\"/listen\">Explore original catalog<\/a><a class=\"btn btn-outline\" href=\"/licensing\">Music for your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">Music for every mood<\/p><h2>Find your <em>frequency.<\/em><\/h2><p>Explore instrumental albums, vocal records, themed collections and experimental projects.<\/p><\/div><div class=\"genre-tags\"><span>Hip-hop<\/span><span>Trap<\/span><span>R&amp;B<\/span><span>Soul<\/span><span>Gospel<\/span><span>Pop<\/span><span>Jazz<\/span><span>Lo-fi<\/span><span>Funk<\/span><span>Electronic<\/span><span>Country crossover<\/span><span>Cinematic<\/span><\/div><\/section>","production":"<section class=\"sub-hero production\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Music production<span>.<\/span><\/h1><p>Custom songs, original instrumentals, brand anthems, songwriting and sonic identities.<\/p><a href=\"/booking?type=Music%20production\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Custom music and songwriting<\/li><li>Original instrumentals and vocal production<\/li><li>Commercial jingles and brand anthems<\/li><li>Advertising soundtracks and theme music<\/li><li>Podcast intros, outros and sonic branding<\/li><li>Creative collaborations<\/li><\/ul><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Music%20production\" class=\"btn\">Start your inquiry<\/a><\/section>","licensing":"<section class=\"sub-hero licensing\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Music licensing<span>.<\/span><\/h1><p>Original music for artists, filmmakers, creators, podcasts, businesses and more.<\/p><a href=\"/booking?type=Licensing\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Instrumental and beat licensing<\/li><li>Commercial music and sync inquiries<\/li><li>Audio files and separated stems<\/li><li>Sample packs, loops and creator resources<\/li><li>Custom arrangements by project<\/li><\/ul><\/section><section class=\"section\"><h2>Explore the existing catalog.<\/h2><p>Browse the original Dmezures music library for inspiration. Contact us to discuss the appropriate licensing arrangement for your intended use.<\/p><a class=\"btn btn-outline\" href=\"/library\">Browse original library<\/a><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Licensing\" class=\"btn\">Start your inquiry<\/a><\/section>","experiences":"<section class=\"sub-hero experiences\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Creative experiences<span>.<\/span><\/h1><p>Music worlds brought to life through stories, visuals, podcasts and multimedia.<\/p><a href=\"/booking?type=Creative%20collaboration\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Concept albums and companion stories<\/li><li>Music videos and visual experiences<\/li><li>Digital publications and creative media<\/li><li>The Dmezures Podcast<\/li><li>Lounge &amp; Listen<\/li><li>The Daily Flip and I Got Next<\/li><\/ul><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">Music worlds<\/p><h2>World News <em>on Fire.<\/em><\/h2><p>Music and a companion novel explore the relationship between systems, power and human experience. Discover the project at the original Dmezures catalog.<\/p><a href=\"/listen\" class=\"btn btn-outline\">Explore the project<\/a><\/div><div><p class=\"eyebrow\">Original content<\/p><h2>The Dmezures <em>Podcast.<\/em><\/h2><p>Conversations about music, culture, creativity and artists' social responsibility.<\/p><a href=\"https://podcasts.apple.com/us/podcast/the-dmezures-podcast/id1621973187\" target=\"_blank\" rel=\"noreferrer\" class=\"btn btn-outline\">Listen to the podcast<\/a><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Creative%20collaboration\" class=\"btn\">Start your inquiry<\/a><\/section>","about":"<section class=\"section founder about-hero\"><div class=\"founder-art\"><span class=\"founder-monogram\">RMH<span>.<\/span><\/span><span>FOUNDER \u00b7 PRODUCER \u00b7 CREATIVE<\/span><\/div><div><p class=\"eyebrow\">Independent since 2010<\/p><h1>Ryan McCormick <em>Harris.<\/em><\/h1><p>Producer, songwriter, recording artist, entrepreneur, creative strategist and DJ. A husband, father and faith-driven creative based in Greater Houston.<\/p><p>Ryan's work combines a foundation in hip-hop culture with a wide range of genres, and a belief that music shapes how people think, celebrate, worship and connect. He is also founder of Tots Mots, an educational music platform for children, families and educators.<\/p><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">What Dmezures stands for<\/p><h2>Music with <em>meaning.<\/em><\/h2><p>For music lovers, music creators, and lovers of music creators.<\/p><\/div><div class=\"acronym\"><div><b>D<\/b>igital<\/div><div><b>M<\/b>usic<\/div><div><b>E<\/b>nergizing<\/div><div><b>Z<\/b>eal<\/div><div><b>U<\/b>niting<\/div><div><b>R<\/b>hythm<\/div><div><b>E<\/b>levating<\/div><div><b>S<\/b>ouls<\/div><\/div><\/section><section class=\"section promise\"><div><p class=\"eyebrow\">Our philosophy<\/p><h2>Vibe without <em>vulgarity.<\/em><\/h2><\/div><div><p class=\"big-copy\">Exceptional entertainment doesn't require compromising your values.<\/p><p>Clean without being corny. Sophisticated without being boring. Faith-rooted without always being religious. Family-friendly without sounding childish.<\/p><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","booking":"<section class=\"section booking-layout\"><div class=\"booking-intro\"><p class=\"eyebrow\">Greater Houston, Texas<\/p><h1>Your moment.<br><em>Your sound.<\/em><\/h1><p>Let's start a conversation about your event or creative project. Share a few details and we'll review your inquiry.<\/p><div class=\"booking-notice\"><h3>What happens next?<\/h3><p>We review your details, discuss the vision and preferences, and confirm availability and scope before you commit.<\/p><\/div><p class=\"micro\">Prefer to talk about production, licensing or something else? Choose that inquiry type in the form.<\/p><\/div><div class=\"form-panel\"><h2>Contact &amp; booking<\/h2><p class=\"muted\">Fields marked * are required.<\/p><div data-dmz-booking><\/div><\/div><\/section>","weddings":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image wedding\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Weddings<span>.<\/span><\/h1><h2>Your people. Your moment. Your sound.<\/h2><p>From the moments that bring everyone to tears to the ones that bring everyone to the dance floor, music should feel like your story.<\/p><a class=\"btn\" href=\"/booking?type=Wedding%20%2F%20reception\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>A soundtrack shaped around your tastes and traditions<\/li><li>A blend of generations, genres and favorite songs<\/li><li>Intentional energy from meaningful moments to celebration<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Wedding%20%2F%20reception\" class=\"btn\">Start your inquiry<\/a><\/section>","family-events":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image family\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Family &amp; private events<span>.<\/span><\/h1><h2>Everybody can get on this dance floor.<\/h2><p>Birthdays, reunions, graduations and backyard celebrations deserve an atmosphere everyone can enjoy \u2014 from the youngest guest to the oldest.<\/p><a class=\"btn\" href=\"/booking?type=Family%20celebration\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Age-aware, cross-generational music selection<\/li><li>Celebrations built around the people in the room<\/li><li>Respect for your musical preferences and family standards<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Family%20celebration\" class=\"btn\">Start your inquiry<\/a><\/section>","churches":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image church\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Churches &amp; organizations<span>.<\/span><\/h1><h2>Music that honors the room.<\/h2><p>For church anniversaries, ministry gatherings, community events and school celebrations, bring the energy without leaving your values at the door.<\/p><a class=\"btn\" href=\"/booking?type=Church%20%2F%20ministry\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Contemporary music selected with your community in mind<\/li><li>Respect for your faith, culture and event purpose<\/li><li>Positive energy for youth, families and organizations<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Church%20%2F%20ministry\" class=\"btn\">Start your inquiry<\/a><\/section>","private-events":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image private\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Corporate &amp; special events<span>.<\/span><\/h1><h2>Set the tone. Make it memorable.<\/h2><p>Whether it's a company celebration, community festival or private gathering, the music should complement your event's personality and purpose.<\/p><a class=\"btn\" href=\"/booking?type=Corporate%20%2F%20organization\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Thoughtful selection for the audience and occasion<\/li><li>A musical flow that supports the event's atmosphere<\/li><li>Professional, intentional event planning conversations<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Corporate%20%2F%20organization\" class=\"btn\">Start your inquiry<\/a><\/section>","privacy":"<section class=\"simple-page\"><h1>Privacy<\/h1><p>Effective date: December 31, 2026<\/p><p>Dmezures.com is operated by Harris &amp; Harris Innovations LLC, doing business as Dmezures (\u201cwe\u201d). This page explains what we collect when you browse, ask about an event, become a member or license music, and what we do with it.<\/p><h2>What we collect<\/h2><ul><li><strong>Inquiries:<\/strong> your name, email, any phone number you give, and what you tell us about your event or project. For DJ bookings this includes the date, venue, guest count and hours.<\/li><li><strong>Music licenses:<\/strong> the purchaser\u2019s name and organization, email, project name, planned uses, territory, budgets and campaign dates where they apply, the recording and license you chose, the price, and when you accepted the agreement.<\/li><li><strong>Memberships:<\/strong> your email, your plan, the date you are paid through, and changes such as renewal or cancellation.<\/li><li><strong>Claim support:<\/strong> your license ID, the video link, and any screenshot you send.<\/li><li><strong>Payments:<\/strong> card details go directly to the payment provider. We don\u2019t receive or store your full card number. We receive confirmation of the payment, the amount and an order reference.<\/li><li><strong>Browsing:<\/strong> the companies that host the site receive standard technical details such as your IP address and browser type.<\/li><\/ul><p>Please don\u2019t send card numbers, passwords or other sensitive information by form or email.<\/p><h2>How we use it<\/h2><p>We use these details to answer you, arrange events, take payment, deliver files, issue and verify licenses, run memberships, help with copyright claims, prevent fraud, and keep business and legal records. We send marketing email only if you ask for it.<\/p><h2>Who receives it<\/h2><p>We don\u2019t sell your personal information or share it for targeted advertising. We share what is needed with:<\/p><ul><li><strong>Bandzoogle<\/strong>, which runs our website, forms, accounts and store, stores license registrations and orders, and delivers purchased files.<\/li><li><strong>Payment providers<\/strong>, such as Stripe or PayPal, which process payments and send receipts.<\/li><li><strong>Hosting providers<\/strong>, such as GitHub, which deliver parts of the site.<\/li><li><strong>Office tools<\/strong>, such as our email and spreadsheet providers, which hold our sales records and messages.<\/li><li><strong>Platforms and rights services<\/strong>, such as YouTube, when you ask us to help clear a claim.<\/li><li><strong>Advisers or authorities<\/strong>, when the law requires it or when needed to protect our rights.<\/li><\/ul><p>These companies may handle your information in the United States or elsewhere under their own privacy policies.<\/p><h2>Cookies and content from other companies<\/h2><p>The site uses cookies needed for sign-in, the cart and security. Your browser also stores your track shortlist and page preferences on your own device. You can remove these by clearing your browser data. A license or quote you have started is stored until you close the tab.<\/p><p>Videos from YouTube, previews from Apple Music and the spam check on our forms come from other companies. They may set their own cookies and collect information under their own policies.<\/p><h2>How long we keep it<\/h2><p>We keep inquiries for as long as we need them to respond and plan the event or project. We keep license and payment records for as long as the license may need to be verified, and as tax and other laws require. We keep membership records while you are a member and afterward as needed for billing questions and legal records.<\/p><h2>Your choices<\/h2><p>You can ask us for a copy of your information, or ask us to correct or delete it. Email <a class=\"textlink\" href=\"mailto:ryanh@dmezures.com\">ryanh@dmezures.com<\/a> and tell us which email address you used with us. We may need to confirm who you are. We may have to keep some records, such as proof of a license. If we turn down a request, you can reply and ask us to review the decision. We won\u2019t treat you differently for asking.<\/p><h2>Children<\/h2><p>The site is intended for adults. We don\u2019t knowingly collect personal information online from children under 13. If you think a child has sent us information, email us and we\u2019ll delete it.<\/p><h2>Security and changes<\/h2><p>We limit access to customer records and use providers that encrypt payment pages. No system is completely secure. If this page changes, we\u2019ll post the new version here with a new effective date.<\/p><h2>Contact<\/h2><p>Harris &amp; Harris Innovations LLC, doing business as Dmezures: <a class=\"textlink\" href=\"mailto:ryanh@dmezures.com\">ryanh@dmezures.com<\/a><\/p><\/section>"};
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
  // Short banners for the pages whose content comes from Bandzoogle.
  var BANNERS = {
    listen: ['Music worlds', 'World News<br><em>on Fire.</em>', 'Music and a companion novel explore the relationship between systems, power and human experience.'],
    library: ['Original music', 'Music for<br><em>every mood.</em>', 'Browse the original Dmezures music library for inspiration. <a class="textlink" href="/licensing">See how licensing works</a>'],
    archives: ['Original music', 'The <em>archives.</em>', '']
  };
  var TITLES = { dj: 'DJ & Events', 'family-events': 'Family & Private Events', churches: 'Churches & Organizations', 'private-events': 'Corporate & Special Events', booking: 'Contact & Booking' };

  /* ==== licensing, membership and DJ. Every price, limit and agreement comes from CFG (src/commerce.config.json). ==== */
  var CFG = {"currency":"USD","tiers":[{"id":"indie","name":"Indie Sync","price":{"standard":7900,"member":5900},"summary":"For creators, client videos, podcasts and smaller films.","limits":{"organic":{"territory":"worldwide"},"film":{"maxBudget":100000},"paid_digital":{"maxSpend":5000,"maxMonths":12}}},{"id":"professional","name":"Professional Sync","price":{"standard":39900,"member":29900},"summary":"For larger films and campaigns, broadcast in one territory, and games.","limits":{"organic":{"territory":"worldwide"},"film":{"maxBudget":2000000,"theatrical":true},"paid_digital":{"maxSpend":50000,"maxMonths":12},"broadcast":{"maxTerritories":1},"broadcast_ads":{"maxSpend":50000,"maxTerritories":1,"maxMonths":12},"games":{"maxBudget":2000000,"maxDownloads":50000}}}],"uses":[{"id":"organic","label":"Organic website, YouTube, social, client video or podcast"},{"id":"film","label":"Independent film, festival or free release on your own site or channel"},{"id":"paid_digital","label":"Paid digital advertising"},{"id":"broadcast","label":"TV or radio program, theatrical release, or paid or catalogue streaming (OTT/CTV/VOD)"},{"id":"broadcast_ads","label":"TV, radio, streaming TV, cinema or out-of-home advertising"},{"id":"games","label":"Game or app"}],"customOnly":[{"id":"exclusive","label":"Exclusivity","inquiry":"Custom license"},{"id":"buyout","label":"Buyout or copyright assignment","inquiry":"Custom license"},{"id":"derivative","label":"A new song, remix or other derivative recording","inquiry":"Derivative work"},{"id":"workforhire","label":"Newly commissioned music (work for hire)","inquiry":"Work for hire"}],"terms":["Prices are in US dollars.","One license covers one recording in one named project or campaign.","Organic, editorial and other non-advertising use within scope has no end date, and there is no view cap.","Paid campaigns run up to 12 months and include versions and cutdowns of the same campaign.","A new project or a wider scope needs a separate license or an upgrade.","Once the correct files and license are delivered, sales are generally final for a change of mind. Wrong, faulty or duplicate orders are corrected, replaced or refunded, and your legal rights still apply.","Instrumental and vocal recordings cost the same.","Stems are not included. You can request them after buying a license, subject to availability."],"agreements":{"indie":{"version":"2026-12-30.3","status":"approved","url":"https://rmhentertainment-droid.github.io/dmezures-site/agreements/indie-2026-12-30.3.pdf"},"professional":{"version":"2026-12-30.3","status":"approved","url":"https://rmhentertainment-droid.github.io/dmezures-site/agreements/professional-2026-12-30.3.pdf"}},"tax":{"enabled":false,"licenseCode":""},"consent":{"version":"2026-12-31","text":"I have read the {tier} agreement (version {version}) and the site Terms, my project details are accurate, and I agree to both."},"siteTerms":"https://dmezures.com/site-terms","support":{"email":"ryanh@dmezures.com"},"checkout":{"mode":"bandzoogle","serviceUrl":"","products":{"indie":"https://dmezures.com/product/1685561-indie-sync-license","professional":"https://dmezures.com/product/1685562-professional-sync-license"}},"membership":{"monthly":{"price":1900,"tierId":"19946","returnUrl":"/backstage-archive"},"yearly":{"price":19000,"checkoutUrl":""},"enabled":false,"retiredPages":["archives-search","backstage-archive"],"benefits":["Preferred pricing on every sync license","Preferred DJ rate","Access to archived Music Worlds that are not currently promoted","Early access to new collections"],"disclosures":["Renews automatically until you cancel. Benefits stay active through the period you have paid for.","Membership is not a sync license and does not include master downloads. Each license is purchased separately.","Discounts do not stack.","Licenses you already bought stay valid within their original scope if you cancel."]},"dj":{"standard":20000,"member":18000,"minHours":2,"line":"Vibe without vulgarity"},"catalogue":{"memberPage":"/backstage-archive","publicPage":"/library"}};
  // Only recordings marked Yes under "Approved to publish" in the master sheet. Everything here is public.
  var CATALOGUE = [{"trackId":"5145110","isrc":"USCGJ2077320","artist":"Dmezures","title":"Crunchin","version":"Original","album":"Pickup Acts","track":1,"released":"2020-03-16","duration":101.481,"bpm":81,"bpmDouble":162,"key":{"confirmed":true,"name":"G minor"},"genreFamilies":["Hip-Hop","Jazz","R&B/Soul"],"genres":["Jazz-hop","soulful boom bap","chillhop","lo-fi hip-hop","neo-soul","instrumental hip-hop"],"moods":["Relaxed","Sophisticated","Nostalgic","Confident"],"moodText":"Cool, sophisticated, relaxed, soulful, nostalgic, quietly confident, reflective, subtly romantic","energy":5,"vocal":"Instrumental","instrumentation":"Rhodes-style keys, rounded bass, electronic kick, cracking snare, metallic hats, syncopated auxiliary percussion, bell-like accents and atmospheric crackle; saxophone-like lead; sustained layer","instruments":["Electric piano","Bells","Reeds & woodwinds","Drums","Bass"],"summary":"Laid-back jazz-hop and soulful boom bap with warm electric-piano textures, rounded bass and a reed-like melodic lead. Cool, sophisticated and quietly confident; ideal for lifestyle, streetwear, evening-city scenes and caf\u00e9 settings.","description":"Laid-back, jazz-infused instrumental hip-hop featuring warm electric-piano voicings, deep rounded bass, a sharply accented backbeat and delicate melodic flourishes. A soulful reed-like lead develops above the groove before the percussion falls away into an intimate atmospheric close.","keywords":["jazz-hop","soulful boom bap","instrumental hip-hop","chillhop","Rhodes-style keys","saxophone-like lead","warm bass","punchy snare","head-nodding groove","laid-back","sophisticated","soulful","understated swagger","nostalgic","mellow","reflective","intimate","urban lifestyle","late night","jazz lounge","atmospheric texture","drumless outro","relaxed confidence","neo-soul"],"placement":"Premium streetwear/lifestyle advertising; caf\u00e9 and boutique hospitality; independent-film character introductions; creative professional documentaries; evening city drives; neighborhood establishing shots; relationship montage and quiet dialogue."},{"trackId":"5145111","isrc":"USCGJ2077321","artist":"Dmezures","title":"Scents of You","version":"Original","album":"Pickup Acts","track":2,"released":"2020-03-16","duration":105.734,"bpm":71.5,"bpmDouble":143,"key":{"confirmed":true,"name":"G# minor (Ab minor)"},"genreFamilies":["Hip-Hop","R&B/Soul","Ambient"],"genres":["Instrumental hip-hop","neo-soul","chillhop","lo-fi hip-hop","downtempo R&B","ambient soul"],"moods":["Romantic","Intimate","Reflective","Dreamy"],"moodText":"Intimate; reflective; wistful; dreamy; sensual; understated; contemplative; cozy; slightly melancholic","energy":3,"vocal":"Instrumental","instrumentation":"Rhodes-style electric piano; rounded bass; programmed kick; rimshot-like snare; ticking hi-hats; bell accents; possible atmospheric keyboard/synth textures","instruments":["Electric piano","Synth","Bells","Drums","Bass"],"summary":"Intimate downtempo R&B, neo-soul and chillhop, with warm keys, deep bass, sparse percussion and metallic bell accents. Wistful and romantic; suited to relationship drama, fragrance, boutique hospitality and intimate dialogue.","description":"Warm, intimate neo-soul instrumental with lush electric-piano textures, deep rounded bass, crisp minimalist drums and delicate bell accents. Dreamy and slow-burning hip-hop groove, reflective and subtly romantic.","keywords":["neo-soul","chillhop","instrumental hip-hop","downtempo R&B","lo-fi soul","Rhodes-style piano","warm keys","deep bass","sparse drums","rimshot","bell accents","late night","intimate","romantic","wistful","introspective","dreamy","sensual","mellow","atmospheric","nostalgic","understated","slow groove","emotional underscore"],"placement":"Romantic/relationship drama; premium lifestyle/boutique hospitality ads; nighttime city driving; documentary recollections; intimate independent-film scenes"},{"trackId":"5145112","isrc":"USCGJ2077322","artist":"Dmezures","title":"Cookie Jar","version":"Original","album":"Pickup Acts","track":3,"released":"2020-03-16","duration":117,"bpm":80,"bpmDouble":160,"key":{"confirmed":true,"name":"E minor"},"genreFamilies":["Hip-Hop","Jazz","Cinematic"],"genres":["Jazz-hop","alternative hip-hop","playful boom bap","quirky cinematic hip-hop"],"moods":["Playful","Mischievous","Curious","Adventurous"],"moodText":"Mischievous, curious, whimsical, cheeky, clever, lighthearted, adventurous","energy":6,"vocal":"Instrumental","instrumentation":"Acoustic-piano-like runs; rounded electronic bass; kick, snare, ticking/shaker percussion; pizzicato-style stabs; woodwind-like/synth flourishes; orchestral-like accents","instruments":["Piano","Synth","Strings","Reeds & woodwinds","Drums","Bass"],"summary":"Playful jazz-hop and alternative hip-hop with cascading piano, syncopated bass, crisp percussion and staccato orchestral accents. Clever, mischievous music for comedy, animation, cooking competitions and light-heist scenes.","description":"Playful jazz-inflected hip-hop with cascading piano figures, deep syncopated bass and animated percussion; a quirky theatrical refrain contrasts with a delicate piano interlude.","keywords":["jazz-hop","playful hip-hop","whimsical","mischievous","quirky","pizzicato","cascading piano","syncopated bass","snappy drums","cartoon-like","sneaky","curious","cheeky","clever","light comedy","playful suspense","animated","bouncy","comic timing","piano breakdown","family entertainment","character comedy"],"placement":"Character comedy; sneaking/mischief; animated introductions; cooking competitions; humorous family ads; detective/heist montage; reality TV reveals"},{"trackId":"5145113","isrc":"USCGJ2077323","artist":"Dmezures","title":"Hold It Down","version":"Original","album":"Pickup Acts","track":4,"released":"2020-03-16","duration":103.864,"bpm":82.5,"bpmDouble":165,"key":{"confirmed":false},"genreFamilies":["Hip-Hop","Jazz","R&B/Soul"],"genres":["Soulful boom bap","neo-soul","chillhop","jazz-hop"],"moods":["Relaxed","Nostalgic","Reassuring","Confident"],"moodText":"Reassuring, reflective, nostalgic, composed, contented","energy":4,"vocal":"Instrumental","instrumentation":"Rhodes-style keys, rounded bass, full kick, dry acoustic-style snare, closed hats/cymbals, short snare fills; flute-like/rounded synth lead, faint atmospheric texture","instruments":["Electric piano","Synth","Reeds & woodwinds","Drums","Bass"],"summary":"Grounded, nostalgic soulful boom bap and chillhop with Rhodes-like keys, rounded bass, acoustic-style drum textures and airy flute-like accents. A relaxed, confident groove for neighborhood documentaries, lifestyle montages, friendship and reflective interviews.","description":"Warm, unhurried instrumental hip-hop with rounded electric piano, full-bodied bass and a firm acoustic-sounding backbeat. Soft floating melodic phrases and drum fills suggest soulful nostalgia and quiet confidence.","keywords":["soulful hip-hop","mellow boom bap","electric piano","Rhodes-style keys","warm bass","acoustic-style drums","dry snare","drum fills","laid-back","nostalgic","reassuring","grounded","reflective","understated confidence","easygoing","soulful","relaxed groove","everyday life","neighborhood atmosphere","documentary underscore","quiet optimism","keyboard breakdown"],"placement":"Neighborhood/community documentaries; character portraits and interviews; relaxed morning lifestyle ads; friendship/family montage; independent film; local culture travel."},{"trackId":"5145114","isrc":"USCGJ2077324","artist":"Dmezures","title":"Tryin 2 Cry","version":"Original","album":"Pickup Acts","track":5,"released":"2020-03-16","duration":141.333,"bpm":67.5,"bpmDouble":135,"key":{"confirmed":false},"genreFamilies":["Hip-Hop","Electronic","Cinematic"],"genres":["Atmospheric/dark trap","ambient hip-hop","experimental downtempo"],"moods":["Dark","Tense","Vulnerable","Reflective"],"moodText":"Brooding, introspective, haunting, vulnerable, somber, tense, isolated, nocturnal, unresolved","energy":6,"vocal":"Instrumental","instrumentation":"808-style bass, heavy electronic kick, sharp snare/clap-like strike, metallic hats, muted piano-like chords, bell accents, wavering atmospheric synthesizer, growling bass/brass-like coloration, granular flutter","instruments":["Piano","Synth","Bells","Drums","Deep bass","Bass"],"summary":"Dark atmospheric trap and cinematic hip-hop built around haunting piano, heavy sub-bass and metallic bell textures. Tense, vulnerable and introspective; suited to psychological drama, suspense, night-city sequences and investigative storytelling.","description":"Dark, emotionally suspended instrumental with substantial sub-bass, sparse trap-influenced percussion and haunting keys. Extended atmospheric breakdown with fragile wavering textures before a heavy beat returns creates tension between vulnerability and physical weight.","keywords":["dark trap","atmospheric hip-hop","ambient trap","sub-bass","808-style bass","half-time","heavy low end","sparse percussion","haunting piano","metallic bells","wavering synth","brooding","melancholic","vulnerable","isolation","psychological tension","nocturnal","emotional conflict","suspense","dramatic breakdown","bass drop","slow motion","urban drama","introspective","unresolved"],"placement":"Psychological drama; night city driving; investigative documentaries; athletic setback/preparation; dramatic streetwear; trailers."},{"trackId":"5145115","isrc":"USCGJ2077325","artist":"Dmezures","title":"Crunchin","version":"Remix","album":"Pickup Acts","track":6,"released":"2020-03-16","duration":124,"bpm":81,"bpmDouble":162,"key":{"confirmed":true,"name":"G minor"},"genreFamilies":["Jazz","R&B/Soul","Ambient"],"genres":["Ambient jazz","chillout","jazz lounge","instrumental neo-soul"],"moods":["Dreamy","Romantic","Reassuring","Sophisticated"],"moodText":"Sophisticated, romantic, nostalgic, reassuring, dreamy, intimate","energy":3,"vocal":"Instrumental","instrumentation":"Warm electric piano; rounded plucked bass; bell-like keys; sustained layer and crackling ambience; saxophone-like lead; plucked-string-like accents","instruments":["Electric piano","Bells","Reeds & woodwinds","Bass"],"summary":"Soft ambient jazz, chillout and lounge-soul with electric-piano warmth, plucked-bass character, delicate bells and sax-like reeds. Dreamy, reassuring and sophisticated for boutique hospitality, dinner scenes, late-night dialogue and romantic moments.","description":"Dreamy, jazz-inflected instrumental built around rippling electric-piano chords, rounded bass and shimmering upper-register embellishments. Expressive reed-like lead provides a warm late-night jazz character, contrasting with the original's punchy hip-hop swagger.","keywords":["ambient jazz","electric piano","saxophone-like lead","mellow jazz","jazz lounge","warm bass","romantic","intimate","sophisticated","reflective","nostalgic","dreamy","drumless","delicate keys","late night","candlelight","atmospheric","soft jazz","elegant","slow living","cocktail lounge","emotional warmth"],"placement":"Upscale restaurant/hospitality; intimate dinners; boutique hotel and luxury travel; evening city establishing shots; reflective relationship montage."},{"trackId":"5145116","isrc":"USCGJ2077326","artist":"Dmezures","title":"Scents of You","version":"Remix","album":"Pickup Acts","track":7,"released":"2020-03-16","duration":130.07,"bpm":71.5,"bpmDouble":143,"key":{"confirmed":true,"name":"G# minor (Ab minor)"},"genreFamilies":["Ambient","Electronic","R&B/Soul"],"genres":["Ambient soul","atmospheric electronica","downtempo","meditative instrumental"],"moods":["Serene","Dreamy","Mysterious","Reflective"],"moodText":"Ethereal, contemplative, intimate, mysterious, serene, weightless, introspective","energy":2,"vocal":"Instrumental","instrumentation":"Electric-piano-like keys, sustained synth-like bass, metallic bell/chime tones, airy pads, granular textures; vibraphone-like accents, plucked low tones","instruments":["Electric piano","Synth","Bells","Bass"],"summary":"Ethereal ambient soul and downtempo electronica with floating keys, chimes, airy pad textures and deep synth-like bass. Serene, introspective and mysterious; suited to wellness, skincare, nature, underwater imagery, space and dream sequences.","description":"Immersive, ethereal instrumental with soft resonant keyboard tones, deep undulating bass and crystalline chimes in expansive atmospheric space. Slow-moving harmonies suggest stillness, intimacy and quiet mystery; the remix moves away from the original's defined hip-hop pocket toward ambient underscore.","keywords":["ethereal","ambient soul","atmospheric electronica","meditation","crystalline bells","deep bass","floating keys","hypnotic","introspective","dreamscape","intimate","spacious","serene","mysterious","underwater","wellness","mindfulness","weightless","celestial","slow motion","ambient underscore","delicate chimes","contemplative"],"placement":"Premium skincare/fragrance; wellness; underwater or slow-motion nature; dreams/memories; science-fiction discovery; intimate dialogue."},{"trackId":"5145117","isrc":"USCGJ2077327","artist":"Dmezures","title":"Cookie Jar","version":"Remix","album":"Pickup Acts","track":8,"released":"2020-03-16","duration":138,"bpm":80,"bpmDouble":160,"key":{"confirmed":true,"name":"E minor"},"genreFamilies":["Cinematic","Classical"],"genres":["Cinematic chamber music","whimsical orchestral","contemporary classical crossover","comedy underscore"],"moods":["Playful","Curious","Mischievous","Magical"],"moodText":"Playful, curious, magical, mischievous, clever, theatrical, mildly suspenseful","energy":5,"vocal":"Instrumental","instrumentation":"Cascading piano; pizzicato/staccato string-like figures; sustained orchestral strings; deep orchestral-style bass; woodwind-like coloring; bright keyboard flourishes and soft atmosphere","instruments":["Piano","Strings","Reeds & woodwinds","Bass"],"summary":"Whimsical cinematic chamber music with bright piano, pizzicato-style strings and playful orchestral textures. Sneaky, clever and energetic music for family animation, character comedy, toy advertising and discovery scenes.","description":"Whimsical cinematic instrumental combining cascading piano, warm orchestral textures and sharply articulated, bouncing string-like figures. Delicate storybook wonder contrasts with mischievous theatrical suspense; the remix foregrounds orchestral writing rather than the original's hip-hop percussion.","keywords":["whimsical orchestral","pizzicato strings","staccato strings","cascading piano","storybook","character comedy","playful suspense","mischievous","sneaky","magical","curious","theatrical","animated adventure","family film","children's animation","comic timing","quirky classical","chamber music","lighthearted mystery","fantasy","discovery","orchestral comedy","clever","playful chase"],"placement":"Animated character introductions; comic mischief; family fantasy/discovery; toy ads; lighthearted mysteries; educational animation and storybook narration."},{"trackId":"5145118","isrc":"USCGJ2077328","artist":"Dmezures","title":"Hold It Down","version":"Remix","album":"Pickup Acts","track":9,"released":"2020-03-16","duration":115.636,"bpm":82.5,"bpmDouble":165,"key":{"confirmed":false},"genreFamilies":["Ambient","Jazz","Instrumental"],"genres":["Minimalist piano","ambient jazz","lo-fi instrumental","contemporary instrumental"],"moods":["Tender","Nostalgic","Peaceful","Bittersweet"],"moodText":"Tender, nostalgic, comforting, thoughtful, peaceful, bittersweet, sincere","energy":2,"vocal":"Instrumental","instrumentation":"Soft piano-like keys; electric-piano-like resonance; warm plucked bass; possible upright-bass coloration; fine crackling texture; soft harmonic resonance","instruments":["Electric piano","Piano","Bass"],"summary":"Minimalist piano, ambient jazz and lo-fi textures with soft keys, gentle bass and fine crackling ambience. Tender and bittersweet, supporting human-interest documentaries, family memories, compassionate care and quiet conversation.","description":"Restrained keyboard instrumental with warm rounded piano tones, delicate phrasing and softly articulated bass. Intimate, lightly textured production evokes familiar surroundings and personal memories, replacing the original's assertive boom-bap backbeat with a sparse emotional arrangement.","keywords":["minimalist piano","intimate piano","warm keys","gentle bass","ambient jazz","lo-fi piano","tender","comforting","nostalgic","heartfelt","bittersweet","peaceful","reflective","personal memories","family moments","quiet morning","emotional documentary","understated","delicate","sentimental","acoustic warmth","reflective underscore","slow living"],"placement":"Family memory montage; personal testimony; human-interest documentary; compassionate-care storytelling; quiet domestic scenes; nonprofit/community ads; reconciliation."},{"trackId":"5145119","isrc":"USCGJ2077329","artist":"Dmezures","title":"Tryin 2 Cry","version":"Remix","album":"Pickup Acts","track":10,"released":"2020-03-16","duration":115.556,"bpm":67.5,"bpmDouble":135,"key":{"confirmed":true,"name":"Eb major"},"genreFamilies":["Ambient","Electronic","Cinematic"],"genres":["Dark ambient","cinematic electronic","psychological thriller underscore","experimental bass music"],"moods":["Dark","Tense","Vulnerable","Ominous"],"moodText":"Haunting, unsettling, vulnerable, ominous, surreal, isolated, melancholic, psychologically tense","energy":5,"vocal":"Instrumental","instrumentation":"Piano-like notes, sustained electronic sub-bass, growling low tones, metallic bell/mallet accents, wavering pitch-modulated atmosphere, dark brass-like coloration and fluttering granular textures","instruments":["Piano","Bells","Deep bass","Bass"],"summary":"Dark ambient and experimental cinematic electronica with exposed haunting piano, growling sub-bass and metallic bells. Unsettling, moody and dynamic for emotional conflict, psychological thrillers, suspense, investigative documentaries and trailer transitions.","description":"Haunting cinematic instrumental built from exposed piano phrases, unstable atmosphere and enormous surges of dark electronic bass. Metallic bell tones intensify the central passage before an unresolved, fragile ending; unlike the original's rhythmic trap arc, the remix develops sustained tension and release.","keywords":["dark ambient","psychological thriller","cinematic bass","haunting piano","distorted sub-bass","ominous","foreboding","emotional tension","unsettling","metallic bells","surreal","isolation","inner turmoil","dread","atmospheric horror","dramatic reveal","suspense","psychological drama","bass swell","experimental electronic","unresolved","emotional release","haunting underscore","tension build","eerie soundscape"],"placement":"Psychological thrillers; suspense; investigative documentaries; difficult memories/internal conflict; dystopian science-fiction; dramatic trailers; aftermath."}];
  // Older library tracks Ryan approved for the same licenses. Their details are read from their own Bandzoogle pages, so edits there show up without a new version of this file.
  var APPROVED = ["1863732","3164713","2017859","2017866","1860065","1830916","1858330","1853420","3166859","1860349","1901484","1853422","31874","1853918","1858331","1858317","1854130","1858293","1855044","1863632","3166853","1858344","1858338","3733107","3733108","3733109","3733110","3733111","3733112","3733113","3733114","3733122","3733123","3733124","3733125","3733126","3733127","3733128","3733129","3733130","3733131","1830872","1852093","3166856","1860344","1830676","3166863","1874887","3091798","2028598","4628730","4628725","4628732","4628728","4628734","4628736","4628722","4628726","4628724","4628721","4628733","4628731","4628727","4628737","4628735","4628729","4628723","4628738"];
  function plain(title) { return String(title || '').replace(/\s*-?\s*(standard|premium) licen[sc]e\s*$/i, '').trim(); }
  // artist: the field holds either search tags or a real name, and only a name may be shown.
  function basic(id, title, artist, secs, album) {
    if (APPROVED.indexOf(id) < 0) return null;
    var by = String(artist || '').trim();
    return { basic: true, trackId: id, title: plain(title), version: '', artist: by && !/[,#]/.test(by) ? by : 'Dmezures', album: album || '', isrc: '', duration: secs || 0 };
  }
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
    [['Version', r.version], ['Album', r.album], ['Genre', r.genres.join(', ')], ['Mood', r.moods.join(', ')], ['Tempo', r.bpm + ' BPM' + (r.bpmDouble ? ' (double-time ' + r.bpmDouble + ')' : '')],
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
      $$('form.salable-item, .track-action', wrap).forEach(function (n) { n.classList.add('dmz-src'); });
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
    group('Genre', 'genres', all('genreFamilies')); group('Mood (matches every one you pick)', 'moods', all('moods')); group('Sounds like', 'instruments', all('instruments'));
    var bpm = range('Tempo in BPM', 'bpm', 'from', 'to'), l = el('label', 'check'), c = el('input'); c.type = 'checkbox'; c.checked = true; l.appendChild(c); l.appendChild(el('span', '', 'Include double-time')); bpm.appendChild(l);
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
    t.tags = r.genreFamilies.map(function (g) { return g.toLowerCase().replace('hip-hop', 'hiphop').replace('r&b/soul', 'r&b'); }).concat(r.moods.map(function (m) { return m.toLowerCase(); }));
    describe(t, { text: r.instruments.join(', ') + '. ' + r.instrumentation + '\n' + r.isrc, album: r.album });
    if (r.vocal === 'Instrumental') t.sounds = t.sounds.filter(function (x) { return x !== 'vocals' && x !== 'choir'; });
    if (!t.sets.length) t.sets.push(r.album);
    t.bpm = r.bpm; t.tempo = r.bpm < 90 ? 'slowtempo' : r.bpm <= 120 ? 'midtempo' : 'uptempo';
    t.brief = r.genreFamilies.join(', ') + ' \u00b7 ' + r.moods.slice(0, 2).join(', ') + ' \u00b7 ' + r.bpm + ' BPM';
  }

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
  function links(list) { return list.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join(''); }
  var LOGO = '<span>DME<span class="logo-z">Z</span>URES<span class="dot">.</span></span>';
  var MENU = [
    ['/dj', 'DJ &amp; Events', [['/weddings', 'Weddings'], ['/family-events', 'Family &amp; private events'], ['/churches', 'Churches &amp; organizations'], ['/private-events', 'Corporate &amp; special events']]],
    ['/music', 'Music', [[SHOP ? '/membership' : '/archives-search', 'Membership'], ['/about', 'About']]],
    ['/production', 'Production'], ['/library', 'Licensing'], ['/experiences', 'Experiences', [['/listen', 'World News on Fire'], ['/archives', 'Archives']]]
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

    var html = v.page ? PAGES[v.page] : '', b = BANNERS[v.slug];
    if (b) html = '<section class="sub-hero music"><div><p class="eyebrow">' + b[0] + '</p><h1>' + b[1] + '</h1>' + (b[2] ? '<p>' + b[2] + '</p>' : '') + '</div></section>';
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
        return { id: id, li: null, a: null, title: r.title, by: '', tags: [], sets: [r.album], len: Core.clock(r.duration), secs: r.duration, href: '/track/' + id, form: null, free: null };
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
      var n = el('div', 'dmz-name'), a = el('a', '', t.title); a.href = t.href; n.appendChild(a);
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
  function start() { dress(); if (!document.body) return; safely(shell); safely(player); safely(booking); safely(crate); if (SHOP) { safely(membership); safely(retired); safely(trackPage); safely(oldOffers); safely(payStep); safely(productPage); } }

  dress();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // Bandzoogle swaps pages without a full reload so music keeps playing.
  document.addEventListener('turbo:before-cache', undo);
  document.addEventListener('turbo:before-render', undo);
  document.addEventListener('turbo:render', start);
  document.addEventListener('turbo:load', start);
})();
