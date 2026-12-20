// kit/wide/v3l290.js (W6s 12-20, K2/K3): s290 "What If You Tried On a Ring That Was Too Small". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l288.js, v3l287.js.
// Shots (who: pose): 1a living_a_party hero holdUp ring (frame 0, zoom ring) | 1b clinic_a hero sitChair pain (flash) | 2a living_b_party hero holdUp ring | 2b board ring pushed on | 3 bath_m hero winceHand (tugs) |
//   4a board pull + twist | 4b bed_teen_a hero shrug (seated, finger swells, zoom ring) | 5a kitchen_e hero holdUp swollen finger (zoom ring) | 5b kitchen_a friend shocked | 6a board soap/ice/butter |
//   6b bath_s hero winceHand (seated) | 7a er2_b hero lieBed (ER) | 7b clinic_c CLOSE hero holdUp (seated) + doc cutter at the ring | 8a street_c hero talk | 8b board finger bends | 9 kitchen_b hero holdUp ring BIG + gumball machine zoom ring.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards290.js';
const ANG = ['living_a_party', 'clinic_a', 'living_b_party', 'bath_m', 'bed_teen_a', 'kitchen_e', 'kitchen_a', 'bath_s', 'er2_b', 'clinic_c', 'street_c', 'kitchen_b'];
const X = await S0('s290-tried-on-a-ring', ANG);
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN at a party: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E8704A', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
CAST.pal = { ...REAL_CAST.girlC, hair: 'bob', s: 0.96 };   // a friend: clearly different from the hero
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
// sw290: a kit pose with a small head sway (head only; the arms stay the kit's) + an optional face change
ACTIONS.sw290 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
// rock290: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock290 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  // zoom ring beside a joint, pushed clear of the head(s): never over a face. inner(g, r) draws in the circle (origin = centre).
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * p.r, xmax)), cy = H[1] + dyk * p.r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // a ring (overlay) on the finger of the person's hand
  const ringOn = (p, act, o, t0, joint = 'CF', e = 'EF', wr = 'WF', kk = 0.45) => (g, a, b, t) => { const H = X.jointAt(p, act, t - t0, o, joint), E = X.jointAt(p, act, t - t0, o, e), W = X.jointAt(p, act, t - t0, o, wr), d = atan2(H[1] - E[1], H[0] - E[0]) || 0;
    B.ringBand(g, H[0] + cos(d) * kk * p.r * 0.5, H[1] + sin(d) * kk * p.r * 0.5, d, p.r, 1); };
  // ---- word times (absolute seconds) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'tiny') - 0.1, c4 = L0(3), c5 = L0(4), c6 = w(4, 'finger') - 0.05, c7 = L0(5), c8 = w(5, 'tighter') - 0.05, c9 = L0(6), c10 = w(6, 'move') - 0.05, c11 = L0(7), c12 = w(7, 'cuts') - 0.05, c13 = L0(8), c14 = w(8, 'and') - 0.05, c15 = L0(9);
  const tSwell = w(4, 'swell'), tGum = w(9, 'gumball') - 0.1;
  // ---------- V1a FRAME 0 "This guy tried on a ring" (living_a_party): on the couch he holds the little ring up, a big zoom ring beside it ----------
  const LA = 'living_a_party', o1 = PS('holdUp', { prop: 'ring290', at: 0.15, ex: 'happy', seated: 1, furn: false }), q1 = seated(LA, 'couchHip', 'hero', 'rock290', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(LA, 0, c1, { label: '1a he holds up a tiny ring at the party (frame 0, zoom ring on the ring)', cam: push(0, c1, p1.hx + 0.1 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-1, 'rock290', q1.o]])],
    fore: [layer(LA, 'table'), zoomAt(p1, 'rock290', q1.o, -1, (g, r) => B.ringArt(g, 0, r * 0.12, r * 0.52), { on: null, dxk: 1.35, dyk: 0.2, cam: [p1.hx + 0.1 * p1.r, z1 * 0.97] })] });
  // ---------- V1b "and almost lost his finger." (clinic_a flash-forward): on the exam table, sore ----------
  const CA = 'clinic_a', o2 = PS('sitChair', { furn: false, ex: 'pain', at: 0.1 }), q2 = seated(CA, 'patHip', 'hero', 'sw290', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 380);
  X.shot(CA, c1, c2, { label: '1b almost lost his finger (flash-forward: on the clinic table, worried)', cam: push(c1, c2, p2.hx - 0.6 * p2.r, p2.hy + 2.0 * p2.r, z2 * 0.97, 1.05), people: [X.who('me', p2, [[c1 - 1, 'sw290', q2.o]])] });
  // ---------- V2a "At a party, he jams a" (living_b_party): behind the couch he holds the ring up, ready to jam it on ----------
  const LB = 'living_b_party', o3 = PS('holdUp', { prop: 'ring290', at: 0.2, ex: 'happy' }), p3 = standOn(X, LB, 'behind', 'hero', 'sw290', o3, 1), z3 = X.headZ(p3, 390);
  X.shot(LB, c2, c3, { label: '2a at a party he is about to jam the tiny ring on (behind the couch, ring in hand)', cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.0 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw290', o3]])], fore: [layer(LB, 'couch')] });
  // ---------- V2b [board] "tiny ring on his finger as a joke." ----------
  X.board(B.ringOnBoard, c3, c4, { label: '2b board: the tiny ring is pushed onto the finger', bg: '#3A1E7A', diagram: false, o: { skin: SK }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V3 "It slides on, but it won't come back off." (bath_m): at the mirror he tugs at the ring ----------
  const BM = 'bath_m', o4 = PS('winceHand', { at: 0.2, ex: 'worried' }), p4 = standOn(X, BM, 'mir', 'hero', 'sw290', o4, 1), z4 = X.headZ(p4, 420);
  X.shot(BM, c4, c5, { label: "3 it won't come back off (at the mirror, wincing at the ring hand)", cam: push(c4, c5, p4.hx, p4.hy + 1.15 * p4.r, z4 * 0.97, 1.05), people: [X.who('me', p4, [[c4 - 1, 'sw290', o4]])], fore: [layer(BM, 'vanity'), ringOn(p4, 'sw290', o4, c4 - 1)] });
  // ---------- V4a [board] "He pulls and twists," ----------
  X.board(B.pullBoard, c5, c6, { label: '4a board: he pulls and twists the ring, the finger puffs around it', bg: '#7A2A3A', diagram: false, o: { skin: SK }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V4b "and his finger starts to swell." (bed_teen_a): on the bed edge, shrugs at the hand; a zoom ring shows the finger puffing ----------
  const BA = 'bed_teen_a', o5 = PS('shrug', { at: 0.2, hold: 1.4, ex: 'worried', seated: 1, furn: false }), q5 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw290', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 400);
  X.shot(BA, c6, c7, { label: '4b his finger starts to swell (on the bed edge; a zoom ring shows the puffy finger)', cam: push(c6, c7, p5.hx + 0.2 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c6 - 1, 'sw290', q5.o]])],
    fore: [zoomAt(p5, 'sw290', q5.o, c6 - 1, (g, r, t) => B.puffFinger(g, r, SK, ss((t - tSwell) / 0.8)), { on: tSwell - 0.2, dxk: 1.4, dyk: 0.2, cam: [p5.hx + 0.2 * p5.r, z5 * 0.97] })] });
  // ---------- V5a "The more it swells," (kitchen_e): he holds up the swollen finger; a zoom ring shows the ring squeezing ----------
  const KE = 'kitchen_e', o6 = PS('holdUp', { at: 0.1, ex: 'worried' }), p6 = X.place(KE, 'fridgeHead', 'hero', 'sw290', o6, 0.25, 1), z6 = X.headZ(p6, 400);
  X.shot(KE, c7, c8, { label: '5a the more it swells (he holds up the swollen finger; zoom ring: the ring squeezing)', cam: push(c7, c8, p6.hx - 0.1 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.95, 1.06), people: [X.who('me', p6, [[c7 - 1, 'sw290', o6]])],
    fore: [ringOn(p6, 'sw290', o6, c7 - 1), zoomAt(p6, 'sw290', o6, c7 - 1, (g, r) => B.puffFinger(g, r, SK, 1), { on: c7 + 0.1, dxk: 1.5, dyk: 0.25, cam: [p6.hx - 0.1 * p6.r, z6 * 0.95] })] });
  // ---------- V5b "the tighter the ring squeezes." (kitchen_a): a friend reacts, shocked ----------
  const KA = 'kitchen_a', o7 = PS('shocked', { at: 0.1, ex: 'shocked' }), p7 = slide(standOn(X, KA, 'counter', 'pal', 'sw290', o7, -1), -330), z7 = X.headZ(p7, 380);
  X.shot(KA, c8, c9, { label: '5b the tighter the ring squeezes (a friend watches, shocked)', cam: push(c8, c9, p7.hx + 0.1 * p7.r, p7.hy + 1.1 * p7.r, z7 * 0.96, 1.05), people: [X.who('pal', p7, [[c8 - 1, 'sw290', o7]])] });
  // ---------- V6a [board] "Soap, ice, and butter" ----------
  X.board(B.homeBoard, c9, c10, { label: "6a board: soap, ice and butter each try; the ring stays (red X)", bg: '#7A4A12', diagram: false, o: { skin: SK, dur: c10 - c9 }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.04]], false) });
  // ---------- V6b "don't move it at all." (bath_s): on the lid he winces at his hand ----------
  const BS = 'bath_s', o8 = PS('winceHand', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q8 = seated(BS, 'loHip', 'hero', 'sw290', o8, -1), p8 = q8.p, z8 = X.headZ(p8, 400);
  X.shot(BS, c10, c11, { label: "6b don't move it at all (on the closed lid, wincing at his hand)", cam: push(c10, c11, p8.hx - 0.3 * p8.r, p8.hy + 1.2 * p8.r, z8 * 0.97, 1.05), people: [{ ...X.who('me', p8, [[c10 - 1, 'sw290', q8.o]]), yaw: 0.3 }], fore: [ringOn(p8, 'sw290', q8.o, c10 - 1)] });
  // ---------- V7a "At the ER, the doctor" (er2_b): he lies in the ER bed, shoulders + arms above the blanket, nervous ----------
  const EB = 'er2_b', o9 = PS('lieBed', { ex: 'worried' }), p9 = X.place(EB, 'head', 'hero', 'sw290', o9, 0.25, 1), z9 = X.headZ(p9, 400);
  X.shot(EB, c11, c12, { label: '7a at the ER (he lies in the ER bed, nervous)', cam: X.KC(c11, [[c11, p9.hx + 0.3 * p9.r, p9.hy + 0.9 * p9.r, z9 * 0.96], [c12, p9.hx + 0.3 * p9.r, p9.hy + 0.85 * p9.r, z9 * 1.04]]),
    people: [{ ...X.who('me', p9, [[c11 - 1, 'sw290', o9]], { clipBelow: p9.hy + 0.95 * p9.r }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V7b "cuts the ring off with a tiny saw." (clinic_c CLOSE): the doctor's saw meets the ring on his raised finger ----------
  const KC = 'clinic_c', o10h = PS('holdUp', { furn: false, ex: 'worried', at: 0.05 }), o10d = PS('docTool', { prop: 'cutter290', furn: false, ex: 'focus', at: 0.05 });
  const q10h = seated(KC, 'patHip', 'hero', 'sw290', o10h, 1), pH2 = q10h.p;
  const HA = X.jointAt(pH2, 'sw290', 1.0, q10h.o, 'CF'), docKey0 = pt(KC, 'docHip'), q10d0 = seated(KC, 'docHip', 'doc', 'sw290', o10d, -1), DH = X.jointAt(q10d0.p, 'sw290', 1.0, q10d0.o, 'CF');
  const shift = HA[0] - DH[0] + 0.15 * pH2.r, q10d = seated(KC, [docKey0[0] + shift, docKey0[1], ppm(KC, 'docHip')], 'doc', 'sw290', o10d, -1), pD2 = q10d.p;
  const cx10 = pH2.hx + 0.9 * pH2.r, cy10 = pH2.hy + 2.0 * pH2.r, z10 = X.headZ(pH2, 340);
  X.shot(KC, c12, c13, { label: '7b the doctor cuts the ring off with a tiny saw (clinic CLOSE: the cutter at the ring on his finger)', cam: push(c12, c13, cx10, cy10, z10 * 0.95, 1.08),
    people: [{ ...X.who('me', pH2, [[c12 - 1, 'sw290', q10h.o]]), yaw: 0.5 }, { ...X.who('doc', pD2, [[c12 - 1, 'sw290', q10d.o]]), yaw: 0.5 }], fore: [ringOn(pH2, 'sw290', q10h.o, c12 - 1)] });
  // ---------- V8a "His finger finally shrinks," (street_c): he walks out and wiggles his hand in a wave ----------
  const SC = 'street_c', o11 = PS('talk', { beats: [0.3, 0.9, 1.5], ex: 'happy' }), p11 = standOn(X, SC, 'walk', 'hero', 'sw290', o11, -1), z11 = X.headZ(p11, 400);
  X.shot(SC, c13, c14, { label: '8a his finger finally shrinks (outside, gesturing with the free hand, no ring)', cam: push(c13, c14, p11.hx, p11.hy + 0.7 * p11.r, z11 * 0.97, 1.05), people: [X.who('me', p11, [[c13 - 1, 'sw290', o11]])] });
  // ---------- V8b [board] "and he can bend it again." ----------
  X.board(B.bendBoard, c14, c15, { label: '8b board: the finger bends and straightens easily; the ring is off', bg: '#1A5A4A', diagram: false, o: { skin: SK }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 975, 1.05]], false) });
  // ---------- V9 THE PUNCHLINE "The ring cost a quarter, from a gumball machine." (kitchen_b): he holds the cut ring up BIG; a zoom ring shows the gumball machine with a quarter ----------
  const KB = 'kitchen_b', o12 = PS('holdUp', { prop: 'ring290', seated: 1, furn: false, at: 0.05, ex: 'happy' }), q12 = seated(KB, 'seatHip', 'hero', 'sw290', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 380);
  X.shot(KB, c15, END, { label: '9 PUNCHLINE: he holds up the cut ring, big; zoom ring: the gumball machine and a quarter', cam: (() => { const x = p12.hx + 0.3 * p12.r, y = p12.hy + 1.4 * p12.r, t1 = w(9, 'cost') - 0.05, t2 = w(9, 'gumball') - 0.12; return X.KC(c15, [[c15, x, y, z12 * 0.78], [t1 - 0.02, x, y, z12 * 0.8], [t1 + 0.2, x, y, z12 * 0.92], [t2 - 0.02, x, y, z12 * 0.94], [t2 + 0.2, x, y, z12 * 1.04], [END, x, y, z12 * 1.06]]); })(), people: [X.who('me', p12, [[c15 - 1, 'sw290', q12.o]])],
    fore: [layer(KB, 'mid'), zoomAt(p12, 'sw290', q12.o, c15 - 1, (g, r, t) => { const m = ss((t - (w(9, 'from') - 0.05)) / 0.2); if (m < 1) { g.save(); g.globalAlpha = 1 - m; B.ringArt(g, 0, r * 0.12, r * 0.55); g.restore(); } if (m > 0) { g.save(); g.globalAlpha = m; B.gumballMachine(g, 0, r * 0.78, r * 0.0062); g.restore(); } }, { on: L0(9) + 0.25, rk: 0.95, dxk: 1.7, dyk: 0.35, cam: [p12.hx + 0.3 * p12.r, z12 * 0.78] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['ring', 'finger', 'party', 'swell', 'tighter', 'squeezes', 'soap', 'ice', 'butter', 'ER', 'doctor', 'saw', 'shrinks', 'bend', 'quarter', 'gumball'], yAt: () => 1480 });
  X.sf(w(2, 'jams'), 'pop', -12); X.sf(w(3, 'slides') + 0.1, 'pop', -13); X.sf(w(4, 'pulls') + 0.05, 'tick', -12); X.sf(w(5, 'squeezes') - 0.05, 'thump', -11); X.sf(w(7, 'cuts'), 'ding', -12); X.sf(w(8, 'bend') - 0.05, 'pop', -12); X.sf(w(9, 'quarter') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[c11, c13, 'ward']] });
}
