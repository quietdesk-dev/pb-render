// kit/wide/v3l202.js (s202 "What If You Started Choking Home Alone", HYBRID D library build, builder 5, 2026-11-26). Shot list: READY-NEXT\s202-SHOTLIST.md (v2 rows).
// Journey: dinner at the table -> the call -> up at the key chair -> the slams -> the steak flies -> the count -> the pelican. Continuity: evening, the light drops to cold blue as he fades.
// Boss ruling (11-26): big-head rig, so a standing person never shows his feet in a medium: he stands BEHIND the key chair's SOLID back (kitchen_f / _g), the chair layer
// is drawn over him below the rail line; seated = behind the table (mid layer); the steak splat = kitchen_d with no person.
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, clockFace, clockHands, PL, PW, PH } from '../lib/short.js';
import { chairRail } from '../lib/acts.js';
import * as B2 from '../lib/boards202.js';
const ANG = ['kitchen_b', 'kitchen_w', 'kitchen_w_night', 'kitchen_e', 'kitchen_f', 'kitchen_g', 'kitchen_g_night', 'kitchen_d'];
const X = await S0('s202-choking-alone', ANG);
const { sin, cos, max, min, PI, exp, abs } = Math;
const SEATY = 1.21, WHO = 'chokeGuy', SHIRT = '#F2C230';
const railMan = (ang, act, o) => { const R = chairRail(), [rx, ry] = pt(ang, 'chairBack'), pp = X.proj(ang, [-1.32, 0.95, -0.5])[2], p = X.place(ang, [rx, ry, pp], WHO, act, o, 0.25, 1);
  const dx = rx - (p.x + R[0] * p.sc * p.f), dy = ry - (p.y + R[1] * p.sc); p.x += dx; p.y += dy; p.hx += dx; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; };
const chairFore = (ang) => (g, tl, v, t) => { const a = pt(ang, 'chairRailA'), b = pt(ang, 'chairRailB'), k = (b[1] - a[1]) / (b[0] - a[0]), y = (x) => a[1] + k * (x - a[0]) - 6;
  g.save(); g.beginPath(); g.moveTo(-1e4, y(-1e4)); g.lineTo(1e4, y(1e4)); g.lineTo(1e4, 1e5); g.lineTo(-1e4, 1e5); g.closePath(); g.clip(); layer(ang, 'chair')(g, tl, v, t); g.restore(); };
const slamD = (slams, u) => { let d = 0; for (const s of slams) { const q = u - s; if (q >= 0 && q < 0.6) d = max(d, q < 0.1 ? ss(q / 0.1) : exp(-(q - 0.1) * 6)); } return d; };
export default function spec() {
  const { w, L0, L1 } = X, END = X.dur;
  const tHome = w(1, 'home'), tAnd = w(1, 'and'), tWhy = w(1, "here's"), tCough = L0(2), tBut2 = w(2, 'but'), tCall = L0(3), tBut3 = w(3, 'but'), tAmb = L0(4), tBrain = w(4, 'brain');
  const tBlue = L0(5), tPass = w(5, 'and'), tSlam = L0(6), tSlams = w(6, 'slams'), tOnto = w(6, 'onto'), tBack = w(6, 'back'), tOnce = L0(7), tTwice = w(7, 'twice'), tThird = L0(8), tThirdW = w(8, 'slam'), tFlies = w(8, 'flies'), tAcross = w(8, 'across');
  const tKills = L0(9), tThis = w(9, 'this');
  // ---------- the people ----------
  const sB = X.place('kitchen_b', [0, SEATY, -1.18], WHO, 'choke', { seated: 1 }, 0.25, 1), zB = X.headZ(sB, 400), tbB = X.proj('kitchen_b', [0, 0.78, -1.03])[1];
  const sW = X.place('kitchen_w', [0, SEATY, -1.18], WHO, 'choke', { seated: 1 }, 0.25, 1), tbW = X.proj('kitchen_w', [0, 0.78, -1.03])[1];
  const sWN = X.place('kitchen_w_night', [0, SEATY, -1.18], WHO, 'choke', { seated: 1 }, 0.25, 1);
  const mF = railMan('kitchen_f', 'chairSlam', {}), mG = railMan('kitchen_g', 'chairSlam', {}), mGN = railMan('kitchen_g_night', 'chairSlam', {});
  const zF = X.headZ(mF, 330), zG = X.headZ(mG, 330), cbF = pt('kitchen_f', 'chairPanelBot')[1], cbG = pt('kitchen_g', 'chairPanelBot')[1];
  const plateFore = (ang) => (g) => { const [x, y, pp] = X.proj(ang, [0, 0.79, -0.84]), s = pp / 1000; contact(g, x, y + 8 * s, 150 * s, 30 * s, 0.4); g.fillStyle = '#F7F4EC'; g.beginPath(); g.ellipse(x, y, 150 * s, 52 * s, 0, 0, 7); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = '#120e18'; g.stroke();
    g.fillStyle = '#E6E0D2'; g.beginPath(); g.ellipse(x, y, 110 * s, 36 * s, 0, 0, 7); g.fill(); B2.steak(g, x - 20 * s, y - 10 * s, 0.9 * s, 0.1, { squash: 0.55 }); g.strokeStyle = '#C9CED6'; g.lineWidth = 8 * s; g.beginPath(); g.moveTo(x + 120 * s, y - 20 * s); g.lineTo(x + 190 * s, y + 10 * s); g.stroke(); };
  const seatedWho = (p, t0, o, clip) => X.who('me', p, [[t0, 'choke', { seated: 1, ...o }]], { clipBelow: clip });
  // 1. frame 0: at the table, BOTH hands already at his throat, the steak plate in front; creep in
  X.shot('kitchen_b', 0, tHome, { label: '1 he choked on steak', cam: X.KC(0, [[0, sB.hx + 20, sB.hy + 1.9 * sB.r, zB * 0.92], [tHome, sB.hx + 10, sB.hy + 1.6 * sB.r, zB * 1.02]]),
    people: [seatedWho(sB, -1, { at: 0, cough: [0.9, 1.7] }, tbB)], fore: [layer('kitchen_b', 'mid'), plateFore('kitchen_b')] });
  // 2. the whole empty kitchen (wide < 1 s): home alone
  X.whip(tHome, { dx: 140 });
  X.shot('kitchen_w', tHome, tAnd, { label: '2 home alone (wide)', cam: X.KC(tHome, [[tHome, sW.hx - 40, sW.hy + 200, 1.0], [tAnd, sW.hx - 30, sW.hy + 180, 1.06]]), people: [seatedWho(sW, tHome - 2, { at: 0 }, tbW)], fore: [layer('kitchen_w', 'mid')] });
  // 3. the light drops (night plate) + a fast push to him: almost died
  const zWN = X.headZ(sWN, 260);
  X.shot('kitchen_w_night', tAnd, tWhy, { label: '3 almost died: light drop + push', so: { red: tAnd }, cam: X.KC(tAnd, [[tAnd, sWN.hx - 30, sWN.hy + 180, 1.06], [tAnd + 0.7, sWN.hx, sWN.hy + 1.4 * sWN.r, zWN], [tWhy, sWN.hx, sWN.hy + 1.3 * sWN.r, zWN * 1.05]]),
    people: [X.who('me', sWN, [[tAnd - 2, 'fadeOut', { seated: 1, at: 2.2 }]], { clipBelow: X.proj('kitchen_w_night', [0, 0.78, -1.03])[1] })], fore: [layer('kitchen_w_night', 'mid')] });
  // 4. Here's why: the fridge + clock, push onto the clock, the hands spin BACK
  const ck = X.proj('kitchen_e', [1.0, 2.28, -2.6]);
  X.whip(tWhy, { dx: -140 });
  X.shot('kitchen_e', tWhy, tCough, { label: '4 here is why: the clock spins back', so: { spin: tWhy }, cam: X.KC(tWhy, [[tWhy, ck[0] - 220, ck[1] + 520, 1.0], [tCough, ck[0], ck[1] + 120, 1.9]]) });
  // 5. he tries to cough (the table again, closer)
  X.whip(tCough, { zoom: 0.14 });
  X.shot('kitchen_b', tCough, tBut2, { label: '5 he tries to cough', cam: X.KC(tCough, [[tCough, sB.hx + 10, sB.hy + 1.3 * sB.r, zB * 1.12], [tBut2, sB.hx, sB.hy + 1.0 * sB.r, zB * 1.22]]),
    people: [seatedWho(sB, tCough - 1, { at: 0, cough: [1.2, 1.75] }, tbB)], fore: [layer('kitchen_b', 'mid'), plateFore('kitchen_b')] });
  // 6. [cutaway] the neck X-ray: the steak plugs the windpipe, air bounces both ways
  const neck = (t) => { const J = X.jointAt(sB, 'choke', t - (tCough - 1), { seated: 1, at: 0 }, 'Hd'); return [J[0] + 0.1 * sB.r, J[1] + 1.1 * sB.r]; };
  X.portal({ t0: tBut2 - 0.3, t1: tBut2 + 0.05, at: (t) => X.scr(t, neck(t)), fn: (t) => X.pic(B2.chokeBoard, t - (tBut2 - 0.3), { shirt: SHIRT }) });
  X.board(B2.chokeBoard, tBut2 + 0.05, tCall, { tl0: tBut2 - 0.3, o: { shirt: SHIRT }, label: '6 board: no air in or out', bg: '#0A1E34', push: 1.08 });
  // 7. he calls 911 (portal out to the table): the phone at his ear, the other hand at his throat
  const PH0 = tCall - 1, PHO = { seated: 1, at: 0, phone: 1 };
  X.portal({ t0: tCall, t1: tCall + 0.35, open: false, at: (t) => X.scr(t, neck(t)), fn: (t) => X.pic(B2.chokeBoard, t - (tBut2 - 0.3), { shirt: SHIRT }) });
  const phoneAt = (t) => X.jointAt(sB, 'choke', t - PH0, PHO, 'CB');
  const phoneFore = (g, tl, v, t) => { const h = phoneAt(t), r = sB.r; g.save(); g.translate(h[0], h[1]); g.rotate(-0.25); g.fillStyle = '#0E0E10'; g.beginPath(); g.roundRect(-0.22 * r, -0.55 * r, 0.44 * r, 0.9 * r, 0.08 * r); g.fill(); g.fillStyle = '#3A6AFF'; g.beginPath(); g.roundRect(-0.17 * r, -0.48 * r, 0.34 * r, 0.74 * r, 0.05 * r); g.fill(); glow(g, 0, 0, 0.8 * r, 'rgba(120,170,255,0.8)', 0.5); g.restore(); };
  X.shot('kitchen_b', tCall, tBut3, { label: '7 he calls 911', cam: X.KC(tCall, [[tCall, sB.hx + 0.3 * sB.r, sB.hy + 1.2 * sB.r, zB * 1.0], [tBut3 - 0.25, sB.hx + 0.4 * sB.r, sB.hy + 0.8 * sB.r, zB * 1.12], [tBut3, phoneAt(tBut3)[0], phoneAt(tBut3)[1], zB * 2.2]]),
    people: [X.who('me', sB, [[PH0, 'choke', PHO]], { clipBelow: tbB })], fore: [layer('kitchen_b', 'mid'), plateFore('kitchen_b'), phoneFore] });
  // 8. [cutaway] frame in frame: the call screen (the operator talks, his mic is flat)
  X.portal({ t0: tBut3 - 0.2, t1: tBut3 + 0.1, at: (t) => X.scr(t, phoneAt(t)), fn: (t) => X.pic(B2.phoneBoard, t - tBut3) });
  X.board(B2.phoneBoard, tBut3 + 0.1, L1(3), { tl0: tBut3, label: '8 board: the call: he cannot speak', bg: '#B8641E', push: 1.06 });
  // 9. the race: the ambulance leaves the station, 6 MIN
  // 8b. back at the table, wider: the phone hand drops, he waits for help (people between the two boards)
  const tAbout = w(4, 'about'), T8 = L1(3) - 0.3;
  X.whip(L1(3), { dx: -140 });
  X.shot('kitchen_b', L1(3), tAbout, { label: '8b he waits for the ambulance', cam: X.KC(L1(3), [[L1(3), sB.hx + 30, sB.hy + 2.2 * sB.r, zB * 0.8], [tAbout, sB.hx + 20, sB.hy + 2.0 * sB.r, zB * 0.86]]),
    people: [X.who('me', sB, [[T8, 'fadeOut', { seated: 1, at: 0.1 }]], { clipBelow: tbB })], fore: [layer('kitchen_b', 'mid'), plateFore('kitchen_b')] });
  X.whip(tAbout, { dx: 150 });
  X.board(B2.raceBoard, tAbout, tBrain, { tl0: tAbout - 0.6, label: '9 the ambulance: six minutes', bg: '#2A1E4E', cam: X.KC(tAbout, [[tAbout, 540, 860, 1.0], [tBrain, 560, 820, 1.1]], false) });
  // 10. brain damage in four: he staggers up behind the key chair, the two timers race (HUD)
  X.whip(tBrain, { dx: -150 });
  const T10 = tBrain - 0.6, O10 = { at: 0.2, cough: [1.3] }, t10m = (tBrain + tBlue) / 2;
  X.shot('kitchen_g', tBrain, tBlue, { label: '10 brain damage in four (the timers)', cam: X.KC(tBrain, [[tBrain, mG.hx + 0.6 * mG.r, mG.hy + 1.1 * mG.r, zG * 0.88], [t10m, mG.hx + 0.5 * mG.r, mG.hy + 1.0 * mG.r, zG * 0.95], [t10m + 0.4, mG.hx + 0.3 * mG.r, mG.hy + 0.8 * mG.r, zG * 1.12], [tBlue, mG.hx + 0.3 * mG.r, mG.hy + 0.7 * mG.r, zG * 1.16]]),
    people: [X.who('me', mG, [[T10, 'choke', O10]], { clipBelow: cbG })], fore: [chairFore('kitchen_g')] });
  X.over.push((g, t) => { if (t >= tBrain && t < tBlue) B2.timers(g, t - tBrain, { burnAt: 0.9 }); });
  // 11-12. his face turns blue (the cold night light), he starts to pass out (push to his face, the vignette closes)
  X.whip(tBlue, { zoom: 0.12 });
  const F11 = tBlue - 0.4;
  X.shot('kitchen_g_night', tBlue, tSlam, { label: '11 face turns blue, 12 passes out', so: { blue: tBlue }, cam: X.KC(tBlue, [[tBlue, mGN.hx + 0.3 * mGN.r, mGN.hy + 1.5 * mGN.r, zG * 1.05], [tPass - 0.1, mGN.hx + 0.2 * mGN.r, mGN.hy + 1.3 * mGN.r, zG * 1.15], [tPass + 0.5, mGN.hx + 0.1 * mGN.r, mGN.hy + 0.9 * mGN.r, zG * 1.3], [tSlam, mGN.hx, mGN.hy + 0.9 * mGN.r, zG * 1.36]]),
    people: [X.who('me', mGN, [[F11, 'fadeOut', { at: tPass - F11 }]], { clipBelow: pt('kitchen_g_night', 'chairPanelBot')[1] })], fore: [chairFore('kitchen_g_night')] });
  X.over.push((g, t) => { if (t < tBlue || t >= tSlam) return; const k = ss((t - tBlue) / 0.5), v = ss((t - tPass) / (tSlam - tPass)); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(110,150,255,${0.45 * k})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    const r = g.createRadialGradient(540, 820, lerp(900, 360, v), 540, 820, lerp(1400, 900, v)); r.addColorStop(0, 'rgba(0,0,10,0)'); r.addColorStop(1, `rgba(0,0,10,${0.85 * v})`); g.fillStyle = r; g.fillRect(0, 0, 1080, 1920); });
  // 13. SLAM (hard cut on the punch, back to the warm light): he throws his stomach onto the chair back
  const S13 = tSlam - 0.5, SL13 = [tSlams - S13 + 0.05, tBack - S13 + 0.05], O13 = { slams: SL13 };
  X.shot('kitchen_f', tSlam, tOnto, { label: '13 he slams his stomach', cam: X.KC(tSlam, [[tSlam, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 0.9 * mF.r, zF * 0.9], [tOnto, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 1.0 * mF.r, zF * 0.98]]),
    people: [X.who('me', mF, [[S13, 'chairSlam', O13]], { clipBelow: cbF })], fore: [chairFore('kitchen_f')] });
  // 14. [cutaway] the body X-ray over the same framing: the push squeezes the lungs, an air blast shoves the steak up
  const JF = (t, n) => X.jointAt(mF, 'chairSlam', t - S13, O13, n);
  X.shot('kitchen_f', tOnto, tOnce, { label: `14 [cutaway] how the chair helps`, cam: X.KC(tOnto, [[tOnto, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 1.0 * mF.r, zF * 0.98], [tOnce, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 1.3 * mF.r, zF * 1.15]]),
    people: [X.who('me', mF, [[S13, 'chairSlam', O13]], { clipBelow: cbF })], fore: [chairFore('kitchen_f'), (g, tl, v, t) => { const d = slamD(SL13, t - S13); B2.xraySlam(g, mF, (n) => JF(t, n), ss((t - tOnto) / 0.3), { d, steakUp: 0.5 * d }); }] });
  // 15. Once. Nothing. (the other angle)
  const S15 = tOnce - 0.5, O15 = { slams: [0.55] };
  X.whip(tOnce, { dx: 130 });
  X.shot('kitchen_g', tOnce, tTwice, { label: '15 once: nothing', cam: X.KC(tOnce, [[tOnce, mG.belly[0] + 2.3 * mG.r, mG.belly[1] - 1.0 * mG.r, zG * 0.92], [tTwice, mG.belly[0] + 2.3 * mG.r, mG.belly[1] - 1.1 * mG.r, zG * 1.0]]),
    people: [X.who('me', mG, [[S15, 'chairSlam', O15]], { clipBelow: cbG })], fore: [chairFore('kitchen_g')] });
  // 16. Twice. Nothing. (closer, kitchen_f)
  const S16 = tTwice - 0.5, O16 = { slams: [0.55] };
  X.whip(tTwice, { dx: -130 });
  X.shot('kitchen_f', tTwice, tThird, { label: '16 twice: nothing', cam: X.KC(tTwice, [[tTwice, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 1.2 * mF.r, zF * 1.15], [tThird, mF.belly[0] + 2.3 * mF.r, mF.belly[1] - 1.3 * mF.r, zF * 1.22]]),
    people: [X.who('me', mF, [[S16, 'chairSlam', O16]], { clipBelow: cbF })], fore: [chairFore('kitchen_f')] });
  // 17. the third slam: the steak SHOOTS out of his mouth, the camera follows it
  const S17 = tThird - 0.4, O17 = { slams: [tThirdW - S17] }, tOut = tThirdW + 0.12;
  const mouth = (t) => { const H = X.jointAt(mG, 'chairSlam', t - S17, O17, 'Hd'); return [H[0] + 0.85 * mG.r, H[1] + 0.3 * mG.r]; };
  const m0 = mouth(tOut), fl = (t) => { const u = max(0, t - tOut); return [m0[0] + 1300 * u, m0[1] - 700 * u + 900 * u * u]; };
  X.whip(tThird, { dx: 130 });
  X.shot('kitchen_g', tThird, tAcross, { label: '17 the third slam: the steak flies out', cam: X.KC(tThird, [[tThird, mG.belly[0] + 2.3 * mG.r, mG.belly[1] - 1.1 * mG.r, zG * 1.0], [tOut, mG.belly[0] + 2.3 * mG.r, mG.belly[1] - 1.2 * mG.r, zG * 1.08], [tAcross, fl(tAcross)[0], fl(tAcross)[1] + 200, zG * 0.95]]),
    people: [X.who('me', mG, [[S17, 'chairSlam', O17]], { clipBelow: cbG })], fore: [chairFore('kitchen_g'), (g, tl, v, t) => { if (t < tOut) return; const p = fl(t), u = t - tOut; for (let i = 1; i < 5; i++) { const q = fl(t - i * 0.035); g.fillStyle = `rgba(255,255,255,${0.45 - i * 0.09})`; g.beginPath(); g.arc(q[0], q[1], 0.4 * mG.r - i * 6, 0, 7); g.fill(); } B2.steak(g, p[0], p[1], 0.0042 * mG.r * 1.3, u * 14);
      if (u < 0.25) glow(g, m0[0], m0[1], 1.5 * mG.r, 'rgba(255,240,170,0.9)', 1 - u / 0.25); }] });
  X.key(tOut, tOut + 0.3, 'steak', (t) => { const p = fl(t), s = 0.0042 * mG.r * 1.3 * 66; return [p[0] - s, p[1] - s, p[0] + s, p[1] + s]; });
  // 18. across the room: the steak whips in and SPLATS on the backsplash by the microwave (no person)
  const sp = X.proj('kitchen_d', [-1.35, 1.24, -2.58]), tHit = tAcross + 0.4;
  X.whip(tAcross, { dx: 160 });
  X.shot('kitchen_d', tAcross, tKills, { label: '18 across the room: splat by the microwave', so: { splat: tHit }, cam: X.KC(tAcross, [[tAcross, sp[0] - 260, sp[1] + 260, 1.05], [tHit, sp[0] - 60, sp[1] + 120, 1.2], [tHit + 0.12, sp[0] - 50, sp[1] + 110, 1.32], [tKills, sp[0] - 40, sp[1] + 120, 1.38]]),
    fore: [(g, tl, v, t) => { const s = sp[2] / 1000 * 1.6; if (t < tHit) { const u = (t - tAcross) / (tHit - tAcross); B2.steak(g, lerp(sp[0] - 1100, sp[0], u), lerp(sp[1] - 300, sp[1], u) - 160 * sin(PI * u), s, u * 9); return; }
      const u = t - tHit, k = ss(u / 0.08); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + 0.3, rr = (70 + 50 * ((i * 7) % 3)) * s * k; g.fillStyle = 'rgba(120,40,24,0.85)'; g.beginPath(); g.ellipse(sp[0] + cos(a) * rr, sp[1] + sin(a) * rr * 0.8, 12 * s, 9 * s, a, 0, 7); g.fill(); }
      B2.steak(g, sp[0], sp[1] + min(60, 40 * u) * s, s * (1 + 0.25 * k), 0.2, { squash: lerp(1, 0.7, k) }); }] });
  X.shake(tHit, 16, 0.3);
  // 19. how often it ends badly: the lower 48 fills with 6,000 lights
  X.whip(tKills, { dx: -150 });
  X.board(B2.usBoard, tKills, tThis, { label: '19 about 6,000 a year', bg: '#0C1236', cam: X.KC(tKills, [[tKills, 540, 960, 1.0], [tThis, 540, 940, 1.08]], false) });
  // 20. THE TWIST: a pelican gulps a whole steak (music stops + low hit + push)
  X.board(B2.pelicanBoard, tThis, END, { label: '20 twist: chewed like a pelican', diagram: false, cam: X.KC(tThis, [[tThis, 540, 1000, 1.0], [END, 520, 880, 1.12]], false) });
  // ---------- living details ----------
  // SIT: his chair seat is hidden BEHIND the table (boss ruling 11-26: big-head rig, legs + seat framed behind furniture); mark the seat at his hip for the engine's SIT check
  const seatMark = (p) => { const H = X.jointAt(p, 'choke', 0, { seated: 1 }, 'H'); return () => { if (globalThis.SEATS) globalThis.SEATS.push([H[0] - 0.8 * p.r, H[0] + 0.8 * p.r, H[1]]); }; };
  const smB = seatMark(sB), smW = seatMark(sW), smWN = seatMark(sWN);
  regPlate('kitchen_w', () => smW());
  regPlate('kitchen_b', (g, tl, v, so, t) => { smB(); const l = X.proj('kitchen_b', [0.2, 2.1, -0.6]); glow(g, l[0], l[1], 380, 'rgba(255,220,150,0.6)', 0.55 + 0.05 * sin(t * 3)); });
  regPlate('kitchen_w_night', (g, tl, v, so, t) => { smWN(); if (so.red != null) { const k = ss((t - so.red) / 0.25); g.save(); g.globalAlpha = 0.25 * k * (0.6 + 0.4 * sin(t * 9)); g.fillStyle = '#FF2A2A'; g.fillRect(0, 0, PW, PH); g.restore(); } });
  regPlate('kitchen_e', (g, tl, v, so, t) => { const c = ck, r = 0.19 * ck[2]; clockFace(g, c, r); const u = so.spin != null ? max(0, t - so.spin) : 0; clockHands(g, c, r, 19 * 60 + 12 - 600 * u * u); });
  for (const a of ['kitchen_f', 'kitchen_g', 'kitchen_g_night']) regPlate(a);
  regPlate('kitchen_d', (g, tl, v, so, t) => { const m = pt('kitchen_d', 'mwClock'); glow(g, m[0], m[1], 60, 'rgba(80,255,140,0.8)', 0.7); });
  // ---------- captions + sound ----------
  X.caps({ em: ['steak', 'alone', 'died', 'cough', 'air', 'nine', 'word', 'six', 'four', 'blue', 'out', 'slams', 'chair', 'once', 'twice', 'third', 'flies', 'six', 'pelican'], yAt: () => 1400 });
  X.sf(0.05, 'gulp', -14); X.sf(0.9, 'strain', -16); X.sf(tHome - 0.1, 'whoosh', -12); X.sf(tAnd, 'lowhit', -12); X.sf(tAnd + 0.1, 'heartbeat', -16); X.sf(tWhy - 0.1, 'whoosh', -12); X.sf(tWhy + 0.15, 'rewind', -16);
  X.sf(tCough - 0.1, 'whoosh', -13); X.sf(tCough + 0.2, 'strain', -14); X.sf(tBut2 - 0.3, 'whoosh', -11); X.sf(tBut2 + 0.4, 'thump', -18); X.sf(tCall - 0.05, 'whoosh', -13); X.sf(tCall + 0.4, 'beep', -18); X.sf(tBut3 - 0.2, 'whoosh', -12); X.sf(tBut3 + 0.3, 'beep', -22);
  X.sf(tAmb - 0.1, 'whoosh', -12); X.sf(tAmb + 0.2, 'alarm', -20); X.sf(tBrain - 0.1, 'whoosh', -12); X.sf(tBrain + 0.2, 'tick', -16); X.sf(tBrain + 1.0, 'beepfast', -18); X.sf(tBlue - 0.1, 'whoosh', -13); X.sf(tPass, 'heartbeat', -14);
  for (const s of SL13) X.sf(S13 + s, 'thump', -6); X.sf(S15 + 0.55, 'thump', -6); X.sf(S16 + 0.55, 'thump', -6); X.sf(S17 + O17.slams[0], 'thump', -5); X.sf(tOut, 'pop', -6);
  X.sf(tOnce - 0.1, 'whoosh', -13); X.sf(tTwice - 0.1, 'whoosh', -13); X.sf(tThird - 0.1, 'whoosh', -13); X.sf(tOnto - 0.05, 'scan', -18); X.sf(tAcross - 0.1, 'whoosh', -10); X.sf(tHit, 'squish', -6);
  X.sf(tKills - 0.1, 'whoosh', -12); X.sf(tKills + 0.4, 'tick', -18); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.85, 'gulp', -8);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tAmb, 'room']] });
}
