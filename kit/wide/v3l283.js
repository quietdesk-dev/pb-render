// kit/wide/v3l283.js (W7c 12-20, K2/K3): s283 "What If You Ran in the Heat". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, objects have no faces. Models: v3l292.js (athlete, runs, ER), v3l303.js (boards, bed_door), v3l296.js.
// Shots (who: pose): 1a street_c hero run (frame 0) | 1b street_b hero clutchChest | 2 bed_door hero point (calendar) | 3 field_a hero wave + friend holdUp bottle | 4 board body heat |
//   5 street_b hero thinking | 6a yard_w hero walk (staggers) | 6b yard_c hero bendOver | 7 yard_b hero fall + neighbor holdUp bucket (ice water) | 8 er_adult_a hero lieBed + doc talk |
//   9 field_a(other side) hero holdUp bottle BIG + ice tub with his name tape (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards283.js';
const ANG = ['street_c', 'street_b', 'bed_door', 'field_a', 'yard_c', 'yard_b', 'er_adult_a'];
const X = await S0('s283-ran-in-the-heat', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyB, hair: 'quiff', beard: null, s: 0.96 };   // a TEEN trying out for the team: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#D23A30', pants: '#2A2E3A', shoe: '#F4F2EC' };
CAST.friend = { ...REAL_CAST.guyE, kind: 'tee', top: '#2F6FD8', pants: '#2A2E3A', s: 0.96 };
CAST.nbr = { ...REAL_CAST.guyD, kind: 'shirt', top: '#E8A23A', pants: '#B9946A' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw283 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (!Number.isFinite(P.dx)) P.dx = t * 100 * (r.rate || 1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const V = { run: 2570, walk: 586 };   // measured in the cloud (12-20): px/s per unit of rate
  const midAt = (p, kind, rate, f, T, tm, C) => slide(p, (C - f * V[kind] * rate * (tm - T)) - p.hx);
  // camera fit from the real joints (W7c): the box [x0,x1]x[y0,y1] in plate px -> [cx, cy, z], kept inside the 1620x2880 plate on BOTH axes (engine scale 1.08)
  const fit = (x0, x1, y0, y1) => { const z = min(1080 / (1.08 * (x1 - x0)), 1920 / (1.08 * (y1 - y0))), hw = 540 / (1.08 * z), hh = 960 / (1.08 * z); return [max(hw, min(1620 - hw, (x0 + x1) / 2)), max(hh, min(2880 - hh, (y0 + y1) / 2)), z]; };
  const heads = (p, o, t0, t1) => { const out = []; for (let t = t0; t <= t1; t += 0.25) out.push(X.jointAt(p, 'sw283', t - (t0 - 1) , o, 'Hd')); return out; };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9);
  // ---------- V1a FRAME 0 "This guy ran in the heat" (street_c): he jogs along the sunny sidewalk, wobbling ----------
  const SC = 'street_c', R1 = PS('run', { rate: 0.12, ex: 'tired' }), T1 = -0.3, p1 = midAt(standOn(X, SC, 'walk', 'hero', 'sw283', PS('stand'), 1), 'run', 0.12, 1, T1, c1 / 2, 800), z1 = X.headZ(p1, 320);
  X.shot(SC, 0, c1, { label: '1a he jogs along the sunny sidewalk (frame 0)', cam: X.KC(0, [[0, 800, p1.hy + 1.9 * p1.r, z1 * 0.97], [c1, 800, p1.hy + 1.85 * p1.r, z1 * 1.03]]),
    people: [{ ...X.who('me', p1, [[T1, 'pose', R1]]), yaw: 0.3 }] });
  // ---------- V1b "and almost died. Here's why." (street_b, close): he stops, a hand on his chest, gasping ----------
  const SB = 'street_b', o2 = PS('clutchChest', { at: 0.15, ex: 'pain' }), p2 = standOn(X, SB, 'walk', 'hero', 'sw283', o2, 1), z2 = X.headZ(p2, 430);
  X.shot(SB, c1, c2, { label: '1b and almost died (street, close: a hand on his chest, gasping)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw283', o2]])] });
  // ---------- V2 "Tryouts are a week away, so he trains every afternoon." (bed_door): he points at the calendar on his wall, the date circled ----------
  const BD = 'bed_door', o3 = PS('point', { at: 0.2, ex: 'determined' }), p3 = X.place(BD, 'momHead', 'hero', 'sw283', o3, 0.25, 1), z3 = X.headZ(p3, 330), tCir = w(2, 'week');
  const cal = (g, a, b, t) => { const r = p3.r, x0 = p3.hx + 1.9 * r, y0 = p3.hy - 1.3 * r, W = 2.8 * r, H = 3.3 * r; g.save(); g.lineJoin = 'round'; g.fillStyle = '#FFFDF4'; g.strokeStyle = '#120e18'; g.lineWidth = 0.07 * r; g.beginPath(); g.roundRect(x0, y0, W, H, 0.1 * r); g.fill(); g.stroke();
    g.fillStyle = '#D8332A'; g.beginPath(); g.roundRect(x0, y0, W, 0.8 * r, [0.1 * r, 0.1 * r, 0, 0]); g.fill(); g.stroke(); fitText(g, 'TRYOUTS', x0 + W / 2, y0 + 0.4 * r, W * 0.82, 0.55 * r, { col: '#FFFFFF' });
    g.strokeStyle = 'rgba(40,40,60,0.45)'; g.lineWidth = 0.03 * r; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * W / 5, y0 + 0.9 * r); g.lineTo(x0 + i * W / 5, y0 + H - 0.1 * r); g.stroke(); } for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(x0 + 0.1 * r, y0 + 0.8 * r + j * (H - 0.9 * r) / 4); g.lineTo(x0 + W - 0.1 * r, y0 + 0.8 * r + j * (H - 0.9 * r) / 4); g.stroke(); }
    const k = ss((t - tCir) / 0.35); if (k > 0) { g.strokeStyle = '#E02A2A'; g.lineWidth = 0.12 * r; g.lineCap = 'round'; g.beginPath(); g.ellipse(x0 + 3.5 * W / 5, y0 + 0.8 * r + 2.5 * (H - 0.9 * r) / 4, 0.6 * r, 0.42 * r, -0.2, -PI / 2, -PI / 2 + 2 * PI * k); g.stroke(); } g.restore(); };
  X.shot(BD, c2, c3, { label: '2 tryouts are a week away (bedroom: he points at the wall calendar, the date circled)', cam: push(c2, c3, p3.hx + 2.1 * p3.r, p3.hy + 1.2 * p3.r, z3 * 0.9, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw283', o3]], { clipBelow: pt(BD, 'footTop')[1] + 2 })], fore: [cal, layer(BD, 'foot')] });
  // ---------- V3 "On the hottest day yet, he runs extra laps without water." (field_a): drenched, he waves off the bottle his friend holds out ----------
  const FD = 'field_a', o4 = PS('armsCrossed', { ex: 'tired' }), o4f = PS('holdUp', { prop: 'bottle283', at: 0.2, ex: 'worried' }), p4 = standOn(X, FD, 'field', 'hero', 'sw283', o4, 1), p4f = slide(standOn(X, FD, 'field', 'friend', 'sw283', o4f, -1), 3.4 * p4.r);
  const z4 = min(X.headZ(p4, 300), 1080 / (abs(p4.hx - p4f.hx) + 3.2 * p4.r)), cx4 = (p4.hx + p4f.hx) / 2;
  X.shot(FD, c3, c4, { label: '3 hottest day yet, extra laps, no water (field: the friend holds out a bottle, he waves it off)', cam: push(c3, c4, cx4, p4.hy + 1.9 * p4.r, z4, 1.05),
    people: [X.who('friend', p4f, [[c3 - 1, 'sw283', o4f]]), X.who('me', p4, [[c3 - 1, 'sw283', o4]])] });
  // ---------- V4 [board] "His body heats up faster than his sweat can cool it." ----------
  X.board(B.heatBoard, c4, c5, { label: '4 board: a body fills red, the thermometer climbs 98.6 to 105 F, sweat drops cannot keep up', bg: '#8A2A10', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- V5 "On the way home, he gets confused and can't find his street." (street_b, wide, the other way): he stands at the curb, lost ----------
  const o6 = PS('shrug', { at: 0.2, hold: 2, ex: 'worried' }), p6 = standOn(X, SB, 'curb', 'hero', 'sw283', o6, -1), z6 = X.headZ(p6, 250);
  X.shot(SB, c5, c6, { label: "5 he gets confused and can't find his street (street, wide: lost at the curb, palms up, lost)", cam: push(c5, c6, p6.hx - 0.2 * p6.r, p6.hy + 2.6 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c5 - 1, 'sw283', o6]])] });
  // ---------- V6 "He stumbles into a stranger's backyard, and his legs give out." (yard_c): bent over, he shuffles across the lawn by the garden bed ----------
  const YC = 'yard_c', o8 = PS('stuckBent', { at: 0.1, ex: 'tired' }), p7 = standOn(X, YC, 'bed', 'hero', 'sw283', o8, 1), gC = pt(YC, 'bedFeet')[1];
  const H7 = heads(p7, o8, c6, c7), K7 = fit(min(p7.hx, ...H7.map((q) => q[0])) - 1.8 * p7.r, max(p7.hx, ...H7.map((q) => q[0])) + 2.0 * p7.r, min(p7.hy, ...H7.map((q) => q[1])) - 1.5 * p7.r, gC + 0.4 * p7.r);
  X.shot(YC, c6, c7, { label: "6 he stumbles into a stranger's backyard and his legs give out (bent over by the garden bed, shaking)", cam: push(c6, c7, K7[0], K7[1], K7[2], 1.03),
    people: [X.who('me', p7, [[c6 - 1, 'sw283', o8]])] });
  // ---------- V7 "A neighbor at the grill dumps ice water all over him." (yard_b): the neighbor tips a bucket of ice water over him, he jolts ----------
  const YB = 'yard_b', tD = w(7, 'dumps') - 0.1, o9n = PS('holdUp', { prop: 'bucket283', at: 0.1, ex: 'determined' }), p9n = standOn(X, YB, 'cook', 'nbr', 'sw283', o9n, 1), o9 = PS('shocked', { at: tD + 0.15 - (c7 - 1), ex: 'shocked' }), p9 = slide(standOn(X, YB, 'cook', 'hero', 'sw283', o9, -1), 2.6 * p9n.r);
  const gB = pt(YB, 'cookFeet')[1], H9 = heads(p9n, o9n, c7, c8).concat(heads(p9, o9, c7, c8)), K9 = fit(min(...H9.map((q) => q[0])) - 2.4 * p9n.r, max(...H9.map((q) => q[0])) + 2.4 * p9n.r, min(...H9.map((q) => q[1])) - 1.9 * p9n.r, gB + 0.4 * p9n.r);
  const splash = (g, a, b, t) => B.iceSplash(g, p9.hx + 0.1 * p9.r, p9.hy + 0.9 * p9.r, 1.9 * p9.r, (t - tD) / 0.9);
  X.shot(YB, c7, c8, { label: '7 a neighbor at the grill dumps ice water all over him (yard: the neighbor tips the bucket, he jolts)', cam: push(c7, c8, K9[0], K9[1], K9[2], 1.03),
    people: [X.who('nbr', p9n, [[c7 - 1, 'sw283', o9n]]), X.who('me', p9, [[c7 - 1, 'sw283', o9]])], fore: [splash] });
  // ---------- V8 "At the ER, doctors say that fast cooling saved his life." (er_adult_a): in the ER bed, relieved, the IV beside him ----------
  const EA = 'er_adult_a', o10 = PS('lieBed', { ex: 'relieved' }), pp = X.place(EA, 'head', 'hero', 'sw283', o10, 0.25, 1);
  const zD = X.headZ(pp, 400), cxD = pp.hx + 0.5 * pp.r, cyD = min(pp.hy + 0.6 * pp.r, 2870 - 960 / (X.headZ(pp, 400) * 0.98 * 1.05));
  X.shot(EA, c8, c9, { label: '8 at the ER, doctors say fast cooling saved his life (ER bed: the doctor talks)', cam: push(c8, c9, cxD, cyD, zD * 0.98, 1.05),
    people: [{ ...X.who('me', pp, [[c8 - 1, 'sw283', o10]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V9 THE PUNCHLINE "...the coach has an ice tub with his name on it." (field_a, the other side): he stands big and deadpan holding a water jug beside the ice tub ----------
  const o11 = PS('holdUp', { prop: 'bottle283', at: 0.1, ex: 'flat' }), p11 = standOn(X, FD, 'field', 'hero', 'sw283', o11, -1), gY = pt(FD, 'fieldFeet')[1];
  const K11 = fit(p11.hx - 6.2 * p11.r, p11.hx + 2.0 * p11.r, p11.hy - 1.6 * p11.r, gY + 1.5 * p11.r), z11 = K11[2], cx11 = K11[0], cy11 = K11[1], tT = w(9, 'coach') - 0.1;
  const tub = (g, a, b, t) => { const k = ss((t - tT) / 0.25); if (k <= 0) return; g.save(); g.globalAlpha = k; B.iceTub(g, p11.hx - 2.8 * p11.r, gY + 0.1 * p11.r, 4.2 * p11.r / 600, 'JAKE', t); g.restore(); };
  X.shot(FD, c9, END, { label: '9 PUNCHLINE: the coach has an ice tub with his name on it (field, the other side: he stands big and deadpan with a water jug beside the tub)', cam: X.KC(c9, [[c9, cx11, cy11, z11], [END, cx11, cy11, z11 * 1.0]]),
    people: [X.who('me', p11, [[c9 - 1, 'sw283', o11]])], fore: [tub] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['heat', 'died', 'tryouts', 'water', 'heats', 'confused', 'backyard', 'ice', 'ER', 'cooling', 'tub'], yAt: (t) => (t >= c9 ? 1230 : 1480) });
  X.sf(w(3, 'without') - 0.02, 'thump', -12); X.sf(w(6, 'give') + 0.05, 'thump', -9); X.sf(tD + 0.1, 'pop', -10); X.sf(w(8, 'saved'), 'ding', -12); X.sf(tT, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c8, c9, 'room']] });
}
