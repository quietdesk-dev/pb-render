// kit/wide/v3l208.js (s208 "What If You Fell Asleep on Your Phone", night builder B2, 2026-12-17, REAL-people look). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s208-SHOTLIST.md
// Journey: asleep on the phone -> the ER (vague result) -> 1 a.m. scrolling (board) -> charging, slides under the pillow -> the heat trapped (board) -> 3 a.m. the house
// -> the battery swells (board) -> smoke by his face -> the pillow leaks smoke (board) -> the room fills -> he sleeps on -> the roommate's alarm -> the door -> outside coughing
// -> the ambulance -> wakes in the hospital -> the gag: checks his phone. Places: bed_teen (+bed_door), er2, street, bed_adult + boards. No fire on a person, no gore.
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, clockFace, clockHands, INK, standOn } from '../lib/short.js';
import '../lib/real.js';
import * as B8 from '../lib/boards208.js';
const ANG = ['bed_teen_b', 'er2_a_night', 'street_c_night', 'bed_door', 'bed_adult_a_dark', 'street_w_night', 'er2_c', 'er2_b'];
const X = await S0('s208-asleep-on-phone', ANG);
const { sin, cos, max, min, PI } = Math;
const WHO = 'guyA', MATE = 'guyB', SKIN = '#5E3B27';
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---- cuts on words ----
  const tA = w(1, 'and') - 0.02, tWhy = w(1, "here's"), tL2 = L0(2), tOut = w(2, 'out'), tPh = min(tL2 + 2.49, w(2, 'phone') - 0.1), tSl = w(3, 'slides'), tPil = tPh + 2.48;   // view_pace r2: the bed_teen_b view @6.2 held one framing 2.1 s -> keep the whole view <= 2.5 s
  const tL4 = L0(4), tBat = w(4, 'the') - 0.02, tSm = w(5, 'starts') - 0.02, tRight = w(5, 'right') - 0.02, tBlack = w(6, 'black') - 0.06, tAnd6 = w(6, 'and') - 0.03;
  const tAl = w(7, 'the') - 0.06, tKick = w(7, 'and') - 0.03, tKicks = w(7, 'kicks'), tL8 = L0(8), tAmb = w(8, 'and') - 0.03, tL9 = L0(9), tWoke = w(9, 'woke'), tHosp = w(9, 'hospital'), tGag = tL9 + 2.48;   // view_pace r2: er2_c 2.6 s -> <= 2.5 s (the gag lands 0.16 s before 'Checked')
  // ---------- 1. frame 0: asleep, face on the pillow, the phone glowing under his cheek, the cable (bed_teen_b, the lamp on) ----------
  const BL = 'bed_teen_b', pm = X.place(BL, 'lieHead', WHO, 'sleepHead', {}, 0.25, 1), zL = X.headZ(pm, 420), clipL = pm.hy + pm.r * 0.95;
  const sPh = 1.5 * pm.r / 236, phX = pm.hx + 0.75 * pm.r, phY = pm.hy + 0.82 * pm.r;
  const sleeper = (t0, ex) => ({ ...X.who('me', pm, [[t0 - 3, 'sleepHead', { at: 0, ...(ex || {}) }]], { clipBelow: clipL }), front: true });
  const underCheek = (scr) => (g, tl, v, t) => { B8.cable208(g, phX + 0.2 * pm.r, phY + 0.1 * pm.r, phX + 5 * pm.r, phY + 1.2 * pm.r, sPh * 2, 40); B8.phone208(g, phX, phY, sPh, t, { rot: 1.35, flat: 0.55, screen: scr(t) }); };
  // frame 0 moves: the phone under his cheek keeps buzzing (notifications), light rings pulse out from it
  const buzzRings = (g, tl, v, t) => { g.save(); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; g.strokeStyle = `rgba(150,200,255,${0.85 * (1 - q)})`; g.lineWidth = 0.12 * pm.r; g.beginPath(); g.arc(phX, phY, (0.5 + 2.2 * q) * pm.r, -1.2, 1.4); g.stroke(); } g.restore(); glow(g, phX, phY, 2.6 * pm.r, 'rgba(140,170,255,0.8)', 0.45 + 0.35 * sin(t * 18)); };
  X.shot(BL, 0, tA, { label: '1 asleep on his phone', cam: X.KC(0, [[0, pm.hx + 0.7 * pm.r, pm.hy + 0.75 * pm.r, zL * 0.97], [tA, pm.hx + 0.6 * pm.r, pm.hy + 0.7 * pm.r, zL * 1.06]]),
    people: [sleeper(0)], fore: [layer(BL, 'blanket'), buzzRings, underCheek((t) => 0.75 + 0.25 * sin(t * 18))] });
  X.key(0, tA, 'phone', () => [phX - 1.1 * pm.r, phY - 0.6 * pm.r, phX + 1.1 * pm.r, phY + 0.6 * pm.r]);
  // ---------- 2. "and almost died. Here's why.": the ER at night, him pale in the bed, the monitor racing; push in ----------
  const E = 'er2_a_night', pe = X.place(E, 'head', WHO, 'bedHead', { exAt: [[0, 'asleep']] }, 0.25, 1), zE = X.headZ(pe, 380), mon = pt(E, 'monitor');
  X.whip(tA, { zoom: 0.14 });
  X.shot(E, tA, tL2, { label: '2 almost died (ER), here is why', so: { race: 1 }, cam: X.KC(tA, [[tA, pe.hx - 1.0 * pe.r, pe.hy - 0.1 * pe.r, X.headZ(pe, 360)], [tWhy - 0.2, pe.hx - 1.0 * pe.r, pe.hy - 0.3 * pe.r, X.headZ(pe, 350)], [tL2, pe.hx - 0.3 * pe.r, pe.hy, X.headZ(pe, 450)]]),
    people: [{ ...X.who('me', pe, [[tA - 2, 'bedHead', { exAt: [[0, 'asleep']] }]], { clipBelow: pe.hy + pe.r * 0.95 }), front: true }], fore: [layer(E, 'blanket'), layer(E, 'rails')] });
  // ---------- 3. [board] 1 a.m.: the phone over his face, the feed slows, the thumb slips, the phone tips ----------
  X.whip(tL2, { dx: -150 });
  X.board(B8.feedBoard, tL2, tPh, { label: '3 board: 1 a.m., he passes out scrolling', bg: '#2E3A8A', o: { dropAt: tOut - tL2 + 0.25, skin: SKIN }, cam: X.KC(tL2, [[tL2, 540, 960, 1.0], [tPh, 540, 1000, 1.08]], false) });
  // ---------- 4. phone charging (wide: the phone on the mattress by his face, the cable), then it slides under the pillow (push) ----------
  const zW4 = X.headZ(pm, 300), slide = (t) => ss((t - tSl) / 0.6), mX = pm.hx + 1.6 * pm.r, mY = pm.hy + 1.1 * pm.r;
  X.whip(tPh, { zoom: -0.12 });
  X.shot(BL, tPh, tPil, { label: '4 phone charging, it slides under the pillow', cam: X.KC(tPh, [[tPh, pm.hx + 1.4 * pm.r, pm.hy + 1.0 * pm.r, zW4], [tSl - 0.15, pm.hx + 1.35 * pm.r, pm.hy + 0.95 * pm.r, zW4 * 1.04], [tSl + 0.45, pm.hx + 0.9 * pm.r, pm.hy + 0.8 * pm.r, zL * 1.12], [tPil, pm.hx + 0.85 * pm.r, pm.hy + 0.8 * pm.r, zL * 1.16]]),
    people: [sleeper(tPh)], fore: [layer(BL, 'blanket'), (g, tl, v, t) => { const k = slide(t), x = lerp(mX, phX, k), y = lerp(mY, phY, k); B8.cable208(g, x + 0.2 * pm.r, y + 0.1 * pm.r, x + 5 * pm.r, y + 1.4 * pm.r, sPh * 2, 40);
      B8.phone208(g, x, y, sPh * (1 - 0.15 * k), t, { rot: 1.35, flat: lerp(0.7, 0.45, k), screen: 1 - 0.6 * k }); if (t < tSl + 0.6) { g.save(); g.globalAlpha = 1 - k; g.fillStyle = '#3CF06A'; g.font = `900 ${0.7 * pm.r}px Arial`; g.textAlign = 'center'; g.fillText('⚡', x, y - 0.75 * pm.r); g.restore(); } }] });
  X.key(tPh, tSl, 'phone', () => [mX - 1.1 * pm.r, mY - 0.6 * pm.r, mX + 1.1 * pm.r, mY + 0.6 * pm.r]);
  // ---------- 5. [board] the pillow cut open: the heat trapped (push into the pillow edge = a portal) ----------
  X.portal({ t0: tPil - 0.3, t1: tPil, at: (t) => X.scr(t, [phX, phY]), fn: (t) => X.pic(B8.pillowBoard, t - (tPil - 0.3), { mode: 'heat', skin: SKIN }) });
  X.board(B8.pillowBoard, tPil, tL4, { tl0: tPil - 0.3, label: '5 board: the heat cannot escape', bg: '#1E2A6A', o: { mode: 'heat', skin: SKIN }, cam: X.KC(tPil, [[tPil, 540, 1000, 1.0], [tL4, 540, 1040, 1.1]], false) });
  // ---------- 6. 3 a.m.: his house at night, his window glowing orange ----------
  const H = 'street_c_night', win = [1250, 930];   // the right window of the house front (plate px)
  X.whip(tL4, { dx: 150 });
  X.shot(H, tL4, tBat, { label: '6 three a.m., the house', so: { winGlow: 1 }, cam: X.KC(tL4, [[tL4, 810, 1250, 0.72], [tBat, 840, 1210, 0.8]]) });
  X.key(tL4, tBat, 'window', () => [win[0] - 160, win[1] - 130, win[0] + 160, win[1] + 130]);
  // ---------- 7. [board] inside the phone: the battery swells ----------
  X.whip(tBat, { zoom: 0.18 });
  X.board(B8.batteryBoard, tBat, tSm, { label: '7 board: the battery swells', bg: '#3A1466', cam: X.KC(tBat, [[tBat, 540, 960, 1.0], [tSm, 540, 1000, 1.1]], false) });
  // ---------- 8. smoke curls out from under the pillow by his face ----------
  const smokeAt = (k0, n = 7) => (g, tl, v, t) => { glow(g, phX, phY, 2.4 * pm.r, 'rgba(255,110,50,0.8)', 0.55); B8.smoke208(g, phX + 0.3 * pm.r, phY - 0.1 * pm.r, pm.r / 110, t, k0(t), { n, rise: 260, lit: '#C0705A' }); };
  X.whip(tSm, { zoom: -0.14 });
  X.shot(BL, tSm, tRight, { label: '8 it starts to smoke', cam: X.KC(tSm, [[tSm, pm.hx + 0.8 * pm.r, pm.hy + 0.6 * pm.r, zL * 1.0], [tRight, pm.hx + 0.85 * pm.r, pm.hy + 0.55 * pm.r, zL * 1.08]]),
    people: [sleeper(tSm)], fore: [layer(BL, 'blanket'), smokeAt((t) => ss((t - tSm) / 0.4))] });
  // ---------- 9. [board] right under his pillow: smoke + sparks leak out ----------
  X.whip(tRight, { zoom: 0.16 });
  X.board(B8.pillowBoard, tRight, tBlack, { label: '9 board: smoke under his pillow', bg: '#1E2A6A', o: { mode: 'smoke', skin: SKIN }, cam: X.KC(tRight, [[tRight, 540, 980, 1.04], [tBlack, 540, 900, 0.96]], false) });
  // ---------- 10. black smoke fills the room (from behind the headboard down to the door) ----------
  const D = 'bed_door', door = pt(D, 'door'), ftD = pt(D, 'footTop')[1];
  const roomSmoke = (t0) => (g, tl, v, t) => { const k = ss((t - t0) / 1.2); for (let i = 0; i < 4; i++) B8.smoke208(g, 200 + i * 380, 700 + 120 * (i % 2), 2.6, t + i, 0.6 + 0.4 * k, { n: 8, rise: 200, spread: 1.6, lit: '#A0607A' }); };
  X.whip(tBlack, { zoom: -0.16 });
  X.shot(D, tBlack, tAnd6, { label: '10 black smoke fills the room', so: { dim: tBlack }, cam: X.KC(tBlack, [[tBlack, 800, 1350, 1.0], [tAnd6, 820, 1300, 1.08]]), fore: [layer(D, 'foot'), roomSmoke(tBlack)] });
  // ---------- 11. he doesn't wake up: close on his face in the smoke ----------
  X.whip(tAnd6, { zoom: 0.14 });
  X.shot(BL, tAnd6, tAl, { label: '11 he does not wake up', so: { smoky: 1 }, cam: X.KC(tAnd6, [[tAnd6, pm.hx + 0.3 * pm.r, pm.hy + 0.45 * pm.r, X.headZ(pm, 440)], [tAl, pm.hx + 0.25 * pm.r, pm.hy + 0.4 * pm.r, X.headZ(pm, 470)]]),
    people: [sleeper(tAnd6)], fore: [layer(BL, 'blanket'), smokeAt(() => 1, 9)] });
  // ---------- 12. the smoke alarm goes off: the roommate's room, red strobe, he jolts up (HARD cut) ----------
  const A = 'bed_adult_a_dark', seatA = X.proj(A, [-0.3, 0.54, -1.08]), RO = { seated: 1, ex: 'shocked' }, pr = X.place(A, seatA, MATE, 'recoil', { ...RO, at: 0.15 }, 0.25, 1, { by: 'hip' }), zA = X.headZ(pr, 400), chA = pt(A, 'chestTop'), alA = [pr.hx + 1.3 * pr.r, pr.hy - 3.2 * pr.r, 1000 * pr.r / 260];
  X.shot(A, tAl, tKick, { label: '12 the smoke alarm, the roommate jolts', so: { strobe: tAl }, cam: X.KC(tAl, [[tAl, pr.hx + 0.2 * pr.r, pr.hy - 0.2 * pr.r, X.headZ(pr, 380)], [tKick, pr.hx + 0.2 * pr.r, pr.hy - 0.1 * pr.r, X.headZ(pr, 410)]]),
    people: [X.who('mate', pr, [[tAl - 0.15, 'recoil', { ...RO, at: 0.15 }]], { clipBelow: chA[1] })], fore: [layer(A, 'mid')] });
  X.key(tAl, tKick, 'alarm', () => [alA[0] - 110 * alA[2] / 1000, alA[1] - 40 * alA[2] / 1000, alA[0] + 110 * alA[2] / 1000, alA[1] + 40 * alA[2] / 1000]);
  // ---------- 13. the roommate kicks the door open: the door bursts, light floods in through the smoke ----------
  const rm = X.place(D, 'dadHead', MATE, 'calmWatch', { ex: 'scared' }, 0.25, -1), zD = X.headZ(rm, 320), bang = tKicks + 0.1;
  X.whip(tKick, { dx: 150 });
  X.shot(D, tKick, tL8, { label: '13 the roommate kicks the door open', so: { dim: tBlack - 2, burst: bang }, cam: X.KC(tKick, [[tKick, rm.hx - 0.4 * rm.r, rm.hy - 120 / X.headZ(rm, 440), X.headZ(rm, 440)], [bang, rm.hx - 0.4 * rm.r, rm.hy - 120 / X.headZ(rm, 450), X.headZ(rm, 450)], [tL8, rm.hx - 0.2 * rm.r, rm.hy - 110 / X.headZ(rm, 465), X.headZ(rm, 465)]]),
    people: [{ ...X.who('mate', rm, [[tKick - 1, 'calmWatch', { ex: 'scared', ph: 0.3 }]], { clipBelow: ftD }), front: true }], fore: [layer(D, 'foot'), roomSmoke(tKick - 2)] });
  X.shake(bang, 14);
  // ---------- 14. outside, coughing on the sidewalk, smoke out of the house ----------
  const ph = standOn(X, H, 'walk', WHO, 'gag', { at: 0.15 }, 1), zH = X.headZ(ph, 420);
  X.whip(tL8, { dx: -150 });
  X.shot(H, tL8, tAmb, { label: '14 they crawl out coughing', so: { winGlow: 1, houseSmoke: 1 }, cam: X.KC(tL8, [[tL8, ph.hx + 0.1 * ph.r, ph.hy - 120 / X.headZ(ph, 440), X.headZ(ph, 440)], [tAmb, ph.hx, ph.hy - 110 / X.headZ(ph, 465), X.headZ(ph, 465)]]),
    people: [X.who('me', ph, [[tL8 - 0.3, 'gag', { at: 0.45 }]])], fore: [(g, tl, v, t) => { const q = (t * 1.7) % 1; g.fillStyle = `rgba(150,140,170,${0.7 * (1 - q)})`; g.beginPath(); g.arc(ph.hx + ph.f * (0.9 + 0.8 * q) * ph.r, ph.hy + 0.3 * ph.r - 0.4 * q * ph.r, (0.18 + 0.3 * q) * ph.r, 0, 7); g.fill(); }] });
  // ---------- 15. the ambulance races down the street, lights flashing ----------
  const Wn = 'street_w_night', amb = (t) => { const k = ss((t - tAmb) / (tL9 - tAmb)); return [lerp(930, 470, k), lerp(1395, 1530, k), lerp(0.18, 0.62, k)]; };
  X.whip(tAmb, { dx: 150 });
  X.shot(Wn, tAmb, tL9, { label: '15 the ambulance takes him away', cam: X.KC(tAmb, [[tAmb, 820, 1400, 1.3], [tL9, 720, 1420, 1.15]]), fore: [layer(Wn, 'car'), (g, tl, v, t) => { const [x, y, s] = amb(t); B8.ambulance208(g, x, y, s, t, -1); }] });
  X.key(tAmb + 0.6, tL9, 'ambulance', (t) => { const [x, y, s] = amb(t ?? tL9); return [x - 330 * s, y - 380 * s, x + 330 * s, y + 40 * s]; });
  // ---------- 16. he wakes up in the hospital (day): the eyes open; push ----------
  const C = 'er2_c', pc = X.place(C, 'head', WHO, 'bedHead', { exAt: [[0, 'asleep'], [tWoke - tL9 + 0.1, 'curious']] }, 0.25, 1), zC = X.headZ(pc, 400);
  X.whip(tL9, { zoom: 0.14 });
  X.shot(C, tL9, tGag, { label: '16 he wakes up in the hospital', cam: X.KC(tL9, [[tL9, pc.hx + 0.5 * pc.r, pc.hy + 0.2 * pc.r, zC * 0.95], [tHosp - 0.3, pc.hx + 0.45 * pc.r, pc.hy + 0.15 * pc.r, zC * 1.0], [tHosp + 0.3, pc.hx + 0.2 * pc.r, pc.hy + 0.1 * pc.r, zC * 1.16], [tGag, pc.hx + 0.2 * pc.r, pc.hy + 0.1 * pc.r, zC * 1.18]]),
    people: [{ ...X.who('me', pc, [[tL9 - 2, 'bedHead', { exAt: [[0, 'asleep'], [tWoke - tL9 + 2.1, 'curious']] }]], { clipBelow: pc.hy + pc.r * 0.95 }), front: true }], fore: [layer(C, 'blanket'), layer(C, 'rails')] });
  // ---------- 17. THE GAG: checked his phone (HARD cut + lowhit): the phone comes up beside his face, the glow, a grin; the nurse stares ----------
  const Bb = 'er2_b', pb = X.place(Bb, 'head', WHO, 'bedHead', { exAt: [[0, 'grin']] }, 0.25, 1), zB = X.headZ(pb, 380);
  const upK = (t) => ss((t - tGag - 0.05) / 0.35), gx = pb.hx - 1.35 * pb.r, gy = pb.hy - 0.1 * pb.r;
  X.shot(Bb, tGag, END, { label: '17 twist: he checked his phone', cam: X.KC(tGag, [[tGag, pb.hx - 0.7 * pb.r, pb.hy + 0.2 * pb.r, X.headZ(pb, 380)], [END, pb.hx - 0.65 * pb.r, pb.hy + 0.15 * pb.r, X.headZ(pb, 410)]]),
    people: [{ ...X.who('me', pb, [[tGag - 1, 'bedHead', { exAt: [[0, 'grin']] }]], { clipBelow: pb.hy + pb.r * 0.95 }), front: true }],
    fore: [layer(Bb, 'mid'), (g, tl, v, t) => { const k = upK(t), y = gy + (1 - k) * 2.2 * pb.r, s = 1.3 * pb.r / 236;
      g.save(); g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(gx - 0.15 * pb.r, y + 0.55 * pb.r, 0.32 * pb.r, 0.42 * pb.r, 0.2, 0, 7); g.fill(); g.stroke(); g.restore();
      B8.phone208(g, gx, y, s, t * 2, { rot: -0.25 }); }] });
  X.key(tGag + 0.4, END, 'phone', () => [gx - 0.7 * pb.r, gy - 1.1 * pb.r, gx + 0.7 * pb.r, gy + 1.1 * pb.r]);
  // ---------- plates: the live details ----------
  regPlate(BL, (g, tl, v, so, t) => { contact(g, pm.hx + 10, pm.hy + 0.8 * pm.r, 1.6 * pm.r, 0.5 * pm.r, 0.7); glow(g, pm.hx + 3 * pm.r, pm.hy - 2.2 * pm.r, 6 * pm.r, 'rgba(255,214,140,0.6)', so.smoky ? 0.35 : 0.6);
    if (so.smoky) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(150,110,170,0.55)'; g.fillRect(-2000, -2000, 6000, 6000); g.restore(); } });
  regPlate(E, (g, tl, v, so, t) => { const s = 1.6; g.save(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mon[0] - 110 * s + i * 5.5 * s, ph2 = (i / 40 * 3 - t * 3.5) % 1, y = mon[1] + (Math.abs(((ph2 + 1) % 1) - 0.5) < 0.05 ? -50 * s : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    glow(g, mon[0], mon[1], 260, 'rgba(80,255,140,0.8)', 0.6); if ((t * 3.5) % 1 < 0.3) glow(g, mon[0] + 120, mon[1] - 90, 120, 'rgba(255,60,60,0.95)', 0.9); });
  regPlate(H, (g, tl, v, so, t) => { if (so.winGlow) glow(g, win[0], win[1], 300, 'rgba(255,120,50,0.95)', 0.55 + 0.25 * sin(t * 9) * sin(t * 4.3)); if (so.houseSmoke) B8.smoke208(g, win[0], win[1] - 80, 1.6, t, 1, { n: 7, rise: 500, lit: '#C0705A' });
    glow(g, 200, 260, 260, 'rgba(255,250,220,0.9)', 0.7); g.fillStyle = '#FFF6D8'; g.beginPath(); g.arc(200, 260, 70, 0, 7); g.fill(); });
  regPlate(D, (g, tl, v, so, t) => { if (so.dim != null) { const k = ss((t - so.dim) / 1.2); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(120,90,150,${0.6 * k})`; g.fillRect(-2000, -2000, 6000, 6000); g.restore(); }
    if (so.burst != null && t >= so.burst) { const k = ss((t - so.burst) / 0.25); glow(g, door[0], door[1], 900 * k, 'rgba(255,236,170,0.95)', 0.9); g.save(); g.fillStyle = '#6A4A8A'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(door[0] - 170, door[1] - 330); g.lineTo(door[0] - 170 - 120 * k, door[1] - 360); g.lineTo(door[0] - 170 - 120 * k, door[1] + 360); g.lineTo(door[0] - 170, door[1] + 330); g.closePath(); g.fill(); g.stroke(); g.restore(); } });
  const seatMark = (p, act, o) => { const Hh = X.jointAt(p, act, 0, o, 'H'); return () => { if (globalThis.SEATS) globalThis.SEATS.push([Hh[0] - 0.8 * p.r, Hh[0] + 0.8 * p.r, Hh[1]]); }; }, smA = seatMark(pr, 'recoil', { ...RO, at: 0.15 });
  regPlate(A, (g, tl, v, so, t) => { smA(); const l = pt(A, 'lamp'); glow(g, l[0], l[1], 280, 'rgba(255,190,110,0.6)', 0.6); if (so.strobe != null) B8.alarm208(g, alA[0], alA[1], alA[2] / 1000, t, true); if (so.strobe != null && (t - so.strobe) % 0.66 < 0.33) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(160,20,20,0.35)'; g.fillRect(-2000, -2000, 6000, 6000); g.restore(); } });
  regPlate(Wn); regPlate(C, (g, tl, v, so, t) => glow(g, pc.hx - 3 * pc.r, pc.hy - 4 * pc.r, 8 * pc.r, 'rgba(255,236,190,0.5)', 0.5)); regPlate(Bb);
  // the colour grade (color_check render 1: S 0.45, colourfulness 64 < 65): the s203 saturate(1.2) over the film picture, before the captions (logged in the build log)
  X.over.push((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'saturate(1.2)'; g.drawImage(g.canvas, 0, 0); g.restore(); });
  // ---------- captions + sound ----------
  X.caps({ em: ['asleep', 'died', "here's", 'one', 'charging', 'pillow', 'heat', 'three', 'swell', 'smoke', 'black', "doesn't", 'alarm', 'kicks', 'coughing', 'ambulance', 'hospital', 'checked'], yAt: () => 1400 });
  X.sf(0.05, 'beep', -24); X.sf(tA - 0.1, 'whoosh', -12); X.sf(tA + 0.1, 'heartbeat', -14); X.sf(tA + 0.5, 'beep', -18); X.sf(tWhy, 'rewind', -14); X.sf(tL2 - 0.1, 'whoosh', -12);
  X.sf(tPh - 0.1, 'whoosh', -12); X.sf(tSl + 0.1, 'thump', -20); X.sf(tPil - 0.3, 'whoosh', -12); X.sf(tPil + 0.2, 'sizzle', -20); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.2, 'tick', -18);
  X.sf(tBat - 0.1, 'whoosh', -11); X.sf(tBat + 0.4, 'sizzle', -16); X.sf(tBat + 1.0, 'pop', -16); X.sf(tSm - 0.1, 'whoosh', -12); X.sf(tRight - 0.1, 'whoosh', -12); X.sf(tRight + 0.2, 'sizzle', -14);
  X.sf(tBlack - 0.1, 'whoosh', -12); X.sf(tAnd6 - 0.1, 'whoosh', -12); X.sf(tAnd6 + 0.3, 'heartbeat', -14); X.sf(tAl, 'alarm', -12); X.sf(tKick - 0.1, 'whoosh', -12); X.sf(bang, 'thump', -6);
  X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tAmb - 0.1, 'whoosh', -12); X.sf(tAmb + 0.1, 'alarm', -16); X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tL9 + 0.3, 'beep', -20); X.sf(tGag, 'lowhit', -8); X.sf(tGag + 0.4, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tGag, gainRel: -18 }, beds: [[0, tL4, 'room']] });
}
