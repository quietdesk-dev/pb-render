// kit/wide/v3l215.js (W1b 12-17): s215 "What If You Got a Tapeworm From Sushi". From spec-skeleton.js (U1) + the v3l206p pilot patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s215-SHOTLIST.md. Real look (guyB: blonde quiff, fair skin) in an orange tee. Cartoon only: the worm is a cream ribbon,
// nothing below the waist (frosted shower glass, the island, the vanity). Library sets only + the living_orb orbit. Boards in kit/lib/boards215.js.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import { addProp } from '../lib/acts.js';
import { daysBoard } from '../lib/boards.js';
import * as B from '../lib/boards215.js';
import { sweatDrops } from '../lib/boards204.js';
const ANG = ['kitchen2_i', 'bath_m', 'beach_w', 'beach_c', 'kitchen2_b', 'kitchen2_e', 'living_orb', 'bath_w_night', 'bath_m_night', 'bath_s_night', 'bath_t_night', 'er_alt_b', 'camp_a_day', 'camp_c_day'];
const X = await S0('s215-sushi-tapeworm', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#E8582A', pants: '#2A2E5A' };
CAST.nurse = { ...REAL_CAST.nurseA }; CAST.f1 = { ...REAL_CAST.guyC }; CAST.f2 = { ...REAL_CAST.girlC };
// a nigiri he eats by hand (calibrated to real size)
addProp('sushi215', 2.2, 'w', { rot: -PI / 2, r: 3, use: [-4, 0], band: 5, draw(g) { g.fillStyle = INK; g.beginPath(); g.ellipse(0, 1.2, 5.6, 3.2, 0, 0, 7); g.fill(); g.fillStyle = '#FBFAF4'; g.beginPath(); g.ellipse(0, 1.2, 5, 2.6, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -1.4, 6, 2.4, 0, 0, 7); g.fill(); g.fillStyle = '#FF8A4C'; g.beginPath(); g.ellipse(0, -1.5, 5.4, 1.8, 0, 0, 7); g.fill(); } });
// acts: shocked holding the worm end up; reeling the rod; slicing; hand-over-hand pulling; the awkward jar hold; a friend asking
const hands2 = (P, F, Bk) => { reach(P, 'F', F, 0); reach(P, 'B', Bk, 0); return P; };
ACTIONS.shock215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss(t / 0.35); reach(P, 'F', [S[0] + 26, S[1] + 34 - 16 * k], 0); P.ex = 'shocked'; P.mouth = 0.55; P.head += 0.12; P.lean -= 0.05 * k; return P; };
ACTIONS.reel215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), w = sin(t * 9); P.lean -= 0.1; hands2(P, [S[0] + 30, S[1] + 40], [S[0] + 14 + 6 * w, S[1] + 62 + 6 * cos(t * 9)]); P.ex = 'determined'; P.mouth = 0.2; return P; };
ACTIONS.slice215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), c = abs(sin(t * 7)); hands2(P, [S[0] + 34, S[1] + 34 + 18 * c], [S[0] + 10, S[1] + 52]); P.ex = 'happy'; P.head += 0.14; return P; };
ACTIONS.pull215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), a = sin(t * 8); hands2(P, [S[0] + 22, S[1] + 30 + 14 * a], [S[0] + 14, S[1] + 30 - 14 * a]); P.lean += 0.06 * a; P.ex = t > 0.5 ? 'shocked' : 'pain'; P.mouth = 0.45; P.head += 0.15; return P; };
ACTIONS.jar215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); hands2(P, [S[0] + 30, S[1] + 44], [S[0] + 16, S[1] + 48]); P.ex = 'grin'; P.mouth = 0.3; P.head = -0.06 + 0.04 * sin(t * 2); return P; };
ACTIONS.ask215 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 18 + 6 * sin(t * 5)], 0); P.ex = 'happy'; P.mouth = 0.35 * max(0, sin(t * 11)); return P; };
ACTIONS.look215 = (t, o = {}) => { const P = ACTIONS.bellyClutch(t, o); P.ex = 'shocked'; P.mouth = 0.5; P.head += 0.22; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const hand = (p, act, o, t0, j = 'CF') => (t) => X.jointAt(p, act, t - t0, o, j);
  // ---- word times (cloud take, exact) ----
  const tPulled = w(1, 'pulled') - 0.05, tHere = w(1, "Here's") - 0.05, tWild = w(2, 'wild') - 0.05, tSalmon = w(2, 'salmon'), tMakes = w(2, 'makes') - 0.05, tWithout = w(2, 'without') - 0.05, tFreez = w(2, 'freezing');
  const tL3 = L0(3), tSurv = w(3, 'survive'), tAnd3 = w(3, 'and') - 0.05, tL4 = L0(4), tHis4 = w(4, 'his') - 0.05, tThen = w(5, 'Then') - 0.05, tSome = w(5, 'something') - 0.05;
  const tHe6 = w(6, 'He') - 0.05, tIts = w(7, "It's") - 0.05, tFive = w(7, 'five'), tAs7 = w(7, 'as') - 0.05, tAt8 = w(8, 'At') - 0.05, tPill = w(8, 'pill'), tKills = w(8, 'kills') - 0.05;
  const tFr = w(9, 'Friends') - 0.05, tBig = w(9, 'biggest') - 0.05, tGag = w(9, 'It') - 0.05;
  // ---------- V1 frame 0: he eats his homemade salmon sushi behind the kitchen island (kitchen2_i) ----------
  const KI = 'kitchen2_i', EAT = { prop: 'sushi215', bites: 2, gap: 1.0 }, clipK = pt(KI, 'islandBack')[1] - 4, pK0 = X.place(KI, 'islandHead', 'hero', 'eat', EAT, 0.25, 1);
  const pK = X.place(KI, [pK0.hx, clipK - 3.1 * pK0.r, ppm(KI, 'islandHead')], 'hero', 'eat', EAT, 0.25, 1), zK = X.headZ(pK, 420), bowl = pt(KI, 'bowlI');
  const plate = (P, ang) => (g) => B.sushiPlate(g, P[0] + 1.6 * pK.r, P[1] - 0.2 * pK.r, pK.r / 120, 4);
  X.shot(KI, 0, tPulled, { label: '1 he eats his homemade raw salmon sushi', cam: X.KC(0, [[0, pK.hx + 0.6 * pK.r, pK.hy + 1.25 * pK.r, zK * 0.96], [tPulled, pK.hx + 0.6 * pK.r, pK.hy + 1.15 * pK.r, zK * 1.04]]),
    people: [X.who('me', pK, [[-0.6, 'eat', EAT]], { clipBelow: clipK })], fore: [layer(KI, 'island'), plate(bowl)] });
  X.key(0, tPulled, 'sushi', () => [bowl[0] + 1.6 * pK.r - 190 * pK.r / 120, bowl[1] - 0.2 * pK.r - 60 * pK.r / 120, bowl[0] + 1.6 * pK.r + 190 * pK.r / 120, bowl[1] - 0.2 * pK.r + 30 * pK.r / 120]);
  // ---------- V2 pulled a worm out of his body: at the bathroom mirror he holds up a long cartoon ribbon, shocked (bath_m, waist-up behind the vanity) ----------
  const BM = 'bath_m', pM = standOn(X, BM, 'mir', 'hero', 'shock215', {}, 1), zM = X.headZ(pM, 430), hM = hand(pM, 'shock215', {}, tPulled), clipM = pM.hy + 4.2 * pM.r;
  const dangle = (g, tl, v, t) => { const h = hM(t), pts = []; for (let i = 0; i <= 30; i++) { const k = i / 30; pts.push([h[0] + 0.5 * pM.r * sin(k * 7 + t * 5) * k + 0.4 * pM.r * k, h[1] + k * 6.5 * pM.r]); } B.ribbon(g, pts, 0.5 * pM.r); };
  X.whip(tPulled, { dx: 150 });
  X.shot(BM, tPulled, tHere, { label: '2 he pulled a worm out of his body (shocked, the ribbon)', cam: X.KC(tPulled, [[tPulled, pM.hx + 0.4 * pM.r, pM.hy + (960 - 820) / zM, zM * 0.95], [tHere, pM.hx + 0.4 * pM.r, pM.hy + (960 - 840) / zM, zM * 1.05]]),
    people: [X.who('me', pM, [[tPulled, 'shock215', {}]])], fore: [dangle, layer(BM, 'vanity'), (g, tl, v, t) => sweatDrops(g, pM.hx, pM.hy, pM.rh, t, 3)] });
  // ---------- V3 here's what happened: he reels in a fish at the shore (beach_w, waist-up) ----------
  const BW = 'beach_w', pB = standOn(X, BW, 'sand', 'hero', 'reel215', {}, 1), zB = X.headZ(pB, 440), hB = hand(pB, 'reel215', {}, tHere, 'CB'), sea = pt(BW, 'seaHead');
  const rod = (g, tl, v, t) => { const h = hB(t), bend = 60 + 40 * sin(t * 5), tip = [h[0] + 1.6 * pB.r, h[1] - 4.0 * pB.r]; B.rodLine(g, h, tip, [tip[0] + 0.6 * pB.r, tip[1] + 7 * pB.r], bend * 0.4, t); };
  X.whip(tHere, { dx: -150 });
  X.shot(BW, tHere, tWild, { label: '3 he reels in a fish at the shore', cam: X.KC(tHere, [[tHere, pB.hx + 0.9 * pB.r, pB.hy + 0.2 * pB.r, zB * 0.97], [tWild, pB.hx + 1.0 * pB.r, pB.hy + 0.2 * pB.r, zB * 1.03]]),
    people: [X.who('me', pB, [[tHere - 1, 'reel215', {}]])], fore: [rod] });
  X.key(tHere, tWild, 'rod', (t) => { const h = hB(t); return [h[0] - 20, h[1] - 4.1 * pB.r, h[0] + 1.8 * pB.r, h[1] + 20]; });
  // ---------- V4 a wild salmon: it leaps out of the surf on his line (beach_c, insert) ----------
  const BC = 'beach_c', sH = pt(BC, 'seaHead'), sS = ppm(BC, 'seaHead') / 1300;
  const fish = (t) => { const k = cl((t - tSalmon + 0.35) / 0.9); return [sH[0] + lerp(-120, 160, k) * sS * 1.2, sH[1] - 520 * sS * sin(PI * cl(k * 0.9 + 0.05)), lerp(-0.6, 0.5, k), k]; };
  X.whip(tWild, { zoom: 0.14 });
  X.shot(BC, tWild, tMakes, { label: '4 a wild salmon leaps out of the surf on his line', cam: X.KC(tWild, [[tWild, sH[0], sH[1] - 320 * sS, 1.0], [tMakes, sH[0] + 30, sH[1] - 360 * sS, 1.08]]),
    fore: [(g, tl, v, t) => { const [x, y, r] = fish(t); g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 60 * sS, y - 30 * sS); g.lineTo(sH[0] - 900 * sS, sH[1] - 1500 * sS); g.stroke(); g.restore();
      B.leapFish(g, x, y, sS * 1.3, r, t); B.splash(g, sH[0] - 100 * sS, sH[1] + 20 * sS, sS * 1.4, (t - tWild) / 0.7); }, layer(BC, 'surf')] });
  X.key(tWild, tMakes, 'salmon', (t) => { const [x, y] = fish(t); return [x - 230 * sS, y - 120 * sS, x + 230 * sS, y + 120 * sS]; });
  // ---------- V5 he makes raw sushi: slicing the salmon at the kitchen table (kitchen2_b, seated behind the table) ----------
  const SL = {}, pS0 = X.place(KI, 'islandHead', 'hero', 'slice215', SL, 0.25, 1), pS = X.place(KI, [pS0.hx, clipK - 3.1 * pS0.r, ppm(KI, 'islandHead')], 'hero', 'slice215', SL, 0.25, 1), zS = X.headZ(pS, 430), hS = hand(pS, 'slice215', SL, tMakes);
  const bx = pS.hx + 1.2 * pS.r, by = clipK - 0.15 * pS.r;
  const knife = (g, tl, v, t) => { B.knifeFish(g, bx, by, pS.r / 105, t, 1 + (t - tMakes) * 4); const h = hS(t), kx = bx + 0.9 * pS.r, ky = by - 1.0 * pS.r - 0.35 * pS.r * abs(sin(t * 7)); g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.3 * pS.r; g.beginPath(); g.moveTo(kx, ky - 0.5 * pS.r); g.lineTo(kx - 0.1 * pS.r, ky + 0.8 * pS.r); g.stroke(); g.strokeStyle = '#D8DEE8'; g.lineWidth = 0.18 * pS.r; g.stroke(); g.strokeStyle = '#3A2A20'; g.lineWidth = 0.3 * pS.r; g.beginPath(); g.moveTo(kx + 0.03 * pS.r, ky - 0.9 * pS.r); g.lineTo(kx, ky - 0.45 * pS.r); g.stroke(); g.restore(); };
  X.whip(tMakes, { dx: 150 });
  X.shot(KI, tMakes, tWithout, { label: '5 he slices it into raw sushi (at the island)', cam: X.KC(tMakes, [[tMakes, pS.hx + 0.9 * pS.r, pS.hy + 1.2 * pS.r, zS * 0.96], [tWithout, pS.hx + 0.9 * pS.r, pS.hy + 1.15 * pS.r, zS * 1.04]]),
    people: [X.who('me', pS, [[tMakes - 0.3, 'slice215', SL]], { clipBelow: clipK })], fore: [layer(KI, 'island'), knife] });
  X.key(tMakes, tWithout, 'fillet', () => [bx - 210 * pS.r / 105, by - 80 * pS.r / 105, bx + 210 * pS.r / 105, by + 30 * pS.r / 105]);
  // ---------- V6 without freezing it first: the freezer, a snowflake with a red NO slash pops on 'freezing' (kitchen2_e, insert) ----------
  const KE = 'kitchen2_e', fz = pt(KE, 'fridgeHead'), fR = 0.11 * ppm(KE, 'fridgeHead');
  X.whip(tWithout, { dx: -150 });
  X.shot(KE, tWithout, tL3, { label: '6 without freezing it first (the NO-freeze sign on the freezer)', cam: X.KC(tWithout, [[tWithout, fz[0] + 60, fz[1] + 260, 1.0], [tL3, fz[0] + 60, fz[1] + 220, 1.12]]),
    fore: [(g, tl, v, t) => B.noFreeze(g, fz[0] + 60, fz[1] + 120, fR, (t - tFreez + 0.1) / 0.3)] });
  X.key(tFreez, tL3, 'nofreeze', () => [fz[0] + 60 - fR - 10, fz[1] + 120 - fR - 10, fz[0] + 60 + fR + 10, fz[1] + 120 + fR + 10]);
  // ---------- V7 [board] tiny worms hide in the meat and survive ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(B.meatBoard, tL3, tAnd3, { label: '7 board: tiny worms in the raw salmon survive', bg: '#2A6AA8', o: { mode: 'meat', surviveAt: tSurv - tL3 }, cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tAnd3, 540, 990, 1.08]], false) });
  // ---------- V8 one starts growing in his gut: back at the island that night he eats more sushi, an X-ray inset shows the worm growing ----------
  const KB = 'kitchen2_b', qN = seated(KB, 'seatHip', 'hero', 'eat', EAT), pN = qN.p, zN = X.headZ(pN, 380);
  const inX = pN.hx + 2.4 * pN.r, inY = pN.hy + 2.4 * pN.r, inR = 1.25 * pN.r;
  X.whip(tAnd3, { dx: 150 });
  X.shot(KB, tAnd3, tL4, { label: '8 one starts growing in his gut (eating more sushi, the X-ray inset)', cam: X.KC(tAnd3, [[tAnd3, pN.hx + 1.3 * pN.r, pN.hy + 1.5 * pN.r, zN * 0.96], [tL4, pN.hx + 1.4 * pN.r, pN.hy + 1.5 * pN.r, zN * 1.03]]),
    people: [X.who('me', pN, [[tAnd3 - 0.4, 'eat', qN.o]])], fore: [layer(KB, 'mid'), (g, tl, v, t) => { const k = ss((t - tAnd3) / 1.4);
      g.save(); g.strokeStyle = '#FFE14A'; g.lineWidth = 5; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(pN.belly[0], pN.belly[1]); g.lineTo(inX - inR * 0.8, inY + inR * 0.3); g.stroke(); g.restore(); B.bellyInset(g, inX, inY, inR, 0.08 + 0.6 * k, t); }] });
  X.key(tAnd3, tL4, 'inset', () => [inX - inR - 10, inY - inR - 10, inX + inR + 10, inY + inR + 10]);
  // ---------- V9 [board] months later: the calendar flips ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(daysBoard, tL4, tHis4, { label: '9 board: months later (the calendar flips)', bg: '#D8BE94', o: { pages: ['MAY', 'JUNE', 'JULY', 'AUG'], flipAt: [0.25, 0.5, 0.75], vig: null }, cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tHis4, 540, 980, 1.06]], false) });
  // ---------- V10+V11 ORBIT: his stomach won't stop cramping; the camera travels around him on the couch (living_orb, pivot = couch seat 2) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tHis4, tThen, { yaw0: 0.15 }), CR = { at: 0.15, rock: 1 }, qO = seated(LO, 'couchHip2', 'hero', 'bellyClutch', CR), pO = qO.p, zO = X.headZ(pO, 400);
  X.whip(tHis4, { dx: -150 });
  X.shot(LO, tHis4, tThen, { label: '10 orbit: cramping on the couch (the camera travels around him)', so: OR.so, cam: X.KC(tHis4, [[tHis4, pO.hx + 0.3 * pO.r, pO.hy + 1.6 * pO.r, zO * 0.96], [tThen, pO.hx + 0.4 * pO.r, pO.hy + 1.75 * pO.r, zO * 1.02]]),
    people: [{ ...X.who('me', pO, [[tHis4, 'bellyClutch', qO.o]], { clipBelow: pO.hy + 3.2 * pO.r }), yawAt: OR.yawAt }], fore: [(g, tl, v, t) => { glow(g, pO.belly[0], pO.belly[1], 1.3 * pO.r, 'rgba(255,60,50,0.85)', 0.35 + 0.3 * abs(sin(t * 5))); sweatDrops(g, pO.hx, pO.hy, pO.rh, t, 3); }] });
  // ---------- V12 then, in the bathroom: the wide (night), he sits doubled over on the closed lid ----------
  const BO = { seated: 1, at: 0.1, rock: 1 }, BWN = 'bath_w_night', qw = seated(BWN, 'loHip', 'hero', 'bellyClutch', BO, -1), pw = qw.p, zW = max(0.8, X.headZ(pw, 230));
  X.whip(tThen, { dx: 150 });
  X.shot(BWN, tThen, tSome, { label: '12 then, in the bathroom (wide, night)', cam: X.KC(tThen, [[tThen, pw.hx - 2.2 * pw.r, pw.hy + 170 / zW, zW], [tSome, pw.hx - 2.1 * pw.r, pw.hy + 170 / (zW * 1.05), zW * 1.05]]),
    people: [X.who('me', pw, [[tThen - 0.3, 'bellyClutch', BO]])] });
  // ---------- V13 something is hanging out of him: the side medium, he looks down, eyes wide (bath_s_night) ----------
  const BSN = 'bath_m_night', LK = { seated: 1, at: -1 }, qL = seated(BSN, 'loHip', 'hero', 'look215', LK, 1), pL = qL.p, zL = X.headZ(pL, 380);
  X.whip(tSome, { dx: -150 });
  X.shot(BSN, tSome, tHe6, { label: '13 something is hanging out of him (he looks down, shocked)', cam: X.KC(tSome, [[tSome, pL.hx, pL.hy + (960 - 820) / zL, zL * 0.97], [tHe6, pL.hx, pL.hy + (960 - 820) / (zL * 1.08), zL * 1.08]]),
    people: [X.who('me', pL, [[tSome - 0.5, 'look215', LK]])], fore: [layer(BSN, 'vanity'), (g, tl, v, t) => sweatDrops(g, pL.hx, pL.hy, pL.rh, t, 4)] });
  // ---------- V14 he pulls, and it keeps coming: standing at the shower, hand over hand, the ribbon keeps coming up (bath_s_night, waist-up) ----------
  const BH = 'bath_s_night', pH = standOn(X, BH, 'sh', 'hero', 'pull215', {}, 1), zH = X.headZ(pH, 440), hF = hand(pH, 'pull215', {}, tHe6), hBk = hand(pH, 'pull215', {}, tHe6, 'CB'), botH = pH.hy + 960 / zH + 40;
  const pull = (g, tl, v, t) => { const a = hF(t), b = hBk(t), up = (t - tHe6) * 2.2, pts = [];
    for (let i = 0; i <= 10; i++) pts.push([lerp(pH.hx + 0.5 * pH.r, b[0], i / 10) + 6 * sin(i + up * 3), lerp(botH, b[1], i / 10)]);
    pts.push([a[0], a[1]]); for (let i = 1; i <= 26; i++) { const k = i / 26; pts.push([a[0] + 2.2 * pH.r * sin(k * PI * 0.9) + 10 * sin(k * 12 + up * 4), a[1] + k * 5 * pH.r]); } B.ribbon(g, pts, 0.4 * pH.r); };
  X.whip(tHe6, { dx: 150 });
  X.shot(BH, tHe6, tIts, { label: '14 he pulls, and it keeps coming (hand over hand)', cam: X.KC(tHe6, [[tHe6, pH.hx + 0.8 * pH.r, pH.hy, zH * 0.97], [tIts, pH.hx + 0.9 * pH.r, pH.hy - 0.1 * pH.r, zH * 1.04]]),
    people: [X.who('me', pH, [[tHe6 - 0.2, 'pull215', {}]])], fore: [pull, (g, tl, v, t) => sweatDrops(g, pH.hx, pH.hy, pH.rh, t, 3)] });
  // ---------- V15 [board] it's a tapeworm, five feet long: the tape measure unrolls to 5 FT along the ribbon ----------
  X.whip(tIts, { zoom: 0.16 });
  X.board(B.tapeBoard, tIts, tAs7, { label: '15 board: a tapeworm, five feet (tape measure)', bg: '#1E9A8A', o: { fiveAt: tFive - tIts + 0.1 }, cam: X.KC(tIts, [[tIts, 540, 960, 1.0], [tAs7, 540, 980, 1.06]], false) });
  // ---------- V16 as long as his bathtub: the ribbon laid along the tub rim, end to end, the 5 FT tag (bath_t_night, insert) ----------
  const BT = 'bath_t_night', fo = pt(BT, 'foam'), sp = pt(BT, 'spout'), sT = ppm(BT, 'foam') / 1600;
  const rimL = [sp[0] + 60 * sT, fo[1] - 60 * sT], rimR = [fo[0] + (fo[0] - sp[0]) * 0.85, fo[1] - 60 * sT];
  X.whip(tAs7, { dx: -150 });
  X.shot(BT, tAs7, tAt8, { label: '16 as long as his bathtub (the ribbon along the rim)', cam: X.KC(tAs7, [[tAs7, fo[0], fo[1], 0.95], [tAt8, fo[0], fo[1] - 20, 1.02]]),
    fore: [layer(BT, 'tub'), (g, tl, v, t) => { B.ribbon(g, B.wave(rimL, rimR, 40, 10 * sT, t * 3), 34 * sT); g.save(); g.translate(fo[0], fo[1] - 340 * sT); g.fillStyle = INK; g.beginPath(); g.roundRect(-150 * sT, -60 * sT, 300 * sT, 120 * sT, 20 * sT); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-142 * sT, -52 * sT, 284 * sT, 104 * sT, 16 * sT); g.fill(); fitText(g, '5 FT', 0, 3 * sT, 250 * sT, 84 * sT, { col: INK }); g.restore(); }] });
  X.key(tAs7, tAt8, 'tubworm', () => [rimL[0] - 20, rimL[1] - 40, rimR[0] + 20, rimR[1] + 40]);
  // ---------- V17 at the ER, a single pill: the nurse holds out a cup with one pill (er2_w) ----------
  const EW = 'er_alt_b', HS = { prop: 'cup', at: 0.2 }, pD = X.place(EW, [-0.42, 1.62, -1.86], 'nurse', 'holdShow', HS, 0.25, 1), pE = X.place(EW, [0, 0.93, -2.27], 'hero', 'bedHead', { exAt: [[0, 'tired']] }, 0.25, -1);
  const zE = min(X.headZ(pE, 360), 1080 / (abs(pE.hx - pD.hx) + 3.4 * pE.r)), cxE = (pE.hx + pD.hx) / 2, cyE = (pE.hy + pD.hy) / 2 + 0.9 * pE.r, hD = hand(pD, 'holdShow', HS, tAt8), clipE = pt(EW, 'blanket')[1];
  X.whip(tAt8, { dx: 150 });
  X.shot(EW, tAt8, tKills, { label: '17 at the ER, the nurse hands him a single pill', cam: X.KC(tAt8, [[tAt8, cxE, cyE, zE * 0.98], [tKills, cxE, cyE - 0.2 * pE.r, zE * 1.05]]),
    people: [X.who('nurse', pD, [[tAt8 - 0.2, 'holdShow', HS]], { clipBelow: min(clipE, pD.hy + 3.4 * pD.r) }), { ...X.who('me', pE, [[tAt8 - 1, 'bedHead', { exAt: [[0, 'tired']] }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }],
    fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hD(t), k = cl((t - tPill + 0.3) / 0.3); if (k > 0) { glow(g, h[0], h[1] - 0.6 * pD.r, 0.6 * pD.r, 'rgba(255,255,220,0.9)', 0.5 * k); g.save(); g.translate(h[0], h[1] - 0.55 * pD.r); g.scale(pD.r / 80, pD.r / 80); g.fillStyle = INK; g.beginPath(); g.roundRect(-20, -11, 40, 22, 11); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-16, -7, 32, 14, 7); g.fill(); g.restore(); } }] });
  // ---------- V18 [board] kills what's left: the pill drops into the gut, the worm goes limp and fades ----------
  X.whip(tKills, { zoom: 0.16 });
  X.board(B.meatBoard, tKills, tFr, { label: '18 board: the pill kills what is left', bg: '#5A1A3A', o: { mode: 'kill', pillAt: 0.05 }, cam: X.KC(tKills, [[tKills, 540, 960, 1.0], [tFr, 540, 1000, 1.07]], false) });
  // ---------- V19 friends ask: two friends at the campfire, one asks him (camp_a_day) ----------
  const CA = 'camp_a_day', q1 = seated(CA, X.proj(CA, [-0.22, 0.42, -1.3]), 'f1', 'ask215', { ph: 0.3 }), q2 = seated(CA, X.proj(CA, [0.32, 0.42, -1.3]), 'f2', 'calmWatch', { ex: 'happy' }, -1);
  const zC = min(X.headZ(q1.p, 360), 1080 / (abs(q2.p.hx - q1.p.hx) + 3.4 * q1.p.r)), cxC = (q1.p.hx + q2.p.hx) / 2, cyC = (q1.p.hy + q2.p.hy) / 2 + 1.2 * q1.p.r;
  X.whip(tFr, { dx: -150 });
  X.shot(CA, tFr, tBig, { label: '19 friends at the campfire ask him', cam: X.KC(tFr, [[tFr, cxC, cyC, zC * 0.96], [tBig, cxC, cyC, zC * 1.03]]),
    people: [X.who('f1', q1.p, [[tFr - 0.5, 'ask215', q1.o]]), X.who('f2', q2.p, [[tFr - 0.5, 'calmWatch', q2.o]])], fore: [layer(CA, 'mid')] });
  // ---------- V20 the biggest thing he caught that summer: he grins awkwardly, the jar with the coiled worm on his lap (camp_c_day) ----------
  const CC = 'camp_c_day', qJ = seated(CC, X.proj(CC, [0.05, 0.42, -1.3]), 'hero', 'jar215'), pJ = qJ.p, zJ = X.headZ(pJ, 400), hJ = hand(pJ, 'jar215', qJ.o, tBig);
  X.whip(tBig, { dx: 150 });
  X.shot(CC, tBig, tGag, { label: '20 the biggest thing he caught that summer (the jar)', cam: X.KC(tBig, [[tBig, pJ.hx + 0.3 * pJ.r, pJ.hy + 1.6 * pJ.r, zJ * 0.96], [tGag, pJ.hx + 0.3 * pJ.r, pJ.hy + 1.55 * pJ.r, zJ * 1.04]]),
    people: [X.who('me', pJ, [[tBig - 0.5, 'jar215', qJ.o]])], fore: [(g, tl, v, t) => { const h = hJ(t); B.jarWorm(g, h[0] - 0.1 * pJ.r, h[1] - 0.2 * pJ.r, pJ.r / 150, t); }] });
  X.key(tBig, tGag, 'jar', (t) => { const h = hJ(t), s = pJ.r / 150; return [h[0] - 0.1 * pJ.r - 100 * s, h[1] - 0.2 * pJ.r - 150 * s, h[0] - 0.1 * pJ.r + 100 * s, h[1] - 0.2 * pJ.r + 120 * s]; });
  // ---------- V21 THE GAG (hard cut, music stops, low hit): it wasn't the salmon (the lake dock: friends hold up fish, he holds up the jar, #1) ----------
  X.board(B.gagBoard, tGag, END, { label: '21 gag: it was not the salmon (the jar on the dock)', diagram: false, cam: X.KC(tGag, [[tGag, 540, 1000, 1.0], [END, 540, 1060, 1.08]], false) });
  // ---------- plates ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps the whoosh budget; nothing on "Here's") ----------
  X.caps({ em: ['sushi', 'worm', 'salmon', 'raw', 'freezing', 'worms', 'survive', 'gut', 'months', 'cramping', 'bathroom', 'pulls', 'tapeworm', 'five', 'bathtub', 'pill', 'kills', 'biggest', 'salmon.'], yAt: () => 1400 });
  X.sf(tPulled - 0.1, 'whoosh', -12); X.sf(tSalmon, 'pop', -14); X.sf(tFreez, 'ding', -16); X.sf(tL3 - 0.1, 'whoosh', -12);
  for (let i = 0; i < 3; i++) X.sf(tL4 + 0.25 * (i + 1), 'tick', -18); X.sf(tHis4 + 0.3, 'strain', -15); X.sf(tSome + 0.3, 'heartbeat', -14); X.sf(tIts - 0.1, 'whoosh', -11);
  X.sf(tFive + 0.2, 'pop', -14); X.sf(tPill + 0.05, 'ding', -15); X.sf(tKills + 0.5, 'pop', -16); X.sf(tGag, 'lowhit', -8); X.sf(tGag + 0.4, 'boing', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tPulled, 'room'], [tAt8, tKills, 'ward']] });
}
