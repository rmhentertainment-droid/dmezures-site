// Combines the design, page wording and behaviour in src/ into dmezures.js, the one file the site loads.
import fs from 'fs';
const at = f => new URL('./' + f, import.meta.url), read = f => fs.readFileSync(at(f), 'utf8');
// The reference design's own stylesheet, limited to our parts so it can't disturb Bandzoogle's cart or forms.
let ref = read('src/reference.css').trim()
  .replace(/^:root\{/, 'html.dmz{')
  .replace('html{scroll-behavior:smooth}', '')
  .replace('body{background:var(--bg);', '&{background:var(--bg);')
  .replaceAll('url(/images/', 'url(__BASE__images/');
const cut = ref.indexOf('*{box-sizing');
ref = ref.slice(0, cut) + '.dz{' + ref.slice(cut).replace(/^\*\{box-sizing:border-box\}/, '&,& *{box-sizing:border-box}') + '}';
const css = (ref + '\n' + read('src/site.css').replace('__CRATE__', () => read('src/library.css')) + '\n' + read('src/commerce.css')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n');
const pages = JSON.parse(read('src/pages.json'));
for (const k in pages) pages[k] = pages[k]
  .replace(/href="https:\/\/dmezures\.com\/(listen|library)" target="_blank" rel="noreferrer"/g, 'href="/$1"')
  .replace(/class="btn( btn-outline)?" href="https:\/\/dmezures\.com\/(listen|library)" target="_blank" rel="noreferrer"/g, 'class="btn$1" href="/$2"')
  .replace(/<form class="booking-form">[\s\S]*?<\/form>/, '<div data-dmz-booking></div>');
const esc = s => JSON.stringify(s).replace(/[^\x00-\x7f]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
// Licensing, membership and DJ: one config file, one rules file, one interface file.
const config = JSON.parse(read('src/commerce.config.json'));
const shop = read('src/commerce-ui.js').replace('__CONFIG__', () => esc(config)).replace('__APPROVED__', () => JSON.stringify(JSON.parse(read('src/approved-tracks.json')))).replace('__CATALOGUE__', () => esc(JSON.parse(read('src/catalogue.json')))).replace('__CORE__', () => read('src/commerce-core.js').replace(/^if \(typeof module.*$/m, ''));
const js = read('src/dmezures.src.js').replace('__SHOP_UI__', () => shop).replace('__CSS__', () => esc(css)).replace('__PAGES__', () => esc(pages).replace(/<\//g, '<\\/'));
if (/[^\x00-\x7f]/.test(js)) throw new Error('Unescaped character in the script');
new Function(js);
fs.writeFileSync(at('dmezures.js'), js);
console.log('Built', js.length, 'characters');
