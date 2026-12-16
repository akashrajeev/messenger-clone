// Re-validate every mirrored binary asset: HTML fallback pages (< 5KB, starts with "<!DOCTYPE") are re-fetched from the correct path prefix.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const PUB = 'C:\\Users\\Akash\\messenger-clone\\public\\assets';
const BASE = 'https://messenger.abeto.co/assets/';

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

function isHtml(p) {
  try {
    const b = readFileSync(p);
    if (b.length === 0) return true;
    return b[0] === 0x3c && b[1] === 0x21; // "<!"
  } catch { return true; }
}

const suspects = [...walk(PUB)].filter(isHtml);
console.log('HTML-fallback or empty files:', suspects.length);

let fixed = 0, failed = 0;
for (const p of suspects) {
  const rel = relative(PUB, p).replace(/\\/g, '/');
  // correct remote layout: assets/<top-dir>/... where top-dir is known
  const prefixes = [];
  if (rel.startsWith('geometries/')) prefixes.push(BASE + rel);
  else if (rel.startsWith('images/')) prefixes.push(BASE + rel, BASE + rel.slice(7));
  else if (rel.startsWith('audio/')) prefixes.push(BASE + rel, BASE + 'audio/' + rel.slice(6));
  else prefixes.push(BASE + rel, BASE + 'geometries/' + rel, BASE + 'images/' + rel);
  let done = false;
  for (const u of prefixes) {
    try {
      const r = await fetch(u);
      if (!r.ok) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length === 0 || (buf[0] === 0x3c && buf[1] === 0x21)) continue;
      writeFileSync(p, buf);
      fixed++; done = true;
      console.log('FIXED', rel, '(' + buf.length + ' bytes)');
      break;
    } catch {}
  }
  if (!done) { failed++; console.log('STILL BAD:', rel); }
}
console.log('fixed:', fixed, 'failed:', failed);

// sanity: report magic bytes of key avatar files
for (const f of ['geometries/avatar/avatar.drc', 'geometries/avatar/avatar-bones.drc', 'geometries/npcs/present/alien/alien.drc']) {
  const p = join(PUB, f);
  try { const b = readFileSync(p); console.log(f, b.length, b.subarray(0, 6).toString('hex')); } catch (e) { console.log(f, 'MISSING'); }
}