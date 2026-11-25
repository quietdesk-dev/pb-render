// kit/wide/v3c195.js (2026-11-25): ROUTE A HYBRID remake of "What If You Drank Five Energy Drinks in One Hour" (9:16, filmc.mjs).
// Flat black-head people (the kit's you05 + doctor) inside LIT 3D-LOOKING ROOMS: plates rendered once by the old TrialStudio three-kit
// (kit/plates/sets195.js: toon + ink outline + warm key + shadows + fog + depth of field), drawn as back / middle / front layers with
// 2.5D parallax. Same script + the same untouched one-take Kokoro voice as READY-B (audio/_take.wav, timeline.json).
// Journey: ER bed (the shock) -> the wall clock spins back an hour -> the dorm desk -> into his chest (the heart) -> back out -> the dorm again
// -> into the chest (the rhythm breaks) -> the ER (seizure) -> into his head (the brain) -> the doctor's clipboard -> the elephant in his bed.
import { tl, wAt, P, SC, caps } from './v3lib.js';
import { PL, loadPlates, regPlate, layer, pt, ppm, quad, contact, glow, onQuad, clockHands, can2D, PW, PH } from './v3cplates.js';
import { ACTIONS, joints, CAST } from './people.js';
import * as G from './v3c195gfx.js';
import './p14sets.js';
const ANG = ['er_a', 'er_b', 'dorm_a', 'dorm_b', 'hall_a'];
await loadPlates(ANG);
const T = await tl(globalThis.V3_STUB || 's195-five-energy-drinks');
const L0 = (n) => T.lines[n - 1].t0, L1 = (n) => T.lines[n - 1].t1, w = (n, s, k) => wAt(T, n, s, k);
const { sin, cos, max, min, PI, abs, floor, exp } = Math, cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
// ---------- the story clock (minutes after midnight): the wall clocks + the HUD; it spins on time jumps ----------
let K = {}; const clockAt = (t) => { if (t < K.tWhy) return 65 + (t / 60); if (t < K.tB) return lerp(65, 0, ss((t - K.tWhy) / (K.tB - K.tWhy - 0.05)));
  if (t < K.tD) return 0 + (t - K.tB) / 30; if (t < K.tE) return lerp(0.1, 20, ss((t - K.tD) / 0.7)); if (t < K.tG) return lerp(20, 40, ss((t - K.tE) / 0.7)); return 65 + (t - K.tG) / 60; };
const hud = (m) => { const mm = Math.round(m) % 720, h = floor(mm / 60), mi = mm % 60; return `${h === 0 ? 12 : h}:${String(mi).padStart(2, '0')} AM`; };
// ---------- placing a rig person so his head lands on a plate point, at real size (head ~ headM metres across) ----------
function place(ang, key, who, act0, o0 = {}, headM = 0.25, f = 1) { const [hx, hy] = pt(ang, key), cs = (CAST[who] || CAST.you).s || 1, s = headM * ppm(ang, key) / (62 * 2.4 * cs), sc = s * cs * 2.4;
  const J = joints(ACTIONS[act0](0, o0)), x = hx - J.Hd[0] * sc * f, y = hy - J.Hd[1] * sc, cx = x + lerp(J.S[0], J.H[0], 0.3) * sc * f, cy = y + lerp(J.S[1], J.H[1], 0.3) * sc;
  return { x, y, s, f, r: 31 * sc, hx, hy, chest: [cx, cy] }; }
// ---------- cameras: keyframes in ABSOLUTE time [[t, x, y, z]] with smootherstep glides (log zoom); a hold between two close keys = a creep ----------
const CAMS = []; const clampC = (c) => { const hw = 540 / c.z, hh = 960 / c.z; return { x: min(max(c.x, hw), PW - hw), y: min(max(c.y, hh), PH - hh), z: c.z }; };
function KC(t0, keys, plate = true) { const f0 = (tA) => { let i = 0; while (i + 1 < keys.length && tA >= keys[i + 1][0]) i++; const a = keys[i], b = keys[min(i + 1, keys.length - 1)]; if (a === b || tA <= a[0]) return { x: a[1], y: a[2], z: a[3] };
    const u = ss((tA - a[0]) / (b[0] - a[0])); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) }; };
  const f = plate ? (tA) => clampC(f0(tA)) : f0; CAMS.push({ t0, f }); return (tl) => f(t0 + tl); }
const camNow = (t) => { let c = CAMS[0]; for (const q of CAMS) if (t >= q.t0) c = q; return c.f(t); };
const scr = (t, p) => { const c = camNow(t); return [(p[0] - c.x) * c.z + 540, (p[1] - c.y) * c.z + 960, c.z]; };
// ---------- the boards as offscreen pictures (for the portals = push into the chest / head, and the clipboard frame-in-frame) ----------
const OC = new OffscreenCanvas(1080, 1920), og = OC.getContext('2d');
const boardPic = (fn, u) => { og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920); fn(og, u); return OC; };

export default function spec() {
  const S = [], dur = T.dur, END = dur;
  const tFive = w(1, 'five'), tNow = w(1, 'now'), tWhy = w(1, "here's"), tB = L0(2) - 0.06, tTest = w(2, 'test'), tChug = w(2, 'chugging');
  const tC = L0(3), tD = L0(4), tHeart = w(4, 'heart'), tPound = w(4, 'pounding'), tHands = w(4, 'hands'), tShake = w(4, 'shake'), tE = L0(5), tBad = w(5, 'bad');
  const tF0 = L0(6), tF = L0(6) + 0.5, tG = L0(7), tShk = w(7, 'shaking'), tThats = w(7, "that's"), tBr = tThats + 0.22, tH = L0(8), tFour = w(8, 'four'), tCl = w(8, 'most') - 0.1, tThis = w(8, 'this');
  const tD2 = tHeart + 0.6, tD3 = tHands - 0.25;
  K = { tWhy, tB, tD, tE, tG };
  const P5 = (n, ...a) => S.push(SC(n, ...a));
  // ===== A. FRAME 0 = the shock: him in the ER bed, the five cans on his tray, the clock (1:05), the monitor racing. Creep, then glide to the monitor, then the clock =====
  { const ang = 'er_a', p = place(ang, 'head', 'you05', 'bedHead', {}, 0.27, -1), [mx, my] = quad(ang, 'monitor')[0], clk = pt(ang, 'clock'), hd = [p.hx, p.hy];
    K.erHead = p; const [mx2, my2] = quad(ang, 'monitor')[2], cr = pt(ang, 'clockR')[0] - clk[0];
    // frame 0 CENTERED on him: the whole clock, the monitor and all five cans inside (widths from the plate points)
    const Q = quad(ang, 'monitor'), cs = pt(ang, 'cans'), xL = clk[0] - cr - 30, xR = max(Q[1][0], cs[0] + 0.25 * ppm(ang, 'cans')) + 30, z0 = 1080 / (xR - xL), cx0 = (xL + xR) / 2, cy0 = clk[1] - cr - 60 + 960 / z0;
    const cam = KC(0, [[0, cx0, cy0, z0], [tNow - 0.12, lerp(cx0, hd[0], 0.35), cy0 + 0.3 * (hd[1] - cy0), z0 * 1.14], [tNow + 0.6, (hd[0] + Q[1][0]) / 2, (Q[0][1] + hd[1]) / 2, z0 * 1.12], [tWhy - 0.08, (hd[0] + Q[1][0]) / 2, (Q[0][1] + hd[1]) / 2 - 20, z0 * 1.16], [tB - 0.1, clk[0], clk[1], 1080 / (cr * 2.9)], [tB, clk[0], clk[1], 1080 / (cr * 2.6)]]);
    P5(ang, 0, tB, () => ({ people: [{ ...P('you', 'you05', p.x, [[0, 'bedHead', { exAt: [[0, 'worried'], [0.3, 'shocked'], [1.3, 'scared'], [tNow, 'worried'], [tWhy, 'scared']], lookAt: [[0, 1], [0.3, 0], [1.0, 1], [tNow + 0.2, 0], [tWhy, 1]], gasp: 0.3, startle: 0.3 }]], { y: p.y, s: p.s, f: -1 }), air: true, clipBelow: p.hy + p.r * 0.95 }],
      so: { part: 'A' }, fore: [layer(ang, 'blanket', { tf: (t) => ({ ax: 810, ay: 2000, sy: 1 + 0.006 * sin(t * 2 * PI * 0.45) }) }), layer(ang, 'rails'), layer(ang, 'fg', { d: 1.35 })],
      beats: [[0, tB, cam, 'A hook: ER bed -> monitor -> clock']] })); }
  // ===== B. an hour earlier: the dorm desk (match cut: the ER clock -> the dorm clock, pull back); the big test; he chugs; whip-zoom into the can =====
  { const ang = 'dorm_a', p = place(ang, 'head', 'you05', 'chug', {}, 0.25, 1), clk = pt(ang, 'clock'), hd = [p.hx, p.hy]; K.dormA = p;
    const cr = pt(ang, 'clockR')[0] - clk[0], zc = 1080 / (cr * 2.6), cam = KC(tB, [[tB, clk[0], clk[1], zc], [tB + 0.95, 830, 1450, 1.0], [tChug - 0.3, 830, 1420, 1.06], [tC - 0.22, hd[0] + 40, hd[1] + 180, 1.55], [tC, hd[0] + 60, hd[1] + 140, 3.2]]);
    P5(ang, tB, tC, () => ({ people: [{ ...P('you', 'you05', p.x, [[tB - 1, 'chug', { up: tChug - (tB - 1) - 0.05, down: tC - (tB - 1) + 1.5, ex: 'focus' }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'B' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, t, tTest) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tB, tC, cam, 'B dorm: the big test, chugging']] })); }
  // ===== C. that's like fifteen cups of coffee: the can pours, fifteen cups pop onto a counter =====
  S.push(SC('board', tC, tD, () => ({ so: { bg: '#120804', diagram: true, draw: (g, tl2) => G.cupsBoard(g, tl2) }, beats: [[tC, tD, KC(tC, [[tC, 540, 960, 1], [tD, 540, 1000, 1.07]], false), 'C fifteen cups']] })));
  // ===== D. minute twenty (dorm, from the right): he clutches his chest -> push INTO the chest (portal) -> the heart pounds -> back out: his hands shake =====
  { const ang = 'dorm_b', p = place(ang, 'head', 'you05', 'clutch', {}, 0.25, 1), hd = [p.hx, p.hy], ch = p.chest; K.dormB = p; K.chestB = ch;
    const z1 = 0.95, cam = KC(tD, [[tD, hd[0] + 10, hd[1] + 330, z1], [tHeart - 0.1, hd[0] + 5, hd[1] + 300, z1 * 1.08], [tD2, ch[0], ch[1], 2.6]]);
    P5(ang, tD, tD2, () => ({ people: [{ ...P('you', 'you05', p.x, [[tD - 1, 'clutch', { at: tHeart - (tD - 1) - 0.1, ex: 'worried' }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'D1' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, t, 0) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tD, tD2, cam, 'D1 dorm right: heart starts pounding']] }));
    S.push(SC('board', tD2, tD3, () => ({ so: { bg: '#12040A', diagram: true, draw: (g, tl2) => G.heartBoard(g, tl2 + (tD2 - tHeart - 0.1), 1.4) }, beats: [[tD2, tD3, KC(tD2, [[tD2, 540, 960, 1], [tD3, 540, 945, 1.0]], false), 'D2 the heart pounds']] })));
    const cam3 = KC(tD3, [[tD3, ch[0], ch[1], 2.6], [tD3 + 0.65, hd[0] + 10, hd[1] + 300, 1.12], [tE, hd[0] + 5, hd[1] + 290, 1.18]]);
    P5(ang, tD3, tE, () => ({ people: [{ ...P('you', 'you05', p.x, [[tD3 - 1, 'handsUp', { at: tShake - (tD3 - 1) - 0.25 }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'D3' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, t, 0) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tD3, tE, cam3, 'D3 pull back: his hands shake']] })); }
  // ===== E. minute forty (dorm, front again): the clock jumps; "this is where it gets bad": he recoils, the light goes red, push-in + roll =====
  { const ang = 'dorm_a', p = K.dormA, hd = [p.hx, p.hy], ch = p.chest; K.chestA = ch; const zW = 1080 / 1050, clk = pt(ang, 'clock');
    const cam = KC(tE, [[tE, 1050, 900, 0.95], [tE + 0.75, 1040, 920, 0.98], [tBad - 0.1, hd[0] + 20, hd[1] + 160, 1.45], [tF0, hd[0] + 10, hd[1] + 150, 1.6], [tF, ch[0], ch[1], 3.4]]);
    P5(ang, tE, tF, () => ({ people: [{ ...P('you', 'you05', p.x, [[tE - 1, 'recoil', { at: tBad - (tE - 1) - 0.15 }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'E', red: (t) => ss((t - tBad + 0.1) / 0.5) }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, t, 0) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tE, tF, cam, 'E dorm: minute forty, it gets bad']] })); }
  // ===== F. his heart beats all wrong (inside the chest again) =====
  S.push(SC('board', tF, tG, () => ({ so: { bg: '#0A0206', diagram: true, draw: (g, tl2) => G.wrongBoard(g, tl2 + (tF - tF0)) }, beats: [[tF, tG, KC(tF, [[tF, 540, 960, 1], [tG, 540, 980, 1.06]], false), 'F the rhythm breaks']] })));
  // ===== G. the ER, low side angle: his whole body shakes under the blanket; the monitor alarms; push INTO his head: a seizure =====
  { const ang = 'er_b', p = place(ang, 'head', 'you05', 'bedHead', {}, 0.27, -1), hd = [p.hx, p.hy]; K.erB = p; const zB = 1080 / 1000;
    const cam = KC(tG, [[tG, 950, 1500, 0.9], [tShk, 950, 1490, 0.96], [tThats - 0.35, hd[0] + 40, hd[1] + 60, 1.3], [tBr, hd[0], hd[1], 4.5]]);
    P5(ang, tG, tBr, () => ({ people: [{ ...P('you', 'you05', p.x, [[tG - 1, 'bedHead', { ex: 'scared', lookAt: [[0, 0]], shake: [[tShk - (tG - 1) - 0.1, 99, 1]], shakeEx: 'pain' }]], { y: p.y, s: p.s, f: -1 }), air: true, clipBelow: p.hy + p.r * 0.95 }],
      so: { part: 'G' }, fore: [layer(ang, 'blanket', { tf: (t) => { const k = cl((t - tShk + 0.1) / 0.3); return { ax: 810, ay: 1900, dx: 7 * k * sin(t * 31), dy: 5 * k * sin(t * 43), sy: 1 + 0.012 * k * sin(t * 37) }; } }), layer(ang, 'rails')],
      beats: [[tG, tBr, cam, 'G ER side: shaking under the blanket']] })); }
  S.push(SC('board', tBr, tH, () => ({ so: { bg: '#06040F', diagram: true, draw: (g, tl2) => G.brainBoard(g, tl2 + 0.5) }, beats: [[tBr, tH, KC(tBr, [[tBr, 540, 960, 1], [tH, 540, 960, 1.07]], false), 'G2 the brain storm']] })));
  // ===== H. the ER hallway: the doctor holds up his clipboard; push into it (frame-in-frame): four cups is the max in a day =====
  { const ang = 'hall_a', p = place(ang, 'head', 'doctor', 'docBoard', {}, 0.25, -1), hd = [p.hx, p.hy]; K.doc = p; const zH = 1080 / 760;
    K.clipR = (t) => { const k = cl((t - tH - 0.1) / 0.3), cw = 3.1 * p.r, chh = cw * 1400 / 860, cx = p.chest[0] - 0.1 * p.r, cy = p.chest[1] + 2.9 * p.r + (1 - k) * 40; return [cx - cw / 2, cy - chh / 2, cw, chh, k]; };
    const R0 = K.clipR(tCl), cc = [R0[0] + R0[2] / 2, R0[1] + R0[3] / 2];
    const cam = KC(tH, [[tH, hd[0], hd[1] + 300, 1.08], [tFour - 0.55, hd[0], hd[1] + 330, 1.16], [tCl, cc[0], cc[1] + R0[3] * 0.014, 1400 / R0[3]]]);
    P5(ang, tH, tCl, () => ({ people: [{ ...P('doc', 'doctor', p.x, [[tH - 1, 'docBoard', { at: 1.05 }]], { y: p.y, s: p.s, f: -1 }), air: true }],
      so: { part: 'H' }, fore: [(g, tl2, v, t) => clipInHand(g, t)], beats: [[tH, tCl, cam, 'H hall: the doctor, the clipboard']] })); }
  S.push(SC('board', tCl, tThis, () => ({ so: { bg: '#0E1826', diagram: true, draw: (g, tl2) => G.clipBoard(g, tl2 + (tCl - tH)) }, beats: [[tCl, tThis, KC(tCl, [[tCl, 540, 960, 1], [tThis, 540, 1000, 1.06]], false), 'H2 four cups max']] })));
  // ===== I. THE TWIST: hard cut back to his ER bed -> an elephant under his blanket, slurping a can. Music stops, a low hit, push-in + roll =====
  { const ang = 'er_a', p = K.erHead, hd = [p.hx, p.hy];
    const cam = KC(tThis, [[tThis, hd[0] - 20, hd[1] + 120, 1.0], [END, hd[0] - 60, hd[1] + 60, 1.28]]);
    P5(ang, tThis, END, () => ({ people: [], so: { part: 'I' }, fore: [layer(ang, 'blanket', { tf: (t) => ({ ax: 810, ay: 2000, sy: 1.02 + 0.012 * sin(t * 2 * PI * 0.8) }) }), layer(ang, 'rails'), layer(ang, 'fg', { d: 1.35 })],
      beats: [[tThis, END, cam, 'I twist: the elephant in his bed']] })); }

  // ---------- living details inside the plates (world space, under the people) ----------
  regPlate('er_a', (g, tl2, v, so, t) => { const Q = quad('er_a', 'monitor'); onQuad(g, Q, (q) => G.monitorScreen(q, t, { chaos: 0.35, speed: 2.8 })); glow(g, (Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2, 260, 'rgba(60,240,138,0.35)', 0.55 + 0.1 * sin(t * 6));
    const c = pt('er_a', 'clock'), r = pt('er_a', 'clockR')[0] - c[0]; clockHands(g, c, r * 0.95, clockAt(t), { sec: (t * 6) % 60 });
    const p = K.erHead; contact(g, p.hx + 6, p.hy + p.r * 0.75, p.r * 1.5, p.r * 0.55, 0.9);
    if (so.part === 'A') { const cs = pt('er_a', 'cans'); for (let i = 0; i < 5; i++) { const k = cl((t - 0.45 - i * 0.12) / 0.15) * (1 - cl((t - tNow) / 0.4)) * (0.8 + 0.2 * sin(t * 9 + i)); if (k > 0) glow(g, cs[0] - 110 + i * 55, cs[1] - 30, 120, 'rgba(255,225,74,0.95)', k); } }
    if (so.part === 'I') { const u = t - tThis, k = G.INK && (1 - exp(-u * 9)); g.save(); g.translate(p.hx, 0); g.scale(-1, 1); G.elephantInBed(g, 0, p.hy + p.r * 0.2 - 30 * (1 - k), p.r / 105 * (0.85 + 0.15 * k), u); g.restore(); } });
  regPlate('er_b', (g, tl2, v, so, t) => { const Q = quad('er_b', 'monitor'), al = cl((t - tShk) / 0.2); onQuad(g, Q, (q) => G.monitorScreen(q, t, { chaos: 0.5 + 0.5 * al, speed: 3.4, bpm: al > 0 ? [188, 64, 201, 47, 176][floor(t * 5) % 5] : undefined }));
    glow(g, (Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2, 300, al > 0 && sin(t * 2 * PI * 1.25) > 0 ? 'rgba(255,60,50,0.6)' : 'rgba(60,240,138,0.4)', 0.6);
    const p = K.erB; contact(g, p.hx + 4, p.hy + p.r * 0.75, p.r * 1.5, p.r * 0.55, 0.9); });
  const dormLive = (ang) => (g, tl2, v, so, t) => { const c = pt(ang, 'clock'), r = pt(ang, 'clockR')[0] - c[0]; clockHands(g, c, r * 0.95, clockAt(t), { sec: (t * 6) % 60 });
    const lp = PL[ang].meta.points.lamp; if (lp) glow(g, lp[0], lp[1], 420, 'rgba(255,200,120,0.55)', 0.75 + 0.05 * sin(t * 3.1));
    const lt = pt(ang, 'laptop'); glow(g, lt[0], lt[1] - 90, 260, 'rgba(140,190,255,0.5)', 0.45 + 0.1 * sin(t * 1.7));   // the laptop glow on his face
    for (let i = 0; i < 9; i++) { const ph = (t * 0.05 + i * 0.111) % 1, x = (lp ? lp[0] : 900) - 260 + 520 * ((i * 0.37) % 1) + 30 * sin(t * 0.6 + i), y = (lp ? lp[1] : 900) + 300 - 600 * ph; g.fillStyle = `rgba(255,235,190,${0.5 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); }   // dust in the lamp light
    if (so.red) { const k = so.red(t); if (k > 0) { g.save(); g.globalAlpha = 0.28 * k; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#FF4A3A'; g.fillRect(0, 0, PW, PH); g.restore(); } }
    const p = ang === 'dorm_a' ? K.dormA : K.dormB; contact(g, p.hx, p.hy + p.r * 3.4, p.r * 2.6, p.r * 0.5, 0.35); };
  regPlate('dorm_a', dormLive('dorm_a')); regPlate('dorm_b', dormLive('dorm_b'));
  regPlate('hall_a', (g, tl2, v, so, t) => { const p = K.doc; contact(g, p.hx, p.hy + 9.5 * p.r, 3 * p.r, 0.6 * p.r, 0.6); });
  // the desk cans (2D, in the plate look): empties pile up; a new one pops in at "test"
  function deskCans(g, ang, t, tPop) { const L = ang === 'dorm_b' ? pt(ang, 'deskTop') : pt(ang, 'deskL'), R = pt(ang, 'deskR'), h = 0.155 * ppm(ang, 'deskTop') * 1.0, cols = ['#1E9BF0', '#2BD46A', '#1E9BF0', '#2BD46A'];
    for (let i = 0; i < 4; i++) { const pop = i === 3 && tPop ? G && cl((t - tPop) / 0.25) : 1; if (pop <= 0) continue; const k = i === 3 && tPop ? 1 + 0.25 * sin(PI * pop) * (1 - pop) : 1, x = lerp(L[0], R[0], [0.12, 0.27, 0.74, 0.88][i]), y = lerp(L[1], R[1], [0.12, 0.27, 0.74, 0.88][i]) + (i % 2) * 10;
      g.save(); g.translate(x, y); g.scale(k * pop, k * pop); contact(g, 0, 0, h * 0.4, h * 0.1, 0.8); can2D(g, 0, 0, h, cols[i], { tilt: i === 1 ? 0.0 : 0 }); g.restore(); } }
  // the doctor's clipboard, held at his chest (the board picture cropped to the clipboard)
  function clipInHand(g, t) { const [x, y, cw, chh, k] = K.clipR(t); if (k <= 0) return; const pic = boardPic(G.clipBoard, t - tH); g.save(); g.globalAlpha *= k; g.translate(x + cw / 2, y + chh / 2); g.drawImage(pic, 110, 240, 860, 1400, -cw / 2, -chh / 2, cw, chh); g.restore(); }

  // ---------- portals: the push INTO the chest / head (a circle opening onto the board, ink + light rim), drawn over the film picture ----------
  const portals = [
    { t0: tHeart + 0.1, t1: tD2, at: (t) => scr(t, K.chestB), fn: (t) => boardPic((g, u) => G.heartBoard(g, u, 1.4), t - tHeart - 0.1), open: true },
    { t0: tD3, t1: tD3 + 0.45, at: (t) => scr(t, K.chestB), fn: (t) => boardPic((g, u) => G.heartBoard(g, u, 1.4), t - tHeart - 0.1), open: false },
    { t0: tF0, t1: tF, at: (t) => scr(t, K.chestA), fn: (t) => boardPic(G.wrongBoard, t - tF0), open: true },
    { t0: tThats - 0.3, t1: tBr, at: (t) => scr(t, [K.erB.hx, K.erB.hy]), fn: (t) => boardPic(G.brainBoard, t - tBr + 0.5), open: true },
  ];
  const drawPortal = (g, t, log) => { for (const q of portals) { if (t < q.t0 || t >= q.t1) continue; const u = (t - q.t0) / (q.t1 - q.t0), k = q.open ? ss(u) : 1 - ss(u), [x, y] = q.at(t), r = 30 + 2300 * k * k;
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.clip(); g.drawImage(q.fn(t), 0, 0); g.restore(); const ra = cl(min(u, 1 - u) / 0.12); g.save(); g.globalAlpha = ra; g.lineWidth = 14; g.strokeStyle = G.INK; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.stroke(); g.lineWidth = 5; g.strokeStyle = 'rgba(255,240,220,0.9)'; g.beginPath(); g.arc(x, y, r + 8, 0, 2 * PI); g.stroke(); g.restore(); log.zt = 1; } };
  // ---------- whips, rolls, shakes ----------
  const whips = [{ t: tB, n: 6, zoom: 0.18 }, { t: tC, n: 6, zoom: 0.2 }, { t: tD, n: 6, dx: 120 }, { t: tE, n: 5, dx: -110 }, { t: tH, n: 6, dx: 130 }];
  const fx = (t) => { const o = {}; for (const q of whips) { const d = abs(t - q.t); if (d < 0.14) { const a = 1 - d / 0.14; o.smear = { n: q.n, dx: (q.dx || 0) * a, dy: 0, zoom: (q.zoom || 0) * a }; } }
    let roll = 0.065 * ss((t - tBad + 0.05) / 0.45) * (t < tF ? 1 : 0); roll += -0.05 * ss((t - tThis) / 0.6) * (t >= tThis ? 1 : 0); o.roll = roll;
    const imp = (t0, amp, len = 0.24) => (t >= t0 && t < t0 + len ? amp * (1 - (t - t0) / len) : 0), a = imp(tShk, 16, 0.3) + imp(tThis, 10, 0.24) + imp(tBad, 6, 0.2);
    o.shake = [a * sin(t * 97), a * cos(t * 83)]; return o; };
  // ---------- the HUD clock (top) + captions (lower, clear of faces) ----------
  const capY = (t) => { const brd = (t >= tC && t < tD) || (t >= tD2 && t < tD3) || (t >= tF && t < tG) || (t >= tBr && t < tH); return t >= tCl && t < tThis ? 1560 : t >= tC && t < tD ? 1450 : brd ? 1290 : t < tWhy ? 1610 : t < tB ? 1560 : t >= tThis ? 1590 : 1450; };
  const CB = caps(T, { em: ['five', 'hospital', 'chugging', 'fifteen', 'pounding', 'shake', 'bad', 'wrong', 'seizure', 'four', 'elephant'], col: '#3CF08A', yAt: capY, px: 80 });
  const post = (g, t, log) => { drawPortal(g, t, log);
    if (t >= tCl - 0.22 && t < tCl) { g.save(); g.globalAlpha = ss((t - tCl + 0.22) / 0.22); g.drawImage(boardPic(G.clipBoard, t - tH), 0, 0); g.restore(); }   // the hallway dissolves into the board's background around the aligned clipboard
    if (t >= tB + 0.9) { const m = clockAt(t), s = hud(m); g.save(); g.fillStyle = 'rgba(10,12,20,0.78)'; g.beginPath(); g.roundRect(600, 236, 400, 88, 44); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(60,240,138,0.6)'; g.stroke();
    g.font = '900 54px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3CF08A'; g.fillText(s, 800, 282); g.restore(); log.hud.push([600, 236, 1000, 324]); }   // the HUD clock from the dorm on (the ER wall clock carries the time in the hook)
    CB(g, max(t, 0.2), log); };   // frame 0: the first caption page is already settled (no pop at frame 0)
  // ---------- sound: whooshes lead the moves, thunks on impacts, a sting on the twist; music (code-made) stops at the twist ----------
  const sfx = []; const sf = (t, name, gain = -10) => sfx.push({ t: +max(0, t).toFixed(3), name, gain });
  sf(0, 'beepfast', -14); for (let i = 0; i < 5; i++) sf(tFive - 0.1 + i * 0.09, 'tick', -18); sf(tNow + 0.05, 'whoosh', -16); sf(tWhy, 'rewind', -12); sf(tB - 0.12, 'whoosh', -10); sf(tChug, 'crack', -12); sf(tChug + 0.35, 'gulp', -14);
  sf(tC - 0.18, 'whoosh', -10); sf(tC + 0.3, 'pour', -16); for (let i = 0; i < 15; i++) sf(tC + 0.35 + i * 0.055, 'pop', -22); sf(tD - 0.12, 'whoosh', -12); sf(tHeart, 'whoosh', -14); sf(tHeart + 0.2, 'heartbeat', -6);
  sf(tD3, 'whoosh', -14); sf(tE - 0.12, 'whoosh', -12); sf(tE + 0.05, 'tick', -16); sf(tBad, 'thump', -7); sf(tF0, 'whoosh', -14); sf(tF0 + 0.3, 'arrhythmia', -7); sf(tG, 'alarm', -14); sf(tShk, 'thump', -8); sf(tShk, 'rattle', -12);
  sf(tThats - 0.3, 'whoosh', -12); sf(tBr, 'zap', -14); sf(tH - 0.12, 'whoosh', -12); sf(tFour - 0.4, 'whoosh', -15); sf(tCl + 0.9, 'stamp', -10); sf(tThis, 'lowhit', -4); sf(tThis + 0.05, 'sting', -10); sf(tThis + 0.5, 'slurp', -14);
  return { dur, scenes: S, lines: [], fx, post, sound: { duration: dur, sfx, music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tB, 'ward'], [tB, tC, 'room'], [tD, tD2, 'room'], [tD3, tF0, 'room'], [tG, tBr, 'ward'], [tH, tCl, 'ward'], [tThis, END, 'ward']] },
    exempt: S.filter((s) => s.set === 'board' || s.so.part === 'I').flatMap((s) => s.beats.map((b) => b.n)) };
}
