// kit/lib/real.js (A2, 2026-12-16): the "REAL CARTOON" people look, OPT-IN. Flat 2D, our own design (never a copy of anyone's characters):
// real skin tones, hair styles, brows, a nose, ears, eyes with iris + pupil + lids, a mouth that talks and acts, clothes with simple shade + highlight.
// Same rig, same joints, same acts, same head circle (r 31 u) for every check and framing formula: the head is drawn at C.hk (0.86) inside it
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

// ---------- the head (drawn in the rig's head frame: origin = head centre, +x = the way he faces, y down; then scaled by C.hk) ----------
const SKULL = (g) => { g.beginPath(); g.moveTo(-18, 18); g.quadraticCurveTo(-29, 4, -27, -10); g.quadraticCurveTo(-23, -28, -2, -30); g.quadraticCurveTo(19, -29, 25, -13); g.quadraticCurveTo(27, -5, 26, 1);
  g.lineTo(26, 6); g.quadraticCurveTo(26, 12, 25, 15); g.quadraticCurveTo(24, 24, 15, 27); g.quadraticCurveTo(5, 29, -3, 23); g.quadraticCurveTo(-10, 19, -18, 18); g.closePath(); };
const path = (g, pts) => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const q = pts[i]; if (q.length === 4) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.lineTo(q[0], q[1]); } g.closePath(); };
const fillP = (g, pts, col, a = 1) => { path(g, pts); g.save(); g.globalAlpha *= a; g.fillStyle = col; g.fill(); g.restore(); };
// hair, BACK layer (behind the skull): long / bob / ponytail / bun / afro / puffs
const BACK = {
  long: [[-6, -30], [-34, -20, -31, 10], [-30, 34, -18, 44], [-2, 42], [-9, 24, -7, 8]],
  bob: [[-8, -30], [-34, -18, -31, 8], [-30, 22, -21, 27], [-6, 26], [-8, 14, -7, 4]],
  ponytail: [[-22, -16], [-38, -8, -36, 12], [-34, 28, -27, 36], [-25, 18, -20, -2]],
  afro: [[-30, 14], [-40, -8, -28, -28], [-12, -42, 10, -38], [30, -32, 30, -14], [12, -6, -6, 2]],
};
// hair, FRONT layer (over the skull top): the cap + hairline
const CAP = [[-25, 14], [-31, -10, -17, -27], [-1, -36, 16, -30], [26, -25, 26, -13], [19, -17, 12, -15], [4, -13, 1, -8], [0, 4], [-4, 6], [-14, 14, -18, 17]];
const CAPF = [[-25, 10], [-31, -12, -17, -27], [-1, -36, 17, -29], [27, -22, 25, -9], [17, -18, 8, -14], [2, -10, -1, 0], [-2, 10, -6, 20], [-16, 16, -25, 10]];   // women: a side-swept fringe, covers the ear
const TOP = [[-18, -22], [-2, -36, 16, -30], [26, -25, 26, -13], [18, -18, 10, -17], [-4, -21, -18, -18]];
function hairBack(g, C) { const hc = C.hairCol, st = C.hair;
  if (BACK[st]) fillP(g, BACK[st], shade(hc, -0.12));
  if (st === 'long') for (const k of [0, 1, 2]) line(g, [[-26 + k * 5, -8], [-27 + k * 6, 18], [-20 + k * 6, 38]], shade(hc, 0.14), 0.9);
  if (st === 'bun') { circ(g, -15, -30, 9.5, hc); g.beginPath(); g.arc(-15, -30, 6, PI * 1.1, PI * 1.8); g.lineWidth = 1; g.strokeStyle = shade(hc, 0.2); g.stroke(); }
  if (st === 'puffs') { circ(g, -20, -27, 9, hc); circ(g, 6, -36, 8.5, hc); }
}
function hairFront(g, C) { const hc = C.hairCol, st = C.hair, hi = shade(hc, 0.22);
  if (st === 'bald') { fillP(g, [[-26, 10], [-29, -6, -23, -15], [-19, -12], [-23, -1, -17, 9], [-10, 12]], hc); return; }
  if (st === 'buzz') { fillP(g, CAP, hc, 0.55); fillP(g, TOP, hc, 0.5); return; }
  if (st === 'fade') { fillP(g, CAP, hc, 0.45); fillP(g, TOP, hc); line(g, [[-8, -29], [8, -32], [20, -27]], hi, 1); return; }
  if (st === 'afro') { fillP(g, CAP, hc); for (let i = 0; i < 9; i++) { const a = PI * (1.02 + i * 0.12); circ(g, cos(a) * 31 - 1, sin(a) * 28 - 8, 6.5, hc); } return; }
  if (st === 'long' || st === 'bob') { fillP(g, CAPF, hc); line(g, [[-14, -26], [2, -33], [18, -27]], hi, 1.1); line(g, [[20, -20], [10, -16], [2, -6]], hi, 0.8); return; }
  if (st === 'ponytail' || st === 'bun' || st === 'puffs') { fillP(g, [[-25, 12], [-31, -10, -17, -27], [-1, -35, 17, -29], [26, -23, 25, -13], [17, -17, 10, -16], [3, -15, 0, -6], [-1, 6], [-6, 9], [-14, 14, -18, 16]], hc);
    line(g, [[-14, -26], [2, -32], [18, -27]], hi, 1); if (st === 'ponytail') { circ(g, -25, -14, 2.6, C.tie || '#E8503A'); } return; }
  fillP(g, CAP, hc);   // short / quiff / curly
  if (st === 'quiff') fillP(g, [[6, -31], [16, -41, 27, -33], [30, -22, 26, -13], [20, -20, 6, -31]], hc);
  if (st === 'curly') for (let i = 0; i < 8; i++) { const a = PI * (1.05 + i * 0.125); circ(g, cos(a) * 28 + 1, sin(a) * 26 - 6, 4.8, hc); }
  line(g, [[-12, -28], [4, -33], [18, -28]], hi, 1.1);
}
function hat(g, C) { if (C.hat == null) return; const h = C.hat; fillP(g, [[-26, -6], [-27, -32, 0, -35], [24, -34, 27, -13], [0, -11]], h); fillP(g, [[18, -15], [34, -19, 41, -12], [30, -9, 18, -11]], shade(h, -0.2)); circ(g, -1, -34, 2, shade(h, -0.25)); }

// an eye: openness op (0 shut .. 1 open .. 1.35 wide), iris offset (ix, iy), squint from below
function eye(g, x, y, C, op, ix, iy, sq, small, P) {
  const rx = 4.5, ry0 = 3.7 * max(1, op), lid = clamp(1 - op), sk = C.skin, lc = '#2A1A14';
  if (op < 0.14) { g.beginPath(); g.moveTo(x - rx, y); g.quadraticCurveTo(x, y + 2.2, x + rx, y); g.lineWidth = 1.3; g.strokeStyle = lc; g.lineCap = 'round'; g.stroke(); return [rx, 0.8, 0]; }
  g.save(); ell(g, x, y, rx, ry0, 0, '#FBFAF6'); g.clip();
  const ir = small ? 2.2 : 2.8; circ(g, x + ix, y + iy, ir, C.eye || EYEC.brown); circ(g, x + ix, y + iy, ir * 0.48, '#120C0A'); circ(g, x + ix + 0.9, y + iy - 1, 0.75, '#FFFFFF');
  if (lid > 0.02) { g.fillStyle = shade(sk, -0.04); g.fillRect(x - rx - 1, y - ry0 - 1, 2 * rx + 2, 2 * ry0 * lid + 1); }
  if (sq > 0.02) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, y + ry0 + 1.5 - 2 * ry0 * sq * 0.5, rx + 1, ry0 * 0.8, 0, PI, 2 * PI); g.fill(); }
  g.restore();
  const ly = y - ry0 + 2 * ry0 * lid; g.beginPath(); g.moveTo(x - rx - 0.3, lid > 0.02 ? ly : y); if (lid > 0.02) g.lineTo(x + rx + 0.3, ly); else g.ellipse(x, y, rx, ry0, 0, PI, 2 * PI);
  g.lineWidth = C.lash ? 1.6 : 1.1; g.strokeStyle = lc; g.lineCap = 'round'; g.stroke();
  if (C.lash) line(g, [[x + rx - 0.2, lid > 0.02 ? ly : y - 0.6], [x + rx + 1.6, (lid > 0.02 ? ly : y - 0.6) - 1.4]], lc, 1.1);
  return [rx, ry0, ir];
}
export function drawReal(g, J, P, C, t, a) {
  const Hd = J.Hd, ha = P.lean + P.head, sk = C.skin, dk = shade(sk, -0.3), ex = EX[P.ex] || EX.neutral, hk = C.hk || 0.86;
  // neck (skin, a little shaded under the jaw)
  const nk = [lerp(J.S[0], Hd[0], 0.78), lerp(J.S[1], Hd[1], 0.78)]; line(g, [J.S, nk], shade(sk, -0.12), 12.5 * (C.neckW || 1)); line(g, [[lerp(J.S[0], nk[0], 0.55), lerp(J.S[1], nk[1], 0.55)], nk], shade(sk, -0.22), 9 * (C.neckW || 1));
  g.save(); g.translate(Hd[0], Hd[1]); if (P.lookBack) { const c = cos(PI * P.lookBack); g.scale(abs(c) < 0.06 ? 0.06 * (c < 0 ? -1 : 1) : c, 1); } g.rotate(ha); g.scale(hk, hk);
  hairBack(g, C);
  // skull + face, a soft shade on the back half, the nose, the ear
  SKULL(g); g.fillStyle = sk; g.fill(); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke();
  g.save(); SKULL(g); g.clip(); ell(g, -20, 4, 16, 30, 0, 'rgba(60,20,10,0.10)'); ell(g, 8, 30, 20, 6, 0, 'rgba(60,20,10,0.10)');
  if (C.blush) ell(g, 13, 8, 4.4, 2.6, 0, 'rgba(232,104,96,0.22)');
  if (C.freckles) for (const [x, y] of [[10, 5], [13, 6.5], [16, 5], [19, 6.4], [12, 8.2], [17, 8]]) circ(g, x, y, 0.55, shade(sk, -0.3));
  if (C.beard === 'stubble' || C.beard === 'full') { g.save(); g.globalAlpha = C.beard === 'stubble' ? 0.3 : 1; poly(g, [[-5, 8], [-1, 22], [9, 30], [18, 29], [26, 21], [27, 14], [22, 12.5], [17, 13.5], [12, 12.5], [6, 10]], C.beardCol); g.restore(); }
  if (P.puff) ell(g, 19, 12, 8, 6.5, -0.2, shade(sk, 0.04));
  g.restore();
  if (P.puff) { g.beginPath(); g.ellipse(19, 12, 8, 6.5, -0.2, -0.9, 1.3); g.lineWidth = 0.9; g.strokeStyle = dk; g.stroke(); }
  path(g, [[25.5, -2], [29, 4, 31.5, 8.5], [31, 11.5, 27.5, 11], [26, 10.6, 25.5, 10]]); g.fillStyle = sk; g.fill(); g.beginPath(); g.moveTo(31.5, 8.5); g.quadraticCurveTo(31, 11.5, 27.5, 11); g.lineWidth = 1; g.strokeStyle = dk; g.stroke();
  g.beginPath(); g.arc(27.6, 9.2, 1.3, 0.2, 2.6); g.lineWidth = 0.8; g.stroke();
  const longH = C.hair === 'long' || C.hair === 'bob';
  hairFront(g, C);
  if (!longH) { ell(g, -7, 3, 4.8, 7, 0, sk); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); g.beginPath(); g.arc(-7, 3, 3, -1.3, 1.4); g.lineWidth = 0.9; g.strokeStyle = shade(sk, -0.25); g.stroke(); }   // the ear sits on the side hair
  if (C.age) { for (const y of [-17, -14]) line(g, [[9, y], [16, y - 0.8], [22, y]], shade(sk, -0.22), 0.7); line(g, [[23, 12], [21.5, 17]], shade(sk, -0.22), 0.8); }
  // eyes (the SAME size, both: the EYES check reads P._eyes), brows that act
  const bl = blinkAt(t, a.seed || 1), op = ex[0] * bl, wide = P.ex === 'shocked' || P.ex === 'scared', sq = P.ex === 'pain' ? 0.5 : ex[2] > 0.6 ? 0.28 : 0;
  const ix = 1.2 - 1.9 * (P.lookCam || 0), iy = (P.head > 0.3 ? 1 : 0) - 1.6 * (P.lookUp || 0);
  P._eyes = []; for (const x of [8, 19.5]) P._eyes.push(eye(g, x, -2, C, P.ex === 'pain' ? min(op, 0.35) : op, ix, iy, sq, wide, P));
  const bA = ex[1], bY = -2 - 3.7 * max(1, op) - 3.4 - 3 * (ex[0] - 1) - 3 * (P.browUp || 0);
  [8, 19.5].forEach((x, i) => { const sg = i ? -1 : 1, p0 = [x - 4.4, bY + bA * 3.2 * sg], p1 = [x + 4.4, bY - bA * 3.2 * sg], m = [x, min(p0[1], p1[1]) - 1.1];
    g.beginPath(); g.moveTo(...p0); g.quadraticCurveTo(m[0], m[1], p1[0], p1[1]); g.lineWidth = C.lash ? 1.6 : 2.3; g.strokeStyle = C.brow || C.hairCol; g.lineCap = 'round'; g.stroke(); });
  if (C.glasses) { g.lineWidth = 1.1; g.strokeStyle = C.glasses; for (const x of [8, 19.5]) { g.beginPath(); g.ellipse(x, -1.6, 5.8, 4.9, 0, 0, 2 * PI); g.stroke(); } line(g, [[13.8, -2.4], [13.7, -2.4]], C.glasses, 1.1); line(g, [[2.2, -2.2], [-4, -1]], C.glasses, 1.1); }
  // mouth: closed (a lip line that smiles / frowns), talking (open, teeth + tongue), an O, chewing
  const mo = P.mouth || 0, sm2 = ex[2], cw = P.chew || 0, jw = cw * (0.5 + 0.5 * sin((P.chewT ?? t) * 2 * PI * 2.4)), lip = shade(sk, -0.42), mx = 17.5, my = 17.5 + 1.6 * jw;
  if (C.beard === 'tash' || C.beard === 'goatee') ell(g, 19, 13.6, 5.6, 1.9, -0.05, C.beardCol);
  if (C.beard === 'goatee') { g.save(); g.globalAlpha = 0.85; poly(g, [[15, 21.5], [22, 21.5], [20.5, 26.5], [18.5, 27.5], [16.5, 26.5]], C.beardCol); g.restore(); }
  if (mo > 0.12) { const w = P.mouthO ? 2.8 : 4.4 + 1.6 * max(0, sm2), h = 1.3 + 5 * mo; g.save(); ell(g, mx, my + h * 0.3, w, h, 0, '#4A1418'); g.clip();
    g.fillStyle = '#FAF7F0'; g.fillRect(mx - w, my + h * 0.3 - h, 2 * w, min(1.8, h * 0.6)); ell(g, mx + 0.5, my + h * 1.2, w * 0.75, h * 0.55, 0, '#D9606A'); g.restore();
    ell(g, mx, my + h * 0.3, w, h, 0); g.lineWidth = 0.9; g.strokeStyle = shade(sk, -0.35); g.stroke(); }
  else { g.beginPath(); g.moveTo(mx - 4.6, my - sm2 * 0.6); g.quadraticCurveTo(mx, my + sm2 * 3 - 1.2 * jw, mx + 4.4, my - sm2 * 1.7); g.lineWidth = 1.6; g.strokeStyle = lip; g.lineCap = 'round'; g.stroke();
    if (sm2 > -0.3) line(g, [[mx - 1.6, my + 2.4], [mx + 1.8, my + 2.4]], shade(sk, -0.16), 1.1); }
  if (sm2 > 0.6 && mo <= 0.12) { g.beginPath(); g.arc(mx + 5.6, my - 3, 2.4, 0.4, 1.7); g.lineWidth = 0.7; g.strokeStyle = shade(sk, -0.25); g.stroke(); }
  if (cw > 0.05) { g.beginPath(); g.arc(23, 12 + jw, 3.6 + 1.4 * jw, -0.4, 1.2); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); }
  hat(g, C);
  g.restore();
}

// ---------- clothes: shade + highlight on every top, + the new kinds (tee jacket polo scrubs); runs inside drawTorso's clip, torso frame (hip = 0, up = -y, front = +x) ----------
export function drawRealTorso(g, C, P, bx, fx) {
  const k = C.kind, top = C.top, sk = C.skin;
  if (k === 'tee') { g.fillStyle = shade(top, -0.16); g.fillRect(-30, -1, 60, 6); g.beginPath(); g.ellipse(4, -77, 7, 3.4, 0.1, 0, PI); g.lineWidth = 1.6; g.strokeStyle = shade(top, -0.22); g.stroke(); }
  if (k === 'jacket') { poly(g, [[2, -79], [fx + 5, -74], [fx + 5, 8], [4, 8]], C.inner || '#F4F2EC'); line(g, [[3, -78], [5, 8]], shade(top, -0.3), 1.3); poly(g, [[-2, -80], [8, -74], [3, -64]], shade(top, -0.15)); g.fillStyle = shade(top, -0.2); g.fillRect(-30, -2, 60, 7); rr2(g, -6, -40, 8, 2.4, shade(top, -0.3)); }
  if (k === 'polo') { poly(g, [[-1, -80], [9, -76], [4, -70]], shade(top, -0.18)); poly(g, [[9, -78], [fx + 3, -73], [10, -70]], shade(top, -0.12)); for (const y of [-70, -64]) circ(g, 7, y, 0.9, '#F4F4EE'); g.fillStyle = shade(top, -0.14); g.fillRect(-30, -1, 60, 6); }
  if (k === 'scrubs') { poly(g, [[2, -80], [fx + 4, -78], [8, -66]], sk); line(g, [[2, -80], [8, -66], [fx + 4, -78]], shade(top, -0.25), 1.2); rr2(g, 1, -50, 9, 8, shade(top, -0.1)); line(g, [[2, -50], [10, -50]], shade(top, -0.25), 0.9); }
  // light from the front-top: the back edge in shade, the front edge lit, a soft fold under the chest
  const G = g.createLinearGradient(-bx - 4, 0, fx + 5, 0); G.addColorStop(0, 'rgba(20,10,30,0.22)'); G.addColorStop(0.4, 'rgba(20,10,30,0)'); G.addColorStop(0.78, 'rgba(255,255,255,0)'); G.addColorStop(1, 'rgba(255,255,255,0.16)');
  g.fillStyle = G; g.fillRect(-bx - 6, -95, bx + fx + 14, 110); ell(g, 2, -40, 14, 2.2, -0.1, 'rgba(20,10,30,0.08)'); line(g, [[fx + 1, -66], [fx + 1.5, -20]], 'rgba(255,255,255,0.18)', 2.2);
}
const rr2 = (g, x, y, w, h, col) => { g.beginPath(); g.roundRect(x, y, w, h, 1.2); g.fillStyle = col; g.fill(); };

LOOK.head = drawReal; LOOK.torso = drawRealTorso;
