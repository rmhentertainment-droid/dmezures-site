// Shows the real dmezures.com pages with the redesign added, on this computer only.
// Read-only: anything that would send data (cart, forms, log-in) is refused.
import http from 'http';
import fs from 'fs';
const SITE = 'https://dmezures.com', PORT = 5199;
http.createServer(async (q, s) => {
  if (q.method !== 'GET' && q.method !== 'HEAD') { s.writeHead(403, { 'Content-Type': 'text/plain' }); return s.end('Preview is read-only'); }
  const own = q.url.split('?')[0].match(/^\/__dmz\/(dmezures\.js|images\/[a-z]+\.jpg)$/);
  if (own) {
    s.writeHead(200, { 'Content-Type': own[1].endsWith('.js') ? 'text/javascript' : 'image/jpeg', 'Cache-Control': 'no-store' });
    return s.end(fs.readFileSync(new URL('./' + own[1], import.meta.url)));
  }
  try {
    const target = new URL(q.url, SITE);
    if (target.origin !== SITE) { s.writeHead(400); return s.end(); }
    const h = { 'User-Agent': q.headers['user-agent'] || 'Mozilla/5.0', Accept: q.headers.accept || '*/*' };
    if (q.headers.range) h.Range = q.headers.range;
    const r = await fetch(target, { headers: h, redirect: 'manual' });
    const out = { 'Cache-Control': 'no-store' };
    for (const k of ['content-type', 'content-range', 'accept-ranges']) if (r.headers.get(k)) out[k] = r.headers.get(k);
    if (r.headers.get('location')) out.location = r.headers.get('location').replace(SITE, '');
    let body = Buffer.from(await r.arrayBuffer());
    if ((out['content-type'] || '').includes('text/html')) {
      body = body.toString('utf8').replace(/https:\/\/(www\.)?dmezures\.com(?=[/"'])/g, '').replace(/href=""/g, 'href="/"')
        .replace(/<script[^>]*dmezures-site\/dmezures\.js[^>]*><\/script>/g, '') // the published version, already on the site
        .replace('</head>', '<script src="/__dmz/dmezures.js" data-live="yes"></script></head>');
    }
    s.writeHead(r.status, out); s.end(body);
  } catch (e) { s.writeHead(502, { 'Content-Type': 'text/plain' }); s.end('Could not reach dmezures.com'); }
}).listen(PORT, '127.0.0.1');
