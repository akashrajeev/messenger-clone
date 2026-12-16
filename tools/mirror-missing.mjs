// sweep bundle for asset path literals; download any missing from the original site
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
const SRC = 'C:\\Users\\Akash\\messenger-clone\\src-ref\\App3D.js';
const PUB = 'C:\\Users\\Akash\\messenger-clone\\public\\assets';
const EXT = '(drc|avif|glb|gltf|png|jpg|jpeg|ktx2|basis|mp3|ogg|wav|ttf|otf|woff|woff2|json|webp|svg)';
const src = readFileSync(SRC, 'utf8');
const found = new Set();
const re = new RegExp(`["'\`]([A-Za-z0-9_$\\-./{}]+/[A-Za-z0-9_$\\-./{}]*${EXT})["'\`]`, 'g');
let m;
while ((m = re.exec(src))) found.add(m[1]);
// extension-less model paths (loaders append ".drc")
const re2 = /["']((?:avatar|characters)\/[A-Za-z0-9_\-\/]+)["']/g;
while ((m = re2.exec(src))) found.add(m[1] + '.drc');
// also worker files
for (const w of ['dracoworker', 'glyphworker', 'msdfworker', 'geometryworker', 'bitmapworker', 'charactergeoworker', 'collisionworker', 'exrworker']) {
  const p = join(PUB, 'workers', w + '.js');
  if (existsSync(p)) {
    const c = readFileSync(p, 'utf8');
    const re2 = new RegExp(`["'\`]([A-Za-z0-9_\\-./]+${EXT})["'\`]`, 'g');
    let m2;
    while ((m2 = re2.exec(c))) found.add(m2[1]);
  }
}
const candidates = [...found].filter((p) => !p.includes('{') && !p.includes('$'));
// extension-less avatar paths get ".drc" appended by the loader
for (const p of [...candidates]) {
  if (/^avatar\/[a-z0-9\-\/]+$/.test(p)) candidates.push(p + '.drc');
}
console.log('candidates:', candidates.length);
const missing = [];
for (const p of candidates) {
  if (!existsSync(join(PUB, p))) missing.push(p);
}
console.log('missing locally:', missing.length);
for (const p of missing) console.log('  -', p);
let ok = 0, fail = 0;
for (const p of missing) {
  const urls = [`https://messenger.abeto.co/assets/${p}`, `https://messenger.abeto.co/${p}`];
  let done = false;
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        const buf = Buffer.from(await r.arrayBuffer());
        const dest = join(PUB, p);
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, buf);
        ok++;
        done = true;
        break;
      }
    } catch {}
  }
  if (!done) { fail++; console.log('FAILED:', p); }
}
console.log('downloaded:', ok, 'failed:', fail);
// texture loaders resolve against assets/images/; copy controls/ etc. there too
for (const p of candidates) {
  if (p.startsWith('controls/') && existsSync(join(PUB, p))) {
    const alt = 'images/' + p;
    if (!existsSync(join(PUB, alt)) && existsSync(join(PUB, p))) {
      mkdirSync(dirname(join(PUB, alt)), { recursive: true });
      writeFileSync(join(PUB, alt), readFileSync(join(PUB, p)));
      console.log('copied to images/:', alt);
    }
  }
}