// kit/lib/hybrid.js (K11, 2026-12-21): the HYBRID person = our OLD cartoon head (real.js drawReal: every expression, blink, mouth) on a 3D CLIP body (clips.js).
// Opt-in, nothing else imports it. Per clip frame, once (cached): the realistic head + neck are cut off the body at the collar, the shirt / pants / skin are recolored to the CAST
// entry (hands = exactly the head's skin). Per draw: our neck (drawn BEHIND the collar: no ring), the body, the cartoon head (INK outline = the body's outline weight), then a raised hand
// goes back IN FRONT of the head. The clip's head data is replaced by the cartoon head's, so cameras and gates see the real thing.
//   const HY = useHybrid(C);  const p = C.person(...);  C.fore([HY.wrap(p, { C: CAST.hero, k: 1.5, face: (t) => ({ ex, mouth, mouthO, yaw, tilt, eyeX, eyeY }) })])
import { drawReal } from './real.js';
import { INK } from './boards.js';
import { COLLAR } from './hybridcollars.js';   // per clip frame: collar - head bone (clip px), made by hybridpeek.collars()
import { body13 } from './hybridbody13.js';   // K13: clips with a region map (clip.json region: 1)
import { solveHold } from './hold.js';   // K14: held things (opt-in: HY.wrap(p, { hold }))
import { flatShirt } from './hybridflat.js';   // K12: the flat clothes look (opt-in: useHybrid(C, { flat: true }))
const { max, min, hypot, atan2, sin, cos, PI, abs, round } = Math;
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), rgb = (a) => `rgb(${a.map((v) => max(0, min(255, round(v)))).join(',')})`;
const CHIN = 29.5, OUT_M = 0.0042;   // design units from the head centre to the chin; the clips' outline weight in metres
const BODY = {};   // clipId:k:look -> { cv, hand, N, R }
let CUR = null;
const isImg = (im) => im instanceof HTMLImageElement && /\/cliplib\/([^/]+)\/f(\d+)\.png/.exec(im.src);

// what kind of pixel is this? garment classes per clip character
const DOC = (id) => id.startsWith('dr_'), FF = (id) => id.startsWith('f_'), BUN = (id) => /^[ms]_/.test(id);
// the collar in head-bone coordinates, smoothed over the frames (median, then a soft mean): the head never jitters on the neck; the bounce comes from the clip's own head bone
const SM = {}; const smooth = (id, m) => { if (SM[id]) return SM[id]; const a = COLLAR[id]; if (!a) return null; const n = a.length, front = /_front/.test(id), at = (i) => m.loop ? a[((i % n) + n) % n] : a[max(0, min(n - 1, i))], med = (v) => v.sort((x, y) => x - y)[v.length >> 1];
  const b = a.map((_, i) => [0, 1].map((j) => med([-3, -2, -1, 0, 1, 2, 3].map((q) => at(i + q)[j])))), bt = (i) => m.loop ? b[((i % n) + n) % n] : b[max(0, min(n - 1, i))], W = [1, 3, 5, 6, 5, 3, 1];
  return (SM[id] = b.map((_, i) => [0, 1].map((j) => W.reduce((t, w, q) => t + w * bt(i + q - 3)[j], 0) / 24 * (front && j === 0 ? 0 : 1)))); };
function process(im, id, k, m, C, sprite) {
  const key = `${id}:${k}:${C._handOnly ? 1 : 0}:${C.top}:${C.skin}:${sprite ? 1 : 0}${C.dress ? ':' + C.dress.id : ''}${C._flat ? ':flat' + C._nw : ''}${C._hold ? ':' + C._hold.key + ':' + C._hold.sides : ''}`; if (BODY[key]) return BODY[key];
  if (m.region && C._flat) { const ks = Object.keys(BODY); if (ks.length > 14) delete BODY[ks[0]]; return (BODY[key] = body13(im, id, k, m, C, sprite, RAWO)); }
  const w = im.naturalWidth, h = im.naturalHeight, cv = new OffscreenCanvas(w, h), g = cv.getContext('2d', { willReadFrequently: true }); RAWO.call(g, im, 0, 0);
  const D = g.getImageData(0, 0, w, h), d = D.data, fr = m.frames[k], [cx, cy, r] = fr._head0 || fr.head, M = m.pxPerM, doc = DOC(id), ff = FF(id), hands = Object.entries(fr.hands || {}).filter((e) => e[1]);
  const sk = hex(C.skin), top = hex(C.top), pants = hex(C.pants || '#2A2E5A');
  // class: 0 empty, 1 dark (outline / hair), 2 skin, 3 shirt, 4 other
  const cls = new Uint8Array(w * h);
  for (let i = 0, p = 0; p < w * h; i += 4, p++) { if (d[i + 3] < 8) continue; const R = d[i], G = d[i + 1], B = d[i + 2], mx = max(R, G, B), mn = min(R, G, B), warm = R > G && G >= B, sat = mx ? (mx - mn) / mx : 0;
    if (mx < 52) { cls[p] = 1; continue; }
    if (doc) { cls[p] = warm && sat > 0.28 ? 2 : 4; continue; }
    if (ff) { cls[p] = G > R * 1.2 ? 3 : R > G && R > B * 1.12 ? (sat > 0.52 && mx < 175 ? 1 : 2) : 4; continue; }
    cls[p] = warm && sat > 0.4 ? (mx > 150 || sat > 0.715 ? 3 : 2) : 4; }
  // hand masks: flood the skin from the palm, stopped by the dark outline, then grow to take the outline in
  const hm = new Uint8Array(w * h), HR = 0.125 * M; const isH = (p) => cls[p] === 2;
  for (const [, [hx, hy]] of hands) { let s = -1; for (let q = 0; q < 26 && s < 0; q += 2) for (let a = 0; a < 12 && s < 0; a++) { const x = round(hx + q * cos(a * PI / 6)), y = round(hy + q * sin(a * PI / 6)); if (x >= 0 && y >= 0 && x < w && y < h && isH(y * w + x)) s = y * w + x; }
    if (s < 0) continue; const fd = hypot(hx - cx, hy - cy) || 1, fx = (hx - cx) / fd, fy = (hy - cy) / fd, atFace = fd < (id === "g_eat_34" ? 1.95 : 1.35) * r; if (atFace && sprite) continue; const st = [s];   // a hand at the face: the flood may not run back into the face
    hm[s] = 1; while (st.length) { const p = st.pop(), x = p % w, y = (p / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h || hypot(X - hx, Y - hy) > HR) continue; if (atFace && (hypot(X - cx, Y - cy) < 0.5 * r || hypot(X - hx + 0.012 * M * fx, Y - hy + 0.012 * M * fy) > 0.075 * M)) continue; const q = Y * w + X; if (!hm[q] && isH(q)) { hm[q] = 1; st.push(q); } } } }
  const grow = (src, n) => { let a = src; for (let q = 0; q < n; q++) { const b = a.slice(); for (let p = w; p < w * (h - 1); p++) if (a[p]) { b[p - 1] = b[p + 1] = b[p - w] = b[p + w] = 1; } a = b; } return a; };
  const HM = grow(hm, 7);
  // the collar: the lowest skin of the neck column (not the hands)
  // = where the neck's skin touches the shirt (its outline may sit between them)
  const x0 = max(8, round(cx - 1.5 * r)), x1 = min(w - 9, round(cx + 1.3 * r)), y0 = max(8, round(cy + 0.5 * r)), y1 = min(h - 9, round(cy + 1.9 * r)), T = [], shirt = (q) => cls[q] === 3 || (doc && cls[q] === 4 && ((q / w) | 0) > cy + 0.92 * r);
  for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) { const p = y * w + x; if (cls[p] !== 2 || HM[p] || hands.some(([, q]) => hypot(q[0] - x, q[1] - y) < 0.15 * M)) continue; let c = 0; for (const [dx, dy] of [[0, 9], [-8, 4], [8, 4], [-8, 0], [8, 0]]) if (shirt(p + dy * w + dx)) c++; if (c) T.push([x, y]); }
  T.sort((a, b) => a[1] - b[1]); const yl = T.length ? T[Math.floor(T.length * 0.97)][1] : round(cy + 1.1 * r), xs = T.map((q) => q[0]).sort((a, b) => a - b), N = [xs.length ? (xs[Math.floor(xs.length * 0.1)] + xs[Math.floor(xs.length * 0.9)]) / 2 : cx, yl];
  if (ff) { const far = (p) => hands.every(([, q]) => hypot(q[0] - p % w, q[1] - ((p / w) | 0)) > 0.1 * M), ar = []; for (let p = 0; p < w * h; p++) { const x = p % w, y = (p / w) | 0; if (cls[p] !== 2 || HM[p] && !far(p) || !far(p)) continue; if (abs(x - cx) < 1.15 * r && y < yl + 8) continue; ar.push(p); }   // bare arms -> long sleeves (his shirt), up to the wrist
    const v3 = 170; for (const p of ar) { const i = p * 4, q = max(d[i], d[i + 1], d[i + 2]) / 235, near = hands.some(([, z]) => hypot(z[0] - p % w, z[1] - ((p / w) | 0)) < 0.1 * M + OUT_M * M * 1.3); if (near) { const k3 = hex(INK); d[i] = k3[0]; d[i + 1] = k3[1]; d[i + 2] = k3[2]; cls[p] = 1; } else { d[i] = d[i + 1] = d[i + 2] = v3 * q; cls[p] = 3; } hm[p] = 0; } }
  // cut the head + neck: everything above the collar that is not shirt, not its outline, not a hand
  const nearShirt = (p) => { for (let a = -5; a <= 5; a++) for (const q of [p + a, p + a * w]) if (q >= 0 && q < w * h && (cls[q] === 3 || (doc && cls[q] === 4 && q / w > cy + 0.92 * r))) return true; return false; };
  const cut = [];
  for (let y = 0; y < min(h, yl + 6); y++) for (let x = max(0, round(cx - (BUN(id) ? 2.1 : 1.35) * r)); x < min(w, cx + 1.35 * r); x++) { const p = y * w + x; if (BUN(id) && x < cx - 1.35 * r && y > cy + 0.8 * r) continue; if (!cls[p] || HM[p] || cls[p] === 3) continue; if (sprite && hands.some(([, q]) => q[1] < cy + 1.7 * r && hypot(q[0] - x, q[1] - y) < 0.12 * M) && cls[p] === 1 && y > cy + 0.95 * r && nearShirt(p)) continue; if (doc && cls[p] === 4 && y > cy + 0.92 * r) continue; if (cls[p] === 1 && y > cy + 0.6 * r && nearShirt(p)) continue; if (cls[p] === 4 && y > cy + 1.1 * r) continue; cut.push(p); }
  { const c = new Uint8Array(w * h); for (const p of cut) c[p] = 1; const keep = []; for (const s0 of cut) { if (c[s0] !== 1) continue; const st = [s0], q0 = [s0]; c[s0] = 2; while (st.length) { const p = st.pop(); for (const q of [p + 1, p - 1, p + w, p - w]) if (c[q] === 1) { c[q] = 2; st.push(q); q0.push(q); } } if (q0.length > 700) for (const p of q0) keep.push(p); } cut.length = 0; for (const p of keep) cut.push(p); }   // only the head + neck, never a speck on a sleeve line
  const CUT = new Uint8Array(w * h); for (const p of cut) { d[p * 4 + 3] = 0; cls[p] = 0; CUT[p] = 1; }
  { const seen = new Uint8Array(w * h), yE = min(h - 2, yl + 6); for (let y = 1; y < yE; y++) for (let x = max(1, round(cx - 1.5 * r)); x < min(w - 1, cx + 1.5 * r); x++) { const s0 = y * w + x; if (!cls[s0] || seen[s0]) continue; const st = [s0], C0 = [s0]; seen[s0] = 1; while (st.length) { const p = st.pop(); for (const q of [p + 1, p - 1, p + w, p - w]) if (q > 0 && q < w * h && cls[q] && !seen[q]) { seen[q] = 1; st.push(q); C0.push(q); } } if (C0.length < 900) for (const p of C0) { d[p * 4 + 3] = 0; cls[p] = 0; CUT[p] = 1; } }   // loose crumbs
    { const X0 = max(1, round(cx - 1.7 * r)), X1 = min(w - 2, round(cx + 1.7 * r)), Y0 = max(1, round(cy)), Y1 = min(h - 2, round(yl + 0.45 * r)), cw = X1 - X0 + 1, ch = Y1 - Y0 + 1, NS = 17; let A = new Uint8Array(cw * ch); for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) A[y * cw + x] = cls[(y + Y0) * w + x + X0] ? 1 : 0; const A0 = A;
      const step = (a, v, q) => { const b = a.slice(); for (let y = 1; y < ch - 1; y++) for (let x = 1; x < cw - 1; x++) { const p = y * cw + x; if (a[p] !== v) continue; b[p - 1] = b[p + 1] = b[p - cw] = b[p + cw] = v; if (q % 2) b[p - cw - 1] = b[p - cw + 1] = b[p + cw - 1] = b[p + cw + 1] = v; } return b; };
      for (let q = 0; q < NS; q++) A = step(A, 0, q); for (let q = 0; q < NS + 1; q++) A = step(A, 1, q);   // opening: thin spikes of the cut collar go, the round shirt edge stays
      for (let y = 18; y < ch - 18; y++) for (let x = 18; x < cw - 18; x++) { const p = (y + Y0) * w + x + X0; if ((A0[y * cw + x] || d[p * 4 + 3]) && !A[y * cw + x] && !HM[p] && y + Y0 < yl + 0.1 * r && hands.every(([, z]) => hypot(z[0] - x - X0, z[1] - y - Y0) > 0.16 * M)) { d[p * 4 + 3] = 0; cls[p] = 0; CUT[p] = 1; } } }
    const e = grow(CUT, 4), ink = hex(INK); for (let p = 0; p < w * h; p++) if (e[p] && !CUT[p] && cls[p] && (cls[p] !== 2 || !HM[p]) && d[p * 4 + 3] > 40) { for (let j = 0; j < 3; j++) d[p * 4 + j] = ink[j]; cls[p] = 1; } }   // the cut edge of the shirt gets the same ink line
  // recolor: skin (hands) exactly C.skin at its base tone, shirt -> C.top, pants -> C.pants; shading steps are kept
  const mode = (c, f) => { const H = {}; for (let p = 0; p < w * h; p += 3) if (cls[p] === c && f(p)) { const v = max(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]) >> 2; H[v] = (H[v] || 0) + 1; } const e = Object.entries(H).sort((a, b) => b[1] - a[1]); return e.length ? e : [[60, 1]]; };
  const vS = max(...mode(2, (p) => hm[p] || hands.some(([, q]) => hypot(q[0] - p % w, q[1] - p / w) < 0.06 * M)).slice(0, 2).map((e) => +e[0])) * 4 + 2, vT = max(...mode(3, () => true).slice(0, 2).map((e) => +e[0])) * 4 + 2;
  const HM3 = grow(hm, 2);
  for (let p = 0, i = 0; p < w * h; p++, i += 4) { const c = cls[p]; if (!c || c === 1) continue; const mx = max(d[i], d[i + 1], d[i + 2]);
    const mn = min(d[i], d[i + 1], d[i + 2]); if (c === 2 && (HM3[p] || doc || !BUN(id) && (mx - mn) / mx < 0.72 && hands.some(([, q]) => hypot(q[0] - p % w, q[1] - p / w) < 0.13 * M))) { const q = min(1.06, 1 - (1 - mx / vS) * 0.75); for (let j = 0; j < 3; j++) d[i + j] = sk[j] * q; }
    else if (!doc && (c === 2 || c === 3)) { if (C._flat) cls[p] = 3; const q = min(1.05, 1 - (1 - mx / vT) * 0.85); for (let j = 0; j < 3; j++) d[i + j] = top[j] * q; }
    else if (!doc && c === 4 && (d[i + 2] > d[i] * 1.25 || (ff && mx < 215) || (BUN(id) && mx < 70))) { const q = min(1.1, mx / (ff ? 150 : BUN(id) ? 50 : 78)); for (let j = 0; j < 3; j++) d[i + j] = pants[j] * q; } }
  if (id === 'g_clutch_chest_34') { const ring = grow(hm, 5), ik = hex(INK); for (let p = 0; p < w * h; p++) if (ring[p] && !hm[p] && cls[p] === 3) for (let j = 0; j < 3; j++) d[p * 4 + j] = ik[j]; }   // a fist sunk into the shirt has no outline of its own in this clip
  // K12 flat clothes: the top is drawn again from its mask (flat color, clean lines, crew-neck band); the doctor's coat only loses its shading
  let armF = null; if (C._flat && !doc) { const s0 = smooth(id, m), N2 = s0 && s0[k] ? [cx + s0[k][0], cy + s0[k][1]] : N, z = flatShirt({ d, cls, hm, w, h, M, r, N: N2, H: [cx, cy], hands, top, ink: hex(INK), ow: OUT_M * M, nw: C._nw * r, ff }), da = grow(z.arm, 6); armF = (p) => z.arm[p] || (da[p] && cls[p] === 1); }
  if (C._flat && doc) for (let p = 0, i = 0; p < w * h; p++, i += 4) { if (cls[p] !== 4) continue; const a = d[i], b = d[i + 2], mx = max(a, d[i + 1], b), mn = min(a, d[i + 1], b), sat = (mx - mn) / (mx || 1); if (mx < 165 || a > b + 12) continue; const c = sat < 0.17 ? [244, 244, 246] : sat < 0.42 ? [160, 200, 244] : null; if (c) for (let j = 0; j < 3; j++) d[i + j] = c[j]; }
  g.putImageData(D, 0, 0);
  // the overlay: a raised hand + its forearm sleeve, drawn again over the head
  const kk = (C._k || 1.5) * 1.75 * r / 60, ov = new OffscreenCanvas(w, h), og = ov.getContext('2d', { willReadFrequently: true }), O = og.createImageData(w, h); let any = false;
  for (const [, [hx, hy]] of hands) { if (hy > N[1] + 0.1 * M || abs(hx - cx) > 60 * kk) continue; any = true;
    for (let p = 0; p < w * h; p++) { const x = p % w, y = (p / w) | 0, near = hypot(x - hx, y - hy); if (near > 0.3 * M) continue; if (HM[p] ? near < HR + 10 && (hm[p] || cls[p] === 1) : armF ? !C._handOnly && armF(p) && near < 0.3 * M : !C._handOnly && (cls[p] === 3 || cls[p] === 1 || (doc && cls[p] === 4)) && near < 0.24 * M && y > hy - 0.02 * M && y < N[1] + 0.3 * r) { const i = p * 4; O.data[i] = d[i]; O.data[i + 1] = d[i + 1]; O.data[i + 2] = d[i + 2]; O.data[i + 3] = d[i + 3]; } } }
  if (any) { og.putImageData(O, 0, 0); if (sprite) for (const [n, [hx, hy]] of hands) if (hypot(hx - cx, hy - cy) < (id === "g_eat_34" ? 1.95 : 1.35) * r && sprite.B.hs[n]) { og.save(); og.translate(hx + (sprite.dx || 0) * M, hy + (sprite.dy || 0) * M); og.rotate(sprite.rot || 0); RAWO.call(og, sprite.B.hs[n], -200, -200); og.restore(); } const hO = og.createImageData(w, h); for (let p = 0; p < w * h; p++) if (HM[p] && O.data[p * 4 + 3]) hO.data[p * 4 + 3] = 255; const ho = new OffscreenCanvas(w, h); ho.getContext('2d').putImageData(hO, 0, 0); const e = new OffscreenCanvas(w, h), eg = e.getContext('2d'), q = OUT_M * M * 0.8; for (let i = 0; i < 12; i++) RAWO.call(eg, ho, q * cos(i * PI / 6), q * sin(i * PI / 6)); eg.globalCompositeOperation = 'source-in'; eg.fillStyle = INK; eg.fillRect(0, 0, w, h); og.globalCompositeOperation = 'destination-over'; RAWO.call(og, e, 0, 0); }
  const hs = {}; for (const [n, [hx, hy]] of hands) { const a = new OffscreenCanvas(400, 400), ag = a.getContext('2d'), I = ag.createImageData(400, 400); for (let y = 0; y < 400; y++) for (let x = 0; x < 400; x++) { const X = round(hx) - 200 + x, Y = round(hy) - 200 + y; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const p = Y * w + X; if (HM[p] && (hm[p] || cls[p] === 1) && hypot(X - hx, Y - hy) < HR + 10) for (let j = 0; j < 4; j++) I.data[(y * 400 + x) * 4 + j] = d[p * 4 + j]; } ag.putImageData(I, 0, 0); const b = new OffscreenCanvas(400, 400), bg = b.getContext('2d'), q = OUT_M * M * 0.7; for (let i = 0; i < 12; i++) RAWO.call(bg, a, q * cos(i * PI / 6), q * sin(i * PI / 6)); bg.globalCompositeOperation = 'source-in'; bg.fillStyle = INK; bg.fillRect(0, 0, 400, 400); bg.globalCompositeOperation = 'source-over'; RAWO.call(bg, a, 0, 0); hs[n] = b; }   // each hand cut out, for the sprite of a clear frame
  const RN = [N[0] - cx, N[1] - cy, r], sm = smooth(id, m); if (sm && sm[k]) { N[0] = cx + sm[k][0]; N[1] = cy + sm[k][1]; }
  const ks = Object.keys(BODY); if (ks.length > 14) delete BODY[ks[0]];
  return (BODY[key] = { RN, hs, cv, ov: any ? ov : null, N, r, M, H: [cx, cy] });
}
// the cartoon head's place: up from the collar along the clip's own neck direction. s = px per design unit (head height = k x the realistic head's height)
function headPlace(B, k, face) { const s = k * 1.75 * B.r / 60, ux = B.H[0] - B.N[0], uy = B.H[1] - B.N[1], l = hypot(ux, uy) || 1, a = atan2(ux, -uy) * 0.8, vis = (face.neck ?? 0.34) * B.r, L = CHIN * s + vis; return { s, a, x: B.N[0] + sin(a) * L, y: B.N[1] - cos(a) * L, ux, uy, l }; }
const HC = new OffscreenCanvas(1400, 1400), hg = HC.getContext('2d'), SC2 = new OffscreenCanvas(1400, 1400), sg = SC2.getContext('2d');
// hold.js: place the head first (its collar is known without painting), then the prop on the lips and the arm to the prop, then the body is painted with that arm
const holdFirst = (g, id, k, m, C, f, o, t) => { const fr = m.frames[k], [cx, cy, r] = fr._head0 || fr.head, B0 = { N: [cx + m.collar[k][0], cy + m.collar[k][1]], H: [cx, cy], r, M: m.pxPerM }, q = headPlace(B0, C._k, f); const s = solveHold(o.hold, g, id, k, m, C, f, q, B0, t, CUR || {}); s.q = q; C._hold = s; return s; };
// the neck once more in front of a pillow / blanket that is baked into the clip and crosses it (TOOTH agent's fix, v3l325k): from the jaw down to the collar. o = true (NECK_OVER below) or { e: [left, middle, right] = the collar line at the neck, in head radii, hw, q }
export const NECK_OVER = { g_sit_up_bed_front_k13: { e: [-0.15, -0.045] }, g_lie_awake_34_p_bed_teen_b_k13: { e: [-0.15, -0.04, -0.03], q: 37 } };
function neckOver(g, B, q, f, skin, o) { const { s, a, x, y } = q, r = B.r, tl = a + (f.tilt || 0), L = 29.5 * s + (f.neck ?? 0.46) * r, N = [x - sin(a) * L, y + cos(a) * L], hw = (o.hw ?? 0.4275) * r, ow = OUT_M * B.M, [e0, e1, eR = e0] = o.e || [-0.1, 0.1], D = [-sin(a), cos(a)], E = [cos(a), sin(a)], at = (u, v) => [N[0] + E[0] * u + D[0] * v, N[1] + E[1] * u + D[1] * v], sk = hex(skin), dk = (v) => rgb(sk.map((z) => z * v));
  const spot = (u, v) => [x + (u * cos(tl) - v * sin(tl)) * s, y + (u * sin(tl) + v * cos(tl)) * s], jaw = (u) => spot(u / s, 29.7 - (u / s) * (u / s) / (o.q || 52)), c0 = spot(0, 29.5), G = g.createLinearGradient(c0[0], c0[1], N[0], N[1]); G.addColorStop(0, dk(0.72)); G.addColorStop(0.55, dk(0.85)); G.addColorStop(1, dk(1));
  g.save(); g.beginPath(); g.moveTo(...jaw(-hw)); for (let i = 1; i <= 10; i++) g.lineTo(...jaw(-hw + 2 * hw * i / 10)); g.lineTo(...at(hw, eR * r)); g.quadraticCurveTo(...at(0, (2 * e1 - (e0 + eR) / 2) * r), ...at(-hw, e0 * r)); g.closePath(); g.fillStyle = G; g.fill(); g.strokeStyle = INK; g.lineWidth = ow; g.lineCap = 'round'; g.beginPath(); g.moveTo(...jaw(-hw)); g.lineTo(...at(-hw, e0 * r)); g.moveTo(...jaw(hw)); g.lineTo(...at(hw, eR * r)); g.stroke(); g.restore(); }
export function drawHybrid(g, im, id, k, m, o, t) {
  const C = { ...o.C, _k: o.k || 1.5, _handOnly: o.handOnly, _flat: !!o.flat, _nw: 0.62 * (o.neckW || (o.flat ? 1.2 : 1)) }, hi = o.handFrom ? (o.frameOf ? o.frameOf(id, o.handFrom.k) : o.handFrom.im) : null; if (o.handFrom && !hi) throw { clipMiss: 1 };
  const sp = o.handFrom ? { B: process(hi, id, o.handFrom.k, m, C), rot: o.handFrom.rot, dx: o.handFrom.dx, dy: o.handFrom.dy } : null, f = { ...(o.flat ? { neck: 0.46 } : {}), ...((o.face && o.face(t)) || {}) }, hd = o.hold ? holdFirst(g, id, k, m, C, f, o, t) : null, B = process(im, id, k, m, C, sp), q = hd ? hd.q : headPlace(B, C._k, f), sk = hex(C.skin), tilt = q.a + (f.tilt || 0), ow = OUT_M * B.M;
  // 1 neck, behind the collar: a skin column with the body's outline, shaded under the jaw
  const nw = C._nw * B.r, bx = B.N[0], by = B.N[1] + 0.12 * B.r, tx = q.x - sin(tilt) * 10 * q.s, ty = q.y + cos(tilt) * 10 * q.s, chx = q.x - sin(tilt) * CHIN * q.s, chy = q.y + cos(tilt) * CHIN * q.s;
  const col = (w, st) => { g.lineCap = 'butt'; g.lineWidth = w; g.strokeStyle = st; g.beginPath(); g.moveTo(bx, by); g.lineTo(tx, ty); g.stroke(); };
  const G = g.createLinearGradient(chx, chy - 4, bx, by); G.addColorStop(0, rgb(sk.map((v) => v * 0.7))); G.addColorStop(0.55, rgb(sk.map((v) => v * 0.84))); G.addColorStop(1, rgb(sk));
  g.save(); col(nw + 2 * ow, INK); col(nw, G); g.restore();
  // 2 the body without its head
  (g instanceof OffscreenCanvasRenderingContext2D ? RAWO : RAW).call(g, B.cv, 0, 0);
  // 3 the cartoon head, with the same INK outline as the body
  hg.setTransform(1, 0, 0, 1, 0, 0); hg.clearRect(0, 0, 1400, 1400); const P = { lean: 0, head: tilt, ex: f.ex || 'neutral', mouth: f.mouth || 0, mouthO: f.mouthO, eyeX: f.eyeX, eyeY: f.eyeY, blink: f.blink, lookUp: f.lookUp, browUp: f.browUp };
  const S = q.s / (C.hk || 0.86); hg.translate(700, 700); hg.scale(S, S); drawReal(hg, { Hd: [0, -2.5] }, P, C, t, { yaw: f.yaw ?? 0.5, seed: o.seed || 1, earSlide: true });
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, 1400, 1400); for (let i = 0; i < 16; i++) sg.drawImage(HC, ow * cos(i * PI / 8), ow * sin(i * PI / 8)); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = INK; sg.fillRect(0, 0, 1400, 1400);
  (g instanceof OffscreenCanvasRenderingContext2D ? RAWO : RAW).call(g, SC2, q.x - 700, q.y - 700); (g instanceof OffscreenCanvasRenderingContext2D ? RAWO : RAW).call(g, HC, q.x - 700, q.y - 700);
  { const mx = 0.9 * 11 * (f.yaw ?? 0.5) * q.s, my = 18 * q.s, c = cos(tilt), n = sin(tilt), T = g.getTransform(), X = q.x + mx * c - my * n, Y = q.y + mx * n + my * c; if (CUR && CUR.id) (globalThis.__HY_MOUTH = globalThis.__HY_MOUTH || {})[CUR.id] = [T.a * X + T.c * Y + T.e, T.b * X + T.d * Y + T.f]; }   // where this mouth is on the screen (hold.js mouthOf)
  if (o.neckOver) { const z = o.neckOver === true ? NECK_OVER[id] : o.neckOver; if (!z) throw new Error('hybrid neckOver: no numbers for ' + id + ' (NECK_OVER)'); neckOver(g, B, q, f, C.skin, z); }
  // 4 a held prop between the head and the hand: o.under(g, t, { hand, mouth, M, q }) in clip px, then a raised hand goes back in front
  let usesHand = 0; if (o.under) { const h0 = m.frames[k].hands.R, mx = 0.9 * 11 * (f.yaw ?? 0.5) * q.s, my = 18 * q.s, c = cos(tilt), n = sin(tilt); const u0 = ((u) => u * u * (3 - 2 * u))(max(0, min(1, (2.3 * B.r - hypot(h0[0] - B.H[0], h0[1] - B.H[1])) / (1.0 * B.r)))); g.save(); o.under(g, t, { get hand() { usesHand = 0.01 + u0; return [h0[0] + (sp ? (sp.dx || 0) * B.M : 0), h0[1] + (sp ? (sp.dy || 0) * B.M : 0)]; }, mouth: [q.x + mx * c - my * n, q.y + mx * n + my * c], M: B.M, q, r: B.r, near: hypot(h0[0] - B.H[0], h0[1] - B.H[1]) < 1.35 * B.r, up: ((u) => u * u * (3 - 2 * u))(max(0, min(1, (2.3 * B.r - hypot(h0[0] - B.H[0], h0[1] - B.H[1])) / (1.0 * B.r)))) }); g.restore(); }
  if (hd) { hd.mid(g); for (const s of hd.sides.slice().reverse()) (g instanceof OffscreenCanvasRenderingContext2D ? RAWO : RAW).call(g, B.lb[s], 0, 0); }   // hold.js: the prop, then the arm(s) that hold it
  else if (o.under && usesHand && globalThis.__HOLD) globalThis.__HOLD.push({ kind: 'loose', who: CUR && CUR.id, clip: id, up: +usesHand.toFixed(2) });   // for the HOLD gate only: a spec draws something at the raw hand
  if (B.ov && !o.handBehind && !hd) { g.save(); g.beginPath(); g.arc(q.x, q.y, (o.under ? 90 : 31.5) * q.s, 0, 7); g.clip(); (g instanceof OffscreenCanvasRenderingContext2D ? RAWO : RAW).call(g, B.ov, 0, 0); g.restore(); }
  return { q, B };
}
const RAW = CanvasRenderingContext2D.prototype.drawImage, RAWO = OffscreenCanvasRenderingContext2D.prototype.drawImage;
export { process as hybridProcess };
// O (K12): flat = the flat clothes look; body = the size of the whole clip body next to the head (1 = K11, 0.87 = 13 % smaller: torso, arms, hands and legs shrink together about the clip's own ground / seat
// point, held props follow the hand; the cartoon head keeps its size in the room). A spec that computes clip points itself multiplies its scale by HY.body.
export function useHybrid(C, O = {}) {
  const body = O.body ?? 1; if (body !== 1) { const cp = C.person; C.person = (ang, o) => cp(ang, { ...o, k: (o.k ?? 1) * body }); }
  const hook = (raw) => function (im, ...a) { const z = CUR && isImg(im); if (!z) return raw.call(this, im, ...a); try { drawHybrid(this, im, z[1], +z[2], C.meta(z[1]), CUR.o, CUR.t); } catch (e) { if (!e || !e.clipMiss) throw e; } };
  CanvasRenderingContext2D.prototype.drawImage = hook(RAW); OffscreenCanvasRenderingContext2D.prototype.drawImage = hook(RAWO);
  return { body, wrap: (P, o0) => { const o = { flat: O.flat, frameOf: C.frameOf, ...o0, k: (o0.k || 1.5) / body, neckW: o0.neckW ? o0.neckW / (O.flat ? body : 1) : O.flat ? 1.2 / body : undefined }; return { ...P, draw: (g, tl, v, t) => { if (o.on && !(t >= o.on[0] && t < o.on[1])) return; const M0 = o.hold ? g.getTransform() : null; g.save(); if (o.clip) { g.beginPath(); o.clip(g, t); g.clip(); } if (o.move) { const [mx, my] = o.move(t, tl); g.translate(mx, my || 0); } CUR = { o, t, id: P.id, M0 }; try { P.draw(g, tl, v, t); } finally { CUR = null; g.restore(); } } }; } };
}
