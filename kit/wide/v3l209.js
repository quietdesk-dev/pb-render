// kit/wide/v3l209.js (s209 "What If You Swam With a Fresh Tattoo", night builder B10, 2026-12-17, REAL-people look). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s209-SHOTLIST.md
// Journey: inked in the parlor -> the ER (vague result) -> the artist's warning -> thumbs-up + the AFTERCARE poster -> five days later, the beach -> he RUNS into the sea
// -> SWIMS, germs glow in the water -> (board) germs slip into the tattoo -> night: the leg swells -> (board) red + hot -> morning at the sink -> (board) blisters creep
// -> SHAKING on the toilet lid -> ER: two doctors find it -> (board) flesh-eating germs -> the gurney RUSH to SURGERY -> (board) the cut -> recovery bed -> the gag: NO REGRETS.
// New sets (kit/lib/sets.js, s209 block): tattoo_a/b, beach_w/a/c, hosp_h. Library: er_alt_a/b, bed_teen_s_dark, bath_m, bath_s, er2_c. No gore, no blood.
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { joints, reach, shoulderOf } from './people.js';
import { REAL_CAST } from '../lib/real.js';
import * as B9 from '../lib/boards209.js';
const ANG = ['tattoo_a', 'tattoo_b', 'er_alt_a', 'beach_w', 'beach_a', 'beach_c', 'bed_teen_s_dark', 'bath_m', 'bath_s', 'er_alt_b', 'hosp_h', 'er2_c'];
const X = await S0('s209-fresh-tattoo-ocean', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
// the hero: light skin (the redness + blisters read), teal tee, coral board shorts = bare calves; barefoot at the beach (shoes = skin)
CAST.tat209 = { ...REAL_CAST.guyB, kind: 'tee', top: '#1AB8B0', inner: null, shorts: true, pants: '#F2603A', socks: null };
CAST.tat209b = { ...CAST.tat209, shoe: REAL_CAST.guyB.skin, sole: shade2(REAL_CAST.guyB.skin) };
CAST.artist209 = { ...REAL_CAST.guyE };
function shade2(h) { const n = parseInt(h.slice(1), 16); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * 0.8).toString(16).padStart(2, '0')).join(''); }
const WHO = 'tat209', WB = 'tat209b', SKIN = REAL_CAST.guyB.skin;
const exAt = (L, t, d) => { let e = d; if (L) for (const [a, x] of L) if (t >= a) e = x; return e; };
const dangle = (P, t) => { const sw = 0.03 * sin(t * 1.6); P.lF = [1.42, 0.16 + sw, 0]; P.lB = [1.3, 0.04 - sw, 0]; };
// ---- spec-local acts (every verb gets its own motion) ----
// the client on the tattoo chair: seated, shins hanging, grinning; o.thumb = a thumbs-up nod (V4)
ACTIONS.client209 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }); dangle(P, t); P.lean -= 0.06; P.head = -0.04 + 0.03 * sin(t * 2.2); P.ex = exAt(o.exAt, t, o.ex || 'grin'); P.mouth = o.mouth ?? 0.15;
  if (o.thumb != null) { const k = ss((t - o.thumb) / 0.3), S = shoulderOf(P), nod = sin(cl((t - o.thumb - 0.3) / 0.5) * PI) * k; reach(P, 'F', [S[0] + lerp(24, 30, k), S[1] + lerp(52, 6, k)], 1.1); P.hF = k > 0.5 ? 'fist' : 'open'; P.head += 0.12 * nod; }
  return P; };
// the artist on the low stool: bent over the calf, the front hand at o.tgt (rig units) with a small working motion, the back hand steadies the leg
ACTIONS.ink209 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }); P.lean += 0.18; P.head = 0.1; const T = o.tgt || [40, -20], w = 2.5 * sin(t * 7);
  reach(P, 'F', [T[0] - 6, T[1] - 4 + w], 0.9); reach(P, 'B', [T[0] - 2, T[1] + 18], 1.2); P.ex = 'focus'; P.mouth = 0.05; return P; };
// the artist behind the counter: the warning finger wags (on "says") then two fingers up (on "two")
ACTIONS.warn209 = (t, o = {}) => { const P = ACTIONS.wag(t, o); P.ex = 'determined'; P.mouth = 0.18 + 0.14 * abs(sin(t * 9)); return P; };
// the run in place (the person object slides by xAt; the legs cycle)
ACTIONS.sprint209 = (t, o) => { const P = ACTIONS.run(t, o || {}); P.dx = 0; P.rx = 0; P.ex = 'happy'; P.mouth = 0.45; return P; };
// swimming: chest-deep, leaning into a crawl, the arms windmill over the water
ACTIONS.swim209 = (t, o = {}) => { const P = ACTIONS.stand(t); P.lean = 0.38; P.head = -0.3; const ph = t * 2 * PI * 1.4, sF = sin(ph), sB = sin(ph + PI); P.aF = [1.2 + 0.62 * sF, 1.45 + 0.75 * sF, 0]; P.aB = [1.2 + 0.62 * sB, 1.45 + 0.75 * sB, 0]; P.hF = P.hB = 'open';
  P.ex = 'happy'; P.mouth = 0.4; return P; };
// night on the bed edge: bends to the swollen calf, a hand on it, wincing
ACTIONS.grab209 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), k = ss((t - (o.at ?? 0.1)) / 0.45); dangle(P, t); P.lean += 0.24 * k; P.head = 0.3 * k; const J = joints(P), S = shoulderOf(P);
  const C = [lerp(J.KF[0], J.AF[0], 0.25), lerp(J.KF[1], J.AF[1], 0.25)], R0 = [S[0] + 24, S[1] + 40]; reach(P, 'F', [lerp(R0[0], C[0], k), lerp(R0[1], C[1], k) - 8], lerp(0.4, 0.1, k)); P.aB = [0.12, 0.4, 0];
  P.ex = k > 0.3 ? 'pain' : 'worried'; P.mouth = 0.25 * k; return P; };
// fever: hunched on the toilet lid, arms hugging himself, SHAKING (fast tremble), the teeth chatter
ACTIONS.shiver209 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), k = ss((t - (o.at ?? 0)) / 0.25), tr = k * (0.035 * sin(t * 47) + 0.02 * sin(t * 31)); P.lean += 0.14 + tr; P.head = 0.1 + 1.4 * tr; P.ry += 1.2 * k * sin(t * 39);
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 12, S[1] + 26 + 2 * sin(t * 43)], -0.4); reach(P, 'B', [S[0] + 18, S[1] + 34 - 2 * sin(t * 41)], -0.2);
  P.ex = 'pain'; P.mouth = 0.12 + 0.1 * abs(sin(t * 38)); return P; };
// the nurse running the gurney: run legs in place, both hands forward on the gurney rail
ACTIONS.push209 = (t, o = {}) => { const P = ACTIONS.run(t, {}); P.dx = 0; P.rx = 0; P.lean = 0.3; const S = shoulderOf(P); reach(P, 'F', [S[0] + 46, S[1] + 30], 0.1); reach(P, 'B', [S[0] + 40, S[1] + 34], 0.1); P.ex = 'determined'; P.mouth = 0.2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---- cuts on words ----
  const tA = w(1, 'and') - 0.02, tWhy = w(1, "here's"), tL2 = L0(2), tSays = w(2, 'says'), tStay = w(2, 'stay') - 0.03, tTwo = w(2, 'two'), tL3 = L0(3), tRun = w(3, 'runs') - 0.03, tOc = w(3, 'ocean'), tSea = tOc - 0.05;
  const tGerms = w(4, 'germs'), tSlip = w(4, 'slip'), tSk = tSlip - 0.3, tL5 = L0(5), tSw = w(5, 'swells') - 0.1, tRed = w(5, 'red'), tL6 = L0(6), tDark = w(6, 'dark') - 0.05, tAnd6 = w(6, 'and') - 0.05, tShake = w(6, 'shaking');
  const tL7 = L0(7), tFind = w(7, 'find'), tFl = w(7, 'flesheating') - 0.08, tL8 = L0(8), tTo = w(8, 'to') - 0.03, tCut = w(8, 'cut'), tL9 = L0(9), tGag = w(9, 'no') - 0.05;
  // =============== 1. frame 0: the parlor two-shot, the artist inks his calf, he grins ===============
  const TA = 'tattoo_a', HO = { seated: 1, ex: 'grin' }, pH = X.place(TA, 'chairHip', WHO, 'client209', HO, 0.25, 1, { by: 'hip' });
  const qH = { p: pH, act: 'client209', o: HO }, KH = X.jointAt(pH, 'client209', 0, HO, 'KF'), AH = X.jointAt(pH, 'client209', 0, HO, 'AF'), calf = [lerp(KH[0], AH[0], 0.5), lerp(KH[1], AH[1], 0.5)];
  const pA0 = X.place(TA, 'stoolHip', 'artist209', 'calmWatch', { seated: 1 }, 0.25, -1, { by: 'hip' }), AO = { seated: 1, tgt: [(calf[0] - pA0.x) / (pA0.sc * pA0.f), (calf[1] - pA0.y) / pA0.sc] };
  const pA = X.place(TA, 'stoolHip', 'artist209', 'ink209', AO, 0.25, -1, { by: 'hip' }), qA = { p: pA, act: 'ink209', o: AO };
  const legW = (p) => 0.36 * p.r, KA = (p, act, o, t0, t) => [X.jointAt(p, act, t - t0, o, 'KF'), X.jointAt(p, act, t - t0, o, 'AF')];
  const zT = X.headZ(pH, 310), cxT = (pH.hx + pA.hx) / 2 - 0.2 * pH.r, cyT = pH.hy + 3.2 * pH.r;
  const inkFx = (t0) => (g, tl, v, t) => { const [K, A] = KA(pH, 'client209', HO, t0, t); B9.calfFx209(g, K, A, legW(pH), t, { tat: 0.45 + 0.55 * ss(t / 1.3), fresh: 1 });
    const C = X.jointAt(pA, 'ink209', t - t0, AO, 'CF'), M = [lerp(K[0], A[0], 0.5), lerp(K[1], A[1], 0.5)], ang = atan2(C[1] - M[1], C[0] - M[0]); B9.tatMachine209(g, M[0] + cos(ang) * 0.06 * pH.r, M[1] + sin(ang) * 0.06 * pH.r, pH.r / 55, ang, t); };
  X.shot(TA, 0, tA, { label: '1 got a tattoo (inking)', cam: X.KC(0, [[0, cxT, cyT, zT * 0.97], [tA, cxT + 0.1 * pH.r, cyT - 0.1 * pH.r, zT * 1.05]]),
    people: [{ ...X.who('me', pH, [[-3, 'client209', HO]]) }, X.who('art', pA, [[-3, 'ink209', AO]])], fore: [inkFx(-3), layer(TA, 'tray')] });
  X.key(0, tA, 'needle', () => [calf[0] - 1.2 * pH.r, calf[1] - 1.0 * pH.r, calf[0] + 1.2 * pH.r, calf[1] + 1.0 * pH.r]);
  // =============== 2. "and it almost killed him. Here's why.": the ER, pale, the monitor racing; push ===============
  const E = 'er_alt_a', pe = X.place(E, [0, 0.93, -2.27], WHO, 'bedHead', { exAt: [[0, 'tired']] }, 0.25, 1), mon = pt(E, 'monitor');
  X.whip(tA, { zoom: 0.14 });
  X.shot(E, tA, tL2, { label: '2 almost killed him (ER), here is why', so: { race: 1 }, cam: X.KC(tA, [[tA, pe.hx - 1.0 * pe.r, pe.hy - 0.1 * pe.r, X.headZ(pe, 360)], [tWhy - 0.15, pe.hx - 1.0 * pe.r, pe.hy - 0.25 * pe.r, X.headZ(pe, 350)], [tWhy + 0.15, pe.hx - 0.3 * pe.r, pe.hy, X.headZ(pe, 450)], [tL2, pe.hx - 0.25 * pe.r, pe.hy, X.headZ(pe, 460)]]),
    people: [{ ...X.who('me', pe, [[tA - 2, 'bedHead', { exAt: [[0, 'tired']] }]], { clipBelow: pe.hy + pe.r * 0.95 }) }], fore: [layer(E, 'blanket'), layer(E, 'rails')] });
  // =============== 3. "The artist says:": behind the counter, the finger wags ===============
  const TB = 'tattoo_b', pW = standOn(X, TB, 'counter', 'artist209', 'warn209', {}, 1), zW = X.headZ(pW, 430);
  X.whip(tL2, { dx: -150 });
  X.shot(TB, tL2, tStay, { label: '3 the artist says (warning finger)', cam: X.KC(tL2, [[tL2, pW.hx + 0.6 * pW.r, pW.hy + 1.4 * pW.r, zW], [tStay, pW.hx + 0.6 * pW.r, pW.hy + 1.3 * pW.r, zW * 1.05]]),
    people: [{ ...X.who('art', pW, [[tL2 - 0.2, 'warn209', {}]]) }], fore: [layer(TB, 'counter')] });
  // =============== 4. "stay out of the water for two weeks.": thumbs-up on the chair (wrapped calf), push to the AFTERCARE poster on "two" ===============
  const HO4 = { seated: 1, ex: 'happy', thumb: 0.25 }, poster = pt(TA, 'poster');
  const wrapFx = (t0) => (g, tl, v, t) => { const [K, A] = KA(pH, 'client209', HO4, t0, t); B9.calfFx209(g, K, A, legW(pH), t, { tat: 1, wrap: 1 }); };
  const zP4 = X.headZ(pH, 330);
  X.whip(tStay, { dx: 150 });
  X.shot(TA, tStay, tL3, { label: '4 stay out of the water for two weeks (poster)', cam: X.KC(tStay, [[tStay, pH.hx + 0.6 * pH.r, pH.hy + 3.0 * pH.r, zP4], [tTwo - 0.2, pH.hx + 0.7 * pH.r, pH.hy + 2.9 * pH.r, zP4 * 1.04], [tTwo + 0.15, poster[0], poster[1] + 40, 1.25], [tL3, poster[0], poster[1] + 30, 1.3]]),
    people: [{ ...X.who('me', pH, [[tStay - 0.05, 'client209', HO4]]) }], fore: [wrapFx(tStay - 0.05), layer(TA, 'tray')] });
  X.key(tTwo + 0.2, tL3, 'poster', () => [poster[0] - 140, poster[1] - 200, poster[0] + 140, poster[1] + 200]);
  // =============== 5. "Five days later,": the beach wide, barefoot, the tattoo bare ===============
  const BW = 'beach_w', pB = standOn(X, BW, 'sand', WB, 'calmWatch', { ex: 'happy' }, 1), zB = X.headZ(pB, 270);
  const legFx = (p, act, o, t0, fx) => (g, tl, v, t) => { const [K, A] = KA(p, act, o, t0, t); B9.calfFx209(g, K, A, legW(p), t, typeof fx === 'function' ? fx(t) : fx); };
  X.whip(tL3, { zoom: -0.12 });
  X.shot(BW, tL3, tRun, { label: '5 five days later, the beach', cam: X.KC(tL3, [[tL3, pB.hx + 0.3 * pB.r, pB.hy + 2.5 * pB.r, zB], [tRun, pB.hx + 0.2 * pB.r, pB.hy + 2.4 * pB.r, zB * 1.06]]),
    people: [{ ...X.who('me', pB, [[tL3 - 1, 'calmWatch', { ex: 'happy' }]]) }], fore: [legFx(pB, 'calmWatch', { ex: 'happy' }, tL3 - 1, { tat: 1 })] });
  // =============== 6. "he runs straight into": side view, he RUNS across the sand into the surf ===============
  const BA = 'beach_a', pR = X.place(BA, [0, 0.83, -1.15], WB, 'sprint209', {}, 0.25, 1), zR = X.headZ(pR, 260), x0R = pR.x, xR1 = X.proj(BA, [0, 0, -2.55])[0], xR0 = X.proj(BA, [0, 0, -1.15])[0];
  const runX = (t) => x0R + (xR1 - xR0) * cl((t - tRun) / (tSea - tRun)), dxR = (t) => runX(t) - x0R;
  const shoreX = X.proj(BA, [0, 0, -2.1])[0];
  X.whip(tRun, { dx: 150 });
  X.shot(BA, tRun, tSea, { label: '6 he runs into the ocean', cam: X.KC(tRun, [[tRun, pR.hx + 1.6 * pR.r, pR.hy + 3.0 * pR.r, zR], [tSea, pR.hx + (xR1 - xR0) * 0.8, pR.hy + 3.0 * pR.r, zR * 1.04]]),
    people: [{ ...X.who('me', pR, [[tRun, 'sprint209', {}]]), xAt: runX }],
    fore: [layer(BA, 'surf'), (g, tl, v, t) => { const ax = pR.x + dxR(t); if (ax > shoreX) B9.splash209(g, ax + 0.4 * pR.r, pR.y - 0.2 * pR.r, pR.r / 90, ((t - tRun) * 3.2) % 1); }] });
  X.key(tRun, tSea, 'runner', (t) => { const d = dxR(t ?? tRun); return [pR.hx + d - 1.2 * pR.r, pR.hy - 1.2 * pR.r, pR.hx + d + 1.2 * pR.r, pR.hy + 7 * pR.r]; });
  // =============== 7. "the warm ocean. Germs in the salt water": from the water, the splash-in, he SWIMS; germ specks glow around him ===============
  const BC = 'beach_c', pS = X.place(BC, [0, 0.3, -3.2], WB, 'swim209', {}, 0.25, 1), zS = X.headZ(pS, 400), surfY = X.proj(BC, [0, 0.02, -3.2])[1];
  X.whip(tSea, { zoom: 0.14 });
  X.shot(BC, tSea, tSk, { label: '7 he swims, germs in the salt water', cam: X.KC(tSea, [[tSea, pS.hx + 0.3 * pS.r, pS.hy + 1.6 * pS.r, zS], [tSk, pS.hx + 0.3 * pS.r, pS.hy + 1.7 * pS.r, zS * 1.08]]),
    people: [{ ...X.who('me', pS, [[tSea, 'swim209', {}]], { clipBelow: surfY + 0.1 * pS.r }) }],
    fore: [layer(BC, 'surf'), (g, tl, v, t) => { B9.splash209(g, pS.hx, surfY, pS.r / 70, (t - tSea) / 0.8); B9.germDots209(g, pS.hx, surfY + 1.4 * pS.r, 5 * pS.r, t, ss((t - tGerms + 0.1) / 0.4)); }] });
  // =============== 8. [board] the germs slip into the fresh tattoo (portal down into the water at his leg) ===============
  X.portal({ t0: tSk - 0.3, t1: tSk, at: (t) => X.scr(t, [pS.hx + 0.6 * pS.r, surfY + 1.5 * pS.r]), fn: (t) => X.pic(B9.skin209, t - (tSk - 0.3), {}) });
  X.board(B9.skin209, tSk, tL5, { tl0: tSk - 0.3, label: '8 board: germs slip into the fresh tattoo', bg: '#1A8AD0', cam: X.KC(tSk, [[tSk, 540, 960, 1.0], [tL5, 540, 1000, 1.08]], false) });
  // =============== 9. "That night, his whole": the bed edge at night, the calf puffing red, he grabs it ===============
  const BS = 'bed_teen_s_dark', GO = { seated: 1, at: 0.35 }, pN = X.place(BS, 'seat', WHO, 'grab209', GO, 0.25, 1, { by: 'hip' }), qN = { p: pN, act: 'grab209', o: GO }, zN = X.headZ(pN, 330);
  const nightFx = legFx(pN, 'grab209', GO, tL5, (t) => ({ tat: 1, swell: 0.4 * ss((t - tL5) / 1.2), red: 0.5 * ss((t - tL5) / 1.2) }));
  X.whip(tL5, { zoom: -0.14 });
  X.shot(BS, tL5, tSw, { label: '9 that night, the leg', cam: X.KC(tL5, [[tL5, pN.hx + 0.8 * pN.r, pN.hy + 3.3 * pN.r, zN], [tSw, pN.hx + 0.9 * pN.r, pN.hy + 3.5 * pN.r, zN * 1.07]]),
    people: [{ ...X.who('me', pN, [[tL5, 'grab209', GO]]) }], fore: [nightFx] });
  // =============== 10. [board] the leg swells, red + hot ===============
  const KN = X.jointAt(pN, 'grab209', tSw - tL5, GO, 'KF'), AN = X.jointAt(pN, 'grab209', tSw - tL5, GO, 'AF');
  X.portal({ t0: tSw - 0.3, t1: tSw, at: (t) => X.scr(t, [lerp(KN[0], AN[0], 0.5), lerp(KN[1], AN[1], 0.5)]), fn: (t) => X.pic(B9.leg209, t - (tSw - 0.3), { mode: 'swell' }) });
  X.board(B9.leg209, tSw, tL6, { tl0: tSw - 0.3, label: '10 board: the leg swells, red and hot', bg: '#4A2A8A', o: { mode: 'swell' }, cam: X.KC(tSw, [[tSw, 540, 960, 1.0], [tL6, 540, 940, 1.07]], false) });
  // =============== 11. "The next morning,": at the sink (mirror POV), sweaty, eyes heavy ===============
  const BM = 'bath_m', pM = standOn(X, BM, 'mir', WHO, 'calmWatch', { ex: 'tired' }, 1), zM = X.headZ(pM, 440);
  const sweat = (p, t0) => (g, tl, v, t) => { for (let i = 0; i < 3; i++) { const q = ((t - t0) * 0.9 + i / 3) % 1, x = p.hx + p.f * (0.95 + 0.08 * i) * p.rh * (i % 2 ? 1 : -1), y = p.hy - 0.5 * p.rh + q * 1.1 * p.rh;
    g.fillStyle = 'rgba(190,235,255,0.95)'; g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y - 0.12 * p.rh); g.quadraticCurveTo(x + 0.07 * p.rh, y + 0.02 * p.rh, x, y + 0.06 * p.rh); g.quadraticCurveTo(x - 0.07 * p.rh, y + 0.02 * p.rh, x, y - 0.12 * p.rh); g.fill(); g.stroke(); } };
  X.whip(tL6, { dx: 150 });
  X.shot(BM, tL6, tDark, { label: '11 the next morning, at the sink', so: { sun: 1 }, cam: X.KC(tL6, [[tL6, pM.hx, pM.hy + (960 - 860) / zM, zM], [tDark, pM.hx, pM.hy + (960 - 870) / zM, zM * 1.05]]),
    people: [{ ...X.who('me', pM, [[tL6 - 1, 'calmWatch', { ex: 'tired' }]]) }], fore: [layer(BM, 'vanity'), sweat(pM, tL6)] });
  // =============== 12. [board] dark blisters creep up his leg ===============
  X.whip(tDark, { zoom: 0.16 });
  X.board(B9.leg209, tDark, tAnd6, { label: '12 board: dark blisters creep up', bg: '#147A8A', o: { mode: 'blister' }, cam: X.KC(tDark, [[tDark, 540, 980, 1.0], [tAnd6, 540, 900, 1.08]], false) });
  // =============== 13. "and he's shaking with fever.": on the toilet lid, SHAKING, the red blistered leg in view ===============
  const BT = 'bath_s', SO = { seated: 1, at: tShake - tAnd6 - 0.25 }, pF = X.place(BT, 'loHip', WHO, 'shiver209', SO, 0.25, -1, { by: 'hip' }), qF = { p: pF, act: 'shiver209', o: SO }, zF = X.headZ(pF, 340);
  X.whip(tAnd6, { zoom: -0.14 });
  X.shot(BT, tAnd6, tL7, { label: '13 shaking with fever', cam: X.KC(tAnd6, [[tAnd6, pF.hx - 0.4 * pF.r, pF.hy + 3.0 * pF.r, zF], [tL7, pF.hx - 0.4 * pF.r, pF.hy + 2.9 * pF.r, zF * 1.06]]),
    people: [{ ...X.who('me', pF, [[tAnd6, 'shiver209', SO]]) }], fore: [legFx(pF, 'shiver209', SO, tAnd6, { tat: 1, swell: 0.45, red: 1, blisters: 1 }), sweat(pF, tAnd6)] });
  X.shake(tShake, 6, 0.5);
  // =============== 14. "In the ER, doctors find it:": two doctors over him; on "find" both go shocked ===============
  const EB = 'er_alt_b', pE = X.place(EB, [0, 0.93, -2.27], WHO, 'bedHead', { exAt: [[0, 'pain']] }, 0.25, 1);
  const d1 = X.place(EB, 'doc', 'docA', 'calmWatch', { ex: 'worried' }, 0.25, -1), d2 = X.place(EB, [d1.hx + 2.4 * d1.r, d1.hy + 0.25 * d1.r, X.proj(EB, [-0.78, 1.62, -1.72])[2]], 'docB', 'calmWatch', { ex: 'worried', ph: 0.4 }, 0.25, -1);
  const xsE = [pE.hx, d1.hx, d2.hx], topE = min(d1.hy, d2.hy) - 1.6 * d1.r, botE = pE.hy + 1.4 * pE.r, zE = max(0.74, min(X.headZ(d1, 330), 980 / (max(...xsE) - min(...xsE) + 2.4 * d1.r), 1300 / (botE - topE))), cxE = (max(...xsE) + min(...xsE)) / 2, cyE = (topE + botE) / 2 + 120 / zE;
  X.whip(tL7, { dx: -150 });
  X.shot(EB, tL7, tFl, { label: '14 in the ER, doctors find it', cam: X.KC(tL7, [[tL7, cxE, cyE, zE * 0.95], [tFl, cxE + 0.2 * d1.r, cyE, zE * 1.02]]),
    people: [{ ...X.who('me', pE, [[tL7 - 2, 'bedHead', { exAt: [[0, 'pain']] }]], { clipBelow: pE.hy + pE.r * 0.95 }) },
      { ...X.who('d1', d1, [[tL7 - 1, 'calmWatch', { ex: 'worried' }], [tFind, 'calmWatch', { ex: 'shocked' }]]) }, { ...X.who('d2', d2, [[tL7 - 1, 'calmWatch', { ex: 'worried', ph: 0.4 }], [tFind + 0.08, 'calmWatch', { ex: 'shocked', ph: 0.4 }]]) }],
    fore: [layer(EB, 'mid')] });
  // =============== 15. [board] flesh-eating germs ===============
  X.whip(tFl, { zoom: 0.16 });
  X.board(B9.germ209b, tFl, tL8, { label: '15 board: flesh-eating germs', bg: '#2A1A4A', cam: X.KC(tFl, [[tFl, 540, 1000, 1.0], [tL8, 540, 1040, 1.08]], false) });
  // =============== 16. "They rush him into surgery": the nurse RUNS his gurney down the corridor to the SURGERY doors ===============
  const HH = 'hosp_h', pU = standOn(X, HH, 'push', 'nurseA', 'push209', {}, 1), mTop = pU.hy + 2.3 * pU.r, gHead = [pU.hx + 1.6 * pU.r, mTop - 1.0 * pU.r];
  const pL = X.place(HH, [gHead[0], gHead[1], X.proj(HH, [0, 0.55, -0.35])[2]], WHO, 'lieAwake', { ex: 'scared', up: 0.4 }, 0.25, 1);
  const vU = 4.2 * pU.r, gX = (t) => vU * (t - tL8), doors = pt(HH, 'doors');
  X.whip(tL8, { dx: 150 });
  X.shot(HH, tL8, tTo, { label: '16 they rush him into surgery', so: { doorsAt: tTo - 0.25 }, cam: X.KC(tL8, [[tL8, pU.hx + 3.2 * pU.r, pU.hy + 2.2 * pU.r, X.headZ(pU, 220)], [tTo, pU.hx + 3.2 * pU.r + gX(tTo), pU.hy + 2.2 * pU.r, X.headZ(pU, 226)]]),
    people: [{ ...X.who('nurse', pU, [[tL8, 'push209', {}]]), xAt: (t) => pU.x + gX(t) }, { ...X.who('me', pL, [[tL8 - 1, 'lieAwake', { ex: 'scared', up: 0.4 }]], { clipBelow: mTop }), xAt: (t) => pL.x + gX(t) }],
    fore: [(g, tl, v, t) => { B9.gurney209(g, gHead[0] - 0.9 * pU.r + gX(t), mTop, 7 * pU.r, pU.r / 31, t); g.save(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 6; g.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const y = mTop - 2.5 * pU.r + i * 1.1 * pU.r, x = pU.hx - 1.5 * pU.r + gX(t) - ((t * 9 + i * 0.37) % 1) * 2 * pU.r; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 1.4 * pU.r, y); g.stroke(); } g.restore(); }] });
  X.key(tL8, tTo, 'gurney', (t) => { const d = gX(t ?? tL8); return [gHead[0] - pU.r + d, mTop - 2 * pU.r, gHead[0] + 6 * pU.r + d, mTop + 2.5 * pU.r]; });
  // =============== 17. [board] the cut: the scalpel traces round the dying patch, it lifts away ===============
  X.whip(tTo, { zoom: 0.18 });
  X.board(B9.surg209, tTo, tL9, { label: '17 board: cut out the dying skin', bg: '#0E5A5A', cam: X.KC(tTo, [[tTo, 540, 980, 1.0], [tL9, 540, 1000, 1.07]], false) });
  // =============== 18. "His new tattoo said,": the recovery bed (day), he looks down at his leg, nervous; push ===============
  const C = 'er2_c', pC = X.place(C, 'head', WHO, 'bedHead', { exAt: [[0, 'worried']] }, 0.25, 1), zC = X.headZ(pC, 400);
  X.whip(tL9, { dx: -150 });
  X.shot(C, tL9, tGag, { label: '18 his new tattoo said', cam: X.KC(tL9, [[tL9, pC.hx + 0.5 * pC.r, pC.hy + 0.2 * pC.r, zC * 0.95], [tL9 + 0.8, pC.hx + 0.45 * pC.r, pC.hy + 0.15 * pC.r, zC], [tL9 + 1.05, pC.hx + 0.2 * pC.r, pC.hy + 0.1 * pC.r, zC * 1.15], [tGag, pC.hx + 0.2 * pC.r, pC.hy + 0.1 * pC.r, zC * 1.17]]),
    people: [{ ...X.who('me', pC, [[tL9 - 2, 'bedHead', { exAt: [[0, 'worried']] }]], { clipBelow: pC.hy + pC.r * 0.95 }) }], fore: [layer(C, 'blanket'), layer(C, 'rails')] });
  // =============== 19. THE GAG (HARD cut + lowhit): NO REGRETS ===============
  X.board(B9.gag209, tGag, END, { label: '19 twist: the tattoo said NO REGRETS', bg: '#2A6AB8', cam: X.KC(tGag, [[tGag, 540, 1000, 1.0], [END, 540, 1000, 1.05]], false) });
  // ---------- plates: the live details + the SIT checks ----------
  const sH = clinicSeat(X, qH), sA = clinicSeat(X, qA), sN = clinicSeat(X, qN), sF = clinicSeat(X, qF);
  regPlate(TA, (g, tl, v, so, t) => { sH(); sA(); const n = pt(TA, 'neon'); glow(g, n[0], n[1], 220, 'rgba(255,80,190,0.9)', 0.22 + 0.06 * sin(t * 13)); });
  regPlate(TB, (g, tl, v, so, t) => { contact(g, pW.hx, pW.hy + 7.5 * pW.r, 1.6 * pW.r, 0.4 * pW.r, 0.5); });
  regPlate(E, (g, tl, v, so, t) => { const s = 1.6; g.save(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mon[0] - 110 * s + i * 5.5 * s, ph2 = (i / 40 * 3 - t * 3.5) % 1, y = mon[1] + (abs(((ph2 + 1) % 1) - 0.5) < 0.05 ? -50 * s : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    glow(g, mon[0], mon[1], 260, 'rgba(80,255,140,0.8)', 0.6); if ((t * 3.5) % 1 < 0.3) glow(g, mon[0] + 120, mon[1] - 90, 120, 'rgba(255,60,60,0.95)', 0.9); });
  regPlate(BW, (g, tl, v, so, t) => contact(g, pB.hx, pB.y + 0.05 * pB.r, 1.4 * pB.r, 0.3 * pB.r, 0.5)); regPlate(BA); regPlate(BC);
  regPlate(BS, (g, tl, v, so, t) => { sN(); glow(g, pN.hx + 4 * pN.r, pN.hy - 1 * pN.r, 5 * pN.r, 'rgba(255,200,120,0.6)', 0.5); });
  regPlate(BM, (g, tl, v, so, t) => glow(g, pM.hx + 3 * pM.r, pM.hy - 3 * pM.r, 7 * pM.r, 'rgba(255,244,200,0.8)', 0.5));
  regPlate(BT, () => sF()); regPlate(EB);
  regPlate(HH, (g, tl, v, so, t) => { const px = gHead[0] + (so.doorsAt != null ? gX(t) : 0); g.save(); g.fillStyle = '#F4F7FB'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(px - 0.1 * pU.r, mTop - 0.2 * pU.r, 1.1 * pU.r, 0.35 * pU.r, 0, 0, 7); g.fill(); g.stroke(); g.restore(); if (so.doorsAt != null && t >= so.doorsAt) { const k = ss((t - so.doorsAt) / 0.2); glow(g, doors[0], doors[1], 500 * k, 'rgba(255,250,220,0.95)', 0.8 * k); } });
  regPlate(C, (g, tl, v, so, t) => glow(g, pC.hx - 3 * pC.r, pC.hy - 4 * pC.r, 8 * pC.r, 'rgba(255,236,190,0.5)', 0.5));
  // the colour grade (s208 lesson: color_check needs it on the real look): saturate(1.15) over the film picture, before the captions
  X.over.push((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'saturate(1.15)'; g.drawImage(g.canvas, 0, 0); g.restore(); });
  // ---------- captions + sound ----------
  X.caps({ em: ['tattoo', 'killed', "here's", 'artist', 'water', 'two', 'five', 'runs', 'ocean', 'germs', 'slip', 'night', 'swells', 'red', 'hot', 'morning', 'blisters', 'shaking', 'fever', 'er', 'flesheating', 'rush', 'surgery', 'cut', 'tattoo', 'regrets'], yAt: () => 1420 });
  X.sf(0.02, 'sizzle', -24); X.sf(tA - 0.1, 'whoosh', -12); X.sf(tA + 0.1, 'heartbeat', -14); X.sf(tA + 0.5, 'beep', -18); X.sf(tWhy, 'rewind', -14); X.sf(tL2 - 0.1, 'whoosh', -12);
  X.sf(tStay - 0.1, 'whoosh', -12); X.sf(tTwo, 'pop', -16); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tRun - 0.1, 'whoosh', -12); X.sf(tSea, 'thump', -12); X.sf(tSea + 0.05, 'pop', -14);
  X.sf(tGerms, 'sizzle', -20); X.sf(tSk - 0.3, 'whoosh', -12); X.sf(tSlip, 'pop', -16); X.sf(tL5 - 0.1, 'whoosh', -12); X.sf(tSw - 0.3, 'whoosh', -12); X.sf(tRed, 'heartbeat', -14);
  X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tDark - 0.1, 'whoosh', -12); X.sf(tAnd6 - 0.1, 'whoosh', -12); X.sf(tShake, 'tick', -16); X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tFind, 'lowhit', -14);
  X.sf(tFl - 0.1, 'whoosh', -12); X.sf(tFl + 0.2, 'sizzle', -16); X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tL8 + 0.1, 'alarm', -18); X.sf(tTo - 0.1, 'whoosh', -12); X.sf(tCut, 'sizzle', -18);
  X.sf(tL9 - 0.1, 'whoosh', -12); X.sf(tL9 + 0.3, 'beep', -20); X.sf(tGag, 'lowhit', -8); X.sf(tGag + 0.3, 'pop', -14);
  return X.done({ music: { t0: 0, t1: tGag, gainRel: -18 }, beds: [[tL3, tSk, 'room']] });
}
