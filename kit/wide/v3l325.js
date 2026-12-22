// kit/wide/v3l325.js (L100 12-21): s325 "What If You Ignored a Toothache" on the 3D CLIP PEOPLE (kit/lib/clips.js, CLIPS-README.md). Script + facts: v3\s325-ignored-a-toothache.
// Clean cuts (ruling h: the action carries over the cut), no pans, a new place / pose / action every shot, frame 0 = line 1 happening, ending = the lollipop shown plainly, hero big.
// Shots: 1 bed_teen_a G hold_face (behind the toy chest) | 2 kitchen_e G drink (pill + water; a DENTIST note on the fridge) | 3 bath_m G mirror (swollen cheek)
//   | 4 board toothBoard | 5 bed_teen_b G lie_awake (flushed) | 6a car_s M drive | 6b car_p G ride (ice pack) | 7 er2_b G lie_awake + DR doc_exam (penlight)
//   | 8 clinic_c G sit + DR doc_treat (dental mirror) | 9a hall_b DR hand_over -> G (lollipop) | 9b hall_b G hold_up the lollipop, big, deadpan.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import * as B from '../lib/boards325.js';
import { flush } from '../lib/boards207.js';
const ANG = ['bed_teen_a', 'kitchen_e', 'bath_m', 'bed_teen_b', 'car_s', 'car_p', 'er_adult_a', 'clinic_c', 'hall_b', 'street_c'];
const X = await S0('s325-ignored-a-toothache', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
// ---- clip ids (ONE place: swap when the library release lands; CLIPLIB-STATUS.md) ----
const CL = { G_stand: 'g_stand_34', G_sit_er: 'g_sit_up_bed_34_p_er_adult_a',
  G_hold_face: 'g_hold_face_front', G_drink: 'g_drink_34', G_mirror: 'g_mirror_front', G_lie_awake: 'g_lie_awake_34_p_bed_teen_b', G_ride: 'g_ride_34_cheek', G_sit: 'g_sit_34', G_hold_up: 'g_hold_up_front',
  M_drive: 'm_drive_side', DR_doc_exam: 'dr_doc_exam_34', DR_doc_treat: 'dr_doc_treat_34_hi', DR_hand_over: 'dr_hand_over_side' };
HTMLImageElement.prototype.decode = async () => {};   // this page only: clips.js decodes ALL frames at boot (1.4-3.7 GB here -> EncodingError on the runner); without it frames decode when drawn
const C = await useClips(X, [...new Set(Object.values(CL))]);
const cm = (fn, id) => (g, t) => { const s = C.meta(CL[id]).pxPerM / 100; g.save(); g.scale(s, s); fn(g, t); g.restore(); };   // a prop drawn in cm at the clip's hand
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const cc = (x, y, z0) => { const z = max(z0, 0.67); return [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z]; };
  // a slow push on one person: head `hpx` wide, centre dy head-radii below the head
  const camOn = (P, t0, t1, hpx, o = {}) => { const [hx, hy, r] = P.headAt(t0 + 0.05), z = hpx / (2 * r), a = cc(hx + (o.dx || 0) * r, hy + (o.dy ?? 1.6) * r, z * 0.97), b = cc(hx + (o.dx || 0) * r, hy + (o.dy ?? 1.6) * r, z * 0.97 * (o.k ?? 1.05));
    return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const camTwo = (P, Q, t0, t1, o = {}) => { const [ax, ay, ar] = P.headAt(t0 + 0.05), [bx, by, br] = Q.headAt(t0 + 0.05), z = min(o.zmax ?? 2, 1080 / (abs(ax - bx) + 5 * max(ar, br))), x = (ax + bx) / 2, y = (ay + by) / 2 + (o.dy ?? 1.8) * max(ar, br);
    return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.04))]]); };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'him') - 0.05, c7 = L0(7), c8 = L0(8), c9 = L0(9), c9b = w(9, 'lollipop') - 0.25, tH = w(9, 'hands');
  // ---------- 1 FRAME 0 "This guy ignored a toothache" (bed_teen_a): behind the toy chest, a hand on his aching cheek ----------
  const A1 = 'bed_teen_a', g1 = C.person(A1, { id: 'hero', at: [760, 2260], acts: [[0, CL.G_hold_face]] });
  X.shot(A1, 0, c2, { label: '1 he ignored a toothache (frame 0: in his room, a hand on his aching cheek)', cam: camOn(g1, 0, c2, 330, { dy: 1.8 }), people: [], fore: C.fore([g1], [layer(A1, 'mid')]) });
  // ---------- 2 "His tooth aches, but he skips the dentist and takes pills." (kitchen_e): he swallows a pill with water; a DENTIST note on the fridge ----------
  const A2 = 'kitchen_e', g2 = C.person(A2, { id: 'hero', at: [980, 2650], acts: [[c2, CL.G_drink, { prop: { hand: 'R', draw: cm(B.glass, 'G_drink'), r: 50 } }]] });
  X.shot(A2, c2, c3, { label: '2 he skips the dentist and takes pills (kitchen: water + a pill; a DENTIST note on the fridge behind him)', cam: camOn(g2, c2, c3, 300, { dx: 0.8, dy: 2.0 }), people: [], fore: C.fore([g2]) });
  // ---------- 3 "Days later, his cheek swells up like a baseball." (bath_m mirror, the camera is the mirror): a big round swelling on one cheek ----------
  const A3 = 'bath_m', g3 = C.person(A3, { id: 'hero', at: 'mirFeet', acts: [[c3, CL.G_mirror]] });
  const swell = (P, t0) => (g, tl, v, t) => { const k = ss2((t - t0 - 0.4) / 0.9); if (k <= 0) return; const [hx, hy, r] = P.headAt(t), x = hx + 0.42 * r, y = hy + 0.74 * r, s = r * 0.32 * k;
    g.save(); const gr = g.createRadialGradient(x - 0.3 * s, y - 0.35 * s, 0.1 * s, x, y, s); gr.addColorStop(0, '#684229'); gr.addColorStop(1, '#593722'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    g.strokeStyle = '#120e18'; g.lineWidth = 0.035 * r; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, s, -1.1, 1.5); g.stroke(); g.fillStyle = `rgba(255,90,70,${0.22 * k})`; g.beginPath(); g.arc(x, y, 0.75 * s, 0, 7); g.fill(); g.restore(); };
  X.shot(A3, c3, c4, { label: '3 days later his cheek swells up like a baseball (bathroom mirror: one cheek puffs out)', cam: camOn(g3, c3, c4, 420, { dy: 1.2, k: 1.08 }), people: [], fore: [...C.fore([g3], [layer(A3, 'vanity')]), swell(g3, c3)] });
  // ---------- 4 [board] "The infection is spreading from the tooth into his jaw and neck." ----------
  X.board(B.toothBoard, c4, c5, { label: '4 board: a jaw cutaway, the infection glow spreads from the tooth into the jaw, then the neck', bg: '#2A0E1A', diagram: true, o: { jawAt: w(4, 'jaw') - c4 - 0.3, neckAt: w(4, 'neck') - c4 - 0.3 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.06]], false) });
  // ---------- 5 "Now he has a fever, and it hurts to swallow." (bed_teen_b): in bed under the blanket, flushed, a hand at his throat ----------
  const A5 = 'bed_teen_b', lh = pt(A5, 'lieHead'), g5 = C.person(A5, { id: 'hero', acts: [[c5, CL.G_lie_awake]] });
  const red = (P) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); flush(g, hx, hy, r * 1.1, 0.8 + 0.2 * sin(t * 4)); };
  X.shot(A5, c5, c6, { label: '5 now he has a fever and it hurts to swallow (in bed, flushed, a hand at his throat)', cam: X.KC(c5, [[c5, ...cc(645, 1660, 0.84)], [c6, ...cc(645, 1660, 0.86)]]), people: [], fore: [...C.fore([g5]), red(g5)] });
  // ---------- 6a "His mom rushes" (car_s): mom at the wheel, driving fast ----------
  const m6 = C.person('car_s', { id: 'mom', at: [355, 1999, 2009], k: 0.92, acts: [[c6, CL.M_drive, { root: false }]], shadow: false });
  X.shot('car_s', c6, c6b, { label: '6a his mom rushes (car: mom at the wheel, fast)', cam: camOn(m6, c6, c6b, 315, { dx: 3, dy: 1.6, k: 1.02 }), people: [], fore: C.fore([m6], [layer('car_s', 'console')]) });
  // ---------- 6b "him to the ER." (car_p): he rides, an ice pack on his cheek ----------
  const g6 = C.person('car_p', { id: 'hero', at: [810, 2300, 2076], k: 0.92, acts: [[c6b, CL.G_ride, { root: false, prop: { hand: 'R', draw: cm(B.icePack, 'G_ride'), r: 25 } }]], shadow: false });
  X.shot('car_p', c6b, c7, { label: '6b him to the ER (passenger seat, an ice pack on his cheek)', cam: camOn(g6, c6b, c7, 400, { dy: 1.5 }), people: [], fore: C.fore([g6], [layer('car_p', 'dash')]) });
  // ---------- 7 "The doctor says the infection was heading for his bloodstream." (er2_b): in the ER bed, the doctor checks his neck with a penlight ----------
  const A7 = 'er_adult_a', hd7 = pt(A7, 'head'), g7 = C.person(A7, { id: 'hero', acts: [[c7, CL.G_sit_er]] }),
    d7 = C.person(A7, { id: 'doc', at: [1150, 2550], flip: true, clipBelow: 2150, acts: [[c7, CL.DR_doc_exam, { prop: { hand: 'R', draw: cm(B.penlight, 'DR_doc_exam'), r: 40 } }]] });
  X.shot(A7, c7, c8, { label: '7 the doctor says it was heading for his bloodstream (ER bed, the doctor checks his neck with a penlight)', cam: camTwo(g7, d7, c7, c8), people: [], fore: C.fore([d7, g7], [layer(A7, 'rails')]) });
  // ---------- 8 "They drain it, and a dentist finally fixes the tooth." (clinic_c): he sits in the chair, the dentist works with a little mirror ----------
  const A8 = 'clinic_c', g8 = C.person(A8, { id: 'hero', at: 'patHip', acts: [[c8, CL.G_sit, { root: false }]], shadow: false }), d8 = C.person(A8, { id: 'doc', at: [1190, 2560], acts: [[c8, CL.DR_doc_treat, { prop: { hand: 'R', draw: cm(B.dentalMirror, 'DR_doc_treat'), r: 40 } }]], flip: true });
  X.shot(A8, c8, c9, { label: '8 they drain it and a dentist fixes the tooth (clinic: he sits, the dentist works on the tooth)', cam: camTwo(g8, d8, c8, c9), people: [], fore: C.fore([g8, d8]) });
  // ---------- 9a "On the way out, the dentist hands him" (hall_b): the dentist holds out a lollipop to him ----------
  const A9 = 'hall_b', hd9 = pt(A9, 'head'), g9 = C.person(A9, { id: 'hero', at: [200, 2900], acts: [[c9, CL.G_stand]] }),
    d9 = C.person(A9, { id: 'doc', at: [1100, 2900], flip: true, acts: [[c9, CL.DR_hand_over, { prop: { hand: 'R', draw: cm(B.lollipop, 'DR_hand_over'), r: 60 } }]] });
  X.shot(A9, c9, c9b, { label: '9a on the way out the dentist hands him a lollipop (hallway, two-shot)', cam: camTwo(g9, d9, c9, c9b, { dy: 2.4 }), people: [], fore: C.fore([d9, g9]) });
  // ---------- 9b PUNCHLINE "a lollipop." : he holds it up, big, deadpan ----------
  const A10 = 'street_c', g10 = C.person(A10, { id: 'hero', at: 'walkFeet', acts: [[c9b, CL.G_hold_up, { prop: { hand: 'R', draw: cm(B.lollipop, 'G_hold_up'), r: 60 } }]] });
  X.shot(A10, c9b, END, { label: '9b PUNCHLINE: close, he holds up the lollipop, deadpan', cam: camOn(g10, c9b, END, 370, { dx: 0.45, dy: 1.6, k: 1.03 }), people: [], fore: C.fore([g10]) });
  // ---- plate details: the DENTIST note on the fridge ----
  regPlate('kitchen_e', (g) => { const [fx, fy] = pt('kitchen_e', 'fridge'); g.save(); g.translate(1290, 1230); g.rotate(-0.06); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(8, 10, 230, 170); g.fillStyle = '#FFE45A'; g.fillRect(0, 0, 230, 170); g.fillStyle = '#E8283A'; g.beginPath(); g.arc(115, 8, 12, 0, 7); g.fill();
    g.fillStyle = '#1A1E2A'; g.font = '900 40px "Arial Black", Arial'; g.textAlign = 'center'; g.fillText('DENTIST', 115, 78); g.font = '700 34px Arial'; g.fillText('MON 3PM', 115, 128); g.restore(); });
  for (const a of ANG) if (a !== 'kitchen_e') regPlate(a, () => {});
  X.caps({ em: ['toothache', 'died', 'dentist', 'pills', 'baseball', 'infection', 'jaw', 'neck', 'fever', 'swallow', 'ER', 'bloodstream', 'drain', 'lollipop'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(2, 'pills') - 0.05, 'tick', -12); X.sf(w(3, 'baseball') - 0.05, 'pop', -12); X.sf(w(7, 'bloodstream') - 0.05, 'thump', -11); X.sf(w(9, 'lollipop') + 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c9, 'ward']] });
}
const ss2 = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
