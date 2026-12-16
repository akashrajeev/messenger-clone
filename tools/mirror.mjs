// Mirrors all messenger.abeto.co assets into public/ preserving URL paths
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = 'C:\\Users\\Akash\\messenger-clone\\public';
const BASE = 'https://messenger.abeto.co/';

const urls = new Set();

// 1) from captured requests
try {
  const reqs = JSON.parse(await (await import('node:fs/promises')).readFile('C:\\Users\\Akash\\messenger-clone\\capture\\requests.json', 'utf8'));
  for (const r of reqs) if (r.url.startsWith(BASE) && !r.url.endsWith('/')) urls.add(r.url);
} catch {}

// 2) catalog extracted from the bundle (root inferred by extension)
const catalog = `./planets/present/beachfoam_vfx.drc
./planets/present/waterfall_inlet_vfx.drc
./planets/present/waterfall_vfx.drc
./planets/present/waterfallsplash_vfx.drc
/planets/intro/points.drc
ambiances/base.ogg
ambiances/beach.ogg
ambiances/city.ogg
ambiances/factory.ogg
ambiances/forest.ogg
ambiances/temple.ogg
ambiances/waterfalls.ogg
atlas.png
birds/1.drc
birds/2.drc
birds/curve-1.drc
birds/curve-2.drc
butterfly-front-highq.ktx2
butterfly-highq.ktx2
camera/whoosh2.ogg
camera/zoom-in-5.ogg
camera/zoom-off-5.ogg
character/bubble-ends.ogg
character/bubble-starts.ogg
character/clothes.ogg
character/emoji-ends1.ogg
character/emoji-ends2.ogg
character/emoji-ends3.ogg
character/emoji-starts1.ogg
character/emoji-starts2.ogg
character/emoji-starts3.ogg
character/footsteps-water.ogg
character/footsteps4.ogg
character/jump-land.ogg
character/jump-start.ogg
clouds_noise_512.ktx2
clouds_noise_64.ktx2
deliveries/clothes.drc
deliveries/letterwet.drc
deliveries/note.drc
deliveries/offering.drc
deliveries/postcard.drc
deliveries/samplebox.drc
dialogues/female1.ogg
dialogues/female2.ogg
dialogues/female3.ogg
dialogues/male1.ogg
dialogues/male2.ogg
dialogues/male3.ogg
dialogues/quest.ogg
dialogues/wtf.ogg
eye-highq.ktx2
galaxy.ktx2
grass-blades-highq.ktx2
intro/button-out.ogg
intro/button-turn.ogg
intro/letters.ogg
intro/rune1.ogg
intro/rune2.ogg
intro/rune3.ogg
intro/rune4.ogg
lut.ktx2
mainchar-eye-highq.ktx2
mouth-highq.ktx2
music/bgmusic-highq.ogg
music/bgmusic-mobile.ogg
music/musician.ogg
noise-simplex-layered-blur-highq.ktx2
noise-simplex-layered-pixellated-highq.ktx2
noises-terrain.ktx2
particle_sprites.ktx2
planets/present/intro/button.drc
planets/present/intro/clouds.drc
planets/present/intro/galaxies.drc
planets/present/intro/title_vertical.drc
planets/present/intro/trees.drc
planets/present/intro/water.drc
planets/present/smoke-1.drc
planets/present/water.drc
trails-noise.ktx2
tree-leaves-detail.ktx2
tree-leaves.ktx2
ui/arrow.icon
ui/buttons2.ogg
ui/click2.ogg
ui/click3.ogg
ui/cross.icon
ui/customize.ogg
ui/hover2.ogg
ui/npc-icons/active.icon
ui/npc-icons/inactive.icon
ui/openbox-checklist.ogg
ui/openbox-emote.ogg
ui/openbox1.ogg
ui/openbox2.ogg
ui/paper1.ogg
ui/paper4.ogg
ui/quest-complete.ogg
ui/quests/cave.icon
ui/quests/complete.icon
ui/quests/flowerlady.icon
ui/quests/frebi.icon
ui/quests/frieb.icon
ui/quests/house.icon
ui/quests/musician.icon
ui/quests/officeworker.icon
ui/quests/temple.icon
ui/sidebuttons/poo.icon
ui/title.ogg
uv/uvchecker-srgb.ktx2
uv/uvchecker-srgb.png
water-noises-highq.ktx2`;

const rootFor = (p) => {
  p = p.replace(/^\.\//, '');
  if (/\.(drc)$/.test(p)) return `assets/geometries/${p}`;
  if (/\.(ogg)$/.test(p)) return `assets/audio/${p}`;
  if (/\.(font)$/.test(p)) return `assets/fonts/${p}`;
  return `assets/images/${p}`;
};
for (const line of catalog.split('\n')) {
  const p = line.trim();
  if (!p) continue;
  urls.add(BASE + rootFor(p));
}

// 3) npcs (full set from bundle)
const npcs = ['alien','boss','caveman','chef','diver','factory-worker-a','factory-worker-b','factory-worker-c','female-scientist','fox','male-scientist','mountainman','musician','office-worker','oldwoman','owl','scout','threekid','young-lady'];
const npcFiles = {
  alien: ['', '-bones', '-idle'], boss: ['', '-bones', '-idle'], caveman: ['', '-bones', '-idle'], chef: ['', '-bones', '-idle'],
  diver: ['', '-bones', '-idle', '-talk', '-talk-idle'], 'factory-worker-a': ['', '-bones', '-idle'], 'factory-worker-b': ['', '-bones', '-talk', '-walk', 'curve-1'],
  'factory-worker-c': ['', '-bones', '-idle'], 'female-scientist': ['', '-bones', '-idle'], fox: ['', '-bones', '-idle'], 'male-scientist': ['', '-bones', '-idle'],
  mountainman: ['', '-bones', '-idle'], musician: ['', '-bones', '-idle', '-talk'], 'office-worker': ['', '-alt', '-bones', '-idle', '-idle-talk', '-talk', '-walk', '-walk-alt'],
  oldwoman: ['', '-bones', '-idle'], owl: ['', '-bones', '-idle'], scout: ['', '-bones', '-idle'], threekid: ['', '-bones', '-idle'], 'young-lady': ['', '-bones', '-idle', '-talk', '-talk-idle'],
};
for (const [npc, files] of Object.entries(npcFiles))
  for (const f of files) urls.add(`${BASE}assets/geometries/npcs/present/${npc}/${npc}${f}.drc`);
urls.add(`${BASE}assets/geometries/npcs/present/tall-man-curve.drc`);

// 4) planet terrain files (dynamic patterns, chunks:10)
for (const lod of ['full', 'full-lod-1', 'full-lod-2', 'full-lod-3'])
  for (let i = 0; i < 10; i++) {
    urls.add(`${BASE}assets/geometries/planets/present/${lod}_${i}.drc`);
    urls.add(`${BASE}assets/geometries/planets/present/low/${lod}_${i}.drc`);
  }
for (const t of ['grass','butterflies','hitmesh_0','hitmesh_1','hitmesh_2','hitmesh_3','hitmesh_4','tree-leaves_0','tree-leaves_1','tree-leaves_2','tree-leaves_3','tree-leaves_4','water','cables-1','cables-2'])
  urls.add(`${BASE}assets/geometries/planets/present/${t}.drc`);
for (const t of ['tree-leaves_0','tree-leaves_1','tree-leaves_2','tree-leaves_3','tree-leaves_4'])
  urls.add(`${BASE}assets/geometries/planets/present/low/${t}.drc`);
for (const t of ['planet','water','trees','clouds','button','title_vertical','galaxies','points'])
  urls.add(`${BASE}assets/geometries/planets/present/intro/${t}.drc`);
urls.add(`${BASE}assets/geometries/planets/intro/points.drc`);

// 5) avatar accessories
const acc = ['base','hair1','hair2','hair3','hair4','hair5','hair6','hair7','top1','top2','top3','top4','top5','top6','top7','top8','top9','bottom1','bottom2','bottom3','bottom4','bottom5','bottom6','bottom7','shoes1','shoes2','shoes3','shoes4','shoes5','shoes6','shoes7'];
for (const a of acc) urls.add(`${BASE}assets/geometries/avatar/accessories/${a}.drc`);
for (let i = 1; i <= 10; i++) urls.add(`${BASE}assets/geometries/emojis/${i}.drc`);

// 6) fonts extras
for (const f of ['heading','planet','REM-Medium','UglyDave-Alternates-optimized']) {
  urls.add(`${BASE}assets/fonts/${f}.font`);
  urls.add(`${BASE}assets/fonts/${f}.json`);
  urls.add(`${BASE}assets/fonts/${f}-datatexture.ktx2`);
}

// 7) libs & misc
urls.add(`${BASE}assets/libs/basis/basis_transcoder.js`);
urls.add(`${BASE}assets/libs/basis/basis_transcoder.wasm`);
urls.add(`${BASE}assets/favicon32-BC0QIL61.png`);
urls.add(`${BASE}assets/favicon16-B6JSd80n.png`);
urls.add(`${BASE}assets/images/social.jpg`);

// workers (keep original compiled workers in public for the clone)
const workers = ['bitmapworker-DtCLhbWB','charactergeoworker-D8pdYVWP','collisionworker-eT5h7hIA','dracoworker-9mmlh0V-','exrworker-Dm3Bkfzh','geometryworker-WyEueJn9','glyphworker-DoaYwstb','msdfworker-DGxypdow'];
for (const w of workers) urls.add(`${BASE}assets/${w}.js`);

let ok = 0, missing = 0;
const missingList = [];
const queue = [...urls];
const CONC = 12;
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    const rel = url.slice(BASE.length);
    const dest = join(ROOT, rel);
    if (existsSync(dest) && (await import('node:fs/promises')).stat) {
      try { const st = await (await import('node:fs/promises')).stat(dest); if (st.size > 0) { ok++; continue; } } catch {}
    }
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) { missing++; missingList.push(`${res.status} ${rel}`); continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, buf);
      ok++;
    } catch (e) { missing++; missingList.push(`ERR ${rel} ${e.message}`); }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(`mirrored ok: ${ok}, missing: ${missing}`);
console.log(missingList.join('\n'));