// kit/wide/v3lib.js: shorts v3 (2026-11-24): build a 9:16 Short on the film engine (film.mjs --portrait --v3 --ep p05) without a shot list.
// tl(folder) loads v3/<folder>/audio/timeline.json -> lines {t0, t1, text, words [[w, t0, t1]]} (words from v.words when v3words.py wrote them = pauses measured in _take.wav; else spread by letters inside the line: no ASR on this PC).
// SC(set, t0, t1, fn) = a scene in ABSOLUTE times: fn returns { people, beats: [[t0, t1, cam, label]], items, fore, so, trans }.
// P(id, who, x, acts [[tAbs, act, o]], o) = a person (o.xAt(tAbs) walks them; o.f facing). Times stay absolute in specs; converted to scene time here.
// caps(lines, o) = the burned-in captions overlay (2-3 words per page, white + black stroke, one emphasis color) + the FACE-check boxes.
import { CAM } from './film.js';
import { FLOOR, IN } from './wsets.js';
export { CAM, FLOOR, IN };
export async function tl(folder) { const j = await (await fetch(`${globalThis.V3_BASE || ""}/v3/${folder}/audio/timeline.json?v=${Date.now()}`)).json();
  const lines = Object.entries(j).sort((a, b) => a[1].start - b[1].start).map(([id, v]) => { const ws = v.text.split(/\s+/).filter(Boolean), t0 = v.start + 0.04, t1 = v.end - 0.08;
    const wt = ws.map((w) => Math.max(2, w.replace(/[^A-Za-z0-9]/g, '').length) + 1.2), tot = wt.reduce((a, b) => a + b, 0); let c = t0;
    let words = ws.map((w, i) => { const d = (t1 - t0) * wt[i] / tot, r = [w, c, c + d]; c += d; return r; });
    // 2026-11-26 (rules builder B): shorts2d\v3words.py writes v.words = [[w, t0, t1]] with the pauses inside the line measured from _take.wav
    // (commas no longer pull the next words early). Used only when its tokens are exactly this text's tokens; else (text edited, re-voiced) the letter spread above.
    if (Array.isArray(v.words) && v.words.length === ws.length && v.words.every((q, i) => q[0] === ws[i] && q[1] >= v.start - 0.05 && q[2] <= v.end + 0.05 && q[1] <= q[2])) words = v.words.map((q) => [q[0], +q[1], +q[2]]);
    return { id, t0: v.start, t1: v.end, text: v.text, words }; });
  return { lines, dur: +(lines.at(-1).t1 + 0.35).toFixed(2) }; }
// the time of a word in line n (1-based); k = which occurrence
export const wAt = (T, n, word, k = 0) => { const L = T.lines[n - 1]; let m = 0; for (const w of L.words) if (w[0].toLowerCase().replace(/[^a-z0-9']/g, '') === word.toLowerCase()) { if (m++ === k) return w[1]; } throw new Error(`word ${word} not in line ${n}`); };
export function P(id, who, x, acts, o = {}) { return { id, who, x, f: o.f ?? 1, y: o.y ?? FLOOR, s: o.s ?? 1, act: acts, extra: o.extra, z: o.z, from: o.from, until: o.until, xAt: o.xAt, yAt: o.yAt, marks: o.marks, talkAway: o.talkAway, touch: o.touch }; }
export function SC(set, t0, t1, fn) { const o = fn() || {}, loc = (q) => q - t0;
  const people = (o.people || []).map((p) => ({ ...p, act: p.act.map(([t, a, op]) => [loc(t), a, op || {}]), xAt: p.xAt ? ((f) => (q) => f(q + t0))(p.xAt) : undefined,
    from: p.from != null ? loc(p.from) : undefined, until: p.until != null ? loc(p.until) : undefined }));
  const n0 = SC.n + 1; const beats = (o.beats || []).map(([b0, b1, cam, label]) => ({ n: ++SC.n, type: 'SHORT', t0: b0, t1: b1, label: `${set} ${label}`, cam }));
  return { set, t0, t1, people, beats, items: o.items || [], fore: o.fore || [], so: o.so || {}, trans: o.trans || 'cut', n0, n1: SC.n }; }
SC.n = 0;   // shot numbers run through the whole Short (the engine's per-shot checks key on them)
// cameras: a framing on people (fit), a fixed move, a board view
export const fit = (ids, o = {}) => { const f = CAM.fit(ids, { smooth: 0.8, clear: true, pad: 1.3, zmax: 2.6, ...o }), zmin = o.zmin ?? 0.95; return (tl, X, u) => { const c = f(tl, X, u); return c.z < zmin ? { ...c, z: zmin } : c; }; };
export const mv = (c0, c1) => CAM.move(c0, c1);
export const at = (x, y, z, o = {}) => CAM.move({ x, y, z }, { x: x + (o.dx ?? 0), y: y + (o.dy ?? 0), z: z * (o.push ?? 1.06) });
// captions: pages of 2-3 words from the line words; EM = words in the emphasis color
export function caps(T, o = {}) { const pages = [], EM = new Set((o.em || []).map((w) => w.toLowerCase())), Y0 = o.y ?? 1180, yAt = o.yAt || (() => Y0), PX = o.px ?? 82, col = o.col || '#FFD21F';
  for (const L of T.lines) { const W = L.words; for (let i = 0; i < W.length;) { let n = W.length - i === 4 ? 2 : Math.min(3, W.length - i); for (let j = i; j < i + n - 1; j++) if (/[.!?,:]$/.test(W[j][0])) { n = j - i + 1; break; } pages.push({ ws: W.slice(i, i + n), t0: W[i][1], t1: i + n < W.length ? W[i + n][1] : L.t1 + 0.1 }); i += n; } }
  return (g, t, log) => { const p = pages.find((q) => t >= q.t0 - 0.02 && t < q.t1); if (!p) return; const Y = yAt(t); g.save(); g.font = `900 ${PX}px "Arial Black", Arial`; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const parts = p.ws.map((w) => w[0].toUpperCase()), sp = PX * 0.32, wd = parts.map((s) => g.measureText(s).width); let tw = wd.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
    const lines2 = tw > 900 ? [[0, Math.ceil(parts.length / 2)], [Math.ceil(parts.length / 2), parts.length]] : [[0, parts.length]], pop = 1 + 0.08 * Math.max(0, 1 - (t - p.t0) / 0.12);
    lines2.forEach(([a, b], li) => { const ww = wd.slice(a, b), lw = ww.reduce((x, y) => x + y, 0) + sp * (b - a - 1); let x = 540 - lw / 2; const y = Y + (li - (lines2.length - 1) / 2) * PX * 1.12;
      for (let i = a; i < b; i++) { const s = parts[i], em = EM.has(s.toLowerCase().replace(/[^a-z0-9']/g, '')); g.save(); g.translate(x + wd[i] / 2, y); g.scale(pop, pop);
        g.lineWidth = PX * 0.2; g.strokeStyle = '#000'; g.textAlign = 'center'; g.strokeText(s, 0, 0); g.fillStyle = em ? col : '#FFFFFF'; g.fillText(s, 0, 0); g.restore(); x += wd[i] + sp; }
      if (log) log.gb.push([540 - lw / 2 - 10, y - PX * 0.6, 540 + lw / 2 + 10, y + PX * 0.6]); });
    g.restore(); }; }
// a label card (screen space): big, short, inside the 9:16 safe box
export function card(g, s, y, t, t0, t1, o = {}) { if (t < t0 || t > t1) return; const k = Math.min(1, (t - t0) / 0.18, (t1 - t) / 0.18), px = o.px || 64;
  g.save(); g.globalAlpha *= Math.max(0, k); g.font = `900 ${px}px "Arial Black", Arial`; const w = g.measureText(s).width + 56; const x = 540 - w / 2, yy = y + (1 - k) * 30;
  g.fillStyle = o.bg || '#16161A'; g.beginPath(); g.roundRect(x, yy - px * 0.75, w, px * 1.5, 18); g.fill(); g.fillStyle = o.col || '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 540, yy + 2); g.restore(); }
