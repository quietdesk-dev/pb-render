// kit/wide/v3l284.js (W6j 12-20, K2): s284 "What If You Texted in the Bath". Poses ONLY from the K2 pose kit (wrappers change only face/head), clean cuts (no whips, pans, orbits), no same pose back to back.
// Shots (hero pose): 1 bath_t phone | 2 er_adult_a lieBed (flash) | 3 bath_t holdUp(phone) | 4 bath_w walk (cord door->hand) | 5 board cord on the rim | 6 bath_t phone | 7 kitchen_e mom talk |
//   8 bath_t clutchChest (jump) | 9 board elbow knocks the cord in | 10 bath_t winceHand | 11 board soft current | 12 kitchen_e mom handsFace | 13 living_w mom run | 14 board plug yanked |
//   15 er_adult_b lieBed + doc talk | 16 board heart monitor | 17 bed_teen_a holdUp(phone) + phone card (the punchline).
// Gaps vs the script table: the hall plates are ER (hall_b), so the cord walk is bath_w and mom's stairs run is living_w; no elbow-knock pose (board).
import { S0, ss, cl, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards284.js';
const ANG = ['bath_t', 'er_adult_a', 'bath_w', 'kitchen_e', 'living_w', 'er_adult_b', 'bed_teen_a'];
const X = await S0('s284-texted-in-the-bath', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN (mom calls him to dinner): no beard
CAST.hero = { ...HE, kind: 'tee', top: '#F2B233', pants: '#2F4C82' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw284: a kit pose with a small head sway (head only; the arms stay the kit's)
ACTIONS.sw284 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
// rock284: a visibly active person (frame 0): whole-body rock + head nod, kit arms untouched
ACTIONS.rock284 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.12 * sin(t * 9); P.lean += amp * 0.05 * sin(t * 7); return P; };
const ORG = '#FF8A1F';
const cordLine = (g, pts, w = 26) => { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = INK; g.lineWidth = w + 8; g.stroke(); g.strokeStyle = ORG; g.lineWidth = w; g.stroke(); g.restore(); };
const bez = (a, b, c, d, n = 24) => { const o = []; for (let i = 0; i <= n; i++) { const k = i / n, m = 1 - k; o.push([m * m * m * a[0] + 3 * m * m * k * b[0] + 3 * m * k * k * c[0] + k * k * k * d[0], m * m * m * a[1] + 3 * m * m * k * b[1] + 3 * m * k * k * c[1] + k * k * k * d[1]]); } return o; };
const plugEnd = (g, x, y, a = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(-30, -22, 60, 44, 9); g.fill(); g.fillStyle = '#F6F8FC'; g.beginPath(); g.roundRect(-25, -17, 50, 34, 6); g.fill(); g.restore(); };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const JX = (p, act, o, t0, nm = 'CF') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const SK = HE.skin;
  const step = (t0, t1, tm, x, y, z, k0 = 0.97, k1 = 1.14) => X.KC(t0, [[t0, x, y, z * k0], [tm - 0.05, x, y, z * (k0 + 0.03)], [tm + 0.2, x, y, z * k1], [t1, x, y, z * (k1 + 0.04)]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  // ---- cut times (word-timed) ----
  const c1 = 1.65, c2 = 3.525, c3 = 6.0, c4 = 8.0, c6 = 10.7, c7 = 13.0, c8 = 14.45, c9 = 16.2, c10 = 17.9, c11 = 19.925, c12 = 21.6, c13 = 22.45, c14 = 24.5, c15 = 26.35, c16 = 27.725;
  // ---------- V1 FRAME 0 "This guy texted in the bath" (bath_t): in the tub, texting, an orange cord over the rim ----------
  const BT = 'bath_t', o1 = PS('holdUp', { prop: 'phone', ex: 'focus', at: -0.5 }), q1 = seated(BT, 'tubHip', 'hero', 'rock284', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 410);
  const hand1 = JX(p1, 'sw284', q1.o, 0);
  const cordOn = (hf, tEnd, mode = 'hold') => (g, tl, v, t) => { const H = hf(t), R = [1730, 1706], E = mode === 'hold' ? [1040, 1700] : [1010, 1690];
    if (mode === 'hold') { cordLine(g, [...bez(R, [1500, 1730], [1250, 1690], E), ...bez(E, [1010, 1560], [H[0] + 60, H[1] + 130], [H[0] + 8, H[1] + 18])]); }
    else if (mode === 'rim') { cordLine(g, bez(R, [1500, 1730], [1250, 1690], E)); plugEnd(g, E[0], E[1] - 8, -0.12); }
    else { cordLine(g, [...bez(R, [1500, 1730], [1250, 1690], [1060, 1688]), ...bez([1060, 1688], [1040, 1650], [1020, 1620], [1000, 1640])]); } };
  X.shot(BT, 0, c1, { label: '1 texting in the bath (cord over the rim, frame 0)', cam: push(0, c1, p1.hx - 0.8 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-0.3, 'rock284', q1.o]])], fore: [layer(BT, 'tub'), cordOn(() => [0, 0], c1, 'rim')] });
  // ---------- V2 "almost died." (er_adult_a flash-forward): in the ER bed, in pain ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(EA, 'head', 'hero', 'pose', o2, 0.25, 1), z2 = X.headZ(p2, 385);
  X.shot(EA, c1, c2, { label: '2 almost died (flash-forward, in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw284', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 "His battery is low, so he runs an extension cord in from the hallway." (bath_w): he walks in from the door, the orange cord trailing from his fist ----------
  const BW = 'bath_w', W4 = PS('walk', { rate: 0.45, ex: 'focus' }), T4 = c2 - 0.1, p4 = slide(standOn(X, BW, 'mid', 'hero', 'sw284', W4, -1), 330), z4 = X.headZ(p4, 230), hand4 = JX(p4, 'sw284', W4, T4), dr = pt(BW, 'door');
  X.shot(BW, c2, c3, { label: '3 battery low, runs an extension cord in from the hallway (bathroom wide, the cord trails from the door)', cam: X.KC(c2, [[c2, p4.hx - 0.5 * p4.r, p4.hy + 1.9 * p4.r, z4 * 0.98], [c3, p4.hx - 4.5 * p4.r, p4.hy + 1.9 * p4.r, z4 * 1.0]]), people: [X.who('me', p4, [[T4, 'sw284', W4]])],
    fore: [(g, tl, v, t) => { const H = hand4(t); cordLine(g, bez([dr[0] + 40, dr[1] - 10], [dr[0] - 80, dr[1] + 60], [H[0] + 160, H[1] + 120], [H[0] + 6, H[1] + 10]), 16); }] });
  // ---------- V4 [board] "He rests the cord on the tub's edge" ----------
  X.board(B.cordBoard, c3, c4, { label: "4 board: the cord rests on the tub's edge", bg: '#3C8FC0', diagram: false, o: { lay: w(3, 'rests') - c3 + 0.1, skin: SK, top: CAST.hero.top }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V5 "and keeps texting." (bath_t): texting, the cord and its plug on the rim ----------
  const o6 = PS('holdUp', { prop: 'phone', ex: 'focus', at: -0.5 }), q6 = seated(BT, 'tubHip', 'hero', 'sw284', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 250);   // CLOSE on the hands + phone (new view)
  const cx6 = p6.hx - 3.4 * p6.r, cy6 = p6.hy + 2.0 * p6.r;
  X.shot(BT, c4, c6, { label: '5 and keeps texting (bath, WIDE tub, the cord on the rim)', cam: step(c4, c6, c4 + 1.2, cx6, cy6, z6, 1.0, 1.2), people: [X.who('me', p6, [[c4 - 1, 'sw284', q6.o]])], fore: [layer(BT, 'tub'), cordOn(() => [0, 0], c6, 'rim')] });
  // ---------- V7 "Downstairs, his mom yells that dinner's ready." (kitchen_e): mom at the fridge, calling ----------
  const KE = 'kitchen_e', o7 = PS('talk', { beats: [0.3, 0.9, 1.5, 2.1], ex: 'neutral' }), p7 = X.place(KE, [0.7, 1.49, -1.75], 'mom', 'sw284', o7, 0.3, 1), z7 = X.headZ(p7, 400);
  X.shot(KE, c6, c7, { label: "7 downstairs mom yells that dinner's ready (kitchen, calling)", cam: push(c6, c7, p7.hx, p7.hy + 1.5 * p7.r, z7 * 0.97, 1.05), people: [X.who('mom', p7, [[c6 - 0.3, 'sw284', o7]])], fore: [layer(KE, 'mid')] });
  // ---------- V8 "He jumps," (bath_t): the jolt, both hands to the chest ----------
  const o8 = PS('shocked', { ex: 'shocked', at: w(5, 'jumps') - c7 - 0.1 }), q8 = seated(BT, 'tubHip', 'hero', 'sw284', o8, 1), p8 = q8.p, z8 = X.headZ(p8, 470);
  X.shot(BT, c7, c8, { label: '8 he jumps (bath, CLOSE on the face)', cam: push(c7, c8, p8.hx, p8.hy + 0.3 * p8.r, z8 * 0.97, 1.03), people: [X.who('me', p8, [[c7 - 1, 'sw284', q8.o]])], fore: [layer(BT, 'tub'), cordOn(() => [0, 0], c8, 'rim')] });
  // ---------- V9 [board] "and his elbow knocks the cord into the water." ----------
  X.board(B.knockBoard, c8, c9, { label: '9 board: his elbow knocks the cord into the water, then the current shoots through the water and him', bg: '#3C8FC0', diagram: false, o: { hit: w(5, 'knocks') - c8 - 0.15, skin: SK, top: CAST.hero.top }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- V10 "Electricity from the wall" (bath_w, NO person: the wide from the door): the cord runs across the floor to the tub, soft current glows in the water (a new view, not the tub again) ----------
  const dF = X.proj(BW, [0.86, 0.02, 0.45]), fl1 = X.proj(BW, [0.2, 0.02, 0.1]), fl2 = X.proj(BW, [-0.25, 0.02, -0.45]), rimP = X.proj(BW, [-0.25, 0.56, -0.95]), tubC = X.proj(BW, [-0.45, 0.5, -1.0]), ppmW = tubC[2];
  const currentFx = (g, tl, v, t) => { const u = t - c9, a = 0.18 + 0.1 * Math.sin(u * 6); cordLine(g, [...bez(dF, [fl1[0], dF[1]], [fl1[0], fl1[1]], fl2), ...bez(fl2, [fl2[0] - 20, fl2[1] - 80], [rimP[0] + 30, rimP[1] + 40], rimP)], 14);
    g.save(); g.globalAlpha = 0.55 + a; g.strokeStyle = '#FFF06A'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); for (let i = 0; i <= 10; i++) { const x = tubC[0] - 0.7 * ppmW * 0.5 + i * 0.14 * ppmW * 0.5 + 6 * Math.sin(u * 7 + k), y = tubC[1] + (k - 1.5) * 0.07 * ppmW + (i % 2 ? -1 : 1) * 0.04 * ppmW; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); };
  X.shot(BW, c9, c10, { label: '10 electricity from the wall (bathroom wide from the door, no one in view: the cord to the tub, soft current in the water)', cam: X.KC(c9, [[c9, tubC[0] + 0.3 * ppmW, tubC[1] + 0.2 * ppmW, 1.18], [c10, tubC[0] + 0.3 * ppmW, tubC[1] + 0.2 * ppmW, 1.42]]), people: [], fore: [currentFx] });
  // ---------- V11 [board] "shoots through the water and through him." (soft glow, no flash) ----------
  X.board(B.currentBoard, c10, c11, { label: '11 board: the current shoots through the water and through him (soft glow)', bg: '#C07A5A', diagram: false, o: { start: 0.15, skin: SK, hair: HE.hairCol, top: CAST.hero.top }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 985, 1.05]], false) });
  // ---------- V12 "His mom hears him scream," (kitchen_e): both hands on her cheeks ----------
  const o12 = PS('shocked', { ex: 'scared', at: 0.2 }), p12 = X.place(KE, [0.7, 1.49, -1.75], 'mom', 'sw284', o12, 0.3, 1), z12 = X.headZ(p12, 430);
  X.shot(KE, c11, c12, { label: '12 his mom hears him scream (kitchen, hands to her cheeks)', cam: push(c11, c12, p12.hx, p12.hy + 1.4 * p12.r, z12 * 0.97, 1.05), people: [X.who('mom', p12, [[c11 - 1, 'sw284', o12]])], fore: [layer(KE, 'mid')] });
  // ---------- V13 "runs upstairs," (living_w): mom runs across the room ----------
  const LW = 'living_w', R13 = PS('run', { rate: 0.5, ex: 'scared' }), p13 = standOn(X, LW, 'floor', 'mom', 'sw284', R13, 1), z13 = X.headZ(p13, 230);
  X.shot(LW, c12, c13, { label: '13 runs upstairs (living room wide, mom running)', cam: push(c12, c13, p13.hx + 1.2 * p13.r, p13.hy + 1.8 * p13.r, z13 * 0.97, 1.03), people: [X.who('mom', p13, [[c12 - 0.1, 'sw284', R13]])], fore: [layer(LW, 'table')] });
  // ---------- V14 [board] "and yanks the plug out of the wall." ----------
  X.board(B.plugBoard, c13, c14, { label: '14 board: mom yanks the plug out of the wall', bg: '#D8946A', diagram: false, o: { yank: w(7, 'yanks') - c13 - 0.1, skin: SK, top: CAST.mom.top }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- V15 "In the ER, doctors watch" (er_adult_b): he lies in the ER bed, the doctor beside him ----------
  const EB = 'er_adult_b', o15 = PS('lieBed', { ex: 'worried' }), oDt = PS('talk', { beats: [0.2, 0.9], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'pose', o15, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'pose', oDt, 0.25, 1);
  const zD2 = min(X.headZ(pd, 330), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c14, c15, { label: '15 in the ER doctors watch (he lies in bed, the doctor beside him)', cam: push(c14, c15, cxD, cyD, zD2, 1.04),
    people: [X.who('doc', pd, [[c14 - 1, 'sw284', oDt]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c14 - 1, 'sw284', o15]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V16 [board] "his heart on a monitor all night." ----------
  X.board(B.heartBoard, c15, c16, { label: '16 board: his heart on a monitor, calm', bg: '#5A8DA8', diagram: false, o: {}, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 975, 1.05]], false) });
  // ---------- V17 THE PUNCHLINE "And his phone? Waterproof. Not a scratch." (bed_teen_a): on the bed edge, holds up the dripping phone, a big phone card ----------
  const BA = 'bed_teen_a', tW = w(9, 'waterproof') - 0.1, o17a = PS('thinking', { ex: 'worried', at: 0 }), o17b = PS('holdUp', { prop: 'phone', ex: 'happy', at: 0.1 });
  const q17 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw284', o17b, 1), p17 = q17.p, z17 = X.headZ(p17, 380), hand17 = JX(p17, 'sw284', q17.o, c16 - 1);
  X.shot(BA, c16, END, { label: '17 PUNCHLINE: the dripping phone is fine (back home, holds it up, big phone card)', cam: X.KC(c16, [[c16, p17.hx, p17.hy + 0.9 * p17.r, z17 * 0.8], [c16 + 1.0, p17.hx, p17.hy + 0.9 * p17.r, z17 * 0.81], [c16 + 1.3, p17.hx, p17.hy + 0.9 * p17.r, z17 * 0.93], [tW - 0.05, p17.hx, p17.hy + 0.9 * p17.r, z17 * 0.94], [tW + 0.2, p17.hx, p17.hy + 0.9 * p17.r, z17 * 1.08], [END, p17.hx, p17.hy + 0.9 * p17.r, z17 * 1.12]]),
    people: [X.who('me', p17, [[c16 - 1, 'sw284', { ...q17.o, ex: 'worried' }], [tW, 'sw284', q17.o]])], fore: [(g, a, b, t) => { const H = hand17(t); B.phoneHeld(g, H[0], H[1], p17.r, ss((t - w(9, 'phone') - 0.05) / 0.25), t, SK); }] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['bath', 'died', 'battery', 'low', 'cord', 'tub', 'mom', 'dinner', 'jumps', 'elbow', 'water', 'electricity', 'scream', 'plug', 'er', 'heart', 'monitor', 'phone', 'waterproof', 'scratch'], yAt: () => 1480 });
  X.sf(w(5, 'water') - 0.02, 'pop', -11); X.sf(w(6, 'shoots') + 0.02, 'thump', -10); X.sf(w(7, 'scream') + 0.05, 'thump', -10); X.sf(w(7, 'plug') - 0.02, 'pop', -11); X.sf(w(8, 'monitor') + 0.1, 'beep', -13); X.sf(w(9, 'waterproof') - 0.02, 'ding', -12); X.sf(w(9, 'scratch') - 0.02, 'boing', -13);
  return X.done({ music: { t0: 0, t1: c15 }, beds: [[0, c1, 'room'], [c14, c16, 'ward']] });
}
