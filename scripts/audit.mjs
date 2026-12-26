#!/usr/bin/env node
// Usage: node audit.mjs https://example.com [--max=200]
// Crawls sitemap.xml (or falls back to the home page links) and checks launch basics.
// Requires Node 18+. No dependencies.

const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node audit.mjs <base-url> [--max=200]

Crawls sitemap.xml (or falls back to the home page) and verifies launch basics:
  - robots.txt (with Sitemap line), sitemap.xml, favicon, real HTTP 404
  - HTTPS and security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy)
  - Unique <title>, meta description, canonical tag, and exactly one <h1> per page
  - Open Graph and Twitter share tags, JSON-LD schema, alt text, breadcrumbs
  - Banned patterns: em dashes, lorem ipsum, purple gradients, emoji in content
  - Script bundle sizes and publicly served production source maps

Options:
  --max=<n>   Maximum pages to crawl (default: 200)
  -h, --help  Show this help message

Exit codes: 0 = no failures, 1 = failures found, 2 = invalid usage`);
  process.exit(args.length ? 0 : 2);
}

const rawBase = args.find(a => !a.startsWith('-')) || '';
if (!/^https?:\/\//i.test(rawBase)) {
  console.error('Error: <base-url> must start with http:// or https:// (example: node audit.mjs http://localhost:3000)');
  process.exit(2);
}
const base = rawBase.replace(/\/$/, '');
const maxRaw = Number((args.find(a => a.startsWith('--max=')) || '--max=200').split('=')[1]);
const max = Number.isFinite(maxRaw) && maxRaw > 0 ? Math.floor(maxRaw) : 200;

const fails = [];
const warns = [];
const fail = (u, m) => fails.push(`FAIL ${u}: ${m}`);
const warn = (u, m) => warns.push(`WARN ${u}: ${m}`);

const get = async (url, opts = {}) => {
  try { return await fetch(url, { redirect: 'manual', ...opts }); }
  catch (e) { return null; }
};
const discard = async (r) => { try { await r?.body?.cancel(); } catch {} };
const match1 = (html, re) => (html.match(re) || [])[1];

// Site-wide files
const robots = await get(base + '/robots.txt');
if (!robots || robots.status !== 200) { fail('/robots.txt', 'missing'); await discard(robots); }
else if (!/sitemap:/i.test(await robots.text())) fail('/robots.txt', 'no Sitemap line');

const sm = await get(base + '/sitemap.xml');
let urls = [];
if (!sm || sm.status !== 200) { fail('/sitemap.xml', 'missing'); await discard(sm); }
else {
  const xml = await sm.text();
  urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1]);
  if (!urls.length) fail('/sitemap.xml', 'no <loc> entries');
}
if (!urls.length) urls = [base + '/'];

const fav = await get(base + '/favicon.ico');
await discard(fav);
const homeRes = await get(base + '/');
const home0 = homeRes ? await homeRes.text() : '';
if ((!fav || fav.status !== 200) && !/rel=["'](?:shortcut )?icon["']/i.test(home0)) fail('/', 'no favicon');

// 404 behaviour
const nf = await get(base + '/this-page-should-not-exist-' + Date.now());
if (!nf || nf.status !== 404) fail('404', `unknown URL returned ${nf ? nf.status : 'no response'}, expected 404`);
await discard(nf);

// HTTPS and headers on home
if (!base.startsWith('https://') && !/localhost|127\.0\.0\.1/.test(base)) fail('/', 'not served over HTTPS');
if (homeRes) {
  for (const k of ['content-security-policy', 'x-content-type-options', 'referrer-policy']) {
    if (!homeRes.headers.get(k)) warn('/', `missing header ${k}`);
  }
  if (!homeRes.headers.get('strict-transport-security') && base.startsWith('https://')) warn('/', 'missing HSTS');
  if (homeRes.headers.get('x-powered-by')) warn('/', 'x-powered-by header exposed');
}

const titles = new Map();
const descs = new Map();
const scripts = new Set();

for (const url of urls.slice(0, max)) {
  const res = await get(url);
  if (!res) { fail(url, 'no response'); continue; }
  if (res.status !== 200) { fail(url, `status ${res.status}`); await discard(res); continue; }
  const html = await res.text();
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, '');

  const title = match1(html, /<title[^>]*>([\s\S]*?)<\/title>/i)?.trim();
  if (!title) fail(url, 'missing <title>');
  else { if (titles.has(title)) fail(url, `duplicate title with ${titles.get(title)}`); titles.set(title, url); }

  const desc = match1(html, /<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i)
    || match1(html, /<meta[^>]+content=["']([^"']*)["'][^>]*name=["']description["']/i);
  if (!desc) fail(url, 'missing meta description');
  else { if (descs.has(desc)) fail(url, `duplicate description with ${descs.get(desc)}`); descs.set(desc, url);
    if (desc.length < 70 || desc.length > 170) warn(url, `description length ${desc.length}`); }

  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) fail(url, 'missing canonical');
  const h1s = (body.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) fail(url, `${h1s} <h1> elements, expected 1`);
  if (!/<html[^>]+lang=/i.test(html)) fail(url, 'missing html lang');
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) fail(url, 'missing viewport');
  if (!/property=["']og:image["']/i.test(html)) fail(url, 'missing og:image');
  if (!/property=["']og:title["']/i.test(html)) warn(url, 'missing og:title');
  if (!/name=["']twitter:card["']/i.test(html)) warn(url, 'missing twitter:card');
  if (!/application\/ld\+json/i.test(html)) warn(url, 'no JSON-LD structured data');

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=/i.test(m[0])) fail(url, `img without alt: ${m[0].slice(0, 80)}`);
  }
  if (body.includes('\u2014')) fail(url, 'em dash found in content');
  if (/lorem ipsum/i.test(body)) fail(url, 'lorem ipsum found');
  if (/linear-gradient\([^)]*(#(?:7c3aed|8b5cf6|a855f7|6366f1|9333ea|c026d3)|purple|violet|indigo)/i.test(html))
    warn(url, 'purple/indigo gradient detected');
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body)) warn(url, 'emoji in content, make sure none are used as icons');
  if (url !== base + '/' && !/breadcrumb/i.test(html)) warn(url, 'no breadcrumb markup');
  if (body.replace(/<[^>]+>/g, '').trim().length < 200) warn(url, 'very little server-rendered text (is SSR working?)');

  for (const m of html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)) {
    try { scripts.add(new URL(m[1], url).href); } catch {}
  }
}

// Bundles: size and source maps
for (const s of scripts) {
  if (!s.startsWith(base)) continue;
  const r = await get(s);
  if (!r || r.status !== 200) { fail(s, 'script not loadable'); await discard(r); continue; }
  const buf = await r.arrayBuffer();
  const kb = buf.byteLength / 1024;
  if (kb > 300) fail(s, `${kb.toFixed(0)} KB raw, split or shrink this bundle`);
  else if (kb > 150) warn(s, `${kb.toFixed(0)} KB raw`);
  const text = new TextDecoder().decode(buf.slice(Math.max(0, buf.byteLength - 300)));
  if (/sourceMappingURL=/.test(text)) fail(s, 'sourceMappingURL present');
  const map = await get(s + '.map');
  if (map && map.status === 200) fail(s + '.map', 'source map publicly served');
  await discard(map);
}

console.log(`Checked ${Math.min(urls.length, max)} pages, ${scripts.size} scripts`);
warns.forEach(w => console.log(w));
fails.forEach(f => console.log(f));
console.log(`\n${fails.length} failures, ${warns.length} warnings`);
console.log('Reminder: also verify console errors, Lighthouse, axe, and legal text manually.');
process.exitCode = fails.length ? 1 : 0;
