// Extracts the Loader component's SVG markup (root_1) from the original bundle.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('C:\\Users\\Akash\\messenger-clone\\src-ref\\App3D.js', 'utf8');
const marker = 'var root_1 = from_html(';
const i = src.indexOf(marker);
if (i < 0) throw new Error('root_1 not found');
let j = i + marker.length;
while (/\s/.test(src[j])) j++;
// string starts with a quote
const q = src[j];
if (q !== "'" && q !== '"' && q !== '`') throw new Error('unexpected quote ' + q);
let k = j + 1;
let out = '';
while (k < src.length) {
  const c = src[k];
  if (c === '\\') {
    const n = src[k + 1];
    if (n === 'n') out += '\n';
    else if (n === 't') out += '\t';
    else out += n;
    k += 2;
    continue;
  }
  if (c === q) break;
  out += c;
  k++;
}
writeFileSync('C:\\Users\\Akash\\messenger-clone\\src\\loader-markup.html', out);
console.log('loader markup bytes:', out.length);