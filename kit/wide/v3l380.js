// kit/wide/v3l380.js (L100 12-21): s380 "What If You Microwaved a Hard-Boiled Egg" on the 3D CLIP PEOPLE (kit/lib/clips.js). Script + facts: v3\s380-microwaved-an-egg (line 4 = the ASA superheated-yolk fact).
// Clean cuts, a new place / pose / action every shot, frame 0 = line 1 happening (the egg bursts in his face), ending = the sister's marker-face egg, shown plainly, hero big.
// Shots: 1 living_a G hold_face, yolk bursting off his face | 2 bed_teen_a G stand_up from a nap | 3 kitchen_w G reach, egg into the microwave | 4 board yolkBoard
//   | 5 living_c G eat: bites the egg, it bursts on "bursts" | 6 bath_m G mirror, red burns + a ringing ear | 7a car_s M drive | 7b car_p G ride, ice on his face
//   | 8 clinic_c G sit + DR doc_treat (burn cream) | 9a kitchen_e S hold_up a marker-face egg; a ring: a fridge shelf of face eggs | 9b G laugh, big.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import * as B from '../lib/boards380.js';
import { icePack } from '../lib/boards325.js';
const ANG = ['living_a', 'bed_teen_a', 'kitchen_w', 'living_c', 'bath_m', 'car_s', 'car_p', 'clinic_c', 'kitchen_e'];
const X = await S0('s380-microwaved-an-egg', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const CL = { G_hold_face: 'g_hold_face_front', G_stand_up: 'g_stand_up_34', G_reach: 'g_reach_34', G_eat: 'g_eat_34', G_mirror: 'g_mirror_front', M_drive: 'm_drive_side', G_ride: 'g_ride_34_cheek',
  G_sit: 'g_sit_34', DR_doc_treat: 'dr_doc_treat_34_hi', S_hold_up: 's_hold_up_front', G_laugh: 'g_laugh_34' };
HTMLImageElement.prototype.decode = async () => {};   // this page only: clips.js decodes ALL frames at boot (1.4-3.7 GB here -> EncodingError on the runner); without it frames decode when drawn
const C = await useClips(X, [...new Set(Object.values(CL))]);
const cm = (fn, id) => (g, t) => { const s = C.meta(CL[id]).pxPerM / 100; g.save(); g.scale(s, s); fn(g, t); g.restore(); };
const ss2 = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const cc = (x, y, z0) => { const z = max(z0, 0.67); return [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z]; };
  const camOn = (P, t0, t1, hpx, o = {}) => { const [hx, hy, r] = P.headAt(t0 + 0.05), z = hpx / (2 * r), x = hx + (o.dx || 0) * r, y = hy + (o.dy ?? 1.6) * r; return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.05))]]); };
  const camTwo = (P, Q, t0, t1, o = {}) => { const [ax, ay, ar] = P.headAt(t0 + 0.05), [bx, by, br] = Q.headAt(t0 + 0.05), z = min(o.zmax ?? 2, 1080 / (abs(ax - bx) + 5 * max(ar, br))), x = (ax + bx) / 2 + (o.dx || 0), y = (ay + by) / 2 + (o.dy ?? 1.8) * max(ar, br);
    return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.04))]]); };
  const splat = (P, t0, dur = 0.7) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); B.yolkSplat(g, hx - 0.2 * r, hy + 0.35 * r, r, (t - t0) / dur); };
  const burn = (P, t0) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); B.burnMark(g, hx - 0.25 * r, hy, r, ss2((t - t0) / 0.3)); };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c7b = w(7, 'urgent') - 0.05, c8 = L0(8), c9 = L0(9), c9b = w(9, 'every') - 0.1, tB = w(5, 'bursts') - 0.05, tFr = w(9, 'fridge') - 0.5;
  // ---------- 1 FRAME 0 "This guy microwaved an egg, and it went horribly wrong." (living_a): yolk bursts off his face, hands up ----------
  const A1 = 'living_a', fl = pt(A1, 'floorFeet'), g1 = C.person(A1, { id: 'hero', at: [fl[0] - 100, fl[1] + 120], acts: [[0, CL.G_hold_face]] });
  X.shot(A1, 0, c2, { label: '1 he microwaved an egg and it went horribly wrong (frame 0: yolk bursts off his face, a hand up)', cam: camOn(g1, 0, c2, 330, { dy: 1.8 }), people: [], fore: [...C.fore([g1]), splat(g1, -0.15, 1.1), burn(g1, 0.3)] });
  // ---------- 2 "He wakes up from a nap starving, and all that's left is a hard-boiled egg." (bed_teen_a): he gets up from his bed, rubbing his belly ----------
  const A2 = 'bed_teen_a', g2 = C.person(A2, { id: 'hero', at: [760, 2260], acts: [[c2, CL.G_stand_up]] });
  X.shot(A2, c2, c3, { label: '2 he wakes up from a nap starving (his room: he gets up off the bed)', cam: camOn(g2, c2, c3, 320, { dx: -0.4, dy: 1.9 }), people: [], fore: C.fore([g2], [layer(A2, 'mid')]) });
  // ---------- 3 "He puts it in the microwave for two whole minutes." (kitchen_w): he reaches the egg into the microwave; the timer shows 2:00 ----------
  const A3 = 'kitchen_w', cf = pt(A3, 'counterFeet'), g3 = C.person(A3, { id: 'hero', at: [cf[0] + 230, cf[1] + 120], flip: true, acts: [[c3, CL.G_reach, { prop: { hand: 'R', draw: cm(B.egg, 'G_reach'), r: 30, to: w(3, 'two') } }]] });
  const timer = (g, tl, v, t) => { const [mx, my] = pt(A3, 'mwClock'), s = max(0, 120 - (t - w(3, 'two')) * 20), k = ss2((t - w(3, 'two') + 0.2) / 0.2); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = '#0A140A'; g.fillRect(mx - 40, my - 16, 80, 32);
    g.fillStyle = '#5AFF6A'; g.font = '900 26px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, mx, my + 1); g.restore(); };
  X.shot(A3, c3, c4, { label: '3 he puts it in the microwave for two whole minutes (kitchen: egg in, the timer reads 2:00)', cam: camOn(g3, c3, c4, 300, { dx: -1.0, dy: 1.8 }), people: [], fore: [...C.fore([g3]), timer] });
  // ---------- 4 [board] "Inside the yolk, tiny pockets of water get hotter than boiling." ----------
  X.board(B.yolkBoard, c4, c5, { label: '4 board: an egg cutaway, water pockets in the yolk glow hotter than boiling, a thermometer passes BOILING', bg: '#1A120A', diagram: true, o: { hotAt: w(4, 'pockets') - c4 - 0.2 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 980, 1.06]], false) });
  // ---------- 5 "He takes it to the couch, bites it, and it bursts right in his face." (living_c): in the armchair he bites the egg; it bursts on "bursts" ----------
  const A5 = 'living_c', g5 = C.person(A5, { id: 'hero', at: 'armHip', acts: [[c5, CL.G_eat, { prop: { hand: 'R', draw: cm(B.egg, 'G_eat'), r: 30, to: tB } }]], shadow: false });
  X.shot(A5, c5, c6, { label: '5 he bites it and it bursts right in his face (armchair: the egg bursts on "bursts")', cam: camOn(g5, c5, c6, 360, { dy: 1.7 }), people: [], fore: [...C.fore([g5]), splat(g5, tB, 0.8), burn(g5, tB + 0.2)] });
  // ---------- 6 "Hot yolk burns his lips and cheek, and his ear is ringing." (bath_m mirror): red burns; ring lines at his ear ----------
  const A6 = 'bath_m', g6 = C.person(A6, { id: 'hero', at: 'mirFeet', acts: [[c6, CL.G_mirror]] });
  const ringE = (g, tl, v, t) => { const k = ss2((t - w(6, 'ear') + 0.1) / 0.2); if (k <= 0) return; const [hx, hy, r] = g6.headAt(t); g.save(); g.strokeStyle = `rgba(255,240,120,${0.9 * k})`; g.lineWidth = 0.06 * r; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const rr = r * (0.35 + 0.22 * i + 0.06 * sin(t * 18 + i)); g.beginPath(); g.arc(hx + 0.95 * r, hy, rr, -0.7, 0.7); g.stroke(); } g.restore(); };
  X.shot(A6, c6, c7, { label: '6 hot yolk burns his lips and cheek, his ear is ringing (bathroom mirror: red burns, ring lines at his ear)', cam: camOn(g6, c6, c7, 440, { dx: 0.3, dy: 1.2, k: 1.07 }), people: [], fore: [...C.fore([g6], [layer(A6, 'vanity')]), burn(g6, c6 - 1), ringE] });
  // ---------- 7a "His mom drives him to" (car_s) | 7b "urgent care with ice on his face." (car_p) ----------
  const m7 = C.person('car_s', { id: 'mom', at: 'dHip', acts: [[c7, CL.M_drive]], shadow: false });
  X.shot('car_s', c7, c7b, { label: '7a his mom drives him (car: mom at the wheel)', cam: camOn(m7, c7, c7b, 380, { dx: 0.8, dy: 1.6 }), people: [], fore: C.fore([m7], [layer('car_s', 'console')]) });
  const g7 = C.person('car_p', { id: 'hero', at: 'pHip', acts: [[c7b, CL.G_ride, { prop: { hand: 'R', draw: cm(icePack, 'G_ride'), r: 60 } }]], shadow: false });
  X.shot('car_p', c7b, c8, { label: '7b to urgent care with ice on his face (passenger seat)', cam: camOn(g7, c7b, c8, 400, { dy: 1.5 }), people: [], fore: [...C.fore([g7], [layer('car_p', 'dash')]), burn(g7, c7b - 1)] });
  // ---------- 8 "The doctor says the burns will heal in about two weeks." (clinic_c): he sits, the doctor dabs burn cream ----------
  const A8 = 'clinic_c', g8 = C.person(A8, { id: 'hero', at: 'patHip', acts: [[c8, CL.G_sit]], shadow: false }), d8 = C.person(A8, { id: 'doc', at: [1235, 2420], flip: true, acts: [[c8, CL.DR_doc_treat, { prop: { hand: 'R', draw: cm(B.burnCream, 'DR_doc_treat'), r: 40 } }]] });
  X.shot(A8, c8, c9, { label: '8 the burns will heal in about two weeks (clinic: the doctor dabs burn cream)', cam: camTwo(g8, d8, c8, c9), people: [], fore: [...C.fore([g8, d8]), burn(g8, c8 - 1)] });
  // ---------- 9a "That night, his little sister draws a face" (kitchen_e): she holds up an egg with a marker face ----------
  const A9 = 'kitchen_e', s9 = C.person(A9, { id: 'sis', at: [760, 2650], acts: [[c9, CL.S_hold_up, { prop: { hand: 'R', draw: cm(B.faceEgg, 'S_hold_up'), r: 50 } }]] }),
    g9 = C.person(A9, { id: 'hero', at: [1260, 2780], flip: true, acts: [[c9, CL.G_laugh]] });
  X.shot(A9, c9, c9b, { label: '9a his little sister draws a face (kitchen: she holds up a marker-face egg)', cam: camOn(s9, c9, c9b, 380, { dx: 0.6, dy: 1.8 }), people: [], fore: C.fore([g9, s9]) });
  // ---------- 9b PUNCHLINE "on every egg in the fridge." : he cracks up, big; a ring: a fridge shelf where every egg has a face ----------
  const shelf = (g, tl, v, t) => { const k = ss2((t - tFr) / 0.25); if (k <= 0) return; const [hx, hy, r] = g9.headAt(t), R = 2.4 * r, cx = hx - 2.6 * r, cy = hy - 2.2 * r; g.save(); g.translate(cx, cy); g.scale(k, k);
    g.fillStyle = '#120e18'; g.beginPath(); g.arc(0, 0, R * 1.07, 0, 7); g.fill(); g.fillStyle = '#EAF4FF'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip();
    g.fillStyle = '#D8E6F4'; g.fillRect(-R, R * 0.25, 2 * R, R); g.fillStyle = '#B8C8DC'; g.fillRect(-R, R * 0.2, 2 * R, R * 0.08);
    for (let i = 0; i < 6; i++) { g.save(); g.translate(-R * 0.62 + (i % 3) * R * 0.62, (i < 3 ? -R * 0.25 : R * 0.45)); g.scale(R / 22, R / 22); B.faceEgg(g); g.restore(); } g.restore(); g.restore(); };
  X.shot(A9, c9b, END, { label: '9b PUNCHLINE: he cracks up, big; a ring shows the fridge shelf, every egg with a face', cam: camOn(g9, c9b, END, 500, { dx: -1.2, dy: 1.6, k: 1.04 }), people: [], fore: [...C.fore([g9]), shelf] });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['egg', 'wrong', 'nap', 'starving', 'microwave', 'two', 'minutes', 'yolk', 'hotter', 'boiling', 'bites', 'bursts', 'face', 'burns', 'ear', 'ringing', 'ice', 'heal', 'sister', 'every', 'fridge'], yAt: (t) => (t >= c9b ? 1600 : 1480) });
  X.sf(w(3, 'microwave') + 0.1, 'beep', -13); X.sf(tB, 'pop', -9); X.sf(w(6, 'ringing') - 0.05, 'ding', -14); X.sf(w(9, 'fridge') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c8, c9, 'ward']] });
}
