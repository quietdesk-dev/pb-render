// K15 (12-22): paint packed clip frames with the real body painter (kit/lib/hybridbody13.js) in plain node, for the check sheets. args: <kit/lib dir> <work dir> <id:k> ...
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const [kit, W, ...jobs] = process.argv.slice(2);
const PX = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : PX, apply: () => PX, construct: () => PX, set: () => true });
globalThis.OffscreenCanvas = function () { return PX; }; globalThis.CanvasRenderingContext2D = globalThis.OffscreenCanvasRenderingContext2D = function () {}; globalThis.document = PX; globalThis.location = { search: '' };
const { paint13 } = await import(pathToFileURL(path.resolve(kit, 'hybridbody13.js')).href);
const LOOK = { dr: { top: '#F4F4F6', coat: 1 }, m: { top: '#E84A8A' }, f: { top: '#3EA86A', skin: '#E8B890' }, s: { top: '#1FA39B' }, t: { top: '#C23B35', skin: '#D3A07A' }, u: { top: '#26324F' }, g: { top: '#2F6FE8' } };
for (const job of jobs) { const [id, k0] = job.split(':'), k = +k0, m = JSON.parse(fs.readFileSync(`${W}/${id}.json`)), d = new Uint8ClampedArray(fs.readFileSync(`${W}/${id}_${k}.a`)), rg = new Uint8Array(fs.readFileSync(`${W}/${id}_${k}.r`));
  const c = { skin: '#8A5A3A', ...LOOK[id.split('_')[0]], pants: '#2A2E5A', _nw: 0.62 * 1.2 / 0.87 };
  try { paint13(d, rg, m.w, m.h, m, k, c, null, id); fs.writeFileSync(`${W}/${id}_${k}.o`, d); } catch (e) { console.log('PAINTFAIL', id, k, String(e.stack).slice(0, 400)); } }
