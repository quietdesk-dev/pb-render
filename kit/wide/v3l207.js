// kit/wide/v3l207.js (s207 "What If You Napped in a Hot Car", B9 night build 2026-12-17). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s207-SHOTLIST.md.
// Real-people look (real.js). Library sets only: car_*_lot (the car, <= 35 %), street_c / street_w / street_a, er_alt_a + boards207.
// 19 views. Every cut hangs on a word time from the cloud take (timeline.json, exact words). Numbers on screen only from facts.md (95, 114, 138, 104).
import { S0, ss, cl, lerp, glow, pt, quad, layer, regPlate, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as B7 from '../lib/boards207.js';
import { sweatDrops, steamPuff } from '../lib/boards204.js';
const ANG = ['car_d_lot', 'car_w_lot', 'car_s_lot', 'street_c', 'street_w', 'street_a', 'er_alt_a'];
const X = await S0('s207-baked-in-car', ANG);
const { sin, cos, max, min, PI, atan2, hypot } = Math;
// the cast: the night-shift worker in a hi-vis jacket (lime pops on the tomato seats), flushed later, "extra crispy" at the end; the dog walker; the firefighter
CAST.hero207 = { ...REAL_CAST.guyD, glasses: undefined, kind: 'jacket', top: '#C8F02A', inner: '#2A3A8A', pants: '#2A3A6A' };
CAST.hot207 = { ...CAST.hero207, skin: '#F2A088' };
CAST.mom207 = { ...REAL_CAST.girlA };
CAST.fire207 = { ...REAL_CAST.guyE, kind: 'jacket', top: '#D8A02A', inner: '#2A2A30', pants: '#C8922A' };
// twist: dazed, swaying on his feet by the car (same skin; the burn is a red flush + smoke drawn on top)
ACTIONS.daze207 = (t, o = {}) => { const P = ACTIONS.stand(t, o); P.lean = (P.lean || 0) + 0.07 * sin(t * 3.4); P.head = (P.head || 0) + 0.08 * sin(t * 2.6 + 1); P.ex = 'dizzy'; P.mouth = 0.35; return P; };
const exAt = (list, t, def) => { let e = def; for (const [t0, x] of list || []) if (t >= t0) e = x; return e; };
// asleep in the seat: calmWatch seated + the head drops forward from o.dropAt (one act per shot)
ACTIONS.slump207 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), d = (o.drop ?? 0.2) * ss((t - (o.dropAt ?? -9)) / 0.6); P.head += d; P.lean += 0.04 * d / 0.2; P.ex = exAt(o.exAt, t, o.ex || 'asleep'); P.mouth = o.mouth ?? 0.12; return P; };
// the firefighter: both fists raise the bar overhead, then swing it down at o.at (the glass)
ACTIONS.smash207 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'determined' }), at = o.at ?? 0.8, S = shoulderOf(P), up = ss((t - at + 0.6) / 0.35), dn = ss((t - at + 0.1) / 0.1);
  // the fists swing on an arc AROUND the shoulder (arm kept long: no elbow flip): down-forward 65 deg -> forward-up -20 deg -> down onto the glass 45 deg
  const a = (lerp(lerp(65, -20, up), 45, dn)) * PI / 180, R = 56; reach(P, 'F', [S[0] + R * cos(a), S[1] + R * sin(a)], 1.0); reach(P, 'B', [S[0] + (R - 8) * cos(a + 0.12), S[1] + (R - 8) * sin(a + 0.12)], 1.0);
  P.hF = P.hB = 'fist'; P.lean += 0.08 * dn; P.ex = 'determined'; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SEATS = {};
  const rider = (ang, who, f, o) => { const q = carRider(X, ang, who, f, 'slump207', o, 'dHip'); (SEATS[ang] = SEATS[ang] || []).push(carSeat(X, q)); return q; };
  const who = (id, q, t0, extra = {}) => X.who(id, q.p, [[t0, q.act, q.o]], extra);
  const standAt = (ang, F, wh, act, o, f) => { const p = X.place(ang, [F[0], F[1] + 0.83, F[2]], wh, act, o, 0.25, f), ay = /^(walk|run)$/.test(act) ? p.y + 0.02 * p.r : X.jointAt(p, act, 0, o, 'AB')[1], dy = X.proj(ang, F)[1] - ay - 0.12 * p.r;
    p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  // word times (cloud take, exact)
  const tSun = w(1, 'sun'), tHere = w(1, "Here's"), tAfter = w(2, 'After'), tHe = w(2, 'he'), tNaps = w(2, 'naps'), tWin = w(2, 'windows'), tL3 = L0(3), tNine = w(3, 'ninetyfive'), tTen = w(3, 'Ten'), tIts3 = w(3, "it's", 1), tHund3 = w(3, 'hundred');
  const tL4 = L0(4), tIts4 = w(4, "it's"), tThirty = w(4, 'thirty'), tL5 = L0(5), tWake = w(5, 'wake'), tL6 = L0(6), tThats = w(6, "That's"), tL7 = L0(7), tSpot0 = 20.5, tSpots = w(7, 'spots'), tCalls = w(7, 'calls'), tNum = w(7, 'nineoneone');
  const tL8 = L0(8), tSmash = w(8, 'smash'), tAnd8 = w(8, 'and'), tPacks = w(8, 'packs'), tL9 = L0(9), tOven = w(9, 'oven'), tThis = w(9, 'This'), tCrispy = w(9, 'crispy');
  // ---------- V1 frame 0: asleep at the wheel, the sun blasting in, heat waves off the dash, sweat (car_d_lot) ----------
  const D = 'car_d_lot', d1 = rider(D, 'hot207', -1, { ex: 'asleep', drop: 0.16, dropAt: -9, doze: 1 }), pD = d1.p, zD = X.headZ(pD, 420);
  X.shot(D, 0, tSun, { label: '1 baked by the sun (asleep in the car)', so: { sun: 1 }, cam: X.KC(0, [[0, pD.hx, pD.hy + 0.3 * pD.r, zD * 0.93], [tSun, pD.hx, pD.hy + 0.15 * pD.r, zD * 1.08]]),
    people: [who('me', d1, -2)], fore: [layer(D, 'dash'), (g, tl, v, t) => { B7.haze(g, pD.hx, pD.hy + 5 * pD.r, 9 * pD.r, 4 * pD.r, t * 1.6, 1); B7.haze(g, pD.hx - 3 * pD.r, pD.hy + 4 * pD.r, 4 * pD.r, 3 * pD.r, t * 1.3 + 0.4, 1); sweatDrops(g, pD.hx, pD.hy, pD.rh, t * 1.8, 5); B7.flush(g, pD.hx, pD.hy, pD.rh, 0.5); }] });
  // ---------- V2 in his car: pull back to the wide through the windshield, the sun on the glass, heat haze rolling off the hood ----------
  const WW = 'car_w_lot', w2 = rider(WW, 'hot207', -1, { ex: 'asleep', drop: 0.18 }), p2 = w2.p, z2 = X.headZ(p2, 250);
  X.whip(tSun, { zoom: -0.14 });
  X.shot(WW, tSun, tHere, { label: '2 in his car (the wide, heat haze)', so: { sun: 1 }, cam: X.KC(tSun, [[tSun, 810, p2.hy - 50 / z2, z2 * 1.03], [tHere, 810, p2.hy - 60 / z2, z2 * 0.98]]), people: [who('me', w2, -2)],
    fore: [layer(WW, 'dash'), (g, tl, v, t) => { B7.haze(g, 810, p2.hy + 4.5 * p2.r, 18 * p2.r, 4 * p2.r, t * 1.3, 1); B7.flush(g, p2.hx, p2.hy, p2.rh, 0.5); }] });
  // ---------- V3 here's what happened, after a night shift: waist-up on the sidewalk, hi-vis jacket, a huge yawn ----------
  const SC = 'street_c', p3 = standOn(X, SC, 'walk', 'hero207', 'yawn', { at: tAfter - tHere }, -1), z3 = X.headZ(p3, 470);
  X.whip(tHere, { dx: 150 });
  X.shot(SC, tHere, tHe, { label: '3 after a night shift (a huge yawn)', cam: X.KC(tHere, [[tHere, p3.hx + 0.2 * p3.r, p3.hy - 100 / z3, z3 * 0.98], [tHe, p3.hx + 0.1 * p3.r, p3.hy - 110 / z3, z3 * 1.05]]),
    people: [X.who('me', p3, [[tHere, 'yawn', { at: tAfter - tHere }]])] });
  // ---------- V4 he naps in a parking lot, windows up: the profile, he leans back, his head drops; the side glass rises behind him ----------
  const SS = 'car_s_lot', o4 = { exAt: [[0, 'tired'], [tNaps - tHe + 0.3, 'asleep']], dropAt: tNaps - tHe, drop: 0.18 }, s4 = rider(SS, 'hero207', 1, o4), p5 = s4.p, z5 = X.headZ(p5, 400);
  X.whip(tHe, { dx: -150 });
  X.shot(SS, tHe, tL3, { label: '4 he naps in the lot, windows up (the glass rises)', so: { glass: [tWin + 0.05, 0.7] }, cam: X.KC(tHe, [[tHe, p5.hx + 0.9 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.98], [tL3, p5.hx + 0.9 * p5.r, p5.hy + 1.45 * p5.r, z5 * 1.06]]),
    people: [who('me', s4, tHe)], fore: [layer(SS, 'console')] });
  // ---------- V6 [board] ninety-five outside: the bank sign over the lot ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(B7.signBoard, tL3, tTen, { label: '6 board: 95 F outside (bank sign)', bg: '#2E8AF0', o: { flipAt: tNine - tL3 - 0.1 }, cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tTen, 540, 920, 1.08]], false) });
  // ---------- V7 ten minutes later, over a hundred inside: asleep, then the push onto the dash thermometer 95 -> 114 ----------
  const d7 = rider(D, 'hot207', -1, { ex: 'asleep', drop: 0.2 }), p7 = d7.p, th7 = [p7.hx + 2.0 * p7.r, p7.hy + 0.8 * p7.r], s7 = p7.r / 200, z7 = X.headZ(p7, 400);
  const v7 = (t) => lerp(95, 114, ss((t - tIts3) / (tHund3 + 0.35 - tIts3)));
  X.whip(tTen, { dx: -150 });
  X.shot(D, tTen, tL4, { label: '7 ten minutes later: 114 inside (dash thermometer)', so: { sun: 1 }, cam: X.KC(tTen, [[tTen, p7.hx + 0.3 * p7.r, p7.hy + 0.5 * p7.r, z7 * 0.98], [tIts3 - 0.05, p7.hx + 0.3 * p7.r, p7.hy + 0.5 * p7.r, z7 * 1.01], [tIts3 + 0.4, p7.hx + 0.8 * p7.r, p7.hy + 0.6 * p7.r, z7 * 1.15], [tL4, p7.hx + 0.8 * p7.r, p7.hy + 0.6 * p7.r, z7 * 1.18]]),
    people: [who('me', d7, tTen - 3)], fore: [layer(D, 'dash'), (g, tl, v, t) => { B7.dashThermo(g, th7[0], th7[1], s7, v7(t), t); sweatDrops(g, p7.hx, p7.hy, p7.rh, t, 4); B7.flush(g, p7.hx, p7.hy, p7.rh, 0.6); }] });
  X.key(tTen, tL4, 'thermometer', () => [th7[0] - 160 * s7, th7[1] - 100 * s7, th7[0] + 160 * s7, th7[1] + 100 * s7]);
  // ---------- V8 an hour later: the sedan at the curb from behind, a time-lapse sun arc, heat haze off the roof (insert, no person) ----------
  const SW = 'street_w', roofW = pt(SW, 'carRoof'), doorW = pt(SW, 'carDoor');
  X.whip(tL4, { dx: 150 });
  X.shot(SW, tL4, tIts4, { label: '8 an hour later (the car bakes at the curb)', so: { pov: true, sunArc: [tL4, tIts4] }, cam: X.KC(tL4, [[tL4, 640, 1380, 0.95], [tIts4, 620, 1400, 1.02]]),
    fore: [layer(SW, 'car'), (g, tl, v, t) => { B7.haze(g, roofW[0] + 60, roofW[1] + 20, 420, 360, t * 1.4, 1); glow(g, roofW[0] + 80, roofW[1] + 40, 260, 'rgba(255,200,120,0.7)', 0.4); }] });
  X.key(tL4, tIts4, 'car', () => [roofW[0] - 260, roofW[1] - 40, doorW[0] + 120, doorW[1] + 140]);
  // ---------- V9 [board] over a hundred and thirty: the dash thermometer 114 -> 138 ----------
  X.whip(tIts4, { zoom: 0.16 });
  X.board(B7.hot130Board, tIts4, tL5, { label: '9 board: 138 F inside after an hour', bg: '#FF9A3A', o: { from: 114, to: 138, riseFor: tThirty + 0.3 - tIts4 }, cam: X.KC(tIts4, [[tIts4, 540, 960, 1.0], [tL5, 540, 1000, 1.1]], false) });
  // ---------- V10 soaked, can't wake up: close on his face, sweat pouring, the eyes flutter and fall shut ----------
  const o10 = { ex: 'asleep', exAt: [[0, 'tired'], [0.35, 'asleep'], [tWake - tL5, 'tired'], [tWake - tL5 + 0.3, 'asleep']], drop: 0.22, dropAt: tWake - tL5 + 0.25 }, d10 = rider(D, 'hot207', -1, o10), p10 = d10.p, z10 = X.headZ(p10, 470);
  X.whip(tL5, { dx: -150 });
  X.shot(D, tL5, tL6, { label: '10 soaked, he can not wake up (close)', so: { sun: 1 }, cam: X.KC(tL5, [[tL5, p10.hx, p10.hy + 0.6 * p10.r, z10 * 0.97], [tL6, p10.hx, p10.hy + 0.7 * p10.r, z10 * 1.04]]),
    people: [who('me', d10, tL5)], fore: [layer(D, 'dash'), (g, tl, v, t) => { sweatDrops(g, p10.hx, p10.hy, p10.rh, t, 6); B7.flush(g, p10.hx, p10.hy, p10.rh, 0.75);
      g.save(); g.fillStyle = 'rgba(30,50,20,0.28)'; for (const [dx, dy, rx, ry] of [[-0.5, 2.6, 0.7, 0.9], [0.6, 2.9, 0.6, 0.8], [0, 3.6, 0.9, 0.7]]) { g.beginPath(); g.ellipse(p10.hx + dx * p10.r, p10.hy + dy * p10.r, rx * p10.r, ry * p10.r, 0, 0, 7); g.fill(); } g.restore(); }] });
  // ---------- V11 [board] his body hits 104: a thermal camera of him slumped + the body gauge ----------
  X.whip(tL6, { zoom: 0.16 });
  X.board(B7.thermalBoard, tL6, tThats, { label: '11 board: body 104 F (thermal camera)', bg: '#2A0E5A', o: { riseFor: w(6, 'four') + 0.2 - tL6 }, cam: X.KC(tL6, [[tL6, 540, 960, 1.0], [tThats, 540, 920, 1.08]], false) });
  // ---------- V12 that's heatstroke: the profile, slumped, bright red, a red warning pulse ----------
  const s12 = rider(SS, 'hot207', 1, { ex: 'asleep', drop: 0.26 }), p12 = s12.p;
  X.whip(tThats, { dx: 150 });
  X.shot(SS, tThats, tL7, { label: '12 that is heatstroke (slumped, red)', so: { glass: [-9, 0.1] }, cam: X.KC(tThats, [[tThats, p12.hx + 0.8 * p12.r, p12.hy + 1.3 * p12.r, z5 * 1.02], [tL7, p12.hx + 0.8 * p12.r, p12.hy + 1.25 * p12.r, z5 * 1.1]]),
    people: [who('me', s12, tThats - 2)], fore: [layer(SS, 'console'), (g, tl, v, t) => { B7.flush(g, p12.hx, p12.hy, p12.rh, 1); sweatDrops(g, p12.hx, p12.hy, p12.rh, t, 4); glow(g, p12.hx, p12.hy, 7 * p12.r, 'rgba(255,40,30,0.8)', 0.25 + 0.2 * sin(t * 10)); }] });
  // ---------- V13 a woman walking her dog: the sidewalk stroll (wide <= 1.2 s) ----------
  const STROLL = [1.35, 0.06, -5.35], p13 = standAt(SC, STROLL, 'mom207', 'walk', {}, 1), z13 = X.headZ(p13, 250), e13 = X.jointAt(p13, 'walk', tSpot0 - tL7, {}, 'Hd')[0], cx13 = (p13.hx + e13) / 2 + 1.2 * p13.r;
  const dogAt = (t) => { const A = X.jointAt(p13, 'walk', t - tL7, {}, 'Hd'); return [A[0] + 2.4 * p13.r, p13.y + 0.02 * p13.r]; };   // the dog leads her (pinned to her head x, not a swinging ankle)
  X.whip(tL7, { dx: -150 });
  X.shot(SC, tL7, tSpot0, { label: '13 a woman walking her dog', cam: X.KC(tL7, [[tL7, cx13 - 25, p13.hy + (960 - 760) / z13, z13], [tSpot0, cx13 + 25, p13.hy + (960 - 760) / z13, z13]]),
    people: [X.who('mom', p13, [[tL7, 'walk', {}]])], fore: [(g, tl, v, t) => { const d = dogAt(t); B7.dog207(g, d[0], d[1], 2.2 * p13.r / 100, t, 1); }] });
  X.key(tL7, tSpot0, 'dog', (t) => { const d = dogAt(t ?? tL7), s = 2.2 * p13.r / 100; return [d[0] - 90 * s, d[1] - 130 * s, d[0] + 100 * s, d[1]]; });
  // ---------- V14 spots him: behind the hood she looks into the car and recoils ----------
  const SA = 'street_a', p14 = standOn(X, SA, 'hood', 'mom207', 'recoil', { at: tSpots - tSpot0 + 0.05 }, 1), z14 = X.headZ(p14, 440);
  X.whip(tSpot0, { dx: 150 });
  X.shot(SA, tSpot0, tCalls, { label: '14 she spots him (recoils)', cam: X.KC(tSpot0, [[tSpot0, p14.hx + 0.3 * p14.r, p14.hy + (960 - 820) / z14, z14 * 0.98], [tCalls, p14.hx + 0.3 * p14.r, p14.hy + (960 - 830) / z14, z14 * 1.05]]),
    people: [X.who('mom', p14, [[tSpot0, 'recoil', { at: tSpots - tSpot0 + 0.05 }]])], fore: [layer(SA, 'car')] });
  // ---------- V15 [board] calls nine-one-one: her phone, 9-1-1, CALLING ----------
  X.whip(tCalls, { zoom: 0.16 });
  X.board(B7.phoneBoard, tCalls, tL8, { label: '15 board: she calls 911', bg: '#2A5AE8', o: { tapAt: [tNum - tCalls, tNum - tCalls + 0.2, tNum - tCalls + 0.38], callAt: tNum - tCalls + 0.6, skin: '#8D5A3B' }, cam: X.KC(tCalls, [[tCalls, 540, 960, 1.0], [tL8, 540, 940, 1.06]], false) });
  // ---------- V16 firefighters smash the glass: behind the hood, the bar comes down, the glass bursts ----------
  const fo = { at: tSmash - tL8 }, p16 = standOn(X, SA, 'hood', 'fire207', 'smash207', fo, 1), z16 = X.headZ(p16, 420);
  const hand16 = (t) => X.jointAt(p16, 'smash207', t - tL8, fo, 'CF'), sh16 = (t) => X.jointAt(p16, 'smash207', t - tL8, fo, 'S'), head16 = (t) => X.jointAt(p16, 'smash207', t - tL8, fo, 'Hd'), hit = (() => { const H = hand16(tSmash + 0.05), S = sh16(tSmash + 0.05), a = atan2(H[1] - S[1], H[0] - S[0]); return [H[0] + 2.4 * p16.r * cos(a), H[1] + 2.4 * p16.r * sin(a)]; })();   // the bar tip on the glass
  X.whip(tL8, { dx: -150 });
  X.shot(SA, tL8, tAnd8, { label: '16 firefighters smash the glass', cam: X.KC(tL8, [[tL8, p16.hx + 0.5 * p16.r, p16.hy + (960 - 760) / z16, z16 * 0.96], [tSmash, p16.hx + 0.6 * p16.r, p16.hy + (960 - 780) / z16, z16 * 1.0], [tAnd8, p16.hx + 0.7 * p16.r, p16.hy + (960 - 800) / z16, z16 * 1.04]]),
    people: [X.who('fire', p16, [[tL8, 'smash207', fo]])], fore: [(g, tl, v, t) => { const H = hand16(t), S = sh16(t); B7.halligan(g, H, atan2(H[1] - S[1], H[0] - S[0]), 2.6 * p16.r); const hd = head16(t); B7.helmet(g, hd[0], hd[1], p16.rh, 1); },
      layer(SA, 'car'), (g, tl, v, t) => B7.shards(g, hit[0], hit[1], ss((t - tSmash) / 0.8), p16.r / 70)] });
  // ---------- V17 the ER packs him in ice: gloved hands drop ice packs on him ----------
  const ER = 'er_alt_a', pE = X.place(ER, [0, 0.93, -2.27], 'hot207', 'sleepHead', { at: 0 }, 0.25, 1), zE = X.headZ(pE, 400), hd0 = pt(ER, 'head'), off = [pE.hx - hd0[0], pE.hy - hd0[1]];
  const packs = [[tPacks, -1.0, 1.2, -0.3], [tPacks + 0.18, -2.0, 1.8, 0.2], [tPacks + 0.36, -2.9, 2.3, -0.1], [tPacks - 0.5, 1.3, 1.0, 0.3]].map(([t0, dx, dy, rot]) => [t0, pE.hx + dx * pE.r, pE.hy + dy * pE.r, rot]);
  X.whip(tAnd8, { dx: 150 });
  X.shot(ER, tAnd8, tL9, { label: '17 the ER packs him in ice', cam: X.KC(tAnd8, [[tAnd8, pE.hx - 0.9 * pE.r, pE.hy + 1.4 * pE.r, zE * 0.84], [tL9, pE.hx - 1.0 * pE.r, pE.hy + 1.45 * pE.r, zE * 0.9]]),
    people: [{ ...X.who('me', pE, [[tAnd8 - 2, 'sleepHead', { at: 0 }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(ER, 'blanket'), layer(ER, 'rails'), (g, tl, v, t) => {
      const s = pE.r / 120; for (const [t0, x, y, rot] of packs) { const k = ss((t - t0 + 0.3) / 0.3), back = ss((t - t0 - 0.05) / 0.3); if (k <= 0) continue; const yy = lerp(y - 9 * pE.r, y, k); B7.iceBag(g, x, yy, s, rot); if (back < 1) B7.glove(g, x + 0.15 * pE.r, lerp(yy, y - 9 * pE.r, back) - 0.5 * pE.r, s, 0.1); } B7.flush(g, pE.hx, pE.hy, pE.rh, 0.6 * (1 - ss((t - tPacks) / 1.5))); }] });
  X.key(tAnd8, tL9, 'ice', () => [pE.hx - 3.6 * pE.r, pE.hy + 0.5 * pE.r, pE.hx + 1.9 * pE.r, pE.hy + 2.9 * pE.r]);
  // ---------- V18 [board] his car turned into an oven ----------
  X.whip(tL9, { zoom: 0.18 });
  X.board(B7.ovenBoard, tL9, tThis, { label: '18 board: his car turned into an oven', bg: '#F2C230', o: { dingAt: tOven + 0.15 - tL9 }, cam: X.KC(tL9, [[tL9, 540, 960, 1.0], [tThis, 540, 980, 1.08]], false) });
  // ---------- V19 THE TWIST (hard cut, music stops, low hit): he came out extra crispy = on his feet by the car, dazed, red sunburn flush, smoke curling off his head, DING! over him. Same skin tone (never change skin for a gag). ----------
  const dz = { at: 0 }, pz = standOn(X, SA, 'hood', 'hot207', 'daze207', dz, 1), zZ = X.headZ(pz, 460), headZ = (t) => X.jointAt(pz, 'daze207', t - tThis, dz, 'Hd'), dg = [pz.hx + 2.0 * pz.r, pz.hy - 1.3 * pz.r], sD = pz.r / 170;
  X.shot(SA, tThis, END, { label: '19 twist: he came out extra crispy (dazed by his car, flush + smoke, DING!)', cam: X.KC(tThis, [[tThis, pz.hx + 0.7 * pz.r, pz.hy + (960 - 760) / zZ, zZ * 0.95], [END, pz.hx + 0.7 * pz.r, pz.hy + (960 - 780) / zZ, zZ * 1.05]]),
    people: [X.who('me', pz, [[tThis, 'daze207', dz]])], fore: [layer(SA, 'car'), (g, tl, v, t) => { const H = headZ(t); B7.flush(g, H[0], H[1], pz.rh, 0.9 + 0.1 * sin(t * 6)); sweatDrops(g, H[0], H[1], pz.rh, t, 4, 1);
      for (let i = 0; i < 3; i++) steamPuff(g, H[0] + (i - 1) * 0.7 * pz.r, H[1] - 1.3 * pz.r, 0.45 * pz.r, t + i * 0.5, 0.75); B7.dingTag(g, dg[0], dg[1], sD, t - tThis - 0.1); }] });
  X.key(tThis, END, 'ding', () => [dg[0] - 175 * sD, dg[1] - 75 * sD, dg[0] + 175 * sD, dg[1] + 75 * sD]);
  // ---------- plates: the sun through the car glass, the rising side glass, the time-lapse sun arc; seats ----------
  const carLive = (ang) => (g, tl, v, so, t) => { (SEATS[ang] || []).forEach((f) => f()); if (so.sun) { const ws = quad(ang, 'windshield'); B7.sunGlare(g, ang === 'car_w_lot' ? 1250 : 1380, max(260, min(ws[0][1], ws[1][1]) + 120), 90, t, 0.9); } };
  regPlate(D, carLive(D)); regPlate(WW, carLive(WW));
  regPlate(SS, (g, tl, v, so, t) => { (SEATS[SS] || []).forEach((f) => f()); const gl = so.glass || [-9, 0.1]; B7.glassRise(g, quad(SS, 'windowD'), ss((t - gl[0]) / gl[1])); glow(g, 1300, 900, 500, 'rgba(255,240,190,0.8)', 0.35); });
  regPlate(SW, (g, tl, v, so, t) => { const a = so.sunArc ? ss((t - so.sunArc[0]) / (so.sunArc[1] - so.sunArc[0])) : 0.5; B7.sunGlare(g, lerp(250, 1250, a), 720 - 200 * sin(a * PI), 80, t, 0.95); });
  regPlate(SC); regPlate(SA); regPlate(ER, (g, tl, v, so, t) => { const l = X.proj(ER, [0.4, 1.9, -2.6]); glow(g, l[0], l[1], 600, 'rgba(255,226,170,0.45)', 0.5); }); 
  // ---------- captions + sound ----------
  X.caps({ em: ['baked', 'sun', "here's", 'night', 'naps', 'windows', 'outside', 'hundred', 'hour', 'thirty', 'soaked', 'wake', 'four', 'heatstroke', 'dog', 'spots', 'calls', 'smash', 'ice', 'oven', 'extra', 'crispy'],
    yAt: (t) => (t >= tCalls && t < tL8 ? 300 : t >= tL9 && t < tThis ? 1720 : t >= tThis ? 300 : 1400) });
  X.sf(0.05, 'sizzle', -18); X.sf(tSun - 0.1, 'whoosh', -12); X.sf(tSun + 0.15, 'sizzle', -10); X.sf(tHere - 0.1, 'whoosh', -10); X.sf(tHe - 0.1, 'whoosh', -12); X.sf(tWin - 0.1, 'whoosh', -12); X.sf(tWin + 0.1, 'tick', -16);
  X.sf(tL3 - 0.1, 'whoosh', -11); X.sf(tNine - 0.1, 'pop', -14); X.sf(tTen - 0.1, 'whoosh', -12); X.sf(tIts3 + 0.2, 'beep', -18); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.1, 'rewind', -16); X.sf(tIts4 - 0.1, 'whoosh', -10); X.sf(tThirty, 'sizzle', -12);
  X.sf(tL5 - 0.1, 'whoosh', -12); X.sf(tL5 + 0.3, 'heartbeat', -14); X.sf(tL6 - 0.1, 'whoosh', -10); X.sf(tL6 + 0.3, 'scan', -16); X.sf(tThats - 0.1, 'whoosh', -12); X.sf(tThats + 0.2, 'alarm', -18);
  X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tSpot0 - 0.1, 'whoosh', -12); X.sf(tSpots + 0.1, 'pop', -16); X.sf(tCalls - 0.1, 'whoosh', -11); X.sf(tNum, 'beep', -18); X.sf(tNum + 0.2, 'beep', -18); X.sf(tNum + 0.38, 'beep', -18);
  X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tSmash, 'thump', -8); X.sf(tSmash + 0.03, 'crush', -10); X.sf(tAnd8 - 0.1, 'whoosh', -12); X.sf(tPacks - 0.5, 'thump', -18); X.sf(tPacks, 'thump', -16); X.sf(tPacks + 0.18, 'thump', -16); X.sf(tPacks + 0.36, 'thump', -16);
  X.sf(tL9 - 0.1, 'whoosh', -10); X.sf(tOven + 0.15, 'ding', -10); X.sf(tThis, 'lowhit', -8); X.sf(tThis + 0.1, 'ding', -10); X.sf(tThis + 0.3, 'sizzle', -14); X.sf(tCrispy, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tHere, 'room']] });
}
