// kit/wide/v3l380.js (L100 12-21): s380 "What If You Microwaved a Hard-Boiled Egg" on the 3D CLIP PEOPLE (kit/lib/clips.js). Script + facts: v3\s380-microwaved-an-egg (line 4 = the ASA superheated-yolk fact).
// Clean cuts, a new place / pose / action every shot, frame 0 = line 1 happening (the egg bursts in his face), ending = the sister's marker-face egg, shown plainly, hero big.
// Shots: 1 living_a G hold_face, yolk bursting off his face | 2 bed_teen_a G stand_up from a nap | 3 kitchen_w G reach, egg into the microwave | 4 board yolkBoard
//   | 5 living_c G eat: bites the egg, it bursts on "bursts" | 6 bath_m G mirror, red burns + a ringing ear | 7a car_s M drive | 7b car_p G ride, ice on his face
//   | 8 clinic_c G sit + DR doc_treat (burn cream) | 9a kitchen_e S hold_up a marker-face egg; a ring: a fridge shelf of face eggs | 9b G laugh, big.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import * as B from '../lib/boards380.js';
import { icePack } from '../lib/boards325.js';
const ANG = ['living_a', 'bed_teen_a', 'kitchen_w', 'living_c', 'bath_m', 'car_s', 'car_p', 'clinic_c', 'kitchen_e', 'kitchen_b', 'living_w'];
const X = await S0('s380-microwaved-an-egg', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const CL = { G_walk: 'g_walk_side', G_hold_head: 'g_hold_head_34', G_hold_face: 'g_hold_face_front', G_stand_up: 'g_stand_up_34', G_reach: 'g_reach_34', G_eat: 'g_eat_34', G_mirror: 'g_mirror_front', M_drive: 'm_drive_side', G_ride: 'g_ride_34_cheek',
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
  // a slow push on a world point / a punch-in at tm (two framings in one shot)
  const CU = (x, y, z, t0, t1, k = 1.05) => X.KC(t0, [[t0, ...cc(x, y, z)], [t1, ...cc(x, y, z * k)]]);
  const PUNCH = (a, b, t0, tm, t1) => X.KC(t0, [[t0, ...cc(...a)], [tm, ...cc(...a)], [tm + 0.22, ...cc(...b)], [t1, ...cc(b[0], b[1], b[2] * 1.02)]]);
  const splat = (P, t0, dur = 0.7) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); B.yolkSplat(g, hx - 0.2 * r, hy + 0.35 * r, r, (t - t0) / dur); };
  const burn = (P, t0) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); B.burnMark(g, hx - 0.25 * r, hy, r, ss2((t - t0) / 0.3)); };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c7b = w(7, 'urgent') - 0.05, c8 = L0(8), c9 = L0(9), c9b = w(9, 'every') - 0.1, tB = w(5, 'bursts') - 0.05, tFr = w(9, 'fridge') - 0.5, c1b = w(1, 'and') + 0.02, c2b = w(2, "that's") + 0.14, c3b = w(3, 'for') - 0.02, c4b = w(4, 'get') - 0.05, c5b = w(5, 'bites') - 0.1, c6b = w(6, 'and', 1) - 0.05, c8b = w(8, 'in') - 0.05;
  // ---------- 1 FRAME 0 "This guy microwaved an egg, and it went horribly wrong." (living_a): yolk bursts off his face, hands up ----------
  const A1 = 'living_a', fl = pt(A1, 'floorFeet'), g1 = C.person(A1, { id: 'hero', at: 'couchHip', acts: [[0, CL.G_hold_face, { root: false }]], shadow: false });
  X.shot(A1, 0, c1b, { label: '1 he microwaved an egg and it went horribly wrong (frame 0: yolk bursts off his face, a hand up)', cam: camOn(g1, 0, c1b, 330, { dy: 1.8 }), people: [], fore: [...C.fore([g1], [layer(A1, 'table')]), splat(g1, -0.15, 1.1), burn(g1, 0.3)] });
  // ---------- 2 "He wakes up from a nap starving, and all that's left is a hard-boiled egg." (bed_teen_a): he gets up from his bed, rubbing his belly ----------
  const A2 = 'bed_teen_a', g2 = C.person(A2, { id: 'hero', at: [560, 2000], h: 0.39, acts: [[c2, CL.G_stand_up, { trim: [0, 39], loop: false, speed: 1.35 }], [c2 + 40 / (15 * 1.35), CL.G_stand_up, { trim: [40, 63], loop: true }]] });
  X.shot('kitchen_e', c2b, c3, { label: "2b all that's left is one hard-boiled egg (insert: the open, empty fridge)", cam: CU(810, 1440, 0.95, c2b, c3, 1.12), people: [], fore: [(g, tl, v, t) => B.emptyFridge(g, t - c2b)] });
  X.shot(A2, c2, c2b, { label: '2 he wakes up from a nap starving (his room: he gets up off the bed)', cam: camOn(g2, c2, c2b, 240, { dx: 1.4, dy: 0.6, k: 1.03 }), people: [], fore: C.fore([g2], [layer(A2, 'mid')]) });
  // ---------- 3 "He puts it in the microwave for two whole minutes." (kitchen_w): he reaches the egg into the microwave; the timer shows 2:00 ----------
  const A3 = 'kitchen_w', cf = pt(A3, 'counterFeet'), g3 = C.person(A3, { id: 'hero', at: [cf[0] + 230, cf[1] + 120], flip: true, acts: [[c3, CL.G_reach, { prop: { hand: 'R', draw: cm(B.egg, 'G_reach'), r: 30 } }]] });
  const timer = (g, tl, v, t) => { const [mx, my] = pt(A3, 'mwClock'), s = max(0, 120 - (t - w(3, 'two')) * 20), k = ss2((t - w(3, 'two') + 0.2) / 0.2); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = '#0A140A'; g.fillRect(mx - 40, my - 16, 80, 32);
    g.fillStyle = '#5AFF6A'; g.font = '900 26px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, mx, my + 1); g.restore(); };
  X.shot(A3, c3b, c4, { label: '3b insert: the egg turns in the microwave, the timer counts down', cam: CU(810, 1440, 0.95, c3b, c4, 1.08), people: [], fore: [(g, tl, v, t) => B.microwave(g, t - c3b, 0, 120 - Math.max(0, t - w(3, 'two')) * 20)] });
  X.shot(A3, c3, c3b, { label: '3 he puts it in the microwave for two whole minutes (kitchen: egg in, the timer reads 2:00)', cam: camOn(g3, c3, c3b, 270, { dx: -2.0, dy: 1.8 }), people: [], fore: [...C.fore([g3])] });
  // ---------- 4 [board] "Inside the yolk, tiny pockets of water get hotter than boiling." ----------
  X.shot(A3, c4b, c5, { label: '4b insert: in the microwave the egg glows red hot and shakes', cam: CU(810, 1440, 1.0, c4b, c5, 1.15), people: [], fore: [(g, tl, v, t) => B.microwave(g, t - c4b, ss2((t - c4b) / 1.2), 14 - (t - c4b) * 6)] });
  X.board(B.yolkBoard, c4, c4b, { label: '4 board: an egg cutaway, water pockets in the yolk glow hotter than boiling, a thermometer passes BOILING', bg: '#1A120A', diagram: true, o: { hotAt: w(4, 'pockets') - c4 - 0.2 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c4b, 540, 980, 1.06]], false) });
  // ---------- 5 "He takes it to the couch, bites it, and it bursts right in his face." (living_c): in the armchair he bites the egg; it bursts on "bursts" ----------
  const A5 = 'living_c', g5 = C.person(A5, { id: 'hero', at: 'armHip', acts: [[c5b, CL.G_eat, { root: false, prop: { hand: 'R', draw: cm(B.egg, 'G_eat'), r: 30, to: tB } }]], shadow: false });
  { const q = C.person('living_w', { id: 'hero', path: [[c5, 300, 2010], [c5b, 1330, 2010]], flip: 'auto', acts: [[c5, CL.G_walk, { prop: { hand: 'R', draw: cm(B.egg, 'G_walk'), r: 30 } }]] }); X.shot('living_w', c5, c5b, { label: '5a he takes it to the couch (he walks in with the egg)', cam: CU(810, 1480, 0.76, c5, c5b, 1.03), people: [], fore: C.fore([q]) }); }
  X.shot(A5, c5b, c6, { label: '5 he bites it and it bursts right in his face (armchair: the egg bursts on "bursts")', cam: camOn(g5, c5b, c6, 360, { dy: 1.7 }), people: [], fore: [...C.fore([g5]), splat(g5, tB, 0.8), burn(g5, tB + 0.2)] });
  // ---------- 6 "Hot yolk burns his lips and cheek, and his ear is ringing." (bath_m mirror): red burns; ring lines at his ear ----------
  const A6 = 'bath_m', g6 = C.person(A6, { id: 'hero', at: 'mirFeet', acts: [[c6, CL.G_mirror]] });
  const g6b = C.person(A2, { id: 'hero', at: [760, 2260], acts: [[c6b, CL.G_hold_head]] });
  const ringE = (g, tl, v, t) => { const k = ss2((t - w(6, 'ear') + 0.1) / 0.2); if (k <= 0) return; const [hx, hy, r] = g6b.headAt(t); g.save(); g.strokeStyle = `rgba(255,240,120,${0.9 * k})`; g.lineWidth = 0.06 * r; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const rr = r * (0.35 + 0.22 * i + 0.06 * sin(t * 18 + i)); g.beginPath(); g.arc(hx + 0.95 * r, hy, rr, -0.7, 0.7); g.stroke(); } g.restore(); };
  X.shot(A2, c6b, c7, { label: '6b his ear is ringing (his room: dizzy, ring lines at his ear)', cam: camOn(g6b, c6b, c7, 380, { dx: 0.6, dy: 1.6 }), people: [], fore: [...C.fore([g6b], [layer(A2, 'mid')]), burn(g6b, c6 - 1), ringE] });
  X.shot(A6, c6, c6b, { label: '6 hot yolk burns his lips and cheek, his ear is ringing (bathroom mirror: red burns, ring lines at his ear)', cam: camOn(g6, c6, c6b, 440, { dx: 0.3, dy: 1.2, k: 1.07 }), people: [], fore: [...C.fore([g6], [layer(A6, 'vanity')]), burn(g6, c6 - 1)] });
  // ---------- 7a "His mom drives him to" (car_s) | 7b "urgent care with ice on his face." (car_p) ----------
  const m7 = C.person('car_s', { id: 'mom', at: [355, 1999, 2009], k: 0.92, acts: [[c7, CL.M_drive, { root: false }]], shadow: false });
  X.shot('car_s', c7, c7b, { label: '7a his mom drives him (car: mom at the wheel)', cam: camOn(m7, c7, c7b, 315, { dx: 3, dy: 1.6, k: 1.02 }), people: [], fore: C.fore([m7], [layer('car_s', 'console')]) });
  const g7 = C.person('car_p', { id: 'hero', at: [810, 2300, 2076], k: 0.92, acts: [[c7b, CL.G_ride, { root: false, prop: { hand: 'R', draw: cm(icePack, 'G_ride'), r: 25 } }]], shadow: false });
  X.shot('car_p', c7b, c8, { label: '7b to urgent care with ice on his face (passenger seat)', cam: camOn(g7, c7b, c8, 400, { dy: 1.5 }), people: [], fore: [...C.fore([g7], [layer('car_p', 'dash')]), burn(g7, c7b - 1)] });
  // ---------- 8 "The doctor says the burns will heal in about two weeks." (clinic_c): he sits, the doctor dabs burn cream ----------
  const A8 = 'clinic_c', g8 = C.person(A8, { id: 'hero', at: 'patHip', acts: [[c8, CL.G_sit, { root: false }]], shadow: false }), d8 = C.person(A8, { id: 'doc', at: [1190, 2560], flip: true, acts: [[c8, CL.DR_doc_treat, { prop: { hand: 'R', draw: cm(B.burnCream, 'DR_doc_treat'), r: 40 } }]] });
  { const q = C.person(A8, { id: 'hero', at: 'patHip', acts: [[c1b, CL.G_sit, { root: false }]], shadow: false }), z = C.person(A6, { id: 'hero', at: 'mirFeet', acts: [[c8b, CL.G_mirror]] });
    X.shot(A8, c1b, c2, { label: '1b it went horribly wrong (urgent care, burned)', cam: camOn(q, c1b, c2, 340, { dx: 0.8, dy: 1.6 }), people: [], fore: [...C.fore([q]), burn(q, c1b - 1)] });
    X.shot(A6, c8b, c9, { label: '8b in about two weeks (mirror: the burns fade away)', cam: camOn(z, c8b, c9, 430, { dx: 0.3, dy: 1.2, k: 1.05 }), people: [], fore: [...C.fore([z], [layer(A6, 'vanity')]), (g, tl, v, t) => { const [hx, hy, r] = z.headAt(t); B.burnMark(g, hx - 0.25 * r, hy, r, 1 - ss2((t - c8b - 0.15) / 0.9)); }] }); }
  X.shot(A8, c8, c8b, { label: '8 the burns will heal in about two weeks (clinic: the doctor dabs burn cream)', cam: camTwo(g8, d8, c8, c8b), people: [], fore: [...C.fore([g8, d8]), burn(g8, c8 - 1)] });
  // ---------- 9a "That night, his little sister draws a face" (kitchen_e): she holds up an egg with a marker face ----------
  const A9 = 'kitchen_e', s9 = C.person(A9, { id: 'sis', at: [760, 2650], acts: [[c9, CL.S_hold_up, { prop: { hand: 'R', draw: cm(B.faceEgg, 'S_hold_up'), r: 50 } }]] }),
    g9 = C.person('kitchen_b', { id: 'hero', at: [860, 2700], acts: [[c9b, CL.G_laugh]] });
  X.shot(A9, c9, c9b, { label: '9a his little sister draws a face (kitchen: she holds up a marker-face egg)', cam: camOn(s9, c9, c9b, 380, { dx: 0.6, dy: 1.8 }), people: [], fore: C.fore([s9]) });
  // ---------- 9b PUNCHLINE "on every egg in the fridge." : he cracks up, big; a ring: a fridge shelf where every egg has a face ----------
  const shelf = (g) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(200, 2010, 1390, 60); g.fillStyle = '#DCEBFA'; g.strokeStyle = '#120e18'; g.lineWidth = 9; g.fillRect(200, 1960, 1390, 70); g.strokeRect(200, 1960, 1390, 70);
    for (let i = 0; i < 5; i++) { g.save(); g.translate(450 + i * 220, 1962); g.scale(22, 22); B.faceEgg(g); g.restore(); } g.restore(); };   // the fridge shelf in front: every egg has a marker face
  X.shot('kitchen_b', c9b, END, { label: '9b PUNCHLINE: he cracks up, big; a ring shows the fridge shelf, every egg with a face', cam: X.KC(c9b, [[c9b, ...cc(890, 1450, 0.9)], [END, ...cc(890, 1450, 0.94)]]), people: [], fore: [...C.fore([g9]), shelf] });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['egg', 'wrong', 'nap', 'starving', 'microwave', 'two', 'minutes', 'yolk', 'hotter', 'boiling', 'bites', 'bursts', 'face', 'burns', 'ear', 'ringing', 'ice', 'heal', 'sister', 'every', 'fridge'], yAt: (t) => (t >= c9b ? 1600 : 1480) });
  X.sf(w(3, 'microwave') + 0.1, 'beep', -13); X.sf(tB, 'pop', -9); X.sf(w(6, 'ringing') - 0.05, 'ding', -14); X.sf(w(9, 'fridge') - 0.05, 'boing', -12);
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c8, c9, 'ward']] });
}
