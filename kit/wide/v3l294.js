// kit/wide/v3l294.js (W6v 12-20, K2/K3): s294 "What If You Hung on a Soccer Goal". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, never two boards in a row. Hang = a BACK-view board (no face). Models: v3l290.js, v3l284.js, v3l281.js.
// Shots (who: pose): 1 field_a hero cheer (frame 0) | 2 er_adult_a hero lieBed (flash) | 3 field_a hero sitChair (bench) | 4 board ball in the net | 5 field_a hero cheer (jump, tight) | 6 board hang (back view) |
//   7 field_a teammates cheer + wave | 8 board goal foot, no stakes | 9 field_a hero cheer->fall | 10 board tip-over | 11 street_a hero clutchChest + teammate shocked | 12 er_adult_b hero lieBed + doc talk |
//   13 board X-ray 3 ribs | 14 living_a hero sitCouch | 15 kitchen_b hero shrug BIG + zoom ring: NO GOAL, then the offside flag.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards294.js';
const ANG = ['field_a', 'er_adult_a', 'street_a', 'er_adult_b', 'living_a', 'kitchen_b'];
const X = await S0('s294-hung-on-the-goal', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN on the school team: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E8704A', pants: '#2F3A5A' };
CAST.t1 = { ...REAL_CAST.guyE, beard: null, glasses: undefined, kind: 'tee', top: '#2A6FD8', pants: '#2F3A5A', s: 0.96 };   // teammates: other jerseys, clearly different from the hero
CAST.t2 = { ...REAL_CAST.guyB, beard: null, glasses: undefined, kind: 'tee', top: '#2A6FD8', pants: '#2F3A5A', s: 0.96 };
CAST.doc = { ...REAL_CAST.docA };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw294 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
ACTIONS.rock294 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // ---- cut times (absolute seconds) ----
  const c1 = w(1, 'almost') - 0.05, c2 = L0(2), c3 = w(2, 'he') - 0.05, c4 = L0(3), c5 = w(3, 'the') - 0.1, c6 = L0(4), c7 = w(4, 'the') - 0.05, c8 = L0(5), c9 = w(5, 'slams') - 0.15, c10 = L0(6) - 0.05, c11 = L0(7) - 0.05, c12 = w(7, 'three') - 0.14, c13 = L0(8) - 0.1, c14 = L0(9) - 0.0;
  const FD = 'field_a';
  // ---------- V1 FRAME 0 "This guy hung on a soccer goal" (field_a wide): he leaps up at the far goal, arms up ----------
  const o1 = PS('cheer', { at: 0.1, ex: 'happy' }), p1 = standOn(X, FD, 'field', 'hero', 'rock294', o1, 1), z1 = X.headZ(p1, 300);
  X.shot(FD, 0, c1, { label: '1 he leaps up at the far goal, arms up (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-1, 'rock294', o1]])] });
  // ---------- V2 "and almost died." (er_adult_a flash-forward): in the ER bed, in pain ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(EA, 'head', 'hero', 'sw294', o2, 0.25, 1), z2 = X.headZ(p2, 385);
  X.shot(EA, c1, c2, { label: '2 almost died (flash-forward: in the ER bed, in pain)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw294', o2]], { clipBelow: p2.hy + 1.1 * p2.r }), front: true }], fore: [layer(EA, 'mid')] });
  // ---------- V3 "After months on the bench," (field_a close, low, from the left): he sits on the sideline bench, glum ----------
  const o3 = PS('sitChair', { at: 0.1, ex: 'sad' }), p3 = slide(standOn(X, FD, 'field', 'hero', 'sw294', o3, -1), -180), z3 = X.headZ(p3, 400);
  X.shot(FD, c2, c3, { label: '3 months on the bench (field, close from the left: he sits on the sideline, glum)', cam: push(c2, c3, p3.hx - 0.3 * p3.r, p3.hy + 1.0 * p3.r, z3 * 0.96, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw294', o3]])] });
  // ---------- V4 [board] "he finally scores his first goal ever." ----------
  X.board(B.netBoard, c3, c4, { label: '4 board: the ball hits the back of the net, the net bulges', bg: '#1E3A7A', diagram: false, o: { skin: SK }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V5 "He jumps, grabs" (field_a tight, from the right): he jumps up with both arms ----------
  const o5 = PS('cheer', { at: 0.15, ex: 'determined' }), p5 = slide(standOn(X, FD, 'field', 'hero', 'rock294', o5, 1), 170), z5 = X.headZ(p5, 470);
  X.shot(FD, c4, c5, { label: '5 he jumps, grabs (field, tight: both arms up)', cam: push(c4, c5, p5.hx + 0.2 * p5.r, p5.hy + 1.1 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c4 - 1, 'rock294', o5]])] });
  // ---------- V6 [board] "the top bar, and swings like a monkey." (BACK view, no face) ----------
  X.board(B.hangBoard, c5, c6, { label: '6 board: BACK view, he hangs from the top bar and swings (no face)', bg: '#2B1B5E', diagram: false, o: { skin: SK }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V7 "But nobody tied" (field_a, wide, low, left): two teammates cheer + point, no hero ----------
  const o7a = PS('cheer', { at: 0.1, ex: 'happy' }), o7b = PS('point', { at: 0.2, ex: 'happy' }), p7a = slide(standOn(X, FD, 'field', 't1', 'rock294', o7a, 1), -250), p7b = slide(standOn(X, FD, 'field', 't2', 'sw294', o7b, -1), 260), z7 = X.headZ(p7a, 290);
  X.shot(FD, c6, c7, { label: '7 but nobody tied (field wide: two teammates cheer + point)', cam: push(c6, c7, (p7a.hx + p7b.hx) / 2, p7a.hy + 1.6 * p7a.r, min(z7, 1080 / (abs(p7a.hx - p7b.hx) + 4.2 * p7a.r)), 1.04),
    people: [X.who('t1', p7a, [[c6 - 1, 'rock294', o7a]]), X.who('t2', p7b, [[c6 - 1, 'sw294', o7b]])] });
  // ---------- V8 [board] "the goal to the ground." ----------
  X.board(B.stakeBoard, c7, c8, { label: '8 board: the goal foot on the grass, no stake, no sandbag (red X)', bg: '#3A2A6A', diagram: false, o: { skin: SK }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- V9 "It tips forward, and the heavy bar" (field_a, wide, high, centre): he cheers, then falls back, hurt ----------
  const tF = w(5, 'forward') + 0.15, o9a = PS('cheer', { at: 0.05, ex: 'shocked' }), o9b = PS('fall', { stay: 1, ex: 'pain', at: 0.05 }), p9 = slide(standOn(X, FD, 'field', 'hero', 'sw294', o9a, -1), 60), z9 = X.headZ(p9, 260);
  X.shot(FD, c8, c9, { label: '9 it tips forward (field wide, high: he is hit and falls)', cam: push(c8, c9, p9.hx, p9.hy + 1.9 * p9.r, z9 * 0.97, 1.04), people: [X.who('me', p9, [[c8 - 1, 'sw294', o9a], [tF, 'sw294', o9b]])] });
  // ---------- V10 [board] "slams onto his chest." ----------
  X.board(B.tipBoard, c9, c10, { label: '10 board: the unanchored frame tips forward, the bar lands on his chest', bg: '#3A1E5E', diagram: false, o: { skin: SK }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V11 "His teammates lift it off him," (street_a): he clutches his chest, a teammate shocked behind ----------
  const SA = 'street_a', o11 = PS('clutchChest', { ex: 'pain', at: 0.1 }), o11b = PS('shocked', { ex: 'shocked', at: 0.1 }), p11 = standOn(X, SA, 'side', 'hero', 'sw294', o11, 1), p11b = slide(standOn(X, SA, 'side2', 't1', 'sw294', o11b, 1), 190), z11 = X.headZ(p11, 300);
  X.shot(SA, c10, c11, { label: '11 teammates lift it off (street: he clutches his chest, a teammate shocked behind)', cam: push(c10, c11, (p11.hx + p11b.hx) / 2, p11.hy + 1.4 * p11.r, min(z11 * 0.97, 1080 / (abs(p11.hx - p11b.hx) + 6.5 * p11.r)), 1.05),
    people: [X.who('t1', p11b, [[c10 - 1, 'sw294', o11b]]), X.who('me', p11, [[c10 - 1, 'sw294', o11]])] });
  // ---------- V12 "At the ER, doctors find" (er_adult_b): he lies in bed, the doctor beside him ----------
  const EB = 'er_adult_b', o12 = PS('lieBed', { ex: 'worried' }), oDt = PS('talk', { beats: [0.2, 0.9], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'sw294', o12, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw294', oDt, 0.25, 1);
  const zD = min(X.headZ(pd, 330), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c11, c12, { label: '12 at the ER doctors find (he lies in bed, the doctor beside him)', cam: push(c11, c12, cxD, cyD, zD, 1.04),
    people: [X.who('doc', pd, [[c11 - 1, 'sw294', oDt]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c11 - 1, 'sw294', o12]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V13 [board] "three broken ribs." ----------
  X.board(B.xrayBoard, c12, c13, { label: '13 board: X-ray, three ribs crack', bg: '#050B1E', diagram: false, o: { skin: SK }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 975, 1.05]], false) });
  // ---------- V14 "He spends the rest of the season on the couch." (living_a): on the couch, sore ----------
  const LA = 'living_a', o14 = PS('sitCouch', { seated: 1, furn: false, ex: 'sad' }), q14 = seated(LA, 'couchHip', 'hero', 'sw294', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 380);
  X.shot(LA, c13, c14, { label: '14 the rest of the season on the couch (living room, sore and glum)', cam: push(c13, c14, p14.hx - 0.4 * p14.r, p14.hy + 1.6 * p14.r, z14 * 0.95, 1.05), people: [X.who('me', p14, [[c13 - 1, 'sw294', q14.o]])], fore: [layer(LA, 'table')] });
  // ---------- V15 THE PUNCHLINE "His first goal ever didn't even count. He was offside." (kitchen_b): he shrugs, BIG; zoom ring: the goal with a red X, then the offside flag ----------
  const KB = 'kitchen_b', o15 = PS('shrug', { seated: 1, furn: false, at: 0.1, hold: 3, ex: 'worried' }), q15 = seated(KB, 'seatHip', 'hero', 'sw294', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 380);
  X.shot(KB, c14, END, { label: '15 PUNCHLINE: he shrugs, big; zoom ring: ball in the net with a red X, then the offside flag', cam: (() => { const x = p15.hx + 0.3 * p15.r, y = p15.hy + 1.4 * p15.r, t1 = w(9, 'goal') - 0.05, t2 = w(9, 'offside') - 0.15; return X.KC(c14, [[c14, x, y, z15 * 0.78], [t1 - 0.02, x, y, z15 * 0.8], [t1 + 0.2, x, y, z15 * 0.92], [t2 - 0.02, x, y, z15 * 0.94], [t2 + 0.2, x, y, z15 * 1.04], [END, x, y, z15 * 1.06]]); })(),
    people: [X.who('me', p15, [[c14 - 1, 'sw294', q15.o]])],
    fore: [layer(KB, 'mid'), zoomAt(p15, 'sw294', q15.o, c14 - 1, (g, r, t) => { const m = ss((t - (w(9, 'he') - 0.1)) / 0.2); if (m < 1) { g.save(); g.globalAlpha = 1 - m; B.noGoalArt(g, r); g.restore(); } if (m > 0) B.offsideFlag(g, r, t, m); }, { on: L0(9) + 0.25, rk: 0.95, dxk: 1.7, dyk: 0.35, cam: [p15.hx + 0.3 * p15.r, z15 * 0.98] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['goal', 'died', 'bench', 'first', 'bar', 'tied', 'tips', 'chest', 'ER', 'ribs', 'couch', 'offside'], yAt: () => 1480 });
  X.sf(w(2, 'scores') + 0.2, 'ding', -12); X.sf(w(3, 'grabs'), 'pop', -12); X.sf(w(5, 'tips'), 'tick', -12); X.sf(w(5, 'slams') + 0.1, 'thump', -9); X.sf(w(7, 'broken') + 0.1, 'ding', -12); X.sf(w(9, 'offside'), 'pop', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[c11, c13, 'ward']] });
}
