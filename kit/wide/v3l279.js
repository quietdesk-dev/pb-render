// kit/wide/v3l279.js (W6p 12-20, K3): s279 "What If You Stood on a Rolling Chair". Poses ONLY from the K2/K3 pose kit (standOnChair, fall stay, bendOver, crutches walk), clean cuts (no pans, no orbits), no same pose back to back.
// Shots (hero pose): 1 kitchen_a standOnChair reach (frame 0) | 2 er2_c lieBed (flash) | 3 living_a sitCouch | 4 kitchen_c thinking (the top cabinet) | 5 bed_door shrug (too lazy) | 6 board: the chair rolls past the stool |
//   7 kitchen_w standOnChair (wide, climbs on) | 8 kitchen_c fall stay (the chair shoots away) | 9 kitchen_a bendOver (grabs the ankle) | 10 board: the ankle snaps | 11 car_ps sitChair | 12 board: the ankle balloon |
//   13 er_adult_b lieBed + doc talk | 14 board: X-ray | 15 street_c crutches walk | 16 board: the bandage box in the cabinet | 17 living_a (right seat) point (seated): the paper-cut finger + the bandage box big (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards279.js';
const ANG = ['kitchen_a', 'er2_c', 'living_a', 'kitchen_c', 'bed_door', 'kitchen_w', 'car_ps', 'er_adult_b', 'street_c'];
const X = await S0('s279-stood-on-rolling-chair', ANG);
const { sin, cos, min, max, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a young guy: no beard, no bald head
CAST.hero = { ...HE, kind: 'tee', top: '#E8A83A', pants: '#2A3E7A' };
CAST.doc = { ...REAL_CAST.docB };
const INKC = '#120E18';
const PS = (pose, o = {}) => ({ pose, ...o });
// sw279: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw279 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += (o.sw ?? 0.2) * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const H = (p, o, t = 0.6, nm = 'H') => X.jointAt(p, 'pose', t, o, nm);
  const SK = HE.skin;
  // ---- bent-person framing (from v3l280): the K3 bendOver head = standing head + (2.54 r ahead, 3.53 r down) ----
  const shiftP = (p, dx, dy) => { p.x += dx; p.hx += dx; p.y += dy; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'from') - 0.05, c4 = L0(3), c5 = w(3, 'he') - 0.05, c6 = L0(4), c7 = w(4, 'spins') - 0.05, c8 = w(4, 'out') - 0.05;
  const c9 = w(5, 'he') - 0.1, c10 = w(5, 'and') - 0.05, c11 = L0(6), c12 = w(6, 'swells') - 0.05, c13 = L0(7), c14 = w(7, 'an') - 0.05, c15 = L0(8), c16 = L0(9), c17 = w(9, 'was') - 0.05;
  // ---------- V1 FRAME 0 "This guy stood on a rolling chair" (kitchen_a): up on the rolling chair, reaching for the top cabinet, the chair already wobbling ----------
  const KA = 'kitchen_a', o1 = PS('standOnChair', { chair: 'desk', reach: 1, reachAt: -0.3, ex: 'scared' }), p1 = standOn(X, KA, 'counter', 'hero', 'pose', PS('stand'), -1), z1 = X.headZ(p1, 330), H1 = H(p1, o1, 1);
  X.shot(KA, 0, c1, { label: '1 he stands on the rolling chair, reaching for the top cabinet (frame 0)', cam: push(0, c1, H1[0], H1[1] - 0.2 * p1.r, z1 * 0.95, 1.05),
    people: [X.who('me', p1, [[-1, 'sw279', o1]])] });
  // ---------- V2 "and broke his ankle." (er2_c flash-forward): in the ER bed, in pain ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'sw279', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '2 broke his ankle (flash-forward: in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw279', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3 "Here's what happened. He needs something" (living_a): on the couch he sighs, looks toward the kitchen ----------
  const LA = 'living_a', o3 = PS('sitCouch', { seated: 1, furn: false, ex: 'worried' }), q3 = seated(LA, 'couchHip', 'hero', 'sw279', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 380);
  X.shot(LA, c2, c3, { label: '3 on the couch: he needs something', cam: push(c2, c3, p3.hx - 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.95, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw279', q3.o]])], fore: [layer(LA, 'table')] });
  // ---------- V4 "from the very top cabinet." (kitchen_c): he stands under the cabinet, thinking, the high cabinet over his head ----------
  const KC = 'kitchen_c', o4 = PS('thinking', { ex: 'focus' }), p4 = standOn(X, KC, 'counter', 'hero', 'pose', o4, 1), z4 = X.headZ(p4, 300);
  X.shot(KC, c3, c4, { label: '4 under the top cabinet, thinking', cam: push(c3, c4, p4.hx, p4.hy - 1.0 * p4.r, z4 * 0.95, 1.06),
    people: [X.who('me', p4, [[c3 - 1, 'sw279', o4]])] });
  // ---------- V5 "Too lazy to get the step stool," (bed_door): he shrugs at the door ----------
  const BD = 'bed_door', o5 = PS('shrug', { ex: 'worried', at: 0.1, hold: 1.3 }), p5 = X.place(BD, 'momHead', 'hero', 'sw279', o5, 0.25, -1), z5 = X.headZ(p5, 400);
  X.shot(BD, c4, c5, { label: '5 too lazy for the step stool (shrug at the bedroom door)', cam: push(c4, c5, p5.hx, p5.hy + 1.5 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c4 - 1, 'sw279', o5]], { clipBelow: pt(BD, 'footTop')[1] }), hideBelow: 'FB' }], fore: [layer(BD, 'foot')] });
  // ---------- V6 [board] "he rolls over his desk chair." the chair rolls past the abandoned step stool ----------
  X.board(B.chairBoard, c5, c6, { label: '6 board: the desk chair rolls past the step stool (red X)', bg: '#2A6AC8', diagram: false, o: { dur: c6 - c5 }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V7 "He climbs on, and the chair" (kitchen_w, wide, <= 1.5 s): up on the chair under the cabinet ----------
  const KW = 'kitchen_w', o7 = PS('standOnChair', { chair: 'desk', reach: 1, reachAt: 0.5, ex: 'scared', at: 0 }), p7 = standOn(X, KW, 'counter', 'hero', 'pose', PS('stand'), -1), H7 = H(p7, o7, 1), z7 = 0.78;
  X.shot(KW, c6, c7, { label: '7 he climbs on the chair (wide)', cam: push(c6, c7, 760, 1360, z7, 1.06), people: [X.who('me', p7, [[c6 - 1, 'sw279', PS('stand')], [c6 + 0.35, 'sw279', o7]])] });
  // ---------- V8 "spins right out from under him." (kitchen_c): he drops, the chair shoots away across the tiles ----------
  const o8 = PS('fall', { stay: 1, ex: 'scared', at: 0.1 }), p8 = standOn(X, KC, 'counter', 'hero', 'pose', PS('stand'), -1), z8 = X.headZ(p8, 300), fl8 = pt(KC, 'counterFeet');
  const chair8 = (g, a, b, t) => { const k = max(0, t - (c8 - 0.3)); B.deskChair(g, p8.x - p8.f * (40 + 420 * k + 220 * k * k) * p8.sc, fl8[1], p8.sc * 0.92, 0.3 * k, '#3A3F5A', k * 30); };
  X.shot(KC, c7, c9, { label: '8 the chair spins out and he drops', cam: push(c7, c9, p8.hx + 0.6 * p8.r, p8.hy + 1.9 * p8.r, z8 * 0.8, 1.06),
    people: [X.who('me', p8, [[c7 - 1, 'sw279', PS('stand')], [c8 - 0.15, 'sw279', o8]])], fore: [chair8] });
  // ---------- V9 "He lands on the side of his foot," (kitchen_a): bent over, hands at his ankle, wincing ----------
  const o9 = PS('bendOver', { to: [34, -6], ex: 'pain', at: 0.1 }), p9 = standOn(X, KA, 'counter', 'hero', 'pose', PS('stand'), 1), z9 = 0.8;
  shiftP(p9, 120, 0);
  X.shot(KA, c9, c10, { label: '9 he lands on the side of his foot, hands at the ankle', cam: push(c9, c10, p9.hx + 1.3 * p9.r, p9.hy + 2.6 * p9.r, z9, 1.06),
    people: [X.who('me', p9, [[c9 - 1, 'sw279', PS('stand', { ex: 'scared' })], [c9 + 0.05, 'sw279', o9]])] });
  // ---------- V10 [board] "and his ankle snaps." ----------
  X.board(B.ankleBoard, c10, c11, { label: '10 board: the foot rolls over, the ankle bone cracks', bg: '#E8742A', diagram: false, o: { snap: w(5, 'snaps') - c10 - 0.05, skin: SK }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 975, 1.05]], false) });
  // ---------- V11 "In the car, his ankle" (car_ps): in the passenger seat, grimacing ----------
  const CP = 'car_ps', q11 = sit(CP, carRider(X, CP, 'hero', 1, 'pose', PS('sitChair', { seated: 1, furn: false, ex: 'pain' }))), p11 = q11.p, z11 = X.headZ(p11, 360);
  X.shot(CP, c11, c12, { label: '11 in the car, his ankle hurts', cam: push(c11, c12, p11.hx, p11.hy + 1.3 * p11.r, z11 * 0.97, 1.05),
    people: [X.who('me', p11, [[c11 - 1, 'sw279', q11.o]])], fore: [layer(CP, 'console')] });
  // ---------- V12 [board] "swells up like a balloon." ----------
  X.board(B.balloonBoard, c12, c13, { label: '12 board: the ankle swells up like a red balloon', bg: '#F2706A', diagram: false, o: { skin: SK }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 975, 1.05]], false) });
  // ---------- V13 "At the ER," (er_adult_b): he lies in bed, the doctor beside the bed talks ----------
  const EB = 'er_adult_b', o13 = PS('lieBed', { ex: 'worried' }), oT = PS('talk', { beats: [0.2, 0.8], ex: 'focus' }), p13 = X.place(EB, 'head', 'hero', 'sw279', o13, 0.25, 1), pD13 = X.place(EB, 'doc', 'doc', 'sw279', oT, 0.25, 1);
  const z13 = min(X.headZ(pD13, 330), 1080 / (abs(p13.hx - pD13.hx) + 3 * pD13.r)), cx13 = (p13.hx + pD13.hx) / 2, cy13 = (p13.hy + pD13.hy) / 2 + 0.6 * pD13.r;
  X.shot(EB, c13, c14, { label: '13 at the ER: the doctor talks, he lies in bed', cam: push(c13, c14, cx13, cy13, z13 * 0.98, 1.04),
    people: [X.who('doc', pD13, [[c13 - 1, 'sw279', oT]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', p13, [[c13 - 1, 'sw279', o13]], { clipBelow: p13.hy + p13.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V14 [board] "an X-ray shows the bone is broken." ----------
  X.board(B.xrayBoard, c14, c15, { label: '14 board: the X-ray shows the broken bone (ring)', bg: '#1A3A6A', diagram: false, o: { ring: w(7, 'broken') - c14 - 0.3 }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 975, 1.05]], false) });
  // ---------- V15 "For a month, he hops around on crutches." (street_c): crutches under both arms, swinging along ----------
  const SC = 'street_c', o15 = PS('crutches', { walk: 1, rate: 0.9, ex: 'determined' }), p15 = standOn(X, SC, 'stroll', 'hero', 'pose', PS('stand'), 1), z15 = X.headZ(p15, 330);
  shiftP(p15, 50, 0);
  X.shot(SC, c15, c16, { label: '15 a month on crutches (street)', cam: push(c15, c16, p15.hx + 1.2 * p15.r, p15.hy + 2.2 * p15.r, z15 * 0.9, 1.14),
    people: [X.who('me', p15, [[c15 - 0.3, 'sw279', o15]])] });
  // ---------- V16 [board] "All he wanted from that cabinet" ----------
  X.board(B.cabinetBoard, c16, c17, { label: '16 board: the bandage box on the top shelf of the cabinet', bg: '#E8742A', diagram: false, cam: X.KC(c16, [[c16, 540, 960, 1.0], [c17, 540, 975, 1.05]], false) });
  // ---------- V17 "was a bandage for a paper cut." (living_a, the right seat): THE PUNCHLINE, hero big, a tiny paper-cut finger up (zoom ring beside the hand), the bandage box big on the table ----------
  const o17 = PS('point', { seated: 1, furn: false, ex: 'sad', at: 0 }), q17 = seated(LA, 'couchHip2', 'hero', 'sw279', o17, 1), p17 = q17.p, r17 = p17.r, z17 = X.headZ(p17, 290), tb = pt(LA, 'tableTop');
  const boxT = (g) => B.bandageBox(g, p17.hx - 2.7 * r17, tb[1] - 0.25 * r17, r17 / 62);
  const cutRing = (g, a, b, t) => { const k = ss((t - (w(9, 'paper') - 0.35)) / 0.2); if (k <= 0) return; const Hd = X.jointAt(p17, 'sw279', t - (c17 - 1), q17.o, 'CF'), R = 0.95 * r17, cx = Hd[0] + p17.f * 0.5 * r17 - 1.7 * r17, cy = Hd[1] - 0.6 * r17;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = INKC; g.fill(); g.beginPath(); g.arc(0, 0, R * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, R * 0.93, 0, 7); g.clip(); g.fillStyle = INKC; g.beginPath(); g.roundRect(-R * 0.2, -R * 1.2, R * 0.46, R * 1.5, R * 0.23); g.fill(); g.fillStyle = SK; g.beginPath(); g.roundRect(-R * 0.15, -R * 1.2, R * 0.36, R * 1.45, R * 0.18); g.fill();
    g.strokeStyle = '#E8283A'; g.lineWidth = R * 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(-R * 0.1, -R * 0.55); g.lineTo(R * 0.14, -R * 0.62); g.stroke(); g.fillStyle = '#E8283A'; g.beginPath(); g.arc(R * 0.0, -R * 0.57, R * 0.04, 0, 7); g.fill(); g.restore();
    g.strokeStyle = INKC; g.lineWidth = R * 0.08; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.restore(); };
  X.shot(LA, c17, END, { label: '17 the punchline: a paper-cut finger, the bandage box big on the table', cam: push(c17, END, p17.hx - 1.3 * r17, p17.hy + 1.5 * r17, z17 * 0.96, 1.1),
    people: [X.who('me', p17, [[c17 - 1, 'sw279', q17.o]])], fore: [layer(LA, 'table'), boxT, cutRing] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['rolling', 'chair', 'broke', 'ankle', 'cabinet', 'lazy', 'stool', 'climbs', 'spins', 'lands', 'snaps', 'swells', 'balloon', 'x-ray', 'broken', 'crutches', 'bandage', 'paper', 'cut'], yAt: () => 1480 });
  X.sf(w(4, 'spins') + 0.02, 'boing', -12); X.sf(w(4, 'out') + 0.05, 'thump', -9); X.sf(w(5, 'snaps') + 0.02, 'pop', -9); X.sf(w(6, 'balloon') - 0.1, 'boing', -13); X.sf(w(7, 'broken') - 0.1, 'ding', -14); X.sf(w(9, 'cut') - 0.05, 'tick', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c13, c15, 'ward']] });
}
