#!/usr/bin/env node
/**
 * Finds and removes "Illustrative image" / "not a Danika project" / "Stock photo" style labels.
 *
 *   node scripts/remove-image-labels.mjs            -> report only (file:line)
 *   node scripts/remove-image-labels.mjs --write    -> also rewrites alt text / descriptions in place
 *
 * --write only does the safe change: it drops a leading "Illustrative ..." from a string literal and
 * capitalises what follows ("Illustrative image: a plumber..." -> "A plumber..."). Strings that ARE the
 * label (badge or caption text) are reported as MANUAL: delete that element, or the condition that renders it.
 */
import fs from 'node:fs';
import path from 'node:path';

const WRITE = process.argv.includes('--write');
const ROOTS = ['src', 'app', 'pages', 'components', 'lib', 'data', 'content', 'public'].filter((d) => fs.existsSync(d));
const EXT = /\.(tsx?|jsx?|mjs|json|mdx?|css|scss|html)$/i;
const SKIP = /(node_modules|\.next|\.git)/;

// Text that is itself a label/badge/caption.
const LABEL = /(illustrative(\s+(image|photo|service photo|view))?(\s*[·|•-]\s*not a (danika )?project)?|not an? (danika )?project|stock photo|sample (image|photo)|placeholder image|for illustration( only)?)/i;
// Leading "Illustrative ..." inside a longer alt/description string.
const LEAD = /(["'`])Illustrative(?:\s+(?:image|photo|view))?\s*(?::|of)?\s*([A-Za-z])/g;

const manual = [];
let fixed = 0;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p)) continue;
    if (e.isDirectory()) walk(p);
    else if (EXT.test(e.name)) scan(p);
  }
}

function scan(file) {
  let src = fs.readFileSync(file, 'utf8');
  let out = src;
  if (WRITE) {
    out = src.replace(LEAD, (_, q, ch) => { fixed++; return q + ch.toUpperCase(); });
  }
  const lines = out.split('\n');
  lines.forEach((line, i) => {
    if (/illustrative\??:\s*(false|boolean)/.test(line)) return; // the data flag itself (kept false for type compatibility)
    if (/\billustrative\b/i.test(line) || LABEL.test(line)) {
      manual.push(`${file}:${i + 1}  ${line.trim().slice(0, 140)}`);
    }
  });
  if (WRITE && out !== src) fs.writeFileSync(file, out);
}

ROOTS.forEach(walk);
if (WRITE) console.log(`Rewrote ${fixed} alt/description strings.\n`);
if (manual.length) {
  console.log(`${manual.length} line(s) still mention a label. Delete the badge/caption element or its condition:\n`);
  console.log(manual.join('\n'));
  process.exitCode = 1;
} else {
  console.log('No illustrative / not-a-project labels found.');
}
