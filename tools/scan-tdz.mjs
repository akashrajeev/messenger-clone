// scan a chunk file: top-level statements referencing symbols from other chunks (TDZ risk at eval time)
import * as acorn from 'acorn';
import { readFileSync } from 'node:fs';
const file = process.argv[2];
const code = readFileSync(file, 'utf8');
const ast = acorn.parse(code, { ecmaVersion: 2022, sourceType: 'module', locations: true });
// collect top-level declared names
const declared = new Set();
for (const st of ast.body) {
  if (st.type === 'ClassDeclaration' || st.type === 'FunctionDeclaration') declared.add(st.id.name);
  if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.type === 'Identifier') declared.add(d.id.name);
}
const imported = new Set();
for (const st of ast.body) if (st.type === 'ImportDeclaration') for (const sp of st.specifiers) imported.add(sp.local.name);
const GLOBALS = new Set('window document console Math JSON Promise Array Object String Number Boolean Map Set WeakMap WeakSet Symbol Proxy Reflect Date RegExp Error TypeError RangeError SyntaxError Function parseInt parseFloat isFinite isNaN undefined NaN Infinity globalThis self fetch WebSocket Worker Image Blob URL TextDecoder TextEncoder AbortController AbortSignal Event CustomEvent queueMicrotask requestAnimationFrame cancelAnimationFrame setTimeout clearTimeout setInterval clearInterval performance navigator location devicePixelRatio createImageBitmap HTMLCanvasElement OffscreenCanvas'.split(' '));
// for top-level statements (not declarations), find free refs that are imported
for (const st of ast.body) {
  if (st.type === 'ImportDeclaration' || st.type === 'ExportNamedDeclaration' && !st.declaration) continue;
  if (st.type === 'ClassDeclaration' || st.type === 'FunctionDeclaration') continue; // bodies run lazily? class extends evaluated eagerly; check separately
  if (st.type === 'VariableDeclaration') {
    // init evaluated eagerly
    const free = new Set();
    const walk = (n) => {
      if (!n || typeof n.type !== 'string') return;
      if (n.type === 'Identifier' && imported.has(n.name) && !declared.has(n.name)) free.add(n.name);
      if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') return;
      for (const k of Object.keys(n)) { if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x)); else if (v && typeof v.type === 'string') walk(v); }
    };
    for (const d of st.declarations) walk(d.init);
    if (free.size) console.log('TOPLEVEL-VAR line', st.loc.start.line, [...free].join(','), '|', code.slice(st.start, st.start + 90).replace(/\n/g, ' '));
    continue;
  }
  if (st.type === 'ExpressionStatement') {
    const free = new Set();
    const walk = (n) => {
      if (!n || typeof n.type !== 'string') return;
      if (n.type === 'Identifier' && imported.has(n.name) && !declared.has(n.name)) free.add(n.name);
      if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') return;
      for (const k of Object.keys(n)) { if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x)); else if (v && typeof v.type === 'string') walk(v); }
    };
    walk(st.expression);
    if (free.size) console.log('TOPLEVEL-EXPR line', st.loc.start.line, [...free].join(','), '|', code.slice(st.start, st.start + 90).replace(/\n/g, ' '));
  }
  if (st.type === 'ClassDeclaration') {
    if (st.superClass && imported.has(st.superClass.name)) console.log('EXTENDS line', st.loc.start.line, st.superClass.name);
    for (const el of st.body.body) {
      if (el.type === 'StaticBlock') {
        const free = new Set();
        const walk = (n) => { if (!n || typeof n.type !== 'string') return; if (n.type === 'Identifier' && imported.has(n.name) && !declared.has(n.name)) free.add(n.name); if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') return; for (const k of Object.keys(n)) { if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x)); else if (v && typeof v.type === 'string') walk(v); } };
        walk(el);
        if (free.size) console.log('STATIC line', st.loc.start.line, [...free].join(','));
      }
    }
  }
}