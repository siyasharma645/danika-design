#!/usr/bin/env node
/**
 * Verifies every legacy redirect against a running deployment.
 *
 *   npm run build && npm start            # in one terminal
 *   BASE_URL=http://localhost:3000 npm run verify:redirects
 *   BASE_URL=https://staging.example.com npm run verify:redirects
 *
 * For each old URL it checks:
 *   1. status is exactly 301 (not 302/307/308)
 *   2. Location is exactly the mapped destination (single hop, nothing appended/dropped)
 *   3. the destination (minus #fragment) returns 200 directly (no second redirect => no chain, no loop)
 *   4. query strings survive the redirect
 * Plus static checks: duplicate sources, destinations that break the canonical no-trailing-slash format,
 * sources that shadow live routes, redirect-to-redirect chains, and that every URL in the new sitemap
 * still returns 200 (valid new URLs unaffected).
 * Canonical-format checks: each legacy URL without its trailing slash also gives one 301; live pages requested
 * WITH a trailing slash give one 301 to the slash-less URL (which is 200); sitemap URLs have no trailing slash.
 *
 * Exit code is non-zero if anything fails.
 */
import { legacyRedirectMap } from '../legacy-redirects.mjs';

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const get = (path) => fetch(BASE + path, { redirect: 'manual' });

let failures = 0;
const fail = (msg) => { failures += 1; console.log(`  FAIL  ${msg}`); };
const rows = [];

// ---- static checks -------------------------------------------------------------------------------------
const sources = legacyRedirectMap.map(([from]) => from);
const dupes = sources.filter((s, i) => sources.indexOf(s) !== i);
if (dupes.length) fail(`duplicate sources: ${[...new Set(dupes)].join(', ')}`);

const noSlash = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);
const sourceSet = new Set(sources.map(noSlash)); // slash and no-slash forms are the same redirect
for (const [from, to] of legacyRedirectMap) {
  const toPath = to.split('#')[0];
  if (noSlash(toPath) === noSlash(from)) fail(`self-redirect: ${from}`);
  if (toPath.length > 1 && toPath.endsWith('/')) fail(`destination ${to} has a trailing slash (canonical format is no slash)`);
  if (sourceSet.has(noSlash(toPath))) fail(`chain: ${from} -> ${to} but ${toPath} is itself redirected`);
}

// ---- runtime checks ------------------------------------------------------------------------------------
console.log(`Testing ${legacyRedirectMap.length} legacy redirects against ${BASE}\n`);

for (const [from, to] of legacyRedirectMap) {
  const row = { from, to, status: '', location: '', destStatus: '', queryOk: '', result: 'PASS' };
  try {
    const res = await get(from);
    row.status = res.status;
    const loc = res.headers.get('location') || '';
    row.location = loc.replace(BASE, '');
    if (res.status !== 301) { fail(`${from} returned ${res.status}, expected 301`); row.result = 'FAIL'; }
    if (row.location !== to) { fail(`${from} Location "${row.location}" != expected "${to}"`); row.result = 'FAIL'; }

    const dest = await get(to.split('#')[0]);
    row.destStatus = dest.status;
    if (dest.status !== 200) { fail(`${from} destination ${to} returned ${dest.status}, expected 200`); row.result = 'FAIL'; }

    // query-string preservation
    const q = await get(`${from}?utm_source=test&gclid=abc123`);
    const qLoc = (q.headers.get('location') || '').replace(BASE, '');
    const [destPath, hash] = to.split('#');
    const expectedQ = `${destPath}?utm_source=test&gclid=abc123${hash ? `#${hash}` : ''}`;
    row.queryOk = q.status === 301 && qLoc === expectedQ ? 'yes' : 'NO';
    if (row.queryOk !== 'yes') { fail(`${from} query not preserved: got ${q.status} ${qLoc}`); row.result = 'FAIL'; }

    // the same legacy URL requested WITHOUT its trailing slash: also exactly one 301 to the same place
    const bare = await get(from.replace(/\/$/, ''));
    const bareLoc = (bare.headers.get('location') || '').replace(BASE, '');
    if (bare.status !== 301 || bareLoc !== to) { fail(`${from.replace(/\/$/, '')} (no slash) returned ${bare.status} -> "${bareLoc}", expected 301 -> "${to}"`); row.result = 'FAIL'; }
  } catch (e) {
    fail(`${from} request error: ${e.message}`);
    row.result = 'FAIL';
  }
  rows.push(row);
}

// ---- existing valid new URLs must be untouched ---------------------------------------------------------
console.log('\nChecking that every URL in the new sitemap still returns 200 ...');
let sitemapUrls = [];
try {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
} catch (e) { fail(`could not read /sitemap.xml: ${e.message}`); }
let sitemapOk = 0;
for (const p of sitemapUrls) {
  const r = await get(p);
  if (r.status === 200) sitemapOk += 1; else fail(`new URL ${p} returned ${r.status}`);
}
for (const p of sitemapUrls) {
  if (sourceSet.has(noSlash(p))) fail(`redirect source ${p} shadows a live new-site URL`);
  if (p.length > 1 && p.endsWith('/')) fail(`sitemap URL ${p} has a trailing slash (canonical format is no slash)`);
}

// ---- trailing-slash handling for live pages: one 301 to the canonical URL, never a chain ----------------
console.log('\nChecking trailing-slash requests for live pages (expect one 301 to the no-slash URL) ...');
let slashOk = 0;
const slashTargets = sitemapUrls.filter((p) => p !== '/');
for (const p of slashTargets) {
  const r = await get(`${p}/`);
  const loc = (r.headers.get('location') || '').replace(BASE, '');
  if (r.status === 301 && loc === p) slashOk += 1; else fail(`${p}/ returned ${r.status} -> "${loc}", expected 301 -> "${p}"`);
}
// canonical <link> in each page must equal its own URL (no trailing slash)
let canonOk = 0;
for (const p of sitemapUrls) {
  const html = await (await get(p)).text();
  const m = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/) || html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/);
  const canonPath = m ? new URL(m[1], BASE).pathname : null;
  if (canonPath === p) canonOk += 1; else fail(`canonical for ${p} is ${m ? m[1] : 'missing'}, expected path ${p}`);
}

// ---- report --------------------------------------------------------------------------------------------
const pad = (s, n) => String(s).padEnd(n);
console.log('\n' + [pad('RESULT', 7), pad('OLD URL', 64), pad('ST', 4), pad('DEST', 5), pad('QRY', 4), 'LOCATION'].join(' '));
for (const r of rows) console.log([pad(r.result, 7), pad(r.from, 64), pad(r.status, 4), pad(r.destStatus, 5), pad(r.queryOk, 4), r.location].join(' '));

const passed = rows.filter((r) => r.result === 'PASS').length;
console.log(`\nRedirects: ${passed}/${rows.length} passed`);
console.log(`New sitemap URLs returning 200: ${sitemapOk}/${sitemapUrls.length}`);
console.log(`Trailing-slash requests -> single 301 to canonical: ${slashOk}/${slashTargets.length}`);
console.log(`Pages whose canonical equals their own URL: ${canonOk}/${sitemapUrls.length}`);
console.log(failures ? `\n${failures} failure(s)` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
