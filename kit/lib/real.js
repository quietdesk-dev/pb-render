// kit/lib/real.js (A2, 2026-12-16): the "REAL CARTOON" people look, OPT-IN. Flat 2D, our own design (never a copy of anyone's characters):
// real skin tones, hair styles, brows, a nose, ears, eyes with iris + pupil + lids, a mouth that talks and acts, clothes with simple shade + highlight.
// Same rig, same joints, same acts, same head circle (r 31 u) for every check and framing formula: the head (hair included) is drawn at C.hk (0.86) inside it.
// A2b: near-FRONT faces by default; turn with a.yaw / a.yawAt(t) on the person spec (1 = 3/4 toward his facing side, -1 = toward his back; f mirrors it)
// and the bodies are wider (C.wide), so the proportions read more real without moving any gate.
// USE (a spec):  import { realizeAll } from '../lib/real.js';
//   - pick a real cast name as `who`: youR guyA guyB guyC guyD guyE girlA girlB girlC girlD girlE kidA kidB oldA oldB docA docB nurseA (list: REAL_CAST)
//   - or call realizeAll() at the top of an OLD spec: every old cast entry (you, doctorL, jax, ...) gets a skin tone + hair + face, keeping its clothes and size.
// Not importing this file = the old black-head look, unchanged.
import { CAST, LOOK, EX, blinkAt } from '../wide/people.js';
import { lerp, clamp, circ, ell, line, poly, shade } from '../engine.js';
const { sin, cos, PI, abs, min, max } = Math;

// ---------- palettes ----------
export const SKIN = { s1: '#F6D3BC', s2: '#EDBA94', s3: '#D9A178', s4: '#B97C55', s5: '#8D5A3B', s6: '#5E3B27' };
export const HAIRC = { black: '#1A1412', dkbrown: '#3B2416', brown: '#6A4327', auburn: '#8A3B1E', blonde: '#D6AE62', red: '#B4542A', gray: '#A9A49D', white: '#E4E1DA' };
export const EYEC = { dkbrown: '#3E2616', brown: '#6B4226', hazel: '#7D6A35', green: '#4C8A50', blue: '#3D7CC2', gray: '#6E8496' };
export const HAIR_STYLES = ['short', 'quiff', 'fade', 'buzz', 'curly', 'afro', 'long', 'ponytail', 'bun', 'bob', 'bald', 'puffs'];
const MEN = { hk: 0.86, handK: 1.05, wide: 1.3 }, WOMEN = { hk: 0.84, handK: 1.0, wide: 1.2 }, KID = { hk: 0.9, handK: 1.0, wide: 1.2 };
const R = (b, d) => ({ look: 'real', ...b, brow: d.brow || d.hairCol, beardCol: d.beardCol || d.hairCol, shoe: '#F4F4EE', sole: '#C3C9D0', s: 1, ...d });

// ---------- the cast (lock these: a recurring person keeps their entry) ----------
export const REAL_CAST = {
  youR: R(MEN, { skin: SKIN.s3, hair: 'short', hairCol: HAIRC.dkbrown, eye: EYEC.brown, kind: 'hoodie', top: '#17B3A6', pants: '#2F4C82' }),          // YOU, real look (teal hoodie stays)
  guyA: R(MEN, { skin: SKIN.s6, hair: 'curly', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'tee', top: '#F2B233', pants: '#2F4C82' }),
  guyB: R(MEN, { skin: SKIN.s1, hair: 'quiff', hairCol: HAIRC.blonde, brow: '#A9844A', eye: EYEC.blue, kind: 'jacket', top: '#D23A30', inner: '#F4F2EC', pants: '#2A2E3A', shoe: '#2A2A2E', sole: '#55565E' }),
  guyC: R(MEN, { skin: SKIN.s4, hair: 'fade', hairCol: HAIRC.black, eye: EYEC.dkbrown, beard: 'stubble', kind: 'polo', top: '#2E9E6A', pants: '#3D4250' }),
  guyD: R(MEN, { skin: SKIN.s2, hair: 'bald', hairCol: HAIRC.brown, eye: EYEC.hazel, beard: 'full', glasses: '#2A2A30', kind: 'shirt', top: '#3A6AC8', pants: '#B9946A', shoe: '#6B4A2E', sole: '#3A2A1E', s: 1.03 }),
  guyE: R(MEN, { skin: SKIN.s5, hair: 'buzz', hairCol: HAIRC.black, eye: EYEC.brown, beard: 'goatee', kind: 'tee', top: '#7A5AC8', pants: '#24262E' }),
  girlA: R(WOMEN, { skin: SKIN.s5, hair: 'long', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'sweater', top: '#F28CA8', pants: '#5A4A7A', s: 0.95, lash: 1, blush: 1 }),
  girlB: R(WOMEN, { skin: SKIN.s1, hair: 'ponytail', hairCol: HAIRC.auburn, eye: EYEC.green, freckles: 1, kind: 'tee', top: '#7A5AC8', pants: '#8FB0DA', s: 0.95, lash: 1, blush: 1 }),
  girlC: R(WOMEN, { skin: SKIN.s3, hair: 'bob', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'hoodie', top: '#F2C230', pants: '#2F3A5A', s: 0.94, lash: 1, blush: 1 }),
  girlD: R(WOMEN, { skin: SKIN.s2, hair: 'bun', hairCol: HAIRC.blonde, brow: '#9A7A44', eye: EYEC.blue, kind: 'jacket', top: '#2F7FD8', inner: '#F6E7D8', pants: '#34405A', s: 0.96, lash: 1, blush: 1 }),
  girlE: R(WOMEN, { skin: SKIN.s6, hair: 'afro', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'tee', top: '#E8503A', pants: '#2A2E3A', s: 0.95, lash: 1, blush: 1 }),
  kidA: R(KID, { skin: SKIN.s2, hair: 'short', hairCol: HAIRC.brown, eye: EYEC.hazel, freckles: 1, kind: 'hoodie', top: '#3F8FE0', pants: '#3A3F58', s: 0.68, blush: 1 }),
  kidB: R(KID, { skin: SKIN.s5, hair: 'puffs', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'tee', top: '#F7C626', pants: '#D6336C', s: 0.66, lash: 1, blush: 1 }),
  oldA: R(MEN, { skin: SKIN.s2, hair: 'bald', hairCol: HAIRC.white, eye: EYEC.gray, beard: 'tash', glasses: '#6B4A2E', age: 1, kind: 'sweater', top: '#8A6A4A', pants: '#4A4A52', shoe: '#6B4A2E', sole: '#3A2A1E', s: 0.95 }),
  oldB: R(WOMEN, { skin: SKIN.s3, hair: 'bun', hairCol: HAIRC.gray, eye: EYEC.brown, glasses: '#7A3A5A', age: 1, kind: 'sweater', top: '#A88AD0', pants: '#4A4A5A', s: 0.92, lash: 1 }),
  docA: R(MEN, { skin: SKIN.s4, hair: 'short', hairCol: HAIRC.black, eye: EYEC.dkbrown, glasses: '#2A2A30', kind: 'coat', top: '#F4F4F4', inner: '#5C8AC9', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 0.98 }),
  docB: R(WOMEN, { skin: SKIN.s6, hair: 'bun', hairCol: HAIRC.black, eye: EYEC.dkbrown, kind: 'coat', top: '#F4F4F4', inner: '#2E9E6A', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 0.96, lash: 1 }),
  nurseA: R(WOMEN, { skin: SKIN.s3, hair: 'ponytail', hairCol: HAIRC.dkbrown, eye: EYEC.brown, kind: 'scrubs', top: '#5FB8A8', pants: '#3E8C7E', s: 0.96, lash: 1, blush: 1 }),
};
Object.assign(CAST, REAL_CAST);

// realizeAll(): give every OLD cast entry (black head) a real face, keeping its clothes, kind and size `s` (X.place reads s, so it must not change).
// Deterministic per name. Women's hair (wavy / bob / bun) maps to long / bob / bun; hats (cap) keep a cap; tash keeps a moustache.
export function realizeAll() {
  const sk = Object.values(SKIN), hc = [HAIRC.black, HAIRC.dkbrown, HAIRC.brown, HAIRC.black, HAIRC.auburn, HAIRC.blonde], ec = Object.values(EYEC), men = ['short', 'fade', 'quiff', 'curly', 'buzz'];
  for (const [k, C] of Object.entries(CAST)) { if (C.look || C.real || C.skin) continue; let h = 7; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const fem = /wavy|bob|bun/.test(C.hair || ''), kid = (C.s || 1) < 0.8, b = kid ? KID : fem ? WOMEN : MEN, hair = C.hair === 'wavy' ? 'long' : C.hair === 'bob' ? 'bob' : C.hair === 'bun' ? 'bun' : C.hair === 'bucket' ? 'bald' : men[h % men.length];
    const hairCol = C.hairCol || (C.hair === 'bucket' ? HAIRC.gray : hc[(h >> 3) % hc.length]);
    Object.assign(C, { look: 'real', skin: sk[(h >> 6) % sk.length], hair, hairCol, brow: shade(hairCol, -0.1), eye: ec[(h >> 9) % ec.length], hat: C.hair === 'cap' ? C.hat : null, beard: C.tash ? 'tash' : null, beardCol: hairCol,
      hk: b.hk, handK: b.handK, wide: (C.wide || 1) * b.wide, lash: fem ? 1 : 0, blush: fem || kid ? 1 : 0, age: C.stoop ? 1 : 0 }); }
}

// ---------- the head (A2b): a near-FRONT face by default, turned by yaw (0 = front, 1 = 3/4 toward where he faces, < 0 = toward his back);
// drawn in the rig's head frame (origin = head centre, +x = his facing side, y down), scaled by C.hk. Everything (hair included) stays inside
// r 36 design units = r 31 rig units at hk 0.86: the engine's head checks (circle r 31) still hold. Yaw source: a.yawAt(t) | a.yaw | C.yaw | 0.15.
const fillP = (g, pts, col, a = 1) => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const q = pts[i]; if (q.length === 4) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.lineTo(q[0], q[1]); } g.closePath(); g.save(); g.globalAlpha *= a; g.fillStyle = col; g.fill(); g.restore(); };
const SKULL = (g, s) => { g.beginPath(); g.moveTo(0, -31); g.quadraticCurveTo(27, -30, 27, -6); g.quadraticCurveTo(27, 10, 20 + s, 20); g.quadraticCurveTo(12 + s, 28, s, 28.5); g.quadraticCurveTo(-12 + s, 28, -20 + s, 20); g.quadraticCurveTo(-27, 10, -27, -6); g.quadraticCurveTo(-27, -30, 0, -31); g.closePath(); };
const CAPF = (c, hl = -17) => [[-28, 2], [-30, -30, 0, -34], [30, -30, 28, 2], [26, 2], [25, hl + 4, 18 + c * 0.3, hl], [c, hl - 3, -18 + c * 0.3, hl], [-25, hl + 4, -26, 2]];
function hairBack(g, C) { const hc = shade(C.hairCol, -0.12), st = C.hair;
  if (st === 'long') fillP(g, [[-30, -14], [-33, 20, -27, 34], [27, 34], [33, 20, 30, -14]], hc);
  if (st === 'bob') fillP(g, [[-30, -14], [-32, 14, -26, 23], [26, 23], [32, 14, 30, -14]], hc);
  if (st === 'ponytail') { fillP(g, [[-26, -14], [-35, -4, -33, 14], [-31, 26, -26, 30], [-28, 12, -24, -6]], hc); }
  if (st === 'afro') { g.beginPath(); g.ellipse(0, -8, 33, 27, 0, 0, 2 * PI); g.fillStyle = hc; g.fill(); }
}
function hairFront(g, C, c) { const hc = C.hairCol, st = C.hair, hi = shade(hc, 0.22), arc = (y0 = -29) => line(g, [[-14, y0 + 1], [c * 0.3, y0 - 2], [14, y0 + 1]], hi, 1.2);
  if (st === 'bald') { for (const sx of [-1, 1]) fillP(g, [[sx * 27.5, 8], [sx * 29, -6, sx * 25, -12], [sx * 23, -8], [sx * 25, 0, sx * 24, 8]], hc); return; }
  if (st === 'buzz') { fillP(g, CAPF(c, -19), hc, 0.6); return; }
  if (st === 'fade') { fillP(g, CAPF(c, -18), hc, 0.42); fillP(g, [[-20, -20], [-18, -34, 0, -34], [18, -34, 20, -20], [c, -24, -20, -20]], hc); arc(-31); return; }
  if (st === 'afro') { fillP(g, CAPF(c, -18), hc); for (let i = 0; i < 9; i++) { const a = PI * (1.06 + i * 0.11); circ(g, cos(a) * 27, sin(a) * 23 - 8, 6, hc); } return; }
  if (st === 'long' || st === 'bob') { const lo = st === 'long' ? 30 : 20; fillP(g, [[-29, lo], [-33, -30, 0, -34], [33, -30, 29, lo], [25, lo], [23, -4, 14 + c * 0.4, -18], [3 + c, -21], [1 + c, -15, -18 + c * 0.3, -17], [-23, -6, -25, lo]], hc);
    line(g, [[-24, -4], [-25, 22]], hi, 0.9); line(g, [[24, -4], [25, 22]], hi, 0.9); arc(-30); return; }
  if (st === 'ponytail' || st === 'bun' || st === 'puffs') { fillP(g, CAPF(c, -20), hc); line(g, [[-18, -27], [c * 0.3, -32], [18, -27]], hi, 1); if (st === 'ponytail') circ(g, -27, -10, 2.6, C.tie || '#E8503A');
    if (st === 'bun') { circ(g, -6, -29, 7.5, hc); g.beginPath(); g.arc(-6, -29, 4.8, PI * 1.1, PI * 1.8); g.lineWidth = 1; g.strokeStyle = hi; g.stroke(); }
    if (st === 'puffs') for (const sx of [-1, 1]) circ(g, sx * 18, -24, 7.5, hc);
    return; }
  fillP(g, CAPF(c, -17), hc);   // short / quiff / curly
  if (st === 'quiff') g.beginPath(), g.ellipse(c * 0.5 + 3, -31, 15, 5.5, -0.12, 0, 2 * PI), g.fillStyle = hc, g.fill();
  if (st === 'curly') for (let i = 0; i < 9; i++) { const a = PI * (1.06 + i * 0.11); circ(g, cos(a) * 27, sin(a) * 26 - 6, 4.5, hc); }
  arc();
}
function hat(g, C, c) { if (C.hat == null) return; const h = C.hat; fillP(g, [[-28, -10], [-28, -36, 0, -35], [28, -36, 28, -10]], h); fillP(g, [[-20 + c, -12], [c, -17, 20 + c, -12], [24 + c, -8], [c, -11, -24 + c, -8]], shade(h, -0.2)); }
// an eye: openness op (0 shut .. 1 open .. 1.35 wide); BIG (rx 6.2) so it reads at phone size
function eye(g, x, y, C, op, ix, iy, sq, small) {
  const rx = 6.2, ry0 = 5.3 * max(1, min(op, 1.3)), lid = clamp(1 - op), sk = C.skin, lc = '#24160F';
  if (op < 0.14) { g.beginPath(); g.moveTo(x - rx, y); g.quadraticCurveTo(x, y + 2.8, x + rx, y); g.lineWidth = 1.7; g.strokeStyle = lc; g.lineCap = 'round'; g.stroke(); return [rx, 0.8, 0]; }
  g.save(); ell(g, x, y, rx, ry0, 0, '#FFFFFF'); g.clip();
  const ir = small ? 2.9 : 3.9; circ(g, x + ix, y + iy, ir, C.eye || EYEC.brown); circ(g, x + ix, y + iy, ir * 0.5, '#0E0908'); circ(g, x + ix + 1.2, y + iy - 1.3, 1.1, '#FFFFFF');
  if (lid > 0.02) { g.fillStyle = shade(sk, -0.05); g.fillRect(x - rx - 1, y - ry0 - 1, 2 * rx + 2, 2 * ry0 * lid + 1); }
  if (sq > 0.02) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, y + ry0 + 2 - 2 * ry0 * sq * 0.5, rx + 1, ry0 * 0.8, 0, PI, 2 * PI); g.fill(); }
  g.restore();
  const ly = y - ry0 + 2 * ry0 * lid; g.beginPath(); if (lid > 0.02) { g.moveTo(x - rx - 0.3, ly); g.lineTo(x + rx + 0.3, ly); } else g.ellipse(x, y, rx, ry0, 0, PI, 2 * PI);
  g.lineWidth = C.lash ? 2.1 : 1.5; g.strokeStyle = lc; g.lineCap = 'round'; g.stroke();
  ell(g, x, y, rx, ry0); g.lineWidth = 0.6; g.strokeStyle = 'rgba(40,20,10,0.35)'; g.stroke();
  if (C.lash) for (const sx of [-1, 1]) line(g, [[x + sx * (rx - 0.2), lid > 0.02 ? ly : y - 0.8], [x + sx * (rx + 1.8), (lid > 0.02 ? ly : y - 0.8) - 1.6]], lc, 1.2);
  return [rx, ry0, ir];
}
export function drawReal(g, J, P, C, t, a) {
  const Hd = J.Hd, ha = P.lean + P.head, sk = C.skin, dk = shade(sk, -0.3), ex = EX[P.ex] || EX.neutral, hk = C.hk || 0.86, nw = C.neckW || 1;
  let yaw = typeof a.yawAt === 'function' ? a.yawAt(t) : a.yaw ?? C.yaw ?? 0.15; yaw *= 1 - 0.8 * (P.lookCam || 0); yaw = clamp(yaw, -1, 1);
  // K1 12-18: no neck / shoulder disc here any more: drawRealNeck (before the torso) + the neckline in drawRealTorso (creator: the collar ring looked fake)
  const ux = sin(P.lean), uy = -cos(P.lean);
  g.save(); g.translate(Hd[0] - ux * 2.5, Hd[1] - uy * 2.5); if (P.lookBack) { const c = cos(PI * P.lookBack); g.scale(abs(c) < 0.06 ? 0.06 * (c < 0 ? -1 : 1) : c, 1); } g.rotate(ha); g.scale(hk, hk);
  if (yaw < 0) g.scale(-1, 1); const y = abs(yaw), c = 11 * y, s = 0.35 * c;   // c: the face centre line moves toward the side he turns to
  hairBack(g, C);
  // ears (behind the skull edge; the far one hides as he turns), skull, soft shade on the turned-away side
  const ear = (x) => { ell(g, x, 3, 4.2, 6.8, 0, sk); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); };
  const longH = C.hair === 'long' || C.hair === 'bob';
  if (!longH) { ear(-26.5 + 8 * y); if (a.earSlide) ear(26.5 - 10 * y); else if (y < 0.6) ear(26.5); }   // K7d opt-in earSlide: the far ear slides behind the skull (no pop)
  SKULL(g, s); g.fillStyle = sk; g.fill(); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke();
  g.save(); SKULL(g, s); g.clip(); ell(g, -24 - 4 * y, 4, 9 + 8 * y, 30, 0, 'rgba(60,20,10,0.10)'); ell(g, s, 31, 20, 6, 0, 'rgba(60,20,10,0.10)');
  if (C.blush) for (const sx of [-1, 1]) ell(g, c + sx * (14 - (sx > 0 ? 3 * y : 0)), 9.5, 4.4, 2.6, 0, 'rgba(232,104,96,0.22)');
  if (C.freckles) for (const [x, yy] of [[-3, 6], [-6, 7.5], [3, 6], [6, 7.5], [-9, 6], [9, 6]]) circ(g, c + x, yy, 0.6, shade(sk, -0.3));
  if (C.beard === 'stubble' || C.beard === 'full') { g.save(); g.globalAlpha = C.beard === 'stubble' ? 0.3 : 1; poly(g, [[-26, 2], [-21, 20], [-10 + s, 28], [s, 29.5], [10 + s, 28], [21 + s, 20], [26, 2], [22, 4], [17 + c, 13.5], [c, 12.5], [-17 + c, 13.5], [-22, 4]], C.beardCol); g.restore(); }
  if (P.puff) for (const sx of [-1, 1]) ell(g, c + sx * 15, 12, 7, 6, 0, shade(sk, 0.05));
  g.restore();
  // nose (centred on the face line; a little side shape when turned)
  g.beginPath(); g.moveTo(c + 1.5 * y, -1); g.quadraticCurveTo(c + 3.5 + 3 * y, 6, c + 3 + 4 * y, 10); g.quadraticCurveTo(c, 12.3, c - 3 + 1.5 * y, 10.4); g.lineWidth = 1.2; g.strokeStyle = shade(sk, -0.28); g.lineCap = 'round'; g.stroke();
  ell(g, c + 0.5 + y, 9.6, 3.6, 1.6, 0, 'rgba(60,20,10,0.08)');
  hairFront(g, C, c);
  if (C.age) { for (const yy of [-21, -18]) line(g, [[c - 8, yy], [c, yy - 0.8], [c + 8, yy]], shade(sk, -0.22), 0.7); for (const sx of [-1, 1]) line(g, [[c + sx * 8, 12], [c + sx * 9.5, 17]], shade(sk, -0.22), 0.8); }
  // eyes: BIG, the SAME size (the EYES check), brows that read at phone size
  const bl = P.blink != null ? P.blink : blinkAt(t, a.seed || 1), op = ex[0] * bl, wide = P.ex === 'shocked' || P.ex === 'scared', sq = P.ex === 'pain' ? 0.5 : ex[2] > 0.6 ? 0.28 : 0;
  const ix = P.eyeX != null ? P.eyeX : 0.6 + 1.6 * y - 1.4 * (P.lookCam || 0), iy = P.eyeY != null ? P.eyeY : (P.head > 0.3 ? 1.2 : 0) - 1.9 * (P.lookUp || 0), EXs = [c - 10.5 * (1 - 0.1 * y), c + 10.5 * (1 - 0.25 * y)], ey = -1.5;
  P._eyes = []; for (const x of EXs) P._eyes.push(eye(g, x, ey, C, P.shutEye != null && x === EXs[yaw < 0 ? 1 - P.shutEye : P.shutEye] ? 0 : P.ex === 'pain' ? min(op, 0.35) : op, ix, iy, sq, wide));
  if (P.shutEye != null) { const si = yaw < 0 ? 1 - P.shutEye : P.shutEye, sx = EXs[si]; P._eyes[si] = P._eyes[1 - si];   // W1e s222 opt-in: ONE eye glued shut (the EYES check sees two equal eyes); same skin, no redness
    if (P.cream) { ell(g, sx, ey + 0.5, 9.5 * P.cream, 7.5 * P.cream, 0, 'rgba(255,248,214,0.92)'); ell(g, sx - 2.5, ey - 2, 3.2 * P.cream, 1.6 * P.cream, -0.3, 'rgba(255,255,255,0.95)'); }
    else if (!P.patch && !P.noBead) { ell(g, sx, ey + 0.9, 6.8, 1.5, 0, 'rgba(255,255,236,0.75)'); circ(g, sx - 2.6, ey + 0.4, 0.9, '#FFFFFF'); circ(g, sx + 3.4, ey + 1.1, 0.6, '#FFFFFF'); }   // the glue bead along the lid line
    if (P.patch) { line(g, [[sx - 7, ey - 3], [-26 + 8 * y, -13]], '#1A1A1E', 1.6); line(g, [[sx + 7, ey - 4], [27, -16]], '#1A1A1E', 1.6); ell(g, sx, ey + 0.5, 8.6, 7.6, 0, '#1A1A1E'); ell(g, sx - 2.2, ey - 2.2, 2.6, 1.3, -0.4, 'rgba(255,255,255,0.25)'); } }
  const bA = ex[1], bY = ey - 5.3 * max(1, min(op, 1.3)) - 3.6 - 3.4 * (ex[0] - 1) - 3 * (P.browUp || 0);
  EXs.forEach((x, i) => { const sg = i ? -1 : 1, p0 = [x - 6, bY + bA * 3.6 * sg], p1 = [x + 6, bY - bA * 3.6 * sg], m = [x, min(p0[1], p1[1]) - 1.5];
    g.beginPath(); g.moveTo(...p0); g.quadraticCurveTo(m[0], m[1], p1[0], p1[1]); g.lineWidth = C.lash ? 2.4 : 3.3; g.strokeStyle = C.brow || C.hairCol; g.lineCap = 'round'; g.stroke(); });
  if (C.glasses) { g.lineWidth = 1.3; g.strokeStyle = C.glasses; for (const x of EXs) { g.beginPath(); g.ellipse(x, ey + 0.3, 7.8, 6.8, 0, 0, 2 * PI); g.stroke(); } line(g, [[EXs[0] + 7.8, ey - 0.5], [EXs[1] - 7.8, ey - 0.5]], C.glasses, 1.3); line(g, [[EXs[0] - 7.8, ey - 0.5], [-26 + 8 * y, 0]], C.glasses, 1.3); }
  // mouth: closed (smile / frown), open (teeth + tongue), O, chew
  const mo = P.mouth || 0, sm2 = ex[2], cw = P.chew || 0, jw = cw * (0.5 + 0.5 * sin((P.chewT ?? t) * 2 * PI * 2.4)), lip = shade(sk, -0.42), mx = c * 0.9, my = 18 + 1.6 * jw;
  if (C.beard === 'tash' || C.beard === 'goatee') ell(g, mx, 14, 7, 2.1, 0, C.beardCol);
  if (C.beard === 'goatee') { g.save(); g.globalAlpha = 0.85; poly(g, [[mx - 4, 22], [mx + 4, 22], [mx + 2.5, 27.5], [mx, 28.5], [mx - 2.5, 27.5]], C.beardCol); g.restore(); }
  if (mo > 0.12) { const w = P.mouthO ? 3.4 : 5.4 + 2 * max(0, sm2), h = 1.5 + 5.5 * mo; g.save(); ell(g, mx, my + h * 0.3, w, h, 0, '#4A1418'); g.clip();
    g.fillStyle = '#FAF7F0'; g.fillRect(mx - w, my + h * 0.3 - h, 2 * w, min(2.2, h * 0.6)); ell(g, mx, my + h * 1.2, w * 0.75, h * 0.55, 0, '#D9606A'); g.restore();
    ell(g, mx, my + h * 0.3, w, h, 0); g.lineWidth = 1; g.strokeStyle = shade(sk, -0.35); g.stroke(); }
  else { g.beginPath(); g.moveTo(mx - 5.8, my - sm2 * 0.8); g.quadraticCurveTo(mx, my + sm2 * 3.4 - 1.2 * jw, mx + 5.8, my - sm2 * 0.8); g.lineWidth = 1.8; g.strokeStyle = lip; g.lineCap = 'round'; g.stroke();
    if (sm2 > -0.3) line(g, [[mx - 2, my + 2.8], [mx + 2, my + 2.8]], shade(sk, -0.16), 1.2); }
  if (cw > 0.05) for (const sx of [-1, 1]) { g.beginPath(); g.arc(mx + sx * 9, 13 + jw, 3 + 1.2 * jw, sx > 0 ? -0.4 : PI - 1.2, sx > 0 ? 1.2 : PI + 0.4); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); }
  hat(g, C, c);
  g.restore();
}

// ---------- clothes: shade + highlight on every top, + the new kinds (tee jacket polo scrubs); runs inside drawTorso's clip, torso frame (hip = 0, up = -y, front = +x) ----------
export function drawRealTorso(g, C, P, bx, fx) {
  const k = C.kind, top = C.top, sk = C.skin;
  if (k === 'tee') { g.fillStyle = shade(top, -0.16); g.fillRect(-30, -1, 60, 6); }
  if (k === 'jacket') { poly(g, [[2, -79], [fx + 5, -74], [fx + 5, 8], [4, 8]], C.inner || '#F4F2EC'); line(g, [[3, -78], [5, 8]], shade(top, -0.3), 1.3); poly(g, [[-2, -80], [8, -74], [3, -64]], shade(top, -0.15)); g.fillStyle = shade(top, -0.2); g.fillRect(-30, -2, 60, 7); rr2(g, -6, -40, 8, 2.4, shade(top, -0.3)); }
  if (k === 'polo') { g.fillStyle = shade(top, -0.14); g.fillRect(-30, -1, 60, 6); }
  if (k === 'scrubs') { rr2(g, 1, -50, 9, 8, shade(top, -0.1)); line(g, [[2, -50], [10, -50]], shade(top, -0.25), 0.9); }
  // light from the front-top: the back edge in shade, the front edge lit, a soft fold under the chest
  const G = g.createLinearGradient(-bx - 4, 0, fx + 5, 0); G.addColorStop(0, 'rgba(20,10,30,0.22)'); G.addColorStop(0.4, 'rgba(20,10,30,0)'); G.addColorStop(0.78, 'rgba(255,255,255,0)'); G.addColorStop(1, 'rgba(255,255,255,0.16)');
  g.fillStyle = G; g.fillRect(-bx - 6, -95, bx + fx + 14, 110); ell(g, 2, -40, 14, 2.2, -0.1, 'rgba(20,10,30,0.08)'); line(g, [[fx + 1, -66], [fx + 1.5, -20]], 'rgba(255,255,255,0.18)', 2.2);
  neckline(g, C, P);
}
// K1 12-18 (creator: the ring around the neck looked fake): a real neck. drawRealNeck runs BEFORE the torso (LOOK.neck): one skin column from inside the
// shirt up into the head, a soft shadow under the jaw. neckline() runs last inside the torso clip: the skin of the neck continues down into a crew (U) or V
// neckline cut into the shirt, with the shirt's collar edge on it. No ring, bead or disc anywhere. Width: C.neckW scales it (default 1).
const neckWidth = (C) => (C.lash ? 16 : 18.5) * ((C.s || 1) < 0.8 ? 0.9 : 1) * (C.neckW || 1);
const NECK_SK = (C) => shade(C.skin, -0.06);
export function drawRealNeck(g, J, P, C) {
  const w = neckWidth(C), sk = C.skin, l = P.lean, dn = [-sin(l), cos(l)], B0 = [J.S[0] + dn[0] * 10, J.S[1] + dn[1] * 10], Hd = J.Hd, ha = l + P.head, hk = C.hk || 0.86;
  const cd = 2.5 + 25 * hk, chin = [Hd[0] - sin(ha) * cd, Hd[1] + cos(ha) * cd], low = [chin[0] - sin(ha) * 8, chin[1] + cos(ha) * 8];   // the jaw line, then 8 u of shade under it
  const G = g.createLinearGradient(chin[0], chin[1], low[0], low[1]); G.addColorStop(0, shade(sk, -0.3)); G.addColorStop(0.55, shade(sk, -0.16)); G.addColorStop(1, NECK_SK(C));
  g.save(); g.lineCap = 'butt'; g.beginPath(); g.moveTo(...B0); g.lineTo(...Hd); g.lineWidth = w; g.strokeStyle = G; g.stroke();
  // a thin edge line down both sides (the same weight as the face outline), so the neck reads as a shape, not a smear
  const nx = cos(ha) * w / 2, ny = sin(ha) * w / 2; for (const sx of [-1, 1]) line(g, [[Hd[0] + sx * nx, Hd[1] + sx * ny], [B0[0] + sx * nx, B0[1] + sx * ny]], shade(sk, -0.3), 0.9);
  g.restore();
}
const VNECK = new Set(['scrubs', 'coat', 'blazer', 'jacket']), COLLAR = new Set(['polo', 'shirt']);
function neckline(g, C, P) {   // torso frame (hip = 0, up = -y); the neck's centre line is x = 0 at the shoulders
  const k = C.kind, top = C.top, w = neckWidth(C), hw = w / 2, rim = shade(top, -0.3), x0 = -hw - 0.6, x1 = hw + 0.6, yT = -80;
  const crew = (dip, yS = -73.5) => { g.beginPath(); g.moveTo(x0 - 0.4, yT); g.lineTo(x0, yS); g.quadraticCurveTo(0.5, yS + 2 * dip, x1, yS); g.lineTo(x1 + 0.4, yT); g.closePath(); };
  const vee = (y) => { g.beginPath(); g.moveTo(x0 - 0.4, yT); g.lineTo(x0, -73.5); g.lineTo(0.5, y); g.lineTo(x1, -73.5); g.lineTo(x1 + 0.4, yT); g.closePath(); };
  if (VNECK.has(k)) {
    const vy = k === 'scrubs' ? -60 : -55;
    if (k !== 'scrubs') { vee(vy); g.fillStyle = C.inner || '#F4F2EC'; g.fill(); crew(3.2); g.fillStyle = NECK_SK(C); g.fill(); g.beginPath(); g.moveTo(x0, -73.5); g.quadraticCurveTo(0.5, -67.1, x1, -73.5); g.lineWidth = 1.2; g.strokeStyle = shade(C.inner || '#F4F2EC', -0.3); g.stroke(); }
    else { vee(vy); g.fillStyle = NECK_SK(C); g.fill(); }
    g.beginPath(); g.moveTo(x0 - 1.5, -74); g.lineTo(0.5, vy); g.lineTo(x1 + 1.5, -74); g.lineWidth = k === 'scrubs' ? 1.4 : 1.7; g.strokeStyle = rim; g.lineJoin = 'round'; g.stroke();
    if (k === 'coat' || k === 'blazer' || k === 'jacket') for (const sx of [-1, 1]) { const xe = sx < 0 ? x0 - 1.5 : x1 + 1.5; poly(g, [[xe, -74], [0.5 + sx * 2.5, vy + 7], [xe + sx * 4.5, -63]], shade(top, -0.07)); line(g, [[xe, -74], [0.5 + sx * 2.5, vy + 7], [xe + sx * 4.5, -63]], rim, 0.9); }
    return; }
  const dip = k === 'hoodie' ? 2.6 : 3.4;
  crew(dip); g.fillStyle = NECK_SK(C); g.fill();
  const U = (o, col, lw) => { g.beginPath(); g.moveTo(x0 - o, -73.5); g.quadraticCurveTo(0.5, -73.5 + 2 * dip + 2 * o, x1 + o, -73.5); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); };
  U(1.3, shade(top, k === 'hoodie' ? -0.2 : -0.1), k === 'hoodie' ? 3.4 : 2.4); U(0, rim, 1.3);   // the ribbed collar band + its edge
  if (k === 'hoodie') for (const x of [-3, 6.5]) { line(g, [[x, -69 + dip * 0.4], [x + 0.4, -56]], '#F2F5F5', 1.3); circ(g, x + 0.4, -55.2, 1.3, '#F2F5F5'); }
  if (COLLAR.has(k)) { for (const sx of [-1, 1]) { const xe = sx < 0 ? x0 - 1.2 : x1 + 1.2, P3 = [[xe, -74.5], [0.5 + sx * 1.2, -67.5 + dip], [xe + sx * 5.5, -67]]; poly(g, P3, shade(top, -0.05)); line(g, [...P3, P3[0]], rim, 0.9); }
    if (k === 'polo') for (const y of [-63, -58]) circ(g, 0.8, y, 0.9, '#F4F4EE'); }
}
const rr2 = (g, x, y, w, h, col) => { g.beginPath(); g.roundRect(x, y, w, h, 1.2); g.fillStyle = col; g.fill(); };

LOOK.head = drawReal; LOOK.torso = drawRealTorso; LOOK.neck = drawRealNeck;
import './k2body.js';
import './k4body.js';   // K4 12-20: the one-facing body (opt-in per spec: S0(stub, ANG, { K4: true }))   // K2 12-19: the real-look body (tapered arms, real hands, arm layering, joint limits); K2.on = false (people.js) = off
