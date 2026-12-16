// Splits the prettier-formatted App3D.js bundle into readable ES modules.
import * as acorn from 'acorn';
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'C:\\Users\\Akash\\messenger-clone\\src-ref\\App3D.js';
const OUT = 'C:\\Users\\Akash\\messenger-clone\\src\\lib\\chunks';
const PUBLIC = 'C:\\Users\\Akash\\messenger-clone\\public\\assets';

const src = readFileSync(SRC, 'utf8');
const lines = src.split('\n');
const lineOf = (idx) => {
  // binary search line starts
  let lo = 0, hi = lines.length;
  let pos = 0; const starts = [];
  return idx; // placeholder
};
// build index: char offset -> line number
const lineStarts = [0];
for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
const lineAt = (offset) => {
  let lo = 0, hi = lineStarts.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= offset) lo = mid; else hi = mid - 1; }
  return lo + 1; // 1-based
};

const CHUNKS = [
  { name: 'vendor-svelte-runtime', ranges: [[1, 1352]] },
  { name: 'vendor-three-core', ranges: [[1353, 30818]] },
  { name: 'vendor-tween', ranges: [[31259, 31393]] },
  { name: 'vendor-svgloader', ranges: [[31517, 33052]] },
  { name: 'vendor-ktx2-gltf', ranges: [[34689, 36031], [36032, 39654]] },
  { name: 'vendor-postprocessing', ranges: [[39684, 45912]] },
  { name: 'app-core', ranges: [[30819, 31258], [31394, 31516], [33053, 34688], [39655, 39661], [39662, 39683]] },
  { name: 'app-world', ranges: [[45913, 56432]] },
  { name: 'app-characters', ranges: [[56433, 63400]] },
  { name: 'app-npcs', ranges: [[63401, 71350]] },
  { name: 'app-ui', ranges: [[71351, 76363]] },
];

const ast = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'module', locations: false });

const stmts = ast.body.map((s) => ({ node: s, startLine: lineAt(s.start), endLine: lineAt(s.end) }));

// assign statements to chunks by start line
const chunkOfStmt = new Map();
for (const st of stmts) {
  for (const ch of CHUNKS) {
    if (ch.ranges.some(([a, b]) => st.startLine >= a && st.startLine <= b)) { chunkOfStmt.set(st, ch); break; }
  }
}

// sanity: report unassigned statements in the app region
const unassigned = stmts.filter((s) => s.startLine >= 1353 && s.startLine <= 76363 && !chunkOfStmt.has(s));
console.log('unassigned statements in region:', unassigned.length);
for (const s of unassigned.slice(0, 20)) console.log('  ', s.startLine, src.slice(s.node.start, s.node.start + 80).replace(/\n/g, ' '));

// collect declared names per chunk
const declaredByChunk = new Map(CHUNKS.map((c) => [c.name, new Set()]));
const nameToChunk = new Map();
const addDecl = (chunkName, name) => {
  if (!name) return;
  declaredByChunk.get(chunkName).add(name);
  if (nameToChunk.has(name)) console.log('DUP DECL', name, nameToChunk.get(name), chunkName);
  nameToChunk.set(name, chunkName);
};
const collectDecl = (node, chunkName) => {
  if (!node) return;
  if (node.type === 'ClassDeclaration' || node.type === 'FunctionDeclaration') { addDecl(chunkName, node.id.name); return; }
  if (node.type === 'VariableDeclaration') {
    for (const d of node.declarations) {
      if (d.id.type === 'Identifier') addDecl(chunkName, d.id.name);
      else if (d.id.type === 'ObjectPattern' || d.id.type === 'ArrayPattern') {
        const walk = (p) => { if (!p) return; if (p.type === 'Identifier') addDecl(chunkName, p.name); else if (p.type === 'Property') walk(p.value); else if (p.type === 'ArrayPattern') p.elements.forEach(walk); else if (p.type === 'AssignmentPattern') walk(p.left); else if (p.type === 'RestElement') walk(p.argument); };
        walk(d.id);
      }
    }
    return;
  }
  if (node.type === 'ExportNamedDeclaration') { collectDecl(node.declaration, chunkName); }
};
for (const [st, ch] of chunkOfStmt) collectDecl(st.node, ch.name);

// ---- free symbol analysis per chunk ----
const GLOBALS = new Set(('window document console Math JSON Promise Array Object String Number Boolean Map Set WeakMap WeakSet Symbol Proxy Reflect Date RegExp Error TypeError RangeError SyntaxError EvalError BigInt Function Generator AsyncFunction parseInt parseFloat isFinite isNaN undefined NaN Infinity null true false this arguments globalThis self top parent frames location navigator history performance screen requestAnimationFrame cancelAnimationFrame setTimeout clearTimeout setInterval clearInterval setInterval fetch XMLHttpRequest WebSocket Worker SharedWorker Image ImageBitmap createImageBitmap Blob File FileReader URL URLSearchParams TextDecoder TextEncoder AbortController AbortSignal Event CustomEvent MessageChannel MessagePort structuredClone queueMicrotask requestIdleMutationObserver IntersectionObserver ResizeObserver MutationObserver PerformanceObserver crypto localStorage sessionStorage IndexedDB atob btoa encodeURIComponent decodeURIComponent encodeURI decodeURI Intl AudioContext webkitAudioContext OfflineAudioContext GainNode HTMLElement Element Node Document Fragment SVGElement CanvasRenderingContext2D WebGLRenderingContext WebGL2RenderingContext HTMLCanvasElement OffscreenCanvas devicePixelRatio innerWidth innerHeight scrollX scrollY pageXOffset pageYOffset getComputedStyle matchMedia alert prompt confirm console assert require module exports process Buffer Uint8Array Uint8ClampedArray Uint16Array Uint32Array Int8Array Int16Array Int32Array Float32Array Float64Array ArrayBuffer DataView ReflectownPropertyNames ObjectKeys').split(' '));

const scopeWalk = (node, scopes, free, ctx) => {
  if (!node || typeof node.type !== 'string') return;
  const nearestFn = () => { for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].fn) return scopes[i]; return null; };
  switch (node.type) {
    case 'Program':
      node.body.forEach((n) => scopeWalk(n, scopes, free, ctx));
      return;
    case 'FunctionDeclaration':
    case 'FunctionExpression':
    case 'ArrowFunctionExpression': {
      const s = new Set();
      for (const p of node.params) {
        if (p.type === 'Identifier') s.add(p.name);
        else { const collect = (q) => { if (!q) return; if (q.type === 'Identifier') s.add(q.name); else if (q.type === 'Property') collect(q.value); else if (q.type === 'ArrayPattern') q.elements.forEach(collect); else if (q.type === 'AssignmentPattern') collect(q.left); else if (q.type === 'RestElement') collect(q.argument); }; collect(p); }
      }
      scopes.push({ names: s, fn: true });
      for (const p of node.params) scopeWalk(p, scopes, free, ctx); // default values are eager refs
      scopeWalk(node.body, scopes, free, ctx);
      scopes.pop();
      return;
    }
    case 'ClassDeclaration': {
      const s = new Set(node.id ? [node.id.name] : []);
      scopes.push({ names: s, fn: false });
      if (node.superClass) scopeWalk(node.superClass, scopes, free, ctx);
      scopeWalk(node.body, scopes, free, ctx);
      scopes.pop();
      return;
    }
    case 'ClassExpression': {
      scopes.push({ names: new Set(), fn: false });
      if (node.superClass) scopeWalk(node.superClass, scopes, free, ctx);
      scopeWalk(node.body, scopes, free, ctx);
      scopes.pop();
      return;
    }
    case 'BlockStatement': {
      const s = new Set();
      const vars = new Set();
      for (const st of node.body) {
        if (st.type === 'VariableDeclaration') {
          for (const d of st.declarations) {
            const collect = (p) => { if (!p) return; if (p.type === 'Identifier') (st.kind === 'var' ? vars : s).add(p.name); else if (p.type === 'Property') collect(p.value); else if (p.type === 'ArrayPattern') p.elements.forEach(collect); else if (p.type === 'AssignmentPattern') collect(p.left); else if (p.type === 'RestElement') collect(p.argument); };
            collect(d.id);
          }
        }
        if (st.type === 'ClassDeclaration' && st.id) s.add(st.id.name);
        if (st.type === 'FunctionDeclaration' && st.id) s.add(st.id.name);
      }
      scopes.push({ names: s, fn: false });
      const fn = nearestFn();
      if (fn) vars.forEach((v) => fn.names.add(v));
      node.body.forEach((n) => scopeWalk(n, scopes, free, ctx));
      scopes.pop();
      return;
    }
    case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {
      const s = new Set();
      const vars = new Set();
      const addVar = (vd) => { if (!vd || vd.type !== 'VariableDeclaration') return; for (const d of vd.declarations) { const collect = (p) => { if (!p) return; if (p.type === 'Identifier') (vd.kind === 'var' ? vars : s).add(p.name); else if (p.type === 'Property') collect(p.value); else if (p.type === 'ArrayPattern') p.elements.forEach(collect); else if (p.type === 'AssignmentPattern') collect(p.left); }; collect(d.id); } };
      addVar(node.init); addVar(node.left);
      scopes.push({ names: s, fn: false });
      const fn = nearestFn();
      if (fn) vars.forEach((v) => fn.names.add(v));
      ['init', 'test', 'update', 'left', 'right', 'body'].forEach((k) => node[k] && scopeWalk(node[k], scopes, free, ctx));
      scopes.pop();
      return;
    }
    case 'CatchClause': {
      scopes.push({ names: new Set(node.param ? [node.param.name] : []), fn: false });
      scopeWalk(node.body, scopes, free, ctx);
      scopes.pop();
      return;
    }
    case 'StaticBlock':
    case 'SwitchStatement': {
      const s = new Set();
      const collectAll = (st) => {
        if (!st) return;
        if (st.type === 'VariableDeclaration') for (const d of st.declarations) { const c = (p) => { if (!p) return; if (p.type === 'Identifier') s.add(p.name); else if (p.type === 'Property') c(p.value); else if (p.type === 'ArrayPattern') p.elements.forEach(c); else if (p.type === 'AssignmentPattern') c(p.left); else if (p.type === 'RestElement') c(p.argument); }; c(d.id); }
        if (st.type === 'ClassDeclaration' && st.id) s.add(st.id.name);
        if (st.type === 'FunctionDeclaration' && st.id) s.add(st.id.name);
      };
      if (node.type === 'SwitchStatement') node.cases.forEach((c) => c.consequent.forEach(collectAll));
      else node.body.forEach(collectAll);
      scopes.push({ names: s, fn: false });
      if (node.type === 'SwitchStatement') { scopeWalk(node.discriminant, scopes, free, ctx); node.cases.forEach((c) => { if (c.test) scopeWalk(c.test, scopes, free, ctx); c.consequent.forEach((n) => scopeWalk(n, scopes, free, ctx)); }); }
      else node.body.forEach((n) => scopeWalk(n, scopes, free, ctx));
      scopes.pop();
      return;
    }
    case 'VariableDeclaration': {
      for (const d of node.declarations) {
        if (d.init) scopeWalk(d.init, scopes, free, ctx);
      }
      return;
    }
    case 'MemberExpression': {
      scopeWalk(node.object, scopes, free, ctx);
      if (node.computed) scopeWalk(node.property, scopes, free, ctx);
      return;
    }
    case 'Property': {
      if (node.computed) scopeWalk(node.key, scopes, free, ctx);
      scopeWalk(node.value, scopes, free, ctx);
      return;
    }
    case 'MethodDefinition': {
      if (node.computed) scopeWalk(node.key, scopes, free, ctx);
      scopeWalk(node.value, scopes, free, ctx);
      return;
    }
    case 'Identifier': {
      const n = node.name;
      for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].names.has(n)) return;
      if (nameToChunk.has(n)) { free.add(n); return; }
      if (GLOBALS.has(n)) return;
      return;
    }
    default: {
      for (const key of Object.keys(node)) {
        if (key === 'type' || key === 'start' || key === 'end' || key === 'loc') continue;
        if (key === 'label') continue; // LabeledStatement/Break/Continue labels are not variable refs
        const v = node[key];
        if (Array.isArray(v)) v.forEach((x) => x && typeof x.type === 'string' && scopeWalk(x, scopes, free, ctx));
        else if (v && typeof v.type === 'string') scopeWalk(v, scopes, free, ctx);
      }
    }
  }
};

// per-chunk free sets
const freeByChunk = new Map();
for (const ch of CHUNKS) {
  const free = new Set();
  for (const st of stmts) {
    if (chunkOfStmt.get(st) === ch) {
      // seed scopes: top-level declared names of THIS chunk are local
      scopesReset: {}
      const scopes = [{ names: declaredByChunk.get(ch.name), fn: true }];
      scopeWalk(st.node, scopes, free, ch);
    }
  }
  freeByChunk.set(ch.name, free);
}

// ---- worker url rewrite ----
const WORKERS = ['bitmapworker-DtCLhbWB', 'charactergeoworker-D8pdYVWP', 'collisionworker-eT5h7hIA', 'dracoworker-9mmlh0V-', 'exrworker-Dm3Bkfzh', 'geometryworker-WyEueJn9', 'glyphworker-DoaYwstb', 'msdfworker-DGxypdow'];
const rewriteWorkers = (code) => {
  for (const w of WORKERS) {
    code = code.split(`https://messenger.abeto.co/assets/${w}.js`).join(`/assets/workers/${w.split('-')[0]}.js`);
  }
  return code;
};

mkdirSync(OUT, { recursive: true });
for (const ch of CHUNKS) {
  const parts = [];
  const imports = new Map(); // chunkName -> Set(names)
  for (const st of stmts) {
    if (chunkOfStmt.get(st) === ch) parts.push(src.slice(st.node.start, st.node.end));
  }
  for (const name of freeByChunk.get(ch.name)) {
    const dep = nameToChunk.get(name);
    if (!dep || dep === ch.name) continue;
    if (declaredByChunk.get(ch.name).has(name)) { console.log('WARN self-declared but free:', ch.name, name); continue; }
    if (!imports.has(dep)) imports.set(dep, new Set());
    imports.get(dep).add(name);
  }
  let out = `// ${ch.name} — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)\n`;
  for (const [dep, names] of imports) {
    out += `import { ${[...names].sort().join(', ')} } from './${dep}.js';\n`;
  }
  out += '\n' + rewriteWorkers(parts.join('\n')) + '\n';
  const exports = [...declaredByChunk.get(ch.name)].sort();
  if (exports.length) out += `\nexport { ${exports.join(', ')} };\n`;
  writeFileSync(join(OUT, `${ch.name}.js`), out);
  console.log('wrote', ch.name, 'imports:', [...imports.entries()].map(([d, n]) => `${d}:${n.size}`).join(' '), 'exports:', exports.length);
}

// move worker files into public/assets/workers/
mkdirSync(join(PUBLIC, 'workers'), { recursive: true });
for (const w of WORKERS) {
  const base = w.replace(/-+$/, '');
  const name = base.split('-')[0];
  const hash = base.slice(base.lastIndexOf('-') + 1);
  const from = join(PUBLIC, `${name}-${hash}.js`);
  const to = join(PUBLIC, 'workers', `${name}.js`);
  if (existsSync(from)) { renameSync(from, to); console.log('moved worker', name); }
}
// ---- phase 2: rewrite assignments to imported bindings (ESM imports are immutable) ----
import { readdirSync } from 'node:fs';
const chunkFiles = CHUNKS.map((c) => join(OUT, `${c.name}.js`));
const settersNeeded = new Map(); // declaringChunk -> Set(names)
for (const file of chunkFiles) {
  const code = readFileSync(file, 'utf8');
  let ast;
  try { ast = acorn.parse(code, { ecmaVersion: 2022, sourceType: 'module' }); } catch { continue; }
  const imported = new Map(); // name -> source
  for (const st of ast.body) {
    if (st.type === 'ImportDeclaration') for (const sp of st.specifiers) if (sp.type === 'ImportSpecifier') imported.set(sp.imported.name, sp.local.name);
  }
  if (!imported.size) continue;
  // collect assignments & updates to imported names
  const edits = []; // {start,end,replacement}
  const walkAssign = (node) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'AssignmentExpression') {
      const L = node.left;
      if (L.type === 'Identifier' && imported.has(L.name)) {
        const n = L.name; const op = node.operator;
        const R = code.slice(node.right.start, node.right.end);
        if (op === '=') edits.push({ start: node.start, end: node.end, text: `set_${n}(${R})` });
        else if (op === '||=' || op === '&&=' || op === '??=') edits.push({ start: node.start, end: node.end, text: `set_${n}(${n} ${op.slice(0, 2)} ${R})` });
        else edits.push({ start: node.start, end: node.end, text: `set_${n}(${n} ${op} ${R})` });
        return;
      }
    }
    if (node.type === 'UpdateExpression') {
      const A = node.argument;
      if (A.type === 'Identifier' && imported.has(A.name)) {
        const n = A.name; const d = node.operator === '++' ? 1 : -1;
        const fn = node.prefix ? '__preInc' : '__postInc';
        edits.push({ start: node.start, end: node.end, text: `${fn}(() => ${n}, set_${n}, ${d})` });
        return;
      }
    }
    for (const key of Object.keys(node)) {
      if (key === 'type' || key === 'start' || key === 'end' || key === 'loc') continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach((x) => x && typeof x.type === 'string' && walkAssign(x));
      else if (v && typeof v.type === 'string') walkAssign(v);
    }
  };
  walkAssign(ast);
  if (!edits.length) continue;
  edits.sort((a, b) => b.start - a.start);
  let out = code;
  for (const e of edits) out = out.slice(0, e.start) + e.text + out.slice(e.end);
  // inject helpers + setter imports
  const setterNames = new Set();
  for (const e of edits) { const m = /set_([A-Za-z0-9_$]+)\(/.exec(e.text); if (m) setterNames.add(m[1]); }
  const depChunks = new Set([...setterNames].map((n) => nameToChunk.get(n)));
  let header = `const __postInc = (g, s, d) => { const v = g(); s(v + d); return v; };\nconst __preInc = (g, s, d) => { const v = g() + d; s(v); return v; };\n`;
  const missingPlain = [...setterNames].filter((n) => !imported.has(n));
  for (const dc of depChunks) {
    const names = [...setterNames].filter((n) => nameToChunk.get(n) === dc);
    const plain = missingPlain.filter((n) => nameToChunk.get(n) === dc);
    if (names.length || plain.length) {
      const specs = [...names.map((n) => 'set_' + n), ...plain].join(', ');
      header += `import { ${specs} } from './${dc}.js';\n`;
    }
    names.forEach((n) => { if (!settersNeeded.has(dc)) settersNeeded.set(dc, new Set()); settersNeeded.get(dc).add(n); });
  }
  writeFileSync(file, header + out);
  console.log('rewrote assignments in', file.split('\\').pop(), '->', [...setterNames].join(', '));
}
// append setter exports to declaring chunks
for (const [dc, names] of settersNeeded) {
  const file = join(OUT, `${dc}.js`);
  let code = readFileSync(file, 'utf8');
  const add = [...names].map((n) => `export function set_${n}(v) { ${n} = v; }`).join('\n');
  code += `\n${add}\n`;
  writeFileSync(file, code);
}
console.log('phase2 done');
// phase 3: worker script URLs must follow the deploy base (GitHub Pages serves under /<repo>/),
// so rewrite root-absolute "/assets/workers/x.js" literals to client$1.absolutePath-prefixed ones.
for (const c of CHUNKS) {
  const file = join(OUT, `${c.name}.js`);
  let code = readFileSync(file, 'utf8');
  if (!/"\/assets\/workers\/[A-Za-z0-9._-]+"/.test(code)) continue;
  code = code.replace(/"\/assets\/workers\/([A-Za-z0-9._-]+)"/g, (_m, name) => '`${client$1.absolutePath}/assets/workers/' + name + '`');
  if (!/import \{[^}]*client\$1[^}]*\} from '\.\/app-core\.js';/.test(code)) {
    code = `import { client$1 } from './app-core.js';\n` + code;
  }
  writeFileSync(file, code);
  console.log('phase3: worker URLs made subpath-aware in', c.name);
}
console.log('done');