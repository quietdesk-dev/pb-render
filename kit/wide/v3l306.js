// kit/wide/v3l306.js (W7f 12-20, K2/K3): s306 "What If You Touched Your Cold Sore". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/lean), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Models: v3l296.js (rings, seated, ER flash), v3l293.js (car_ps rider, bed_teen_a seat), v3l303.js (class_a).
// Shots (who: pose): 1a bath_m hero point + ring lip/sore (frame 0) | 1b er2_c hero lieBed (flash) | 2 bed_teen_a hero phone (seated, looks at the sore on the phone) | 3 class_a hero handsFace (seated) | 4 board eye + virus |
//   5 living_a hero sitCouch (seated, squinting, a bright glow) | 6 car_ps hero winceHand | 7 clinic_c hero sitChair + doc talk | 8 kitchen_e hero stand + mom holdUp drops | 9 bed_teen_a hero armsCrossed BIG in oven mitts (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards306.js';
const ANG = ['bath_m', 'er2_c', 'bed_teen_a', 'class_a', 'living_a', 'car_ps', 'clinic_c', 'kitchen_e'];
const X = await S0('s306-touched-his-cold-sore', ANG);
const { sin, cos, max, min, PI, abs, hypot, atan2 } = Math;
const HE = { ...REAL_CAST.guyC, hair: 'fade', beard: null, s: 0.96 };   // a TEEN (his mom drives him): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#3F7FD8', pants: '#2A2E3A' };
CAST.mom = { ...REAL_CAST.girlC, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'bob', age: 1, kind: 'jacket', top: '#B8478A', inner: '#F6E7D8', pants: '#34405A', s: 1.02 };   // family: his skin + hair, clearly older
CAST.doc = { ...REAL_CAST.docA };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw306 = (t, o = {}) => { const { sw = 0.2, hd = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + hd; return P; };
ACTIONS.rock306 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // ---- cut times (absolute seconds) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9);
  // ---------- V1a FRAME 0 "This guy touched his cold sore" (bath_m): at the mirror he pokes at it; a ring shows the fingertip on the sore ----------
  const BM = 'bath_m', o1 = PS('point', { at: 0.1, ex: 'worried' }), p1 = standOn(X, BM, 'mir', 'hero', 'rock306', o1, 1), z1 = X.headZ(p1, 340), cam1 = [p1.hx + 0.4 * p1.r, z1 * 0.97];
  X.shot(BM, 0, c1, { label: '1a he pokes his cold sore at the bathroom mirror (frame 0; a ring shows the finger on the sore)', cam: push(0, c1, p1.hx + 0.4 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97, 1.04),
    people: [X.who('me', p1, [[-1, 'rock306', { ...o1, amp: 2.5 }]])], fore: [zoomAt(p1, 'rock306', { ...o1, amp: 2.5 }, -1, (g, r, t) => B.ringLip(g, r, t, SK), { on: null, rk: 1.15, dxk: 2.1, dyk: -0.4, dir: 1, cam: cam1 })] });
  // ---------- V1b "and almost went blind. Here's why." (er2_c flash-forward): in the ER bed, worried ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(E2, 'head', 'hero', 'sw306', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '1b almost went blind (flash-forward: in the ER bed, worried)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw306', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V2 "He wakes up with a cold sore on his lip and keeps poking it." (bed_teen_a): on the bed edge, a hand at his chin / lip ----------
  const BA = 'bed_teen_a', o3 = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'worried', sw: 0 }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw306', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 440);
  X.shot(BA, c2, c3, { label: '2 he wakes with a cold sore and keeps poking it (bed edge, close: he checks the sore in his phone)', cam: push(c2, c3, p3.hx + 0.1 * p3.r, p3.hy + 0.9 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw306', q3.o]])] });
  // ---------- V3 "Then he rubs his eye with the same finger." (class_a): at his desk, both hands up to his cheeks ----------
  const CA = 'class_a', o4 = PS('handsFace', { seated: 1, furn: false, at: 0.15, ex: 'tired' }), q4 = seated(CA, 'hip', 'hero', 'sw306', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 380);
  X.shot(CA, c3, c4, { label: '3 he rubs his eye (class: at his desk, hands up at his face)', cam: push(c3, c4, p4.hx + 0.3 * p4.r, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'sw306', q4.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- V4 [board] "The virus gets in, and his eye turns red and starts to burn." ----------
  X.board(B.eyeBoard, c4, c5, { label: '4 board: virus dots slide off a fingertip onto an eye, the eye turns red', bg: '#2A1850', diagram: false, o: { skin: SK, sleeve: CAST.hero.top }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- V5 "By night, bright light hurts, and everything looks blurry." (living_a): on the couch, squinting, hands to his head ----------
  const LA = 'living_a', o5 = PS('sitCouch', { seated: 1, furn: false, at: 0.1, ex: 'pain', sw: 0.8 }), q5 = seated(LA, 'couchHip', 'hero', 'sw306', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 420);
  X.shot(LA, c5, c6, { label: '5 bright light hurts, everything is blurry (living room: on the couch, squinting in a bright glow)', cam: push(c5, c6, p5.hx + 0.3 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.06), people: [X.who('me', p5, [[c5 - 1, 'sw306', q5.o]])], fore: [layer(LA, 'table'), (g) => { const gx = p5.hx - 4.6 * p5.r, gy = p5.hy - 0.3 * p5.r, R = 4.4 * p5.r, gr = g.createRadialGradient(gx, gy, 0, gx, gy, R); gr.addColorStop(0, 'rgba(255,255,235,0.55)'); gr.addColorStop(1, 'rgba(255,255,235,0)'); g.fillStyle = gr; g.fillRect(gx - R, gy - R, 2 * R, 2 * R); }] });
  // ---------- V6 "His mom takes him to the eye doctor." (car_ps): he rides in the passenger seat, holding his cheek ----------
  const CP = 'car_ps', o6 = PS('winceHand', { ex: 'pain', at: 0.2 }), q6 = sit(CP, carRider(X, CP, 'hero', 1, 'sw306', o6)), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.shot(CP, c6, c7, { label: '6 his mom takes him to the eye doctor (car: he sits in the passenger seat holding his face)', cam: push(c6, c7, p6.hx + 0.1 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.96, 1.06), people: [X.who('me', p6, [[c6 - 1, 'sw306', q6.o]])] });
  // ---------- V7 "The doctor says the virus can scar the clear front of his eye." (clinic_c): he sits on the exam table, the doctor talks ----------
  const CC = 'clinic_c', o7 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o7d = PS('talk', { seated: 1, furn: false, beats: [0.5, 1.4, 2.4], at: 0.1, ex: 'focus' }), q7 = seated(CC, 'patHip', 'hero', 'sw306', o7, 1), p7 = q7.p, q7d = seated(CC, 'docHip', 'doc', 'sw306', o7d, -1), pD = q7d.p;
  const z7 = min(X.headZ(p7, 300), 1080 / (abs(p7.hx - pD.hx) + 3.2 * p7.r)), cx7 = (p7.hx + pD.hx) / 2, cy7 = max(960 / z7, (p7.hy + pD.hy) / 2 + 0.7 * p7.r);
  X.shot(CC, c7, c8, { label: '7 the doctor says the virus can scar his eye (clinic: he sits on the exam table, the doctor talks)', cam: push(c7, c8, cx7, cy7, z7 * 0.98, 1.05),
    people: [X.who('doc', pD, [[c7 - 1, 'sw306', q7d.o]]), X.who('me', p7, [[c7 - 1, 'sw306', q7.o]])] });
  // ---------- V8 "Eye drops and pills stop it before it does." (kitchen_e): mom holds up the eye-drop bottle, he stands with his head tipped back ----------
  const KE = 'kitchen_e', o8 = PS('stand', { ex: 'worried', hd: -0.12 }), p8 = X.place(KE, 'fridgeHead', 'hero', 'sw306', o8, 0.25, -1), fh = pt(KE, 'fridgeHead');
  const o8m = PS('holdUp', { prop: 'drops306', ex: 'happy', at: 0.1 }), pM = X.place(KE, [fh[0] - 2.2 * p8.r, fh[1] - 0.15 * p8.r, ppm(KE, 'fridgeHead')], 'mom', 'sw306', o8m, 0.25, 1);
  const z8 = min(X.headZ(p8, 360), 1080 / (abs(p8.hx - pM.hx) + 5.0 * p8.r)), cx8 = (p8.hx + pM.hx) / 2, cy8 = p8.hy + 0.05 * p8.r;
  X.shot(KE, c8, c9, { label: '8 eye drops and pills stop it (kitchen: mom holds up the eye-drop bottle, he stands, head tipped back)', cam: push(c8, c9, cx8, cy8, z8 * 1.2, 1.04),
    people: [X.who('mom', pM, [[c8 - 1, 'sw306', o8m]]), X.who('me', p8, [[c8 - 1, 'sw306', o8]])] });
  // ---------- V9 THE PUNCHLINE "Now he sleeps with oven mitts on, so he can't touch his face." (bed_teen_a): he sits on the bed deadpan, BIG, giant oven mitts on both hands ----------
  const o9 = PS('shrug', { seated: 1, furn: false, at: 0.1, hold: 3, ex: 'flat' }), q9 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw306', o9, 1), p9 = q9.p, z9 = X.headZ(p9, 420), tM = w(9, 'oven') - 0.15;
  // W7h: a mitt ON each hand: drawn at the WRIST joint, pointing along the forearm (elbow -> hand), like s290's ring at the hand joint. Nothing floats.
  const mitts = (g, a, b, t) => { const k = ss((t - tM) / 0.2); g.save(); g.fillStyle = 'rgba(12,20,64,0.30)'; g.fillRect(0, 0, 1620, 2880); g.restore(); if (k <= 0) return;
    for (const [JW, JE, JC, d] of [['WB', 'EB', 'CB', -1], ['WF', 'EF', 'CF', 1]]) { const u = t - (c9 - 1), Wr = X.jointAt(p9, 'sw306', u, q9.o, JW), E = X.jointAt(p9, 'sw306', u, q9.o, JE), Hh = X.jointAt(p9, 'sw306', u, q9.o, JC), th = atan2(Hh[0] - Wr[0], -(Hh[1] - Wr[1])) || 0;
      g.save(); g.translate(Wr[0], Wr[1]); g.rotate(th); B.mitt(g, 0, 0.12 * p9.r, p9.r * 1.0, d, k); g.restore(); } };
  X.shot(BA, c9, END, { label: '9 PUNCHLINE: he sleeps with oven mitts on so he cannot touch his face (bed edge, wide: deadpan, BIG, a giant oven mitt on each hand, shrugging at night)', cam: push(c9, END, p9.hx + 0.2 * p9.r, p9.hy + 1.9 * p9.r, z9 * 0.9, 1.03),
    people: [X.who('me', p9, [[c9 - 1, 'sw306', q9.o]])], fore: [mitts] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['sore', 'blind', 'poking', 'finger', 'virus', 'burn', 'blurry', 'scar', 'drops', 'mitts'], yAt: (t) => (t >= c9 ? 1250 : 1480) });
  X.sf(w(3, 'rubs') + 0.05, 'pop', -12); X.sf(w(4, 'virus') + 0.1, 'thump', -10); X.sf(w(7, 'scar'), 'ding', -12); X.sf(w(8, 'drops'), 'tick', -12); X.sf(tM + 0.1, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'ward']] });
}
