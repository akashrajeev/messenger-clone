// Clean junk: top-level duplicate dirs that duplicate audio/ and geometries/ content, plus HTML-fallback files with no real counterpart.
import { readFileSync, writeFileSync, readdirSync, statSync, rmSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const PUB = 'C:\\Users\\Akash\\messenger-clone\\public\\assets';
const BASE = 'https://messenger.abeto.co/assets/';

function isBad(p) {
  try {
    const b = readFileSync(p);
    return b.length === 0 || (b[0] === 0x3c && b[1] === 0x21);
  } catch { return true; }
}

// top-level junk dirs (duplicates of audio/ + geometries/ subtrees)
const JUNK_DIRS = ['ambiances', 'camera', 'character', 'dialogues', 'intro', 'music', 'ui', 'image', 'planets', 'birds', 'deliveries', 'emojis', 'controls'];
const AUDIO_SUBDIRS = ['ambiances', 'camera', 'character', 'dialogues', 'intro', 'music', 'ui'];

let moved = 0, removed = 0, kept = 0;
for (const d of JUNK_DIRS) {
  const dir = join(PUB, d);
  if (!existsSync(dir)) continue;
  const targetRoot = AUDIO_SUBDIRS.includes(d) ? join(PUB, 'audio', d) : join(PUB, 'geometries', d);
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const src = join(f.parentPath ?? f.path ?? join(dir, f.name), f.name);
    const rel = src.slice(dir.length + 1);
    const dst = join(targetRoot, rel);
    if (existsSync(dst) && !isBad(dst)) { rmSync(src); removed++; }
    else if (!isBad(src)) { mkdirSync(join(dst, '..'), { recursive: true }); copyFileSync(src, dst); moved++; rmSync(src); }
    else if (isBad(src) && existsSync(dst)) { rmSync(src); removed++; }
    else { kept++; console.log('KEPT (bad, no counterpart):', d + '/' + rel); }
  }
  // remove empty dirs
  try { rmSync(dir, { recursive: true, force: true }); } catch {}
}
console.log({ moved, removed, kept });

// verify key files
for (const f of ['geometries/avatar/avatar-afk1.drc', 'geometries/avatar/avatar-walk.drc', 'geometries/planets/intro/points.drc', 'geometries/planets/present/intro/points.drc', 'images/controls/circles.avif', 'audio/intro/letters.ogg', 'audio/ui/click2.ogg']) {
  const p = join(PUB, f);
  try { const b = readFileSync(p); console.log(f, b.length, isBad(p) ? 'HTML-JUNK' : 'ok'); } catch { console.log(f, 'MISSING'); }
}