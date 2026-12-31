/* Dmezures site redesign for Bandzoogle.
   Changes the look and adds a searchable library. It never handles payments,
   downloads or form entries: those buttons press Bandzoogle's own controls. */
(function () {
  'use strict';
  var tag = document.currentScript;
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

  var CSS = "html.dmz{--bg:#0b0b0c;--panel:#151516;--border:#31302d;--text:#f7f4ed;--muted:#bdbab3;--gold:#e5bd7f;--gold2:#bb9055;--max:1320px;--pad:clamp(22px,5.3vw,90px)}.dz{&,& *{box-sizing:border-box}&{background:var(--bg);color:var(--text);margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55}button,input,select,textarea{font:inherit}button,a,input,select,textarea{-webkit-tap-highlight-color:transparent}a{color:inherit;text-decoration:none}:is(a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible){outline:3px solid var(--gold);outline-offset:4px}button{cursor:pointer}img{max-width:100%;display:block}p{color:var(--muted);margin:0 0 1.15rem}h1,h2,h3,h4{letter-spacing:-.045em;margin:0;line-height:1.03}h1{font-size:clamp(3.4rem,7.5vw,8.1rem);font-weight:800}h2{margin-bottom:20px;font-size:clamp(2.4rem,4.7vw,5rem);font-weight:760}h3{font-size:clamp(1.4rem,2.15vw,2rem);line-height:1.12}h4{letter-spacing:0;font-size:1rem}em{color:var(--gold);font-style:normal}.eyebrow{color:var(--gold);text-transform:uppercase;letter-spacing:.17em;margin:0 0 18px;font-size:.75rem;font-weight:700}.micro{letter-spacing:.02em;color:#a8a5a0;font-size:.82rem}.muted{color:var(--muted)}.btn{text-align:center;background:var(--gold);color:#13110f;letter-spacing:-.012em;border:1px solid var(--gold);white-space:nowrap;border-radius:3px;justify-content:center;align-items:center;min-height:51px;padding:15px 25px;font-weight:800;line-height:1.25;transition:background .2s,color .2s,transform .2s;display:inline-flex}.btn:hover{color:#111;background:#f7d69e;transform:translateY(-2px)}.btn:disabled{opacity:.6;cursor:wait}.btn-outline{color:var(--text);background:0 0;border-color:#8b8276}.btn-outline:hover{background:var(--text);border-color:var(--text);color:#111}.actions{flex-wrap:wrap;align-items:center;gap:12px;display:flex}.textlink{border-bottom:1px solid var(--gold2);color:var(--gold);padding-bottom:4px;font-weight:700;line-height:1.35;display:inline-block}.textlink:hover{color:#fff;border-color:#fff}.site-header{z-index:20;height:84px;padding:0 var(--pad);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);background:#0c0c0def;border-bottom:1px solid #292724;justify-content:space-between;align-items:center;gap:22px;display:flex;position:sticky;top:0}.wordmark{letter-spacing:-.09em;white-space:nowrap;flex-direction:column;font-size:1.75rem;font-weight:900;line-height:1.05;display:inline-flex}.logo-z{color:var(--gold);font-style:italic}.dot{color:var(--gold)}.wordmark small{letter-spacing:.12em;color:#b8b4ae;margin-top:6px;font-size:.48rem;font-weight:600}.nav{white-space:nowrap;align-items:center;gap:clamp(12px,1.65vw,29px);font-size:.88rem;font-weight:600;display:flex}.nav a:not(.btn):hover{color:var(--gold)}.nav-book{min-height:42px;padding:12px 18px}.mobile-menu{color:var(--text);background:0 0;border:1px solid #645c52;border-radius:3px;padding:8px 14px;display:none}.hero{isolation:isolate;min-height:650px;padding:105px var(--pad) 77px;align-items:center;display:flex;position:relative;overflow:hidden}.hero-photo{z-index:-1;background:linear-gradient(90deg,#0a0a0bf2 0%,#0a0a0bcb 27%,#0a0a0b55 64%,#0a0a0b20 100%),linear-gradient(#0000 68%,#0b0b0c 100%),url(__BASE__images/hero.jpg) 100%/cover no-repeat;position:absolute;inset:0}.hero-content{max-width:820px}.location{align-items:center;gap:10px;display:flex}.location span{background:var(--gold);border-radius:50%;width:7px;height:7px;box-shadow:0 0 10px #e5bd7f70}.hero h1{letter-spacing:-.077em;margin:28px 0 25px}.hero h1 em{font-weight:750}.hero-desc{color:#ddd8cd;max-width:580px;margin-bottom:32px;font-size:clamp(1.05rem,1.6vw,1.28rem)}.hero .micro{color:#d0ccc4;margin:32px 0 0;font-weight:500}.hero .micro b{color:var(--gold);padding:0 7px}.hero-side{right:var(--pad);letter-spacing:.23em;color:#ddd;align-items:center;gap:12px;font-size:.67rem;display:flex;position:absolute;bottom:42px}.hero-side span{background:var(--gold);width:40px;height:1px}.brand-strip{background:var(--gold);color:#1b1711;letter-spacing:.12em;text-align:center;flex-wrap:wrap;justify-content:center;align-items:center;gap:clamp(12px,3vw,48px);padding:15px 20px;font-size:clamp(.62rem,1vw,.84rem);font-weight:900;display:flex}.brand-strip i{background:#221c13;width:5px;height:5px;transform:rotate(45deg)}.section{max-width:var(--max);padding:clamp(66px,7.5vw,125px) var(--pad);margin:0 auto}.promise{border-bottom:1px solid var(--border);grid-template-columns:1fr 1fr;align-items:center;gap:8vw;display:grid}.promise h2{margin:0;font-size:clamp(3rem,5.5vw,6.5rem)}.big-copy{color:var(--text);letter-spacing:-.045em;font-size:clamp(1.35rem,2.3vw,2.1rem);font-weight:600;line-height:1.22}.section-head{justify-content:space-between;align-items:end;gap:40px;margin-bottom:30px;display:flex}.section-head h2{margin-bottom:0}.section-head>p{max-width:360px;margin:0 0 5px;font-size:1.08rem}.event-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;display:grid}.event-card{isolation:isolate;background:#282421;border:1px solid #45403a;border-radius:4px;align-items:end;min-height:355px;display:flex;position:relative;overflow:hidden}.event-image{z-index:-2;background-position:50%;background-size:cover;transition:transform .5s;position:absolute;inset:0}.wedding{background-image:url(__BASE__images/wedding.jpg)}.family{background-image:url(__BASE__images/family.jpg)}.church{background-image:url(__BASE__images/church.jpg)}.private{background-image:url(__BASE__images/private.jpg)}.event-card:after{content:\"\";z-index:-1;background:linear-gradient(#0000 24%,#090909c9 75%,#090909f5 98%);position:absolute;inset:0}.event-card:hover .event-image{transform:scale(1.045)}.event-card-copy{max-width:100%;padding:22px 20px}.event-card-copy h3{margin-bottom:7px;font-size:1.5rem;line-height:1.05}.event-card-copy p{color:#e2dcd3;margin-bottom:17px;font-size:.9rem}.event-card-copy .textlink{font-size:.88rem}.section-tail{justify-content:space-between;align-items:center;gap:20px;margin-top:20px;display:flex}.section-tail p{margin:0}.difference{grid-template-columns:1.05fr 1fr;align-items:stretch;gap:6vw;padding-top:0;display:grid}.studio-photo{background:linear-gradient(#0000 35%,#101011dc),url(__BASE__images/hero.jpg) 78%/cover no-repeat;border:1px solid #3e3932;border-radius:4px;align-items:end;min-height:420px;padding:30px;display:flex;position:relative}.studio-photo span{color:#ddd0b9;font-size:1.15rem;font-weight:600;line-height:1.25}.difference-copy{padding:25px 0}.difference-copy>p:not(.eyebrow){font-size:1.04rem}.principle{border-top:1px solid var(--border);gap:18px;margin-top:17px;padding-top:17px;display:flex}.principle>b{color:var(--gold);font-size:.9rem}.principle h3{letter-spacing:-.025em;margin-bottom:6px;font-size:1.2rem}.principle p{margin:0;font-size:.94rem}.music-section{border-top:1px solid var(--border)}.music-explorer{grid-template-columns:1fr 1fr;gap:28px;margin:24px 0;display:grid}.music-list{flex-direction:column;gap:10px;display:flex}.album-select{border:1px solid var(--border);color:var(--text);text-align:left;background:#131313;border-radius:5px;align-items:center;gap:16px;width:100%;min-height:110px;padding:15px;display:flex}.album-select:hover,.album-select.selected{border-color:var(--gold);background:#1e1b17}.album-select strong{font-size:1.16rem;line-height:1.3;display:block}.album-select small{color:var(--gold);margin-bottom:4px;font-size:.78rem;display:block}.album-desc{color:var(--muted);margin-top:5px;font-size:.88rem;line-height:1.3;display:block}.art{color:#f1d7ac;letter-spacing:-.15em;background:radial-gradient(circle at 23% 25%,#d99250,#291211 65%,#0f0907);border-radius:3px;flex:0 0 75px;place-items:center;width:75px;height:75px;font-size:1.1rem;font-weight:900;display:grid;position:relative;overflow:hidden}.art:before{content:\"\";border:1px solid #e5bd7f88;border-radius:50%;width:60px;height:60px;position:absolute}.art.lounge{background:radial-gradient(circle at 15% 0,#708072,#253e38 58%,#080f12)}.art.drastik{background:radial-gradient(circle at 25% 15%,#5d79a7,#282b45 55%,#090910)}.art>span{z-index:1}.play-circle{width:34px;height:34px;color:var(--gold);border:1px solid #706653;border-radius:50%;flex:0 0 34px;place-items:center;margin-left:auto;font-size:.72rem;display:grid}.embed-panel{border:1px solid var(--border);background:#141414;border-radius:5px;padding:22px}.embed-panel h3{margin-bottom:16px}.embed-panel .eyebrow{margin-bottom:8px}.embed-panel iframe{background:#1e1e1e;margin-bottom:12px;display:block}.creative{border-top:1px solid var(--border)}.service-grid{grid-template-columns:repeat(3,1fr);gap:14px;display:grid}.service-card{border:1px solid var(--border);background:#121212;border-radius:4px;flex-direction:column;align-items:start;min-height:260px;padding:30px;display:flex}.service-card h3{margin:24px 0 12px}.service-card p{flex:1}.service-icon{align-items:center;gap:5px;height:36px;display:flex}.service-icon i{background:var(--gold);border-radius:3px;width:4px;height:24px}.service-icon i:nth-child(2),.service-icon i:nth-child(4){height:36px}.service-icon i:nth-child(3){height:14px}.icon-1 i{height:28px;transform:rotate(30deg)}.icon-2 i{height:22px;transform:rotate(-30deg)}.founder{grid-template-columns:.8fr 1fr;align-items:center;gap:7vw;padding-top:0;display:grid}.founder-art{text-align:center;background:radial-gradient(at 0 0,#514333,#171410 45%,#111 75%);border:1px solid #4a4033;border-radius:4px;flex-direction:column;justify-content:center;align-items:center;gap:12px;min-height:340px;display:flex;position:relative;overflow:hidden}.founder-art:before{content:\"\";border:1px solid #9f805e45;border-radius:50%;width:280px;height:280px;position:absolute;transform:rotate(-30deg);box-shadow:0 0 0 22px #9f805e10,0 0 0 44px #9f805e0b}.founder-monogram{letter-spacing:-.13em;color:#e5bd7f;z-index:1;font-size:clamp(4rem,9vw,9rem);font-weight:900;line-height:1}.founder-monogram span{color:#f5f0e7}.founder-art>span:last-child{letter-spacing:.18em;color:#e5d6bf;z-index:1;font-size:.68rem}.cta{padding:64px var(--pad);background:var(--gold);color:#16110e;justify-content:space-between;align-items:center;gap:40px;display:flex}.cta h2{max-width:850px;margin-bottom:12px;font-size:clamp(2rem,4vw,4.2rem)}.cta p{color:#302a20;margin-bottom:0}.cta .eyebrow{color:#513b21;margin-bottom:10px}.cta .btn{color:#fff;background:#121212;border-color:#121212;min-width:180px}.cta .btn:hover{background:#2f271a}footer{max-width:var(--max);padding:60px var(--pad) 20px;margin:auto}.footer-main{grid-template-columns:1.45fr .8fr .9fr 1fr;gap:28px;display:grid}.footer-main h4{margin-bottom:18px}.footer-main a:not(.wordmark):not(.btn){color:var(--muted);margin:0 0 10px;font-size:.94rem;display:block}.footer-main a:hover{color:var(--gold)}.footer-main p{margin-top:14px;font-size:.94rem}.footer-bottom{border-top:1px solid var(--border);color:var(--muted);justify-content:space-between;gap:14px;margin-top:40px;padding-top:18px;font-size:.8rem;display:flex}.sub-hero{isolation:isolate;min-height:520px;padding:90px var(--pad);border-bottom:1px solid var(--border);background:radial-gradient(at 90% 30%,#63452766,#0000 65%),#141311;align-items:center;display:flex;position:relative}.sub-hero>div:last-child{max-width:850px}.sub-hero h1{letter-spacing:-.07em;margin-bottom:20px;font-size:clamp(3.3rem,7.2vw,7rem)}.sub-hero h1 span{color:var(--gold)}.sub-hero h2{letter-spacing:-.035em;max-width:700px;font-size:clamp(1.7rem,3vw,3rem)}.sub-hero p:not(.eyebrow){color:#ddd5c8;max-width:570px;margin-bottom:27px;font-size:1.15rem}.sub-hero.dj,.sub-hero.production,.sub-hero.music{background:linear-gradient(90deg,#0b0b0cf1,#0b0b0caa 50%,#0b0b0c33),url(__BASE__images/hero.jpg) 100%/cover no-repeat}.event-detail:after{content:\"\";z-index:-1;background:linear-gradient(90deg,#090909f7,#090909c2 40%,#09090945 100%);position:absolute;inset:0}.event-detail .detail-bg{filter:saturate(.85)}.detail-content{border-bottom:1px solid var(--border);grid-template-columns:1fr 1fr;align-items:center;gap:7vw;display:grid}.detail-list{margin:0;padding:0;list-style:none}.detail-list li{border-bottom:1px solid var(--border);padding:20px 15px 20px 26px;font-size:1.1rem;position:relative}.detail-list li:before{content:\"\";background:var(--gold);width:7px;height:7px;position:absolute;top:29px;left:0;transform:rotate(45deg)}.genre-tags{flex-wrap:wrap;gap:10px;display:flex}.genre-tags span{color:var(--gold);border:1px solid #5d5143;border-radius:3px;padding:9px 14px}.about-hero{padding-top:85px}.about-hero h1{font-size:clamp(3rem,5vw,5.8rem)}.acronym{grid-template-columns:1fr 1fr;gap:12px;font-size:1.5rem;display:grid}.acronym b{color:var(--gold);font-size:1.8rem}.booking-layout{grid-template-columns:.8fr 1.15fr;align-items:start;gap:6vw;max-width:1400px;padding-top:70px;display:grid}.booking-intro{position:sticky;top:120px}.booking-intro h1{margin-bottom:20px;font-size:clamp(3rem,5.8vw,6rem)}.booking-intro>p:not(.eyebrow){font-size:1.05rem}.booking-notice{border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin:28px 0;padding:24px 0}.booking-notice h3{margin-bottom:12px;font-size:1.25rem}.booking-notice p{margin-bottom:0}.form-panel{border:1px solid var(--border);background:#151515;border-radius:5px;padding:clamp(20px,3.7vw,42px)}.form-panel h2{margin-bottom:12px;font-size:clamp(1.75rem,3vw,2.7rem)}.form-grid{grid-template-columns:1fr 1fr;gap:17px 14px;margin-top:24px;display:grid}.form-grid label{color:#eee;font-size:.9rem;font-weight:600;line-height:1.4;display:block}.form-grid label span{color:var(--gold)}.form-grid input,.form-grid select,.form-grid textarea{width:100%;min-width:0;color:var(--text);--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;background:#0e0e0f;border:1px solid #4e4a43;border-radius:3px;margin-top:7px;padding:12px;font-size:1rem;font-weight:400;display:block}.form-grid textarea{resize:vertical}.form-grid .full{grid-column:1/-1}.honey{display:none!important}.form-note{margin-top:18px;margin-bottom:15px;font-size:.83rem;line-height:1.55}.form-note a{color:var(--gold);text-decoration:underline}.form-submit{width:100%}.form-error{color:#ffb8a5;font-size:.9rem}.success-box{background:#1c1e18;border:1px solid #867d45;border-radius:4px;margin-top:25px;padding:22px}.success-mark{color:var(--gold);font-size:2rem}.success-box h2{margin:12px 0;font-size:2rem}.simple-page{max-width:950px;margin:auto;padding:90px 24px}.simple-page h1{margin:25px 0;font-size:clamp(2rem,5vw,4rem)}.simple-page a{color:var(--gold)}.simple-page .btn{color:#111}.inquiry-card,.notice{background:#161616;border:1px solid #393939;margin:20px 0;padding:25px}.inquiry-card h2{font-size:1.5rem}.inquiry-card dl div{grid-template-columns:150px 1fr;gap:15px;margin:8px 0;display:grid}.inquiry-card dt{color:var(--gold)}.inquiry-card dd{white-space:pre-wrap;overflow-wrap:anywhere;margin:0}@media (min-width:1500px){.hero{min-height:750px}.section{padding-inline:0}.brand-strip{min-height:56px}}@media (max-width:1120px){.site-header{height:72px}.nav{gap:14px;font-size:.8rem}.wordmark{font-size:1.5rem}.nav-book{padding:9px 12px}.hero{min-height:600px}.event-grid{grid-template-columns:repeat(2,1fr)}.event-card{min-height:330px}.footer-main{grid-template-columns:1.3fr 1fr 1fr}.footer-main>div:last-child{grid-column:1/-1}.section{padding-inline:var(--pad)}}@media (max-width:900px){.mobile-menu{display:block}.nav{padding:18px var(--pad) 24px;background:#111;border-bottom:1px solid #444;flex-direction:column;align-items:stretch;gap:0;font-size:1rem;display:none;position:absolute;top:71px;left:0;right:0}.nav.open{display:flex}.nav a:not(.btn){border-bottom:1px solid #333;padding:14px 0}.nav-book{margin-top:15px}.hero{min-height:630px}.hero-photo{background-position:65%}.hero-side{display:none}.section-head{display:block}.section-head>p{max-width:580px;margin-top:20px}.music-explorer,.founder,.difference,.detail-content,.booking-layout{grid-template-columns:1fr;gap:30px}.booking-intro{position:static}.promise{grid-template-columns:1fr;gap:25px}.service-grid{grid-template-columns:1fr}.service-card{min-height:unset}.difference-copy{padding:0}.founder-art{min-height:300px}.cta{flex-direction:column;align-items:start}.footer-main{grid-template-columns:1fr 1fr}.footer-main>div:first-child{grid-column:1/-1}.footer-main>div:last-child{grid-column:auto}.sub-hero{min-height:450px}.studio-photo{min-height:330px}}@media (max-width:560px){.hero{min-height:620px;padding-top:80px;padding-bottom:70px}.hero h1{font-size:clamp(3.3rem,13vw,4.65rem)}.hero-photo{background:linear-gradient(90deg,#0b0b0ccf 0%,#0b0b0caa 45%,#0b0b0c55 100%),linear-gradient(#0000 50%,#0b0b0c),url(__BASE__images/hero.jpg) 68%/cover}.hero .actions .btn{width:100%;max-width:355px}.hero .micro{line-height:1.8}.eyebrow{letter-spacing:.11em;font-size:.69rem}.brand-strip{gap:10px;font-size:.62rem}.brand-strip i{width:3px;height:3px}.section{padding-block:55px}.section.promise{padding-block:60px}.event-grid{grid-template-columns:1fr}.event-card{min-height:320px}.section-tail{flex-direction:column;align-items:start}.section-tail .btn{width:100%}.difference,.founder{padding-top:0}.footer-main{grid-template-columns:1fr 1fr;gap:24px}.footer-main>div:first-child,.footer-main>div:last-child{grid-column:1/-1}.footer-bottom{flex-direction:column}.form-grid{grid-template-columns:1fr}.form-panel{padding:22px 16px}.sub-hero{padding-block:70px}.sub-hero h1{font-size:3.7rem}.album-select{gap:10px;padding:11px}.art{flex-basis:60px;width:60px;height:60px}.play-circle{flex-basis:28px;width:28px;height:28px}.album-select strong{font-size:1.05rem}.album-desc{font-size:.8rem}.embed-panel{padding:16px}.book-intro h1{font-size:3.8rem}.cta .btn{width:100%}}@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}}\nhtml.dmz{--sea:#0b0b0c;--deep:#111;--rise:#1e1b17;--line:#31302d;--paper:#f7f4ed;--mute:#bdbab3;--ember:#e5bd7f;--ink:#13110f;--glint:#f7d69e;--read:Arial,Helvetica,sans-serif;height:auto!important}\nhtml.dmz body{height:auto!important;min-height:100%;background:#0b0b0c!important;margin:0!important}\nhtml.dmz .usersite-container-wrap,html.dmz #usersite-container-inner-wrap,html.dmz #usersite-container,html.dmz #container{background:#0b0b0c!important;height:auto!important;min-height:0!important}\nhtml.dmz #container{padding:0!important}\nhtml.dmz :is(#page-header,#site-wide-footer,#page-footer,#site-terms){display:none!important}\nhtml.dmz nav#main-nav.mobile{display:none!important}\n#dmz-top{position:sticky;top:0;z-index:900}\n#dmz-foot{padding-bottom:64px}\n.dz :is(h1,h2,h3,h4,p,a,button,li,label,strong,small,span){text-transform:none;text-shadow:none}\n.dz :is(h1,h2,h3,h4){color:var(--text);font-family:Arial,Helvetica,sans-serif;padding:0}\n.dz .cta h2{color:#16110e}\n.dz .site-header .nav a{position:relative}\n.dz .has-sub{position:relative}\n.dz .sub{display:none}\n@media(min-width:901px){\n.dz .has-sub:is(:hover,:focus-within) .sub{display:block;position:absolute;left:-18px;top:100%;min-width:230px;background:#111;border:1px solid #31302d;border-radius:4px;padding:8px 0;box-shadow:0 18px 40px #000a}\n.dz .has-sub>a{display:block;padding:14px 0}\n.dz .sub a{display:block;padding:11px 18px}}\n@media(max-width:900px){.dz .sub{display:block;padding-left:18px}.dz .sub a{color:var(--muted);display:block}\n.dz .nav{max-height:calc(100dvh - 130px);overflow:auto}.dz .has-sub>a{display:block}.dz .mobile-menu{min-height:44px}}\n.dz .footer-legal{color:#8f8b84;font-size:.78rem;margin:14px 0 0}\n.dz .footer-main a{min-height:0}\n.dz .bz-list{color-scheme:dark;list-style:none;margin:0 0 16px;padding:0;max-height:450px;overflow:auto;border:1px solid var(--border);border-radius:5px}\n.dz .bz-list button{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:14px;align-items:center;width:100%;min-height:54px;padding:8px 14px;background:none;border:0;border-bottom:1px solid var(--border);color:var(--text);text-align:left;font-size:1rem}\n.dz .bz-list button:hover,.dz .bz-list button.on{background:#1e1b17}\n.dz .bz-list .play-circle{margin:0}\n.dz .bz-list button.on .play-circle{background:var(--gold);color:#13110f}\n.dz .bz-list small{color:var(--muted);font-size:.86rem;font-variant-numeric:tabular-nums}\n.dz .embed-panel .actions{justify-content:space-between}\n.dz .play-circle svg,.dz .bz-list svg{width:12px;height:12px;fill:currentColor}\n.dz .form-grid .field{margin:0}\n.dz .form-grid .field__label{color:#eee;font-size:.9rem;font-weight:600;line-height:1.4;display:block;margin:0}\n.dz .form-grid :is(.control,.field__control){display:block;margin:0;padding:0;border:0;background:none}\n.dz .form-grid :is(input,select,textarea){height:auto;min-height:47px;box-shadow:none;font-family:inherit}\n.dz .form-grid .g-recaptcha{grid-column:1/-1}\nhtml.dmz #content-wrap{font-family:var(--read)}\nhtml.dmz.dz-native #page-content-wrap{padding-bottom:40px}\nhtml.dmz.dz-own:not(.dz-home) #page-content-wrap{display:none!important}\nhtml.dmz.dz-home #page-content-wrap moda-section:not(.dmz-keep){display:none!important}\nhtml.dmz moda-section{background-color:#0b0b0c!important;border-top:1px solid #1d1c1b}\nhtml.dmz moda-section media-background{opacity:.12}\nhtml.dmz #page-content-wrap .site-wrap{max-width:1320px!important;padding-left:clamp(22px,5.3vw,90px)!important;padding-right:clamp(22px,5.3vw,90px)!important;box-sizing:border-box}\nhtml.dmz #page-content-wrap :is(p,li,label,input,textarea,select,td,a,h1,h2,h3,h4,.title){font-family:var(--read)!important}\nhtml.dmz #page-content-wrap :is(h1,h2,h3,.heading-primary,.heading-secondary,.heading-blog,.heading-blog a,.row-title,.subtitle){color:var(--paper)!important;font-weight:760!important;letter-spacing:-.045em!important;line-height:1.08!important;text-transform:none!important}\nhtml.dmz #page-content-wrap p{color:var(--mute)}\nhtml.dmz #page-content-wrap .mailing_list_feature h3{font-size:clamp(1.6rem,3vw,2.7rem)!important;margin:0 0 10px!important}\nhtml.dmz #usersite-container #content .button:not(.button-circle,.button-tertiary,.button-nav,.-icon-only){background:var(--ember)!important;border:1px solid var(--ember)!important;color:var(--ink)!important;border-radius:3px!important;font-family:var(--read)!important;font-weight:800!important;letter-spacing:-.012em!important;text-transform:none!important}\nhtml.dmz #usersite-container #content .button:not(.button-circle,.button-tertiary,.button-nav,.-icon-only):hover{background:var(--glint)!important}\nhtml.dmz :is(.button-circle,.button-nav){background:var(--ember)!important;color:var(--ink)!important}\nhtml.dmz .tier-card{background:#121212!important;border:1px solid var(--line);border-radius:4px}\nhtml.dmz #page-content-wrap :is(input[type=text],input[type=email],textarea){background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px!important}\nhtml.dmz .display-album .track-list-item{border-color:var(--line)!important}\nhtml.dmz .display-album .track-list-item.current{background:var(--rise)!important}\nhtml.dmz .music-player .progress{background:var(--line)!important}\nhtml.dmz .music-player .position{background:var(--ember)!important}\nhtml.dmz #page-content-wrap .heading-album{font-size:2rem!important;margin:0 0 6px!important}\n@media(min-width:900px){\nhtml.dmz .display-album .album{display:grid;grid-template-columns:minmax(280px,38%) minmax(0,1fr);gap:56px;align-items:start}\nhtml.dmz .display-album .album>.album-details{position:sticky;top:110px;width:auto!important;display:block!important;margin:0!important}\nhtml.dmz .display-album .album-details>aside{width:100%!important;max-width:none!important;float:none!important;margin:0 0 24px!important;padding:0!important}\nhtml.dmz .display-album .album-details .image-area,html.dmz .display-album .album-details .image-area :is(a,img){width:100%!important;max-width:none!important;height:auto!important;display:block}\nhtml.dmz .display-album .album-info{width:100%!important;float:none!important;margin:0!important;padding:0!important}}\nhtml.dmz .display-swmp{background:#0c0c0df7!important;border-top:1px solid #292724}\nhtml.dmz .display-swmp .player{background:transparent!important}\nhtml.dmz .display-swmp .player-title .title{font-family:var(--read)!important;font-weight:700!important;letter-spacing:-.02em!important;text-transform:none!important}\nhtml.dmz .display-swmp .progress{border-radius:0!important}\nhtml.dmz .dmz-src{height:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;overflow:hidden!important;visibility:hidden!important}\n#dmz-crate{font-family:var(--read);color:var(--paper);text-align:left}\n#dmz-crate *{box-sizing:border-box}\n#dmz-crate button,#dmz-crate select,#dmz-crate input{font-family:var(--read)}\n.dmz-top{background:var(--ember);color:var(--ink);padding:40px max(4vw,18px) 28px}\n.dmz-top h2{font:800 clamp(32px,5.4vw,60px)/1 var(--wide)!important;font-stretch:128%;letter-spacing:-.025em;margin:0 0 22px;color:var(--ink)!important;text-transform:none!important}\n.dmz-find{display:flex;flex-wrap:wrap;gap:10px}\n.dmz-q{flex:1 1 300px;min-width:0;height:54px!important;border:0!important;border-radius:4px;background:var(--paper)!important;color:var(--ink)!important;padding:0 18px!important;font-size:18px!important;margin:0!important}\n.dmz-q::placeholder{color:#6d5a4b;opacity:1}\n.dmz-find select{height:54px;border:2px solid var(--ink)!important;border-radius:4px;background:transparent!important;color:var(--ink)!important;padding:0 12px;font-size:16px;font-weight:600;width:auto;max-width:100%;margin:0;appearance:auto}\n.dmz-find select option{background:var(--paper);color:var(--ink)}\n.dmz-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}\n.dmz-chips button{min-height:44px;padding:0 15px;border:0;border-radius:4px;background:#ffb27f;color:var(--ink);font-size:16px;font-weight:550;cursor:pointer}\n.dmz-chips button:hover{background:var(--paper)}\n.dmz-chips button[aria-pressed=true]{background:var(--ink);color:var(--paper)}\n.dmz-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;padding:16px max(4vw,18px);border-bottom:1px solid var(--line)}\n.dmz-bar span{margin-right:auto;font-size:16px;color:var(--mute)}\n.dmz-bar button{min-height:44px;background:none;border:0;color:var(--paper);font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--ember);cursor:pointer;padding:0 2px}\n.dmz-rows{list-style:none;margin:0;padding:0 0 32px}\n.dmz-row{position:relative;display:grid;grid-template-columns:48px minmax(0,1.5fr) minmax(0,1fr) 52px 128px 44px;gap:18px;align-items:center;margin:0;padding:11px max(4vw,18px);border-bottom:1px solid var(--line)}\n.dmz-row:hover{background:#0f292e}\n.dmz-row.on{background:var(--rise)}\n.dmz-play{width:48px;height:48px;border-radius:50%;border:0;background:var(--rise);color:var(--paper);cursor:pointer;display:grid;place-items:center;padding:0}\n.dmz-row:hover .dmz-play,.dmz-row.on .dmz-play{background:var(--ember);color:var(--ink)}\n.dmz-play svg{width:20px;height:20px;fill:currentColor}\n.dmz-name{min-width:0;font-size:18px;font-weight:650;line-height:1.25;overflow-wrap:anywhere}\n.dmz-name a{color:var(--paper)!important;text-decoration:none}\n.dmz-name a:hover{text-decoration:underline}\n.dmz-name small{display:block;font-size:15px;font-weight:400;color:var(--mute);margin-top:2px}\n.dmz-tags{font-size:15px;line-height:1.4;color:var(--glint)}\n.dmz-len{font-size:15px;color:var(--mute);font-variant-numeric:tabular-nums;text-align:right}\n.dmz-buy{min-height:44px;width:100%;border-radius:4px;border:0;background:var(--paper);color:var(--ink);font-size:16px;font-weight:650;cursor:pointer;padding:0 8px;text-align:center;line-height:1.1;display:grid;place-items:center;text-decoration:none!important}\n.dmz-buy:hover{background:var(--ember)}\n.dmz-buy s{font-weight:400;font-size:13px;opacity:.75}\n.dmz-buy.ask{background:none;box-shadow:inset 0 0 0 1px var(--line);color:var(--paper)!important}\n.dmz-buy.ask:hover{box-shadow:inset 0 0 0 2px var(--ember)}\n.dmz-buy.got{background:var(--glint)}\n.dmz-save{width:44px;height:44px;border:0;background:none;color:var(--mute);cursor:pointer;padding:11px}\n.dmz-save svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;display:block}\n.dmz-save[aria-pressed=true]{color:var(--ember)}\n.dmz-save[aria-pressed=true] svg{fill:currentColor}\n.dmz-rule{position:absolute;left:0;right:0;bottom:0;height:7px;display:none;background:repeating-linear-gradient(90deg,var(--mute) 0 1px,transparent 1px var(--tick,5%))}\n.dmz-row.on .dmz-rule{display:block}\n.dmz-rule i{display:block;height:100%;width:0;background:var(--ember);opacity:.9}\n.dmz-none{padding:48px max(4vw,18px);font-size:18px;color:var(--mute)}\n@media(max-width:760px){\n.dmz-top{padding-top:28px}\n.dmz-find select{flex:1 1 40%}\n.dmz-chips{flex-wrap:nowrap;overflow-x:auto;margin-right:calc(-1*max(4vw,18px));padding-bottom:4px}\n.dmz-chips button{flex:none}\n.dmz-row{grid-template-columns:48px minmax(0,1fr) 96px 44px;gap:4px 12px}\n.dmz-tags{grid-column:2;grid-row:2;font-size:14px}\n.dmz-len{display:none}\n.dmz-play,.dmz-buy,.dmz-save{grid-row:1/3}\n.dmz-buy{grid-column:3}.dmz-save{grid-column:4}\n}\nhtml.dmz .dmz-chips button{color:var(--ink)!important;margin:0!important}\nhtml.dmz .dmz-chips button[aria-pressed=true]{color:var(--paper)!important}\nhtml.dmz .dmz-bar button{color:var(--paper)!important}\nhtml.dmz .dmz-bar select{height:44px;border:1px solid var(--line)!important;border-radius:4px;background:var(--sea)!important;color:var(--paper)!important;font-size:16px;padding:0 10px;margin:0;width:auto}\nhtml.dmz button.dmz-buy{color:var(--ink)!important}\nhtml.dmz .dmz-save{color:var(--mute)!important}html.dmz .dmz-save[aria-pressed=true]{color:var(--ember)!important}\nhtml.dmz #dmz-crate [hidden]{display:none!important}\nhtml.dmz #dmz-crate ol.dmz-rows{padding:0 0 32px!important;margin:0!important;list-style:none!important}\nhtml.dmz #dmz-crate li.dmz-row{margin:0!important;padding:11px max(4vw,18px)!important;list-style:none!important}\nhtml.dmz #dmz-crate li.dmz-row::before{content:none!important}\nhtml.dmz #dmz-crate .dmz-name{overflow-wrap:break-word}\n@media(max-width:760px){\nhtml.dmz #dmz-crate li.dmz-row{grid-template-columns:44px minmax(0,1fr) 76px 32px;gap:2px 12px;padding:12px 10px 12px 18px!important}\n.dmz-play{width:44px;height:44px}.dmz-name{font-size:17px}.dmz-buy{font-size:15px}\n.dmz-save{width:44px;margin-left:-6px}\nhtml.dmz .dmz-bar span{flex:1 0 100%}}\nhtml.dmz .dmz-top{background:#0b0b0c!important;max-width:1320px;margin:0 auto;padding:clamp(40px,5vw,72px) clamp(22px,5.3vw,90px) 26px!important}\nhtml.dmz .dmz-top h2{color:var(--paper)!important;font:760 clamp(2.4rem,4.7vw,5rem)/1.03 var(--read)!important;font-stretch:normal!important;letter-spacing:-.045em!important}\nhtml.dmz .dmz-top h2 em{color:var(--ember);font-style:normal}\nhtml.dmz .dmz-q{background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px!important}\nhtml.dmz .dmz-q::placeholder{color:#a8a5a0}\nhtml.dmz .dmz-find select{background:#0e0e0f!important;color:var(--paper)!important;border:1px solid #4e4a43!important;border-radius:3px;color-scheme:dark;font-weight:400}\nhtml.dmz .dmz-find select option{background:#111;color:var(--paper)}\nhtml.dmz .dmz-chips button{background:none;border:1px solid #5d5143;border-radius:3px;color:var(--ember)!important;font-weight:400}\nhtml.dmz .dmz-chips button:hover{border-color:var(--ember);background:var(--rise)}\nhtml.dmz .dmz-chips button[aria-pressed=true]{background:var(--ember);color:var(--ink)!important}\nhtml.dmz :is(.dmz-bar,.dmz-none),html.dmz #dmz-crate li.dmz-row{padding-left:max(22px,calc((100vw - 1140px)/2))!important;padding-right:max(22px,calc((100vw - 1140px)/2))!important}\nhtml.dmz .dmz-row:hover{background:#151516}\nhtml.dmz .dmz-row.on{background:var(--rise)}\nhtml.dmz .dmz-name{letter-spacing:-.02em}\nhtml.dmz .dmz-tags{color:var(--mute)}\nhtml.dmz .dmz-play{background:none;border:1px solid #706653;color:var(--ember)}\nhtml.dmz button.dmz-buy{background:var(--ember);font-weight:800;border-radius:3px}\nhtml.dmz button.dmz-buy:hover{background:var(--glint)}\nhtml.dmz .dmz-top :is(button,select,input):focus-visible{outline-color:var(--ember)!important}\n@media(max-width:760px){html.dmz .dmz-top h2{font-size:2.4rem!important}html.dmz :is(.dmz-bar,.dmz-none){padding-left:22px!important;padding-right:22px!important}html.dmz #dmz-crate li.dmz-row{padding:12px 14px 12px 22px!important}}\nhtml.dmz .display-swmp{background:#0c0c0d!important}\nhtml.dmz.dz-native .dz .sub-hero{min-height:0;padding-block:clamp(48px,6vw,84px)}\nhtml.dmz.dz-native .dz .sub-hero h1{font-size:clamp(2.8rem,5.4vw,5.2rem);margin-bottom:14px}\nhtml.dmz.dz-native .dz .sub-hero p:last-child{margin-bottom:0}\nhtml.dmz .dmz-top{padding-top:clamp(32px,3.6vw,48px)!important}\nhtml.dmz .dmz-top h2{font-size:clamp(2rem,3.4vw,3.2rem)!important}\n.dz .album-select .art{flex:0 0 100px;width:100px;height:100px}\n.dz .art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2}\n.dz .embed-panel{scroll-margin-top:90px}\n@media(max-width:560px){.dz .album-select .art{flex-basis:76px;width:76px;height:76px}}\n".split('__BASE__').join(BASE);
  var PAGES = {"home":"<section class=\"hero\"><div class=\"hero-photo\"><\/div><div class=\"hero-content\"><p class=\"eyebrow location\"><span><\/span> Independent music &amp; entertainment \u00b7 Houston<\/p><h1>Music that<br><em>moves people.<\/em><\/h1><p class=\"hero-desc\">Exceptional music. Intentional experiences. From the studio to the dance floor \u2014 entertainment that brings people together.<\/p><div class=\"actions\"><a href=\"/booking\" class=\"btn\">Check availability<\/a><a href=\"/music\" class=\"btn btn-outline\">Explore the music<\/a><\/div><p class=\"micro\">DJ &amp; live events <b>\u00b7<\/b> Original music <b>\u00b7<\/b> Creative services<\/p><\/div><div class=\"hero-side\">DMEZURES <span><\/span> EST. 2010<\/div><\/section><div class=\"brand-strip\"><span>FOR MUSIC LOVERS<\/span><i><\/i> <span>MUSIC CREATORS<\/span><i><\/i><span>LOVERS OF MUSIC CREATORS<\/span><\/div><section class=\"section promise\"><div><p class=\"eyebrow\">The Dmezures philosophy<\/p><h2>Vibe without<br><em>vulgarity.<\/em><\/h2><\/div><div class=\"promise-copy\"><p class=\"big-copy\">You shouldn't have to choose between a great party and your personal values.<\/p><p>Music can be clean without being corny. Sophisticated without being boring. Faith-inspired without being preachy. We believe exceptional entertainment can elevate the people who experience it.<\/p><a href=\"/about\" class=\"textlink\">Get to know Dmezures<\/a><\/div><\/section><section class=\"section events\"><div class=\"section-head\"><div><p class=\"eyebrow\">DJ &amp; live entertainment<\/p><h2>Make the moment<br> <em>feel like yours.<\/em><\/h2><\/div><p>Thoughtfully curated music for the people, personalities and purpose of your celebration.<\/p><\/div><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><div class=\"section-tail\"><p class=\"micro\">Illustrative imagery. Explore event types to plan your own experience.<\/p><a class=\"btn btn-outline\" href=\"/dj\">Explore DJ services<\/a><\/div><\/section><section class=\"section difference\"><div class=\"studio-photo\"><span>Rooted in Trap &amp; Soul.<br>Built for more than one genre.<\/span><\/div><div class=\"difference-copy\"><p class=\"eyebrow\">Not just a playlist<\/p><h2>Music from<br>the <em>inside out.<\/em><\/h2><p>A producer's ear changes the way a room feels. We approach live entertainment as an opportunity to shape an experience, not just play tracks.<\/p><div class=\"principle\"><div><h3>Read the room.<\/h3><p>Music for the audience that's actually there.<\/p><\/div><\/div><div class=\"principle\"><div><h3>Build the energy.<\/h3><p>Intention in transitions, timing and mood.<\/p><\/div><\/div><div class=\"principle\"><div><h3>Honor your vision.<\/h3><p>Your people, your preferences, your standards.<\/p><\/div><\/div><\/div><\/section><section class=\"section music-section\"><div class=\"section-head\"><div><p class=\"eyebrow\">Original music<\/p><h2>Find your next <em>soundtrack.<\/em><\/h2><\/div><p>From soulful instrumentals to genre-bending projects, discover a catalog built for more than one mood.<\/p><\/div><div class=\"music-explorer\"><div class=\"music-list\" role=\"group\" aria-label=\"Select an album\"><button class=\"album-select selected\" aria-pressed=\"true\"><span class=\"art fire\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Pop \u00b7 2025<\/small><strong>World On Fire<\/strong><span class=\"album-desc\">A conceptual project \u2014 sound as storytelling.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art lounge\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Neo-soul \u00b7 2025<\/small><strong>Lounge &amp; Listen, Vol. 3<\/strong><span class=\"album-desc\">Walking Edition \u2014 a soundtrack for moving at your own pace.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art drastik\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Hip-hop / Rap \u00b7 2012<\/small><strong>Drastik Mezures<\/strong><span class=\"album-desc\">An earlier chapter in the Dmezures catalog.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><\/div><div class=\"embed-panel\"><p class=\"eyebrow\">Featured release<\/p><h3>World On Fire<\/h3><iframe title=\"Apple Music preview \u2014 World On Fire\" allow=\"autoplay *; encrypted-media *; fullscreen *; clipboard-write\" frameborder=\"0\" height=\"450\" style=\"width:100%;border-radius:12px\" sandbox=\"allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation\" loading=\"lazy\" src=\"https://embed.music.apple.com/us/album/1854646033?theme=dark\"><\/iframe><a class=\"textlink\" href=\"https://music.apple.com/us/album/1854646033\" target=\"_blank\" rel=\"noreferrer\">Open in Apple Music<\/a><\/div><\/div><a href=\"/music\" class=\"btn btn-outline\">Discover the music<\/a><\/section><section class=\"section creative\"><div class=\"section-head\"><div><p class=\"eyebrow\">For creators &amp; brands<\/p><h2>Make something <em>meaningful.<\/em><\/h2><\/div><p>Music is a creative tool, a language, and a way to tell your story.<\/p><\/div><div class=\"service-grid\"><article class=\"service-card\"><div class=\"service-icon icon-0\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Music production<\/h3><p>Custom songs, original instrumentals, brand anthems, songwriting and sonic identities.<\/p><a class=\"textlink\" href=\"/production\">Explore music production<\/a><\/article><article class=\"service-card\"><div class=\"service-icon icon-1\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Music licensing<\/h3><p>Original music for artists, filmmakers, creators, podcasts, businesses and more.<\/p><a class=\"textlink\" href=\"/licensing\">Explore music licensing<\/a><\/article><article class=\"service-card\"><div class=\"service-icon icon-2\" aria-hidden=\"true\"><i><\/i><i><\/i><i><\/i><i><\/i><i><\/i><\/div><h3>Creative experiences<\/h3><p>Music worlds brought to life through stories, visuals, podcasts and multimedia.<\/p><a class=\"textlink\" href=\"/experiences\">Explore creative experiences<\/a><\/article><\/div><\/section><section class=\"section founder\"><div class=\"founder-art\"><span class=\"founder-monogram\">RMH<span>.<\/span><\/span><span>FOUNDER \u00b7 PRODUCER \u00b7 CREATIVE<\/span><\/div><div><p class=\"eyebrow\">Established 2010<\/p><h2>Meet Ryan<br><em>McCormick Harris.<\/em><\/h2><p>Houston-area producer, songwriter, recording artist, entrepreneur and DJ. With more than two decades of combined experience across music, sales, marketing and creative development, Ryan approaches sound with a belief that music has the power to shape how we experience life.<\/p><a href=\"/about\" class=\"textlink\">The story behind Dmezures<\/a><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","dj":"<section class=\"sub-hero dj\"><div><p class=\"eyebrow\">Houston-area DJ &amp; live events<\/p><h1>All the energy.<br><em>None of the compromise.<\/em><\/h1><p>Creating an atmosphere that celebrates your people, respects your values and keeps the music moving.<\/p><a class=\"btn\" href=\"/booking\">Check availability<\/a><\/div><\/section><section class=\"section events\"><div class=\"section-head\"><h2>Find your <em>celebration.<\/em><\/h2><p>From weddings to family reunions, youth events, church anniversaries and company gatherings.<\/p><\/div><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The Dmezures difference<\/p><h2>A producer's ear.<br><em>A DJ's energy.<\/em><\/h2><p>Great music is about more than song choice. It is about pacing, understanding your audience, and bringing genres and generations together.<\/p><\/div><ul class=\"detail-list\"><li>Thoughtful, age-aware playlist development<\/li><li>Music shaped by your cultural and faith preferences<\/li><li>Intentional transitions and energy progression<\/li><li>Respect for the host's vision and audience<\/li><\/ul><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","music":"<section class=\"sub-hero music\"><div><p class=\"eyebrow\">Independent original releases<\/p><h1>Particular.<br><em>Not popular.<\/em><\/h1><p>Rooted in Trap &amp; Soul. Built across genres, moods and musical worlds. Discover original Dmezures music for listening, moving, reflecting and creating.<\/p><a href=\"https://music.apple.com/us/artist/dmezures/1473688553\" target=\"_blank\" rel=\"noreferrer\" class=\"btn\">Explore on Apple Music<\/a><\/div><\/section><section class=\"section music-section\"><h2>Featured <em>releases.<\/em><\/h2><div class=\"music-explorer\"><div class=\"music-list\" role=\"group\" aria-label=\"Select an album\"><button class=\"album-select selected\" aria-pressed=\"true\"><span class=\"art fire\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Pop \u00b7 2025<\/small><strong>World On Fire<\/strong><span class=\"album-desc\">A conceptual project \u2014 sound as storytelling.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art lounge\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Neo-soul \u00b7 2025<\/small><strong>Lounge &amp; Listen, Vol. 3<\/strong><span class=\"album-desc\">Walking Edition \u2014 a soundtrack for moving at your own pace.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><button class=\"album-select \" aria-pressed=\"false\"><span class=\"art drastik\" aria-hidden=\"true\"><span>DM<span class=\"art-line\"><\/span><\/span><\/span><span><small>Hip-hop / Rap \u00b7 2012<\/small><strong>Drastik Mezures<\/strong><span class=\"album-desc\">An earlier chapter in the Dmezures catalog.<\/span><\/span><span class=\"play-circle\" aria-hidden=\"true\">\u25b6<\/span><\/button><\/div><div class=\"embed-panel\"><p class=\"eyebrow\">Featured release<\/p><h3>World On Fire<\/h3><iframe title=\"Apple Music preview \u2014 World On Fire\" allow=\"autoplay *; encrypted-media *; fullscreen *; clipboard-write\" frameborder=\"0\" height=\"450\" style=\"width:100%;border-radius:12px\" sandbox=\"allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation\" loading=\"lazy\" src=\"https://embed.music.apple.com/us/album/1854646033?theme=dark\"><\/iframe><a class=\"textlink\" href=\"https://music.apple.com/us/album/1854646033\" target=\"_blank\" rel=\"noreferrer\">Open in Apple Music<\/a><\/div><\/div><div class=\"actions\"><a class=\"btn btn-outline\" href=\"/listen\">Explore original catalog<\/a><a class=\"btn btn-outline\" href=\"/licensing\">Music for your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">Music for every mood<\/p><h2>Find your <em>frequency.<\/em><\/h2><p>Explore instrumental albums, vocal records, themed collections and experimental projects.<\/p><\/div><div class=\"genre-tags\"><span>Hip-hop<\/span><span>Trap<\/span><span>R&amp;B<\/span><span>Soul<\/span><span>Gospel<\/span><span>Pop<\/span><span>Jazz<\/span><span>Lo-fi<\/span><span>Funk<\/span><span>Electronic<\/span><span>Country crossover<\/span><span>Cinematic<\/span><\/div><\/section>","production":"<section class=\"sub-hero production\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Music production<span>.<\/span><\/h1><p>Custom songs, original instrumentals, brand anthems, songwriting and sonic identities.<\/p><a href=\"/booking?type=Music%20production\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Custom music and songwriting<\/li><li>Original instrumentals and vocal production<\/li><li>Commercial jingles and brand anthems<\/li><li>Advertising soundtracks and theme music<\/li><li>Podcast intros, outros and sonic branding<\/li><li>Creative collaborations<\/li><\/ul><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Music%20production\" class=\"btn\">Start your inquiry<\/a><\/section>","licensing":"<section class=\"sub-hero licensing\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Music licensing<span>.<\/span><\/h1><p>Original music for artists, filmmakers, creators, podcasts, businesses and more.<\/p><a href=\"/booking?type=Licensing\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Instrumental and beat licensing<\/li><li>Commercial music and sync inquiries<\/li><li>Audio files and separated stems<\/li><li>Sample packs, loops and creator resources<\/li><li>Custom arrangements by project<\/li><\/ul><\/section><section class=\"section\"><h2>Explore the existing catalog.<\/h2><p>Browse the original Dmezures music library for inspiration. Contact us to discuss the appropriate licensing arrangement for your intended use.<\/p><a class=\"btn btn-outline\" href=\"/library\">Browse original library<\/a><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Licensing\" class=\"btn\">Start your inquiry<\/a><\/section>","experiences":"<section class=\"sub-hero experiences\"><div><p class=\"eyebrow\">Dmezures creative studio<\/p><h1>Creative experiences<span>.<\/span><\/h1><p>Music worlds brought to life through stories, visuals, podcasts and multimedia.<\/p><a href=\"/booking?type=Creative%20collaboration\" class=\"btn\">Discuss your project<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The possibilities<\/p><h2>Sound with <em>purpose.<\/em><\/h2><p>We'll explore the needs of your project and determine what works for you. Scope and terms are confirmed individually.<\/p><\/div><ul class=\"detail-list\"><li>Concept albums and companion stories<\/li><li>Music videos and visual experiences<\/li><li>Digital publications and creative media<\/li><li>The Dmezures Podcast<\/li><li>Lounge &amp; Listen<\/li><li>The Daily Flip and I Got Next<\/li><\/ul><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">Music worlds<\/p><h2>World News <em>on Fire.<\/em><\/h2><p>Music and a companion novel explore the relationship between systems, power and human experience. Discover the project at the original Dmezures catalog.<\/p><a href=\"/listen\" class=\"btn btn-outline\">Explore the project<\/a><\/div><div><p class=\"eyebrow\">Original content<\/p><h2>The Dmezures <em>Podcast.<\/em><\/h2><p>Conversations about music, culture, creativity and artists' social responsibility.<\/p><a href=\"https://podcasts.apple.com/us/podcast/the-dmezures-podcast/id1621973187\" target=\"_blank\" rel=\"noreferrer\" class=\"btn btn-outline\">Listen to the podcast<\/a><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Creative%20collaboration\" class=\"btn\">Start your inquiry<\/a><\/section>","about":"<section class=\"section founder about-hero\"><div class=\"founder-art\"><span class=\"founder-monogram\">RMH<span>.<\/span><\/span><span>FOUNDER \u00b7 PRODUCER \u00b7 CREATIVE<\/span><\/div><div><p class=\"eyebrow\">Independent since 2010<\/p><h1>Ryan McCormick <em>Harris.<\/em><\/h1><p>Producer, songwriter, recording artist, entrepreneur, creative strategist and DJ. A husband, father and faith-driven creative based in Greater Houston.<\/p><p>Ryan's work combines a foundation in hip-hop culture with a wide range of genres, and a belief that music shapes how people think, celebrate, worship and connect. He is also founder of Tots Mots, an educational music platform for children, families and educators.<\/p><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">What Dmezures stands for<\/p><h2>Music with <em>meaning.<\/em><\/h2><p>For music lovers, music creators, and lovers of music creators.<\/p><\/div><div class=\"acronym\"><div><b>D<\/b>igital<\/div><div><b>M<\/b>usic<\/div><div><b>E<\/b>nergizing<\/div><div><b>Z<\/b>eal<\/div><div><b>U<\/b>niting<\/div><div><b>R<\/b>hythm<\/div><div><b>E<\/b>levating<\/div><div><b>S<\/b>ouls<\/div><\/div><\/section><section class=\"section promise\"><div><p class=\"eyebrow\">Our philosophy<\/p><h2>Vibe without <em>vulgarity.<\/em><\/h2><\/div><div><p class=\"big-copy\">Exceptional entertainment doesn't require compromising your values.<\/p><p>Clean without being corny. Sophisticated without being boring. Faith-rooted without always being religious. Family-friendly without sounding childish.<\/p><\/div><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking\" class=\"btn\">Start your inquiry<\/a><\/section>","booking":"<section class=\"section booking-layout\"><div class=\"booking-intro\"><p class=\"eyebrow\">Greater Houston, Texas<\/p><h1>Your moment.<br><em>Your sound.<\/em><\/h1><p>Let's start a conversation about your event or creative project. Share a few details and we'll review your inquiry.<\/p><div class=\"booking-notice\"><h3>What happens next?<\/h3><p>We review your details, discuss the vision and preferences, and confirm availability and scope before you commit.<\/p><\/div><p class=\"micro\">Prefer to talk about production, licensing or something else? Choose that inquiry type in the form.<\/p><\/div><div class=\"form-panel\"><h2>Contact &amp; booking<\/h2><p class=\"muted\">Fields marked * are required.<\/p><div data-dmz-booking><\/div><\/div><\/section>","weddings":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image wedding\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Weddings<span>.<\/span><\/h1><h2>Your people. Your moment. Your sound.<\/h2><p>From the moments that bring everyone to tears to the ones that bring everyone to the dance floor, music should feel like your story.<\/p><a class=\"btn\" href=\"/booking?type=Wedding%20%2F%20reception\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>A soundtrack shaped around your tastes and traditions<\/li><li>A blend of generations, genres and favorite songs<\/li><li>Intentional energy from meaningful moments to celebration<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Wedding%20%2F%20reception\" class=\"btn\">Start your inquiry<\/a><\/section>","family-events":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image family\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Family &amp; private events<span>.<\/span><\/h1><h2>Everybody can get on this dance floor.<\/h2><p>Birthdays, reunions, graduations and backyard celebrations deserve an atmosphere everyone can enjoy \u2014 from the youngest guest to the oldest.<\/p><a class=\"btn\" href=\"/booking?type=Family%20celebration\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Age-aware, cross-generational music selection<\/li><li>Celebrations built around the people in the room<\/li><li>Respect for your musical preferences and family standards<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Family%20celebration\" class=\"btn\">Start your inquiry<\/a><\/section>","churches":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image church\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Churches &amp; organizations<span>.<\/span><\/h1><h2>Music that honors the room.<\/h2><p>For church anniversaries, ministry gatherings, community events and school celebrations, bring the energy without leaving your values at the door.<\/p><a class=\"btn\" href=\"/booking?type=Church%20%2F%20ministry\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Contemporary music selected with your community in mind<\/li><li>Respect for your faith, culture and event purpose<\/li><li>Positive energy for youth, families and organizations<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Church%20%2F%20ministry\" class=\"btn\">Start your inquiry<\/a><\/section>","private-events":"<section class=\"sub-hero event-detail\"><div class=\"detail-bg event-image private\"><\/div><div><p class=\"eyebrow\">DJ &amp; live entertainment \u00b7 Greater Houston<\/p><h1>Corporate &amp; special events<span>.<\/span><\/h1><h2>Set the tone. Make it memorable.<\/h2><p>Whether it's a company celebration, community festival or private gathering, the music should complement your event's personality and purpose.<\/p><a class=\"btn\" href=\"/booking?type=Corporate%20%2F%20organization\">Check availability<\/a><\/div><\/section><section class=\"section detail-content\"><div><p class=\"eyebrow\">The experience<\/p><h2>Make it <em>your own.<\/em><\/h2><p>Let's talk about how you want your guests to feel. We'll work from your event's purpose and your preferences, bringing a music producer's perspective to the experience.<\/p><\/div><ul class=\"detail-list\"><li>Thoughtful selection for the audience and occasion<\/li><li>A musical flow that supports the event's atmosphere<\/li><li>Professional, intentional event planning conversations<\/li><\/ul><\/section><section class=\"section events\"><h2>More ways to <em>celebrate.<\/em><\/h2><div class=\"event-grid\"><a href=\"/weddings\" class=\"event-card\"><div class=\"event-image wedding\"><\/div><div class=\"event-card-copy\"><h3>Weddings<\/h3><p>Your people. Your moment. Your sound.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/family-events\" class=\"event-card\"><div class=\"event-image family\"><\/div><div class=\"event-card-copy\"><h3>Family &amp; private events<\/h3><p>Everybody can get on this dance floor.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/churches\" class=\"event-card\"><div class=\"event-image church\"><\/div><div class=\"event-card-copy\"><h3>Churches &amp; organizations<\/h3><p>Music that honors the room.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><a href=\"/private-events\" class=\"event-card\"><div class=\"event-image private\"><\/div><div class=\"event-card-copy\"><h3>Corporate &amp; special events<\/h3><p>Set the tone. Make it memorable.<\/p><span class=\"textlink\">Explore events<\/span><\/div><\/a><\/div><p class=\"micro\">Illustrative event imagery.<\/p><\/section><section class=\"cta\"><div><p class=\"eyebrow\">Let\u2019s work together<\/p><h2>Let's make your moment sound unforgettable.<\/h2><p>Tell us about what you have in mind. We\u2019ll start with the details.<\/p><\/div><a href=\"/booking?type=Corporate%20%2F%20organization\" class=\"btn\">Start your inquiry<\/a><\/section>","privacy":"<section class=\"simple-page\"><h1>Inquiry privacy<\/h1><p>When you submit the contact and booking form, it collects the details you provide, along with a submission timestamp and reference ID. The information is stored for reviewing and responding to your inquiry. Please don't submit sensitive information that is not relevant to your event or project.<\/p><p>Access to stored submissions is restricted to the authorized Dmezures owner account. The form does not confirm a booking or process payment. To request a correction or deletion, submit a general inquiry explaining your request and reference ID.<\/p><p>Embedded Apple Music previews and external links are operated by third parties and may be subject to their own privacy practices.<\/p><a class=\"btn\" href=\"/booking?type=General%20inquiry\">Contact Dmezures<\/a><\/section>"};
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
    ['/music', 'Music', [['/listen', 'World News on Fire'], ['/archives', 'Archives'], ['/archives-search', 'Membership']]],
    ['/production', 'Production'], ['/library', 'Licensing'], ['/experiences', 'Experiences'], ['/about', 'About']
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
      links([['/experiences', 'Experiences'], ['/about', 'Our Story'], ['/booking', 'Contact &amp; Booking'], ['https://www.instagram.com/dmezures', 'Instagram']]) +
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
      ['Select inquiry type', 'Wedding / reception', 'Family celebration', 'Church / ministry', 'School / youth event', 'Corporate / organization', 'Private / other event', 'Music production', 'Licensing', 'Creative collaboration', 'General inquiry'].forEach(function (t, i) {
        var o = el('option', '', t); o.value = i ? t : ''; type.appendChild(o);
      });
      type.value = new URLSearchParams(location.search).get('type') || '';
      if (type.selectedIndex < 0) type.selectedIndex = 0;
      label('What are you planning?', type, false, true);
      var details = el('textarea'); details.rows = 4; details.placeholder = 'What are you creating, and how can music help?';
      label('Tell us about your project', details, true);
      msg.hidden = true; msg.style.display = 'none';
      // Phone and type have no field of their own in Bandzoogle's form, so they go at the top of the message.
      function write() { msg.value = 'Inquiry type: ' + type.value + (phone.value ? '\nPhone: ' + phone.value : '') + '\n\n' + details.value; }
      [phone, type, details].forEach(function (n) { n.addEventListener('input', write); n.addEventListener('change', write); });
      write();
      submit.value = 'Send inquiry'; submit.className = 'btn form-submit'; submit.dataset.disableWith = 'Sending...';
      $$('.field', form).forEach(function (f) { if (!f.contains(msg)) f.remove(); else { grid.appendChild(msg); f.remove(); } });
      form.insertBefore(grid, form.firstChild);
      var note = el('p', 'form-note', 'By submitting, you agree that Dmezures may use your information to respond to this inquiry. '), pl = el('a', '', 'Privacy details.');
      pl.href = to('privacy'); note.appendChild(pl);
      form.insertBefore(note, $('.buttons', form) || submit);
      form.appendChild(el('p', 'form-note', 'No commitment. Availability and details are confirmed after review.'));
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
  var SOUNDS = { piano: 'piano|keys|rhodes', guitar: 'guitar', bass: 'bass|sub bass|808', drums: 'drum|percussion|kick|snare|hihat', synth: 'synth', strings: 'strings|violin|cello|pizzicato|pizzacato', horns: 'horn|brass|trumpet|trombone', woodwinds: 'sax|flute|reed|clarinet|woodwind', bells: 'bell|chime', harp: 'harp|harps', choir: 'choir|choral', vocals: 'vocal|vocals|voice|singer' };
  // Licensing instructions repeated on nearly every track. Left in, words like "people" or "membership" would match everything.
  var LEGAL = [/https?:\/\/\S+/gi, /\bwww\.\S+/gi, /use this licen[sc]e for projects[^.]*\.?/gi, /downloading this track means[^.:]*(listed at)?[:.]?/gi,
    /you must register your use[^.]*\.?/gi, /the track is available for unlimited[^.]*\.?/gi, /start a membership by going to:?/gi, /please send us a request at/gi, /licensing info:/gi];
  function norm(s) {
    return ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2018\u2019']/g, '')
      .replace(/\br\s*(&|and|n)\s*b\b/g, 'rnb').replace(/hip[\s-]*hop/g, 'hiphop').replace(/\blo[\s-]*fi\b/g, 'lofi').replace(/hi[\s-]*hat/g, 'hihat')
      .replace(/\bbmp\b/g, 'bpm').replace(/(\d)\s*bpm\b/g, '$1 bpm').replace(/\bbpm(\d)/g, 'bpm $1').replace(/licence/g, 'license')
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
    return {
      text: $$('.track-description', d).filter(function (n) { return !n.classList.contains('track-credits'); }).map(function (n) { return n.textContent.trim(); }).join('\n'),
      album: album ? album.textContent.trim() : ''
    };
  }
  // Fills in everything that search and the filters look at.
  function describe(t, info) {
    var text = info.text;
    LEGAL.forEach(function (r) { text = text.replace(r, ' '); });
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
    return function (t) {
      return (code.length > 4 && /\d/.test(code) && t.isrc.some(function (c) { return c.indexOf(code) > -1; })) ||
        words.every(function (w) { return has(t.text, w); });
    };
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
    var wrap = $('.website-page-library #page-content-wrap');
    if (view().own || !wrap || $('#dmz-crate')) return;
    var sections = $$('moda-section', wrap).filter(function (s) { return $('.display-mini-player .track-list-item', s); });
    if (!sections.length) return;
    var dock = $('#sticky-footer');
    var tracks = readTracks(dock ? sections.concat(dock) : sections);
    if (!tracks.length) return;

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
      moods = known.filter(function (g) { return GENRES.indexOf(g) < 0 && !TEMPOS[g] && !/^\d+$/.test(g); }).slice(0, 14);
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
      if (chips.childNodes.length) return;
      moods.forEach(function (m) {
        var b = el('button', '', m); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { state.mood = state.mood === m ? '' : m; draw(); });
        chips.appendChild(b);
      });
    }
    options();
    top.appendChild(chips);
    box.appendChild(top);

    var bar = el('div', 'dmz-bar'), tally = el('span'), clear = el('button', '', 'Clear filters');
    var mine = el('button'), copy = el('button', '', 'Copy shortlist link');
    tally.setAttribute('role', 'status');
    [clear, mine, copy].forEach(function (b) { b.type = 'button'; });
    clear.addEventListener('click', reset);
    mine.addEventListener('click', function () { state.only = state.only === 'mine' ? '' : 'mine'; draw(); });
    copy.addEventListener('click', function () {
      var url = location.origin + '/library?shortlist=' + saved().join(',');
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
        var w = t.li.closest('.zoogle-music-player');
        if (t.li.classList.contains('current') && w && w.classList.contains('playing')) $('.player .play-button', w).click();
        else t.a.click();
        setTimeout(tick, 60);
      });
      var n = el('div', 'dmz-name'), a = el('a', '', t.title); a.href = t.href; n.appendChild(a);
      if (t.by) n.appendChild(el('small', '', t.by));
      var s = el('button', 'dmz-save'); s.type = 'button'; s.innerHTML = ICON.save;
      s.setAttribute('aria-label', 'Shortlist ' + t.title.trim());
      s.addEventListener('click', function () {
        var ids = saved(), i = ids.indexOf(t.id);
        if (i < 0) ids.push(t.id); else ids.splice(i, 1);
        store.set('dmz-saved', JSON.stringify(ids)); draw();
      });
      t.save = s;
      var rule = el('div', 'dmz-rule'); t.fill = el('i'); rule.appendChild(t.fill);
      if (t.secs) rule.style.setProperty('--tick', (1500 / t.secs) + '%');
      [p, n, el('div', 'dmz-tags', t.tags.join(', ')), el('div', 'dmz-len', t.len), buyControl(t), s, rule]
        .forEach(function (c) { r.appendChild(c); });
    });

    function match(t, ids, asked) {
      return asked(t) &&
        (!state.mood || t.moods.indexOf(state.mood) > -1) && (!state.genre || t.genres.indexOf(state.genre) > -1) &&
        (!state.sound || t.sounds.indexOf(state.sound) > -1) && (!state.tempo || t.tempo === state.tempo) && (!state.set || t.sets.indexOf(state.set) > -1) &&
        (state.only !== 'mine' || ids.indexOf(t.id) > -1) && (state.only !== 'shared' || shared.indexOf(t.id) > -1);
    }
    function draw() {
      var ids = saved(), asked = searchFor(state.q);
      var show = tracks.filter(function (t) { return match(t, ids, asked); });
      var price = function (t) { return t.price == null ? 1e9 : t.price; };
      show.sort({
        title: function (a, b) { return a.title.localeCompare(b.title); },
        short: function (a, b) { return a.secs - b.secs; },
        cheap: function (a, b) { return price(a) - price(b) || a.n - b.n; }
      }[state.sort] || function (a, b) { return a.n - b.n; });
      ol.textContent = '';
      show.forEach(function (t) { ol.appendChild(t.row); });
      tracks.forEach(function (t) { t.save.setAttribute('aria-pressed', String(ids.indexOf(t.id) > -1)); });
      $$('button', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === state.mood)); });
      none.hidden = !!show.length || reading;
      tally.textContent = (state.only === 'shared' ? 'Shared shortlist: ' : '') + show.length + (show.length === 1 ? ' track' : ' tracks') + (reading ? ', still reading descriptions\u2026' : missed ? '. ' + missed + ' descriptions could not be read' : '');
      clear.hidden = !(state.q || state.mood || state.genre || state.tempo || state.sound || state.set || state.only);
      mine.textContent = state.only === 'mine' ? 'Show all tracks' : 'My shortlist (' + ids.length + ')';
      copy.hidden = !ids.length;
      tick();
    }
    function reset() {
      ['q', 'mood', 'genre', 'tempo', 'sound', 'set', 'only'].forEach(function (k) { state[k] = ''; });
      q.value = '';
      $$('select', find).forEach(function (s) { s.value = ''; });
      draw();
    }
    function tick() {
      tracks.forEach(function (t) {
        var w = t.li.closest('.zoogle-music-player');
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
    loadInfo(tracks, function (t, info) {
      if (!t.sets.length && info.album) t.sets.push(info.album);
      describe(t, info);
      if (state.q) draw();
    }, function (failed) { reading = false; missed = failed; options(); draw(); });
  }

  function safely(fn) { try { fn(); } catch (e) { if (window.console) console.warn('Dmezures redesign skipped a step:', e); } }
  function undo() { cleanup.splice(0).forEach(safely); $$('#dmz-top,#dmz-main,#dmz-foot').forEach(function (n) { n.remove(); }); }
  function start() { dress(); if (!document.body) return; safely(shell); safely(player); safely(booking); safely(crate); }

  dress();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // Bandzoogle swaps pages without a full reload so music keeps playing.
  document.addEventListener('turbo:before-cache', undo);
  document.addEventListener('turbo:before-render', undo);
  document.addEventListener('turbo:render', start);
  document.addEventListener('turbo:load', start);
})();
