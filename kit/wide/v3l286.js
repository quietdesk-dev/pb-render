// kit/wide/v3l286.js (W6i 12-20, K2): s286 "What If You Ate a Grilled Hot Dog". Poses ONLY from the K2/K3 pose kit, clean cuts (no pans, no orbits), no same pose back to back. Models: v3l278.js, v3l274.js, v3l282.js.
// Shots (who: pose): 1 yard_a hero eat | 2 er2_c hero lieBed (flash) | 3a yard_b dad holdUp (brush) | 3b board: scrubbing | 4a yard_b dad point + bristle ping | 4b board: it hides in the hot dog | 5a bed_teen_b hero lieBed | 5b board: belly stab |
//   6 bath_m hero clutchStomach | 7a er2_a hero point (propped) | 7b board: scan | 8 er_adult_b hero lieBed + doc holdUp (tongs) | 9a kitchen_e dad holdUp (brush) | 9b board: old brush |
//   10 kitchen_b hero handsFace (seated) alone, the brush on the table + Father's Day card (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards286.js';
const ANG = ['yard_a', 'er2_c', 'yard_b', 'bed_teen_b', 'bath_m', 'er2_a', 'er_adult_b', 'kitchen_e', 'kitchen_b'];
const X = await S0('s286-ate-a-hot-dog', ANG);
const { sin, cos, min, max, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (his dad, Father's Day gift): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2FA86E', pants: '#2A3E7A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: HE.hairCol, brow: undefined, beard: 'tash', glasses: undefined, age: 1, kind: 'tee', top: '#D8483A', pants: '#3D4250', s: 1.05 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docB };
// ---- held props (side-on, drawn at real size by addProp) ----
// the hot dog: a bun, a sausage, mustard (same geometry as the kit's sandwich)
addProp('hotdog286', 6.5, 'h', { rot: -PI / 2, use: [0, -6.4], band: 6, draw(g) {
  g.rotate(PI / 2); g.lineJoin = 'round'; g.beginPath(); g.roundRect(-7.4, -3.2, 14.8, 6.4, 3.2); g.fillStyle = '#E3A65A'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#2A1A10'; g.stroke();
  g.beginPath(); g.roundRect(-8, -2.0, 16, 3.2, 1.6); g.fillStyle = '#C9423A'; g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-7.4, 0.2, 14.8, 3.0, 1.5); g.fillStyle = '#F2BC6A'; g.fill(); g.stroke();
  g.strokeStyle = '#F6D84A'; g.lineWidth = 0.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -1); for (let i = 0; i < 6; i++) g.lineTo(-6 + i * 2.4 + 1.2, -1 + (i % 2 ? 0.7 : -0.7)); g.stroke(); } });
// the wire grill brush, held upright: handle in the hand, the steel head up
addProp('brush286', 13, 'h', { rot: -PI / 2, use: [-3.2, 0], band: 2.6, draw(g) {
  g.rotate(-PI / 2); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.roundRect(-6.4, -1.3, 8.4, 2.6, 1.2); g.fillStyle = '#6A3A22'; g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120E18'; g.stroke();
  g.fillStyle = '#B8BCC8'; g.fillRect(2, -0.9, 1.6, 1.8); g.strokeRect(2, -0.9, 1.6, 1.8);
  g.beginPath(); g.roundRect(3.6, -1.9, 2.4, 3.8, 0.4); g.fillStyle = '#8A8E9A'; g.fill(); g.stroke();
  for (let i = 0; i < 7; i++) { const yy = -1.7 + i * 0.57; g.strokeStyle = '#120E18'; g.lineWidth = 0.85; g.beginPath(); g.moveTo(6, yy); g.lineTo(8.8 + (i % 2) * 0.5, yy); g.stroke(); g.strokeStyle = '#D8DCE6'; g.lineWidth = 0.5; g.stroke(); } } });
// the tongs holding a tiny wire (the wire is drawn a bit big so it reads at phone size)
addProp('tongs286', 9, 'h', { rot: -PI / 2, use: [-1, 0], band: 1.6, draw(g) {
  g.rotate(-PI / 2); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#120E18'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-4.2, -0.2); g.lineTo(3.2, -0.55); g.moveTo(-4.2, 0.2); g.lineTo(3.2, 0.55); g.stroke(); g.strokeStyle = '#C9D2DC'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-4.2, -0.2); g.lineTo(3.2, -0.55); g.moveTo(-4.2, 0.2); g.lineTo(3.2, 0.55); g.stroke();
  g.strokeStyle = '#120E18'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(3.3, 0); g.lineTo(4.9, -1.2); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.6; g.stroke(); } });
const PS = (pose, o = {}) => ({ pose, ...o });
// sw286: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw286 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += (o.sw ?? 0.2) * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'scrubs') - 0.05, c4 = L0(3), c5 = L0(4), c6 = w(4, 'stabs') - 0.05, c7 = L0(5), c8 = L0(6), c9 = w(6, 'wire') - 0.05, c10 = L0(7), c11 = L0(8), c12 = w(8, 'old') - 0.05, c13 = L0(9);
  // ---------- V1 FRAME 0 "This guy ate a hot dog" (yard_a): seated at the gingham table, biting a hot dog, big ----------
  const YA = 'yard_a', o1 = PS('eat', { prop: 'hotdog286', at: -0.5, bites: 1, ex: 'happy' }), q1 = seated(YA, 'tblHip', 'hero', 'sw286', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(YA, 0, c1, { label: '1 he bites a hot dog at the cookout table (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'sw286', q1.o]])], fore: [layer(YA, 'patio')] });
  // ---------- V2 "and needed surgery." (er2_c flash-forward): in the ER bed, in pain ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'sw286', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '2 needed surgery (flash-forward: in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw286', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3a "At the cookout, his dad" (yard_b): the dad at the griddle holds up the wire brush ----------
  const YB = 'yard_b', o3 = PS('holdUp', { prop: 'brush286', ex: 'happy' }), p3 = standOn(X, YB, 'cook', 'dad', 'sw286', o3, 1), z3 = X.headZ(p3, 400);
  X.shot(YB, c2, c3, { label: '3a the dad holds up the wire brush at the griddle', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('dad', p3, [[c2 - 1, 'sw286', o3]])], fore: [layer(YB, 'grill')] });
  // ---------- V3b "scrubs the grill with a wire brush." [board]: the brush scrubs the grate ----------
  const c4a = w(3, 'tiny') - 0.05, c4b = w(3, 'hides') - 0.15;
  X.board(B.brushBoard, c3, c4a, { label: '3b board: the brush scrubs the grill', bg: '#C8501E', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4a, 540, 975, 1.05]], false) });
  // ---------- V4a "A tiny wire snaps off and" (yard_b): the dad points at the grill; a bristle pings off the griddle and lands on a hot dog ----------
  const o4 = PS('point', { ex: 'worried' }), p4 = standOn(X, YB, 'cook', 'dad', 'sw286', o4, 1), z4 = X.headZ(p4, 380), gd = pt(YB, 'griddle'), tSn = w(3, 'snaps') + 0.02;
  const ping = (g, a, b, t) => { const k = (t - tSn) / 0.8; if (k < 0 || k > 1) return; const r = p4.r, x = gd[0] + (-0.2 + 1.4 * k) * r, y = gd[1] - 0.6 * r - 1.6 * r * sin(k * PI) * (1 - 0.1 * k); g.save(); g.translate(x, y); g.rotate(k * 11); g.strokeStyle = '#120E18'; g.lineWidth = 0.2 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(-0.45 * r, 0); g.lineTo(0.45 * r, 0); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 0.1 * r; g.stroke(); g.restore(); };
  X.shot(YB, c4a, c4b, { label: '4a the dad points at the grill, a bristle pings off', cam: push(c4a, c4b, p4.hx + 0.3 * p4.r, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('dad', p4, [[c4a - 1, 'sw286', o4]])], fore: [layer(YB, 'grill'), ping] });
  // ---------- V4b "hides in his hot dog." [board]: the wire lies on the grate, the hot dog goes over it, the bun shuts, the x-ray ring ----------
  X.board(B.snapBoard, c4b, c5, { label: '4b board: the wire hides in the hot dog', bg: '#C8501E', diagram: false, o: { snap: -3, dog: 0.15, shut: 0.7 }, cam: X.KC(c4b, [[c4b, 540, 960, 1.0], [c5, 540, 975, 1.04]], false) });
  // ---------- V5a "That night, a sharp pain" (bed_teen_b): in bed, shoulders + arms above the blanket, winces ----------
  const BB = 'bed_teen_b', o5 = PS('lieBed', { ex: 'asleep' }), p5 = X.place(BB, 'lieHead', 'hero', 'sw286', o5, 0.25, 1), z5 = X.headZ(p5, 400);
  X.shot(BB, c5, c6, { label: '5a that night, in bed, a sharp pain', cam: push(c5, c6, p5.hx + 0.5 * p5.r, p5.hy + 1.2 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c5 - 1, 'sw286', o5], [w(4, 'sharp') - 0.1, 'sw286', PS('lieBed', { ex: 'pain' })]], { clipBelow: p5.hy + 1.5 * p5.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V5b "stabs his belly every time he moves." [board]: the wire pokes, a star at each jolt ----------
  X.board(B.bellyBoard, c6, c7, { label: '5b board: the wire stabs his belly at each move', bg: '#B83A6A', diagram: false, o: { skin: SK, top: CAST.hero.top }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 970, 1.04]], false) });
  // ---------- V6 "By morning, he can't stand up straight." (bath_m): hunched over the sink, hands on his belly ----------
  const BM = 'bath_m', o6 = PS('clutchStomach', { ex: 'pain' }), p6 = standOn(X, BM, 'mir', 'hero', 'sw286', o6, 1), z6 = X.headZ(p6, 400);
  X.shot(BM, c7, c8, { label: "6 by morning he can't stand up straight (hunched at the sink)", cam: push(c7, c8, p6.hx, p6.hy + 1.15 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c7 - 1, 'sw286', o6]])], fore: [layer(BM, 'vanity')] });
  // ---------- V7a "At the ER, a scan finds" (er2_a): the doctor beside the bed; he points at his belly ----------
  const EA = 'er2_a', o7 = PS('point', { seated: 1, furn: false, bed: 1, ex: 'pain' }), q0 = X.place(EA, 'head', 'hero', 'pose', o7, 0.25, 1), hd7 = pt(EA, 'head'), p7 = X.place(EA, [hd7[0] - 0.4 * q0.r, hd7[1] - 1.7 * q0.r, ppm(EA, 'head')], 'hero', 'pose', o7, 0.25, 1);
  sit(EA, { p: p7, act: 'pose', o: o7 });
  const z7 = X.headZ(p7, 360), cx7 = p7.hx + 0.3 * p7.r, cy7 = p7.hy + 1.0 * p7.r;
  X.shot(EA, c8, c9, { label: '7a at the ER, in the bed, he points at his belly', cam: push(c8, c9, cx7, cy7, z7 * 0.98, 1.05),
    people: [{ ...X.who('me', p7, [[c8 - 1, 'sw286', o7]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V7b "a wire poking through his gut." [board]: the scan ----------
  X.board(B.scanBoard, c9, c10, { label: '7b board: the scan shows a bright wire through the gut wall', bg: '#2A6AC8', diagram: false, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.04]], false) });
  // ---------- V8 "Surgeons pull it out and patch the hole." (er_adult_b): he lies in bed, the doctor holds up the tongs with the tiny wire ----------
  const EB = 'er_adult_b', o8 = PS('lieBed', { ex: 'worried' }), oT = PS('holdUp', { prop: 'tongs286', ex: 'happy' }), p8 = X.place(EB, 'head', 'hero', 'sw286', o8, 0.25, 1), pD8 = X.place(EB, 'doc', 'doc', 'sw286', oT, 0.25, 1);
  const z8 = min(X.headZ(pD8, 330), 1080 / (abs(p8.hx - pD8.hx) + 3 * pD8.r)), cx8 = (p8.hx + pD8.hx) / 2, cy8 = (p8.hy + pD8.hy) / 2 + 0.6 * pD8.r;
  const zoomWire = (g, a, b, t) => { const k = ss((t - (w(7, 'pull') - 0.1)) / 0.25); if (k <= 0) return; const H = X.jointAt(pD8, 'sw286', t - (c10 - 1), oT, 'CF'), r = 1.25 * pD8.r, cx = H[0] + 1.7 * pD8.r, cy = H[1] - 2.1 * pD8.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = '#120E18'; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); g.lineCap = 'round'; g.strokeStyle = '#120E18'; g.lineWidth = r * 0.2; g.beginPath(); g.moveTo(-r * 0.9, r * 0.5); g.lineTo(-r * 0.15, 0.02 * r); g.moveTo(-r * 0.9, r * 0.9); g.lineTo(-r * 0.15, r * 0.14); g.stroke();
    g.strokeStyle = '#B8BCC8'; g.lineWidth = r * 0.11; g.beginPath(); g.moveTo(-r * 0.9, r * 0.5); g.lineTo(-r * 0.15, 0.02 * r); g.moveTo(-r * 0.9, r * 0.9); g.lineTo(-r * 0.15, r * 0.14); g.stroke();
    g.strokeStyle = '#120E18'; g.lineWidth = r * 0.17; g.beginPath(); g.moveTo(-r * 0.2, r * 0.07); g.lineTo(r * 0.7, -r * 0.35); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.2, r * 0.07); g.lineTo(r * 0.7, -r * 0.35); g.stroke(); g.restore();
    g.strokeStyle = '#120E18'; g.lineWidth = r * 0.08; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore(); };
  X.shot(EB, c10, c11, { label: '8 surgeons pull it out: the doctor holds up the tiny wire in tongs (zoom ring)', cam: push(c10, c11, cx8, cy8, z8 * 0.98, 1.04),
    people: [X.who('doc', pD8, [[c10 - 1, 'sw286', oT]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', p8, [[c10 - 1, 'sw286', o8]], { clipBelow: p8.hy + p8.r * 0.95 }), front: true }], fore: [layer(EB, 'mid'), zoomWire] });
  // ---------- V9a "Back home, his dad holds up" (kitchen_e): the dad holds up the old grill brush ----------
  const KE = 'kitchen_e', o9 = PS('holdUp', { prop: 'brush286', ex: 'worried' }), p9 = X.place(KE, 'fridgeHead', 'dad', 'sw286', o9, 0.25, 1), z9 = X.headZ(p9, 420);
  X.shot(KE, c11, c12, { label: '9a back home, the dad holds up the old brush', cam: push(c11, c12, p9.hx, p9.hy + 1.1 * p9.r, z9 * 0.97, 1.05),
    people: [X.who('dad', p9, [[c11 - 1, 'sw286', o9]])] });
  // ---------- V9b "the old grill brush." [board]: the worn brush, bristles missing ----------
  X.board(B.oldBrush, c12, c13, { label: '9b board: the old brush, bristles missing', bg: '#F2A02A', diagram: false, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 975, 1.04]], false) });
  // ---------- V10 "It's the one he gave his dad for Father's Day." (kitchen_b): THE PUNCHLINE: he holds his cheeks, the brush on the table, the Father's Day card ----------
  const KB = 'kitchen_b', o10 = PS('handsFace', { ex: 'shocked' }), q10 = seated(KB, 'seatHip', 'hero', 'sw286', o10, 1), p10 = q10.p;
  const z10 = X.headZ(p10, 400), cx10 = p10.hx + 0.5 * p10.r, cy10 = p10.hy + 1.45 * p10.r, tb = pt(KB, 'table'), r10 = p10.r;
  const tCard = w(9, "father's") - 0.25;
  // the old brush lies on the table (head toward him), with a red bow on the handle
  const brushT = (g) => { const x0 = p10.hx + 0.2 * r10, y0 = tb[1] + 0.3 * r10, sc = r10 * 0.0125; B.brushShape(g, x0, y0, sc, -0.05, { miss: [2, 6], rust: 1 });
    g.save(); g.translate(x0 + 215 * sc, y0 - 6 * sc); g.fillStyle = '#120E18'; g.beginPath(); g.ellipse(-26 * sc, 0, 52 * sc, 38 * sc, 0.5, 0, 7); g.ellipse(26 * sc, 0, 52 * sc, 38 * sc, -0.5, 0, 7); g.fill();
    g.fillStyle = '#E8283A'; g.beginPath(); g.ellipse(-26 * sc, 0, 44 * sc, 30 * sc, 0.5, 0, 7); g.ellipse(26 * sc, 0, 44 * sc, 30 * sc, -0.5, 0, 7); g.fill(); g.fillStyle = '#B81828'; g.beginPath(); g.arc(0, 0, 18 * sc, 0, 7); g.fill(); g.restore(); };
  const card = (g, a, b, t) => { const k = ss((t - tCard) / 0.2), cx = p10.hx + 0.4 * r10, cy = p10.hy - 2.3 * r10, W = 4.2 * r10, H = 1.5 * r10; if (k <= 0) return;
    g.save(); g.translate(cx, cy); g.rotate(-0.04); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(-W / 2 + 6, -H / 2 + 8, W, H, 16); g.fill(); g.fillStyle = '#120E18'; g.beginPath(); g.roundRect(-W / 2 - 5, -H / 2 - 5, W + 10, H + 10, 20); g.fill(); g.fillStyle = '#FFD84A'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 16); g.fill();
    fitText(g, 'Happy', 0, -0.26 * H, W * 0.8, H * 0.3, { col: '#2A1A10' }); fitText(g, "FATHER'S DAY", 0, 0.2 * H, W * 0.88, H * 0.42, { col: '#E8283A', stroke: ['#2A1A10', 6] }); g.restore(); };
  X.shot(KB, c13, END, { label: "10 the punchline: his hands on his cheeks, the brush on the table, FATHER'S DAY", cam: push(c13, END, cx10, cy10 - 0.4 * r10, z10 * 0.95, 1.14),
    people: [X.who('me', p10, [[c13 - 1, 'sw286', q10.o]])], fore: [layer(KB, 'mid'), brushT, card] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['hot', 'dog', 'surgery', 'dad', 'wire', 'brush', 'snaps', 'hides', 'pain', 'stabs', 'straight', 'scan', 'gut', 'pull', 'patch', 'hole', 'grill', 'gave', "father's", 'day'], yAt: (t) => (t >= c13 ? 1290 : 1480) });
  X.sf(w(3, 'snaps') + 0.02, 'tick', -10); X.sf(w(4, 'stabs') + 0.02, 'pop', -10); X.sf(w(6, 'finds') + 0.1, 'ding', -14); X.sf(w(7, 'pull') + 0.05, 'pop', -13); X.sf(w(9, "father's") - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[c5, c8, 'room'], [c8, c11, 'ward']] });
}
