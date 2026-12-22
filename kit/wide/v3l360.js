// kit/wide/v3l360.js (L100 12-21): s360 "What If You Wrapped Your Dog Leash Around Your Fingers" on the 3D CLIP PEOPLE + the 3D clip dog (kit/lib/clips.js). Script + facts: v3\s360-walked-his-dog.
// Shots: 1 street_b G hold_hand + dog lunging (frame 0) | 2 street_c G walk side, phone, dog ahead on the leash | 3 board catBoard | 4 street_b the dog runs, he is pulled over
//   | 5 board leashBoard | 6a living_b G hold_hand | 6b living_b M shocked | 7 er2_b DR doc_explain + X-ray | 8 hall_b G walk, splint | 9 yard_a dog with its own leash + G laugh.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import * as B from '../lib/boards360.js';
const ANG = ['street_b', 'street_c', 'living_b', 'er2_b', 'hall_b', 'yard_a'];
const X = await S0('s360-walked-his-dog', ANG);
const { sin, max, min, abs, hypot } = Math;
const CL = { G_hold_hand: 'g_hold_hand_34', G_hold_up: 'g_hold_up_front', G_fall: 'g_fall_side', M_shocked: 'm_shocked_front', DR_doc_explain: 'dr_doc_explain_34', G_laugh: 'g_laugh_34',
  D_lunge: 'dog_lunge_34', D_run: 'dog_run_side', D_idle: 'dog_idle_34' };
HTMLImageElement.prototype.decode = async () => {};   // this page only: clips.js decodes ALL frames at boot (1.4-3.7 GB here -> EncodingError on the runner); without it frames decode when drawn
const C = await useClips(X, [...new Set(Object.values(CL))]);
const ss2 = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
const INK = '#120e18', RED = '#D8283A';
// a hand / mouth / collar anchor is only known while its clip draws: the prop hook stores its SCREEN point, the leash is then drawn over both in screen space
const AT = {}, grab = (key, id, art) => (g, t) => { const M = g.getTransform(); AT[key] = [M.e, M.f, hypot(M.a, M.b) * C.meta(CL[id]).pxPerM]; if (art) { const s = C.meta(CL[id]).pxPerM / 100; g.save(); g.scale(s, s); art(g, t); g.restore(); } };
const leash = (a, b, sag = 0.12) => (g) => { const p = AT[a], q = AT[b]; if (!p || !q) return; const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + sag * p[2]], w = 0.022 * p[2]; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.lineCap = 'round';
  for (const [c, k] of [[INK, 1.7], [RED, 1]]) { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(m[0], m[1], q[0], q[1]); g.stroke(); } g.restore(); };
const wraps = (key) => (g) => { const p = AT[key]; if (!p) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = RED; g.lineWidth = 0.018 * p[2]; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(p[0], p[1] + (i - 1) * 0.022 * p[2], 0.05 * p[2], 0.014 * p[2], 0, 0, 7); g.stroke(); } g.restore(); };
const xray = (g, x, y, s, k) => { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.fillRect(-110, -140, 220, 280); g.fillStyle = '#16304A'; g.fillRect(-100, -130, 200, 260); g.lineCap = 'round'; g.strokeStyle = '#DCEBF5'; g.lineWidth = 17;
  for (let f = 0; f < 4; f++) { const fx = -66 + f * 44, L = [70, 92, 98, 76][f]; for (let j = 0; j < 3; j++) { const y0 = 50 - j * L * 0.42, y1 = y0 - L * 0.3, off = f === 1 && j === 1; g.beginPath(); g.moveTo(fx, y0); if (off) { g.lineTo(fx, y0 - L * 0.12); g.moveTo(fx + 12, y0 - L * 0.17); g.lineTo(fx + 15, y1); } else g.lineTo(fx, y1); g.stroke(); } g.beginPath(); g.moveTo(fx * 0.7, 112); g.lineTo(fx, 72); g.stroke(); }
  g.strokeStyle = '#FF4A3A'; g.lineWidth = 7; g.beginPath(); g.arc(-18, 0, 34, 0, 7); g.stroke(); g.restore(); };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const cc = (x, y, z0) => { const z = max(z0, 0.67); return [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z]; };
  // a slow push on a world point / a punch-in at tm (two framings in one shot)
  const CU = (x, y, z, t0, t1, k = 1.05) => X.KC(t0, [[t0, ...cc(x, y, z)], [t1, ...cc(x, y, z * k)]]);
  const PUNCH = (a, b, t0, tm, t1) => X.KC(t0, [[t0, ...cc(...a)], [tm, ...cc(...a)], [tm + 0.22, ...cc(...b)], [t1, ...cc(b[0], b[1], b[2] * 1.02)]]);
  const camOn = (P, t0, t1, hpx, o = {}) => { const [hx, hy, r] = P.headAt(t0 + 0.05), z = hpx / (2 * r), x = hx + (o.dx || 0) * r, y = hy + (o.dy ?? 1.6) * r; return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.05))]]); };
  // frame a set of world boxes (man + dog), sampled over the shot so nobody is cut
  const camBox = (Ps, t0, t1, o = {}) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const P of Ps) for (const t of [t0, (t0 + t1) / 2, t1 - 0.02]) { const q = P.boxAt(t); a = min(a, q[0]); b = min(b, q[1]); c = max(c, q[2]); d = max(d, q[3]); }
    const z = min(o.zmax ?? 1.4, 1080 / ((c - a) * 1.12), 1920 / ((d - b) * (o.m ?? 1.3))), x = (a + c) / 2, y = (b + d) / 2; return X.KC(t0, [[t0, ...cc(x, y, z)], [t1, ...cc(x, y, z * 1.03)]]); };
  const oneShot = (t, id, o = {}) => { const m = C.meta(id), lf = m.loopFrom; return lf ? [[t, id, { ...o, trim: [0, lf - 1], loop: false }], [t + lf / m.fps, id, { ...o, trim: [lf, m.n - 1], loop: true }]] : [[t, id, o]]; };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'sausage') - 0.1, c7 = L0(7), c8 = L0(8), c9 = L0(9), tX = w(7, 'Xray') - 0.15, c1b = w(1, 'almost') - 0.04, c2b = w(2, 'so') - 0.05, c4b = w(4, 'after') - 0.05, c5b = w(5, 'and') - 0.05, c7b = w(7, 'Xray') - 0.06, c9b = w(9, 'in') - 0.05;
  // 1 FRAME 0: the dog lunges, he grabs his hand
  const A = 'street_b', g1 = C.person(A, { id: 'hero', at: [620, 2330], acts: [[0, CL.G_hold_hand, { prop: { hand: 'R', r: 30, draw: grab('h1', 'G_hold_hand') } }]] }), d1 = C.person(A, { id: 'dog', at: [955, 2440], acts: [[0, CL.D_lunge, { loop: true, prop: { hand: 'R', r: 30, draw: grab('c1', 'D_lunge') } }]] });
  X.shot(A, 0, c1b, { label: '1 frame 0: his dog lunges on the leash, he grabs his hand', cam: camBox([g1, d1], 0, c1b), people: [], fore: C.fore([g1, d1], [leash('h1', 'c1', 0.02)]) });
  // 1b almost lost a finger: the hurt hand, close
  const gf = C.person('hall_b', { id: 'hero', at: [760, 2800], acts: [[c1b, CL.G_hold_hand, { prop: { hand: 'R', r: 30, draw: (g, t) => { const s = C.meta(CL.G_hold_hand).pxPerM / 100, k = 1.7; g.save(); g.scale(s, s); g.translate(1.5, 2.5); g.rotate(0.2); g.fillStyle = '#A04A3A'; g.strokeStyle = INK; g.lineWidth = 0.5; g.beginPath(); g.roundRect(-1.1 * k, -8.5 * k, 2.2 * k, 7.5 * k, 1.1 * k); g.fill(); g.stroke(); g.restore(); } } }]] });
  X.shot('hall_b', c1b, c2, { label: '1b almost lost a finger (ER hallway, holding the swollen finger)', cam: camOn(gf, c1b, c2, 370, { dx: 0.4, dy: 1.7 }), people: [], fore: C.fore([gf]) });
  // 2 walking, leash wrapped, phone in the other hand
  const S = 'street_c', g2 = C.person(S, { id: 'hero', at: [430, 2215], acts: [[c2, CL.G_hold_up, { prop: { hand: 'R', r: 60, draw: (g, t) => { const m = C.meta(CL.G_hold_up), s = m.pxPerM / 100, fr = m.frames[Math.floor(max(0, t - c2) * m.fps + 1e-6) % m.n], R = fr.hands.R, Lh = fr.hands.L; g.save(); g.scale(s, s); B.phone(g); g.restore(); g.save(); g.translate(Lh[0] - R[0], Lh[1] - R[1]); grab('h2', 'G_hold_up')(g, t); g.restore(); } } }]] }), d2 = C.person(S, { id: 'dog', at: [900, 2260], acts: [[c2, CL.D_idle, { prop: { hand: 'R', r: 30, draw: grab('c2', 'D_idle') } }]] });
  X.shot(S, c2, c2b, { label: '2a insert: the leash wrapped around his fingers', cam: CU(740, 1390, 2.0, c2, c2b, 1.08), people: [], fore: C.fore([g2, d2], [leash('h2', 'c2'), wraps('h2')]) });
  X.shot(S, c2b, c3, { label: '2 the leash is wrapped around his fingers, the phone in his other hand', cam: camBox([g2, d2], c2b, c3), people: [], fore: C.fore([g2, d2], [leash('h2', 'c2'), wraps('h2')]) });
  X.board(B.catBoard, c3, c4, { label: '3 board: a cat darts across the street', bg: '#4AA8FF', o: { dashAt: w(3, 'darts') - c3 - 0.15 }, cam: X.KC(c3, [[c3, 540, 960, 1], [c4, 540, 980, 1.05]], false) });
  // 4 the dog runs, he goes down behind it
  const dl = C.person(S, { id: 'dog', at: [700, 2260], acts: [[c4, CL.D_lunge, { loop: true, prop: { hand: 'R', r: 30, draw: grab('c4', 'D_lunge') } }]] }), far = (g) => { AT.h4 = [-60, 700, 900]; };
  X.shot(S, c4, c4b, { label: '4a his dog lunges (the dog alone, the leash stretched tight)', cam: camBox([dl], c4, c4b, { zmax: 1.0, m: 1.7 }), people: [], fore: C.fore([dl], [far, leash('h4', 'c4', 0.01)]) });
  const g4 = C.person(A, { id: 'hero', at: [330, 2050], acts: [[c4b, CL.G_fall, { trim: [10, 28], loop: false, speed: 0.65 }], [c4b + 19 / (15 * 0.65), CL.G_fall, { trim: [28, 28], loop: false }]], blend: 0 }), d4 = C.person(A, { id: 'dog', path: [[c4b, 900, 2400], [c4b + 1.4, 2500, 2550]], flip: 'auto', acts: [[c4b, CL.D_run]] });
  X.shot(A, c4b, c5, { label: '4 the dog bolts after the cat, he is pulled off his feet', cam: X.KC(c4b, [[c4b, ...cc(810, 1700, 0.67)], [c5, ...cc(810, 1700, 0.68)]]), people: [], fore: C.fore([g4, d4]) });
  X.board(B.leashBoard, c5, c5b, { label: '5 board: the leash yanks tight around two fingers', bg: '#F2C86A', o: { yankAt: w(5, 'yanks') - c5, popAt: 99 }, cam: X.KC(c5, [[c5, 540, 960, 1], [c5b, 540, 960, 1.06]], false) });
  // 5b he hears a POP
  const g5 = C.person(S, { id: 'hero', at: [640, 2215], acts: [[c5b, CL.G_hold_hand, { prop: { hand: 'R', r: 30, draw: grab('p5', 'G_hold_hand') } }]] }), pop = (g, tl, v, t) => { const k = min(1, max(0, (t - w(5, 'pop') + 0.04) / 0.12)), p = AT.p5; if (k <= 0 || !p) return; const R = 0.2 * p[2] * (0.6 + 0.4 * k); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(p[0] + 0.1 * p[2], p[1] - 0.02 * p[2]); g.rotate(-0.1); g.fillStyle = '#FFE23A'; g.strokeStyle = INK; g.lineWidth = 0.05 * R; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, r = i % 2 ? 0.66 * R : R; g.lineTo(Math.cos(a) * r, sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#E8283A'; g.font = `900 ${0.46 * R}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POP!', 0, 0); g.restore(); };
  X.shot(S, c5b, c6, { label: '5b he hears a pop (he grabs his hand, POP!)', cam: camOn(g5, c5b, c6, 370, { dx: 0.5, dy: 1.7 }), people: [], fore: C.fore([g5], [pop]) });
  // 6a the finger swells; 6b mom gasps
  const L = 'living_b', g6 = C.person(L, { id: 'hero', at: [560, 2780], acts: [[c6, CL.G_hold_hand, { prop: { hand: 'R', r: 30, draw: (g, t) => { const s = C.meta(CL.G_hold_hand).pxPerM / 100, k = 1 + 0.9 * ss2((t - w(6, 'swells')) / 0.6); g.save(); g.scale(s, s); g.translate(1.5, 2.5); g.rotate(0.2); g.fillStyle = '#A04A3A'; g.strokeStyle = INK; g.lineWidth = 0.5; g.beginPath(); g.roundRect(-1.1 * k, -8.5 * k, 2.2 * k, 7.5 * k, 1.1 * k); g.fill(); g.stroke(); g.restore(); } } }]] });
  X.shot(L, c6, c6b, { label: '6a his finger swells up', cam: camOn(g6, c6, c6b, 380, { dy: 1.7 }), people: [], fore: C.fore([g6]) });
  const m6 = C.person(L, { id: 'mom', at: [1000, 2500], acts: oneShot(c6b - 0.3, CL.M_shocked) });
  X.shot(L, c6b, c7, { label: '6b his mom gasps', cam: camOn(m6, c6b, c7, 400, { dy: 1.5 }), people: [], fore: C.fore([m6]) });
  // 7 the doctor + the X-ray
  const E = 'er2_b', d7 = C.person(E, { id: 'doc', at: 'docFeet', acts: [[c7, CL.DR_doc_explain]] }), mo = pt(E, 'monitor');
  X.shot(E, c7b, c8, { label: '7b insert: the X-ray, a broken finger', cam: CU(mo[0] - 80, mo[1] - 60, 1.9, c7b, c8, 1.1), people: [], fore: [(g, tl, v, t) => xray(g, mo[0] - 80, mo[1] - 60, 1.5, 1)] });
  X.shot(E, c7, c7b, { label: '7 the X-ray shows a broken finger', cam: camOn(d7, c7, c7b, 300, { dx: 1.6, dy: 1.8 }), people: [], fore: C.fore([d7], [layer(E, 'mid')]) });
  // 8 out with a splint
  const H = 'hall_b', g8 = C.person(H, { id: 'hero', at: [760, 2800], acts: [[c8, CL.G_hold_up, { prop: { hand: 'R', r: 40, draw: grab('h8', 'G_hold_up', B.splint) } }]] });
  X.shot(H, c8, c9, { label: '8 he holds up his splinted finger in the hospital hallway', cam: camOn(g8, c8, c9, 360, { dx: 0.45, dy: 1.8 }), people: [], fore: C.fore([g8]) });
  // 9 PUNCHLINE: the dog holds its own leash in its mouth, he laughs
  const Y = 'yard_a', g9 = C.person(Y, { id: 'hero', at: [620, 2150], acts: [[c9, CL.G_laugh]] }), d9 = C.person(Y, { id: 'dog', at: [1040, 2250], flip: true, acts: [[c9, CL.D_idle, { prop: { hand: 'L', r: 40, draw: (g) => { const s = C.meta(CL.D_idle).pxPerM / 100; g.save(); g.scale(s, s); for (const [c, k] of [[INK, 3], [RED, 1.8]]) { g.strokeStyle = c; g.lineWidth = k; g.lineCap = 'round'; for (const r of [4, 6.5]) { g.beginPath(); g.ellipse(0, r * 0.8, r, r * 0.9, 0, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.stroke(); } g.restore(); } } }]] });
  X.shot(Y, c9b, END, { label: '9b PUNCHLINE close: the dog, its own leash in its mouth', cam: camOn(d9, c9b, END, 330, { dx: 0.4, dy: 0.7, k: 1.08 }), people: [], fore: C.fore([d9]) });
  X.shot(Y, c9, c9b, { label: '9 PUNCHLINE: the dog carries its own leash in its mouth, he laughs', cam: camBox([g9, d9], c9, c9b, { m: 1.2, zmax: 1.6 }), people: [], fore: C.fore([g9, d9]) });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['dog', 'finger', 'leash', 'fingers', 'scroll', 'cat', 'lunges', 'yanks', 'pop', 'sausage', 'ER', 'X-ray', 'broken', 'splint', 'six', 'own', 'mouth', 'newspaper'], yAt: () => 1480 });
  X.sf(w(5, 'yanks'), 'strain', -13); X.sf(w(5, 'pop') - 0.02, 'pop', -9); X.sf(w(7, 'broken') - 0.05, 'thump', -12);
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'ward']] });
}
