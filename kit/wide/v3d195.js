// kit/wide/v3d195.js (s195 READY-D, 2026-11-25): the creator's notes on READY-C, applied to a COPY of v3c195.js (which is untouched).
// Same script, same untouched one-take voice, same timeline. Plates: kit/plates/sets195d.js -> _work/plates_d (render with --plates plates_d).
//  1. the hook = the words, a new picture per phrase: "This guy drank" (dorm party, mid-chug, big) -> "five energy drinks" (new angle, the five cans
//     pop) -> "in an hour" (push to the wall clock: a time-lapse, the light goes out) -> "Now he's in the hospital" (whip to the ER) -> "Here's why"
//     (the ER clock spins back an hour) -> the same dorm, dark: match cut clock to clock.
//  2. bigger people everywhere (closer plate cameras); 3. a new ER (three-quarter + low side, curtains, IV, the monitor glowing beside him,
//     a warm pool vs the cool window, fog); 4. the elephant gag OUTDOORS; 5. new boards (v3d195gfx.js: each its own design language).
// CONTINUITY (one rule): the hour is 12:00-1:00 AM, the ER is 1:05. 12:00 = the roommates hype his first can, light ON. The time-lapse: the light
// goes out (they went to bed). From the rewind on (12:05+) the room is dark, the roommates are lumps asleep in the bunk bed (no faces).
// Desk cans: 5 slots; empties only grow with story time (12:05 one, 12:20 two, 12:40 four).
import { tl, wAt, P, SC, caps } from './v3lib.js';
import { PL, loadPlates, regPlate, layer, pt, ppm, quad, contact, glow, onQuad, clockHands, can2D, PW, PH } from './v3cplates.js';
import { ACTIONS, joints, CAST } from './people.js';
import './v3dacts.js';
import * as G from './v3d195gfx.js';
import './p14sets.js';
const ANG = ['dorm_p_lit', 'dorm_p_dark', 'dorm_q_lit', 'dorm_q_dark', 'er_c', 'er_d', 'hall_b'];
await loadPlates(ANG);
const T = await tl(globalThis.V3_STUB || 's195-five-energy-drinks');
const L0 = (n) => T.lines[n - 1].t0, w = (n, s, k) => wAt(T, n, s, k);
const { sin, cos, max, min, PI, abs, floor, exp, hypot, tan } = Math, cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k, CLK = 1.45;
// ---------- project a 3D set point (metres) into a plate with its camera (meta.cam): [x, y, ppm] ----------
function proj(ang, p) { const c = PL[ang].meta.cam, P0 = c.pos, L = c.look, n = (v) => { const l = hypot(...v); return v.map((q) => q / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const f = n([L[0] - P0[0], L[1] - P0[1], L[2] - P0[2]]), r = n(cr(f, [0, 1, 0])), u = cr(r, f), v = [p[0] - P0[0], p[1] - P0[1], p[2] - P0[2]], z = dot(v, f), th = tan((c.fov || 40) * PI / 360);
  return [(dot(v, r) / (z * th * (PW / PH)) + 1) / 2 * PW, (1 - dot(v, u) / (z * th)) / 2 * PH, PH / 2 / (z * th)]; }
// ---------- the story clock (minutes after midnight) ----------
let K = {}; const clockAt = (t) => { if (t < K.tA3) return t / 60; if (t < K.tNow) return lerp(0, 60, ss((t - K.tA3) / (K.tNow - K.tA3 - 0.04))); if (t < K.tWhy) return 65 + (t - K.tNow) / 60;
  if (t < K.tB) return lerp(65, 5, ss((t - K.tWhy) / (K.tB - K.tWhy - 0.05))); if (t < K.tD) return 5 + (t - K.tB) / 30; if (t < K.tE) return lerp(5.2, 20, ss((t - K.tD) / 0.7)); if (t < K.tG) return lerp(20, 40, ss((t - K.tE) / 0.7)); return 65 + (t - K.tG) / 60; };
const hud = (m) => { const mm = Math.round(m) % 720, h = floor(mm / 60), mi = mm % 60; return `${h === 0 ? 12 : h}:${String(mi).padStart(2, '0')} AM`; };
// ---------- placing people on plate points at real size (head ~ headM across) ----------
function place(ang, key, who, act0, o0 = {}, headM = 0.25, f = 1) { const [hx, hy] = pt(ang, key), cs = (CAST[who] || CAST.you).s || 1, s = headM * ppm(ang, key) / (62 * 2.4 * cs), sc = s * cs * 2.4;
  const J = joints(ACTIONS[act0](0, o0)), x = hx - J.Hd[0] * sc * f, y = hy - J.Hd[1] * sc, cx = x + lerp(J.S[0], J.H[0], 0.3) * sc * f, cy = y + lerp(J.S[1], J.H[1], 0.3) * sc;
  return { x, y, s, f, r: 31 * sc, hx, hy, chest: [cx, cy] }; }
// a standing roommate behind the desk: x from the 3D spot, the size from its depth, and his feet put just under the desk-top line (the desk hides the legs)
function placeStand(ang, spot, who, act0, deskY, f, capR) { const [hx0, hyT] = proj(ang, spot), cs = (CAST[who] || CAST.you).s || 1, J = joints(ACTIONS[act0](0, {})), y = deskY + 70;
  const sc = min((y - hyT) / -J.Hd[1], capR / 31), s = sc / (cs * 2.4), hy = y + J.Hd[1] * sc, x = hx0 - J.Hd[0] * sc * f; return { x, y, s, f, hx: hx0, hy, r: 31 * sc }; }
// ---------- cameras ----------
const CAMS = []; const clampC = (c) => { const hw = 540 / c.z, hh = 960 / c.z; return { x: min(max(c.x, hw), PW - hw), y: min(max(c.y, hh), PH - hh), z: c.z }; };
function KC(t0, keys, plate = true) { const f0 = (tA) => { let i = 0; while (i + 1 < keys.length && tA >= keys[i + 1][0]) i++; const a = keys[i], b = keys[min(i + 1, keys.length - 1)]; if (a === b || tA <= a[0]) return { x: a[1], y: a[2], z: a[3] };
    const u = ss((tA - a[0]) / (b[0] - a[0])); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) }; };
  const f = plate ? (tA) => clampC(f0(tA)) : f0; CAMS.push({ t0, f }); return (tl) => f(t0 + tl); }
const camNow = (t) => { let c = CAMS[0]; for (const q of CAMS) if (t >= q.t0) c = q; return c.f(t); };
const scr = (t, p) => { const c = camNow(t); return [(p[0] - c.x) * c.z + 540, (p[1] - c.y) * c.z + 960, c.z]; };
const OC = new OffscreenCanvas(1080, 1920), og = OC.getContext('2d');
const boardPic = (fn, u) => { og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920); fn(og, u); return OC; };
// the desk cans: 5 slots (x, z on the desk top); state per slot: 'full' | 'empty' | 'hand' (hidden: it's in his hand)
const SLOTS = [[-0.18, -0.3], [-0.04, -0.34], [0.1, -0.29], [0.26, -0.32], [0.42, -0.36]], COLS = ['#1E9BF0', '#2BD46A', '#1E9BF0', '#2BD46A', '#1E9BF0'];
function canState(m, lapse = -1) { if (lapse >= 0) return SLOTS.map((_, i) => (i === 0 ? 'hand' : lapse > i / 5 ? 'empty' : 'full'));   // the time-lapse: he drinks one after the other
  if (m < 1) return ['hand', 'full', 'full', 'full', 'full']; if (m < 15) return ['empty', 'hand', 'full', 'full', 'full']; if (m < 30) return ['empty', 'empty', 'full', 'full', 'full']; return ['empty', 'empty', 'empty', 'empty', 'full']; }
// the party mess in the opening: the ROOMMATES' empty soda cans (red / silver / blue, no bolt) + a chip bag; his five energy cans stay the count
const SODA = [[-0.44, -0.14, '#D8323C', 1], [-0.3, -0.1, '#C9CED6', 0.2], [-0.08, -0.12, '#2F6FB8', 1], [0.16, -0.1, '#D8323C', 0.2], [0.36, -0.12, '#C9CED6', 1], [0.55, -0.2, '#D8323C', 1]];
function partyMess(g, ang, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a;
  { const [x, y, pp] = proj(ang, [-0.62, 0.79, -0.25]), w2 = 0.22 * pp, h2 = 0.12 * pp; g.save(); g.translate(x, y); g.rotate(-0.15); g.fillStyle = '#F2B632'; g.beginPath(); g.moveTo(-w2 / 2, 0); g.lineTo(-w2 / 2 + 6, -h2); g.lineTo(w2 / 2 - 4, -h2 + 8); g.lineTo(w2 / 2, 0); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = G.INK; g.stroke();
    g.fillStyle = '#D8323C'; g.fillRect(-w2 * 0.3, -h2 * 0.7, w2 * 0.6, h2 * 0.35); for (let i = 0; i < 4; i++) { g.fillStyle = '#E8A040'; g.beginPath(); g.ellipse(-w2 * 0.2 + i * w2 * 0.15, -h2 * 0.05, 9, 5, i, 0, 7); g.fill(); } g.restore(); }
  for (const [sx, sz, col, lie] of SODA) { const [x, y, pp] = proj(ang, [sx, 0.79, sz]), h = 0.12 * pp, w2 = h * 0.5; contact(g, x, y, h * 0.45, h * 0.1, 0.7); g.save(); g.translate(x, y); if (lie > 0.5) { g.rotate(PI / 2 - 0.2); g.translate(w2 * 0.5, h * 0.45); }
    const gr = g.createLinearGradient(-w2 / 2, 0, w2 / 2, 0); gr.addColorStop(0, col); gr.addColorStop(0.4, '#FFFFFF'); gr.addColorStop(0.55, col); gr.addColorStop(1, '#3A2A30'); g.fillStyle = gr; g.beginPath(); g.moveTo(-w2 / 2, 0); g.lineTo(-w2 / 2 + 3, -h * 0.45); g.lineTo(-w2 / 2 - 2, -h * 0.6); g.lineTo(-w2 / 2 + 2, -h); g.lineTo(w2 / 2 - 2, -h); g.lineTo(w2 / 2 + 3, -h * 0.55); g.lineTo(w2 / 2 - 2, -h * 0.4); g.lineTo(w2 / 2, 0); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = G.INK; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = h * 0.06; g.beginPath(); g.moveTo(-w2 / 2, -h * 0.3); g.quadraticCurveTo(0, -h * 0.42, w2 / 2, -h * 0.28); g.stroke(); g.restore(); }
  g.restore(); }
function clockFace(g, c, r) { contact(g, c[0] + r * 0.12, c[1] + r * 0.16, r * 1.25, r * 1.25, 0.5); g.save(); g.fillStyle = '#22262E'; g.beginPath(); g.arc(c[0], c[1], r * 1.1, 0, 7); g.fill(); const fg2 = g.createRadialGradient(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.1, c[0], c[1], r * 1.05); fg2.addColorStop(0, '#FFFFFF'); fg2.addColorStop(1, '#D6D2C6'); g.fillStyle = fg2;
  g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = G.INK; g.beginPath(); g.arc(c[0], c[1], r * 1.1, 0, 7); g.stroke(); g.restore(); }
function deskCans(g, ang, st, t, glowAt = null) { for (let i = 0; i < 5; i++) { if (st[i] === 'hand') continue; const [x, y, pp] = proj(ang, [SLOTS[i][0], 0.79, SLOTS[i][1]]), h = 0.155 * pp;
    contact(g, x, y, h * 0.42, h * 0.1, 0.8);
    if (st[i] === 'empty') { g.save(); g.translate(x, y); if (i % 2) { g.rotate(PI / 2 - 0.1); g.translate(h * 0.22, h * 0.5); } g.scale(1.1, 0.78); can2D(g, 0, 0, h, COLS[i], { a: 0.95 }); g.strokeStyle = 'rgba(18,14,24,0.55)'; g.lineWidth = h * 0.03; g.beginPath(); g.moveTo(-h * 0.2, -h * 0.55); g.lineTo(h * 0.05, -h * 0.45); g.lineTo(-h * 0.1, -h * 0.3); g.stroke(); g.restore(); }
    else can2D(g, x, y, h, COLS[i]);
    if (glowAt) { const k = glowAt(i); if (k > 0) glow(g, x, y - h * 0.5, h * 1.6, 'rgba(255,225,74,0.95)', k); } } }

export default function spec() {
  const S = [], dur = T.dur, END = dur;
  // phrase cuts on the measured pauses in the take (silencedetect: 2.92 "Now", 4.38 "Here's", 26.15 "This guy"), else the letter estimates
  const tA2 = w(1, 'five') - 0.06, tA3 = w(1, 'in') - 0.05, tNow = 2.9, tWhy = 4.36, tB = L0(2) - 0.06, tChug = w(2, 'chugging');
  const tC = L0(3), tD = L0(4), tHeart = w(4, 'heart'), tHands = w(4, 'hands'), tShake = w(4, 'shake'), tE = L0(5), tBad = w(5, 'bad');
  const tF0 = L0(6), tF = L0(6) + 0.5, tG = L0(7), tShk = w(7, 'shaking'), tThats = max(w(7, "that's"), 21.38), tBr = tThats + 0.22, tH = L0(8), tFour = w(8, 'four'), tCl = w(8, 'most') - 0.1, tThis = 26.12, tEle = w(8, 'elephant');
  const tD2 = tHeart + 0.6, tD3 = tHands - 0.25, tLand = tThis + G.SAV_LAND;
  K = { tA3: tNow, tNow, tWhy, tB, tD, tE, tG };
  const P5 = (n, ...a) => S.push(SC(n, ...a));
  const deskY = (ang) => proj(ang, [0, 0.79, -0.45])[1];
  // the opening cast (the same 3D spots in both angles)
  const opening = (ang, t0, chugO) => { const dy = pt(ang, 'deskTop')[1], me = place(ang, 'head', 'you05', 'chug', {}, 0.3, 1), rl = placeStand(ang, [-0.31, 1.62, -1.42], 'jax', 'calmCheer', dy, 1, me.r * 0.74), rr = placeStand(ang, [0.33, 1.62, -1.4], 'roomie', 'calmCheer', dy, -1, me.r * 0.74);
    return { me, rl, rr, people: [
      { ...P('rmL', 'jax', rl.x, [[-2, 'calmCheer', { ph: 0.1 }]], { y: rl.y, s: rl.s, f: 1, z: 1, touch: true }), air: true, clipBelow: dy - 4 },
      { ...P('rmR', 'roomie', rr.x, [[-2, 'calmCheer', { ph: 0.55, nod: 1 }]], { y: rr.y, s: rr.s, f: -1, z: 2, touch: true }), air: true, clipBelow: dy - 4 },
      { ...P('you', 'you05', me.x, [[-1.6, 'chug', chugO]], { y: me.y, s: me.s, z: 9, touch: true }), air: true, clipBelow: dy - 6 }] }; };
  const chugOpen = { up: 0.4, down: 99, ex: 'determined' };
  // ===== A. FRAME 0 -> "Now": ONE continuous move (boss 11-25 after the creator saw READY-D r1: the intro was too many cuts).
  // The dorm party (light on): HIM big and mid-chug, the roommates calm at his sides; a slow creep in while his five cans glow one by one on
  // "five energy drinks"; then a fast push into his face on "in an hour" -> a MATCH CUT on his head into the hospital bed. =====
  { const ang = 'dorm_p_lit', O = opening(ang, 0, chugOpen), me = O.me; K.A1 = O;
    const cs = (CAST.you05 || CAST.you).s || 1, sc = me.s * cs * 2.4, hAt = (t) => { const J = joints(ACTIONS.chug(t + 1.6, chugOpen)); return [me.x + J.Hd[0] * sc, me.y + J.Hd[1] * sc]; };
    const hN = hAt(tNow - 0.02), cx0 = (O.rl.hx + O.rr.hx) / 2, cy0 = me.hy + 260; K.zM = 2.3; K.hN = hN;
    const cam = KC(0, [[0, cx0, cy0, 1.0], [tA2 + 0.3, cx0, cy0 - 14, 1.03], [tNow - 0.42, cx0, cy0 - 40, 1.06], [tNow, hN[0], hN[1], K.zM]]);
    const pop = (i) => { const t0 = tA2 + 0.08 + i * 0.17; return (t) => cl((t - t0) / 0.08) * (1 - 0.55 * cl((t - t0 - 0.3) / 0.35)); }, P_ = [1, 2, 3, 4].map((i) => pop(i)), Pm = pop(0);
    P5(ang, 0, tNow, () => ({ people: O.people, so: { part: 'A1' },
      fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => { partyMess(g, ang); deskCans(g, ang, canState(0), t, (i) => (i ? P_[i - 1](t) : 0)); const k = Pm(t), h = hAt(t); if (k > 0) glow(g, h[0] + me.r * 1.2, h[1] + me.r * 0.4, me.r * 1.5, 'rgba(255,225,74,0.95)', k); } }), layer(ang, 'fg', { d: 1.4 })],
      beats: [[0, tNow, cam, 'A dorm party: one move, push into his face']] })); }
  // ===== B. "Now he's in the hospital": match cut on his head (same place, same size) into the ER bed, pull back to the room; "here's why": tilt up to the clock, it spins back =====
  { const ang = 'er_c', p = place(ang, 'head', 'you05', 'bedHead', {}, 0.27, -1), clk = pt(ang, 'clock'), cr = CLK * hypot(pt(ang, 'clockR')[0] - clk[0], pt(ang, 'clockR')[1] - clk[1]), Q = quad(ang, 'monitor'); K.erC = p;
    const zM = K.A1.me.r * K.zM / p.r, cx = (p.hx + (Q[0][0] + Q[1][0]) / 2) / 2 + 100, cy = (p.hy + (Q[0][1] + Q[2][1]) / 2) / 2 + 260;
    const cam = KC(tNow, [[tNow, p.hx, p.hy, zM], [tNow + 0.6, cx + 30, cy + 20, 1.12], [tWhy - 0.05, cx, cy, 1.16], [tWhy + 0.12, cx, cy - 30, 1.18], [tWhy + 0.42, clk[0], clk[1] + 40, 1080 / (cr * 3.4)], [tB - 0.12, clk[0], clk[1], 1080 / (cr * 2.9)], [tB, clk[0], clk[1], 1080 / (cr * 2.6)]]);
    P5(ang, tNow, tB, () => ({ people: [{ ...P('you', 'you05', p.x, [[tNow - 1, 'bedHead', { exAt: [[0, 'scared'], [1.0, 'pain'], [1.5, 'scared']], lookAt: [[0, 0], [1.35, 1]], gasp: 1.0, startle: 1.0 }]], { y: p.y, s: p.s, f: -1 }), air: true, clipBelow: p.hy + p.r * 0.95 }],
      so: { part: 'B' }, fore: [layer(ang, 'blanket', { tf: (t) => ({ ax: 600, ay: 2400, sy: 1 + 0.008 * sin(t * 2 * PI * 0.5) }) }), layer(ang, 'rails')], beats: [[tNow, tB, cam, 'B ER: match cut on his head, pull back, the clock']] })); }
  // ===== C. an hour earlier: the same dorm, dark (match cut: the ER clock -> the dorm clock, pull back); the big test; he chugs; whip-zoom into the can =====
  { const ang = 'dorm_p_dark', p = place(ang, 'head', 'you05', 'chug', {}, 0.25, 1), clk = pt(ang, 'clock'), hd = [p.hx, p.hy], cr = CLK * hypot(pt(ang, 'clockR')[0] - clk[0], pt(ang, 'clockR')[1] - clk[1]); K.dormP = p;
    const zc = 1080 / (cr * 2.6), mo = [hd[0] + 0.95 * p.r, hd[1] + 0.35 * p.r], cam = KC(tB, [[tB, clk[0], clk[1], zc], [tB + 0.95, hd[0] + 50, hd[1] + 260, 1.14], [tChug - 0.3, hd[0] + 40, hd[1] + 230, 1.2], [tC - 0.22, mo[0], mo[1] + 40, 1.7], [tC, mo[0], mo[1], 3.4]]);
    P5(ang, tB, tC, () => ({ people: [{ ...P('you', 'you05', p.x, [[tB - 1, 'chug', { up: tChug - (tB - 1) - 0.05, down: tC - (tB - 1) + 1.5, ex: 'focus' }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'C' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, canState(5), t) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tB, tC, cam, 'C dorm night: the big test, chugging']] })); }
  // ===== line 3: the cafe board (the can from the whip-zoom pours; fifteen cups land and fill) =====
  S.push(SC('board', tC, tD, () => ({ so: { bg: '#1A0E08', diagram: true, draw: (g, tl2) => G.cafeBoard(g, tl2) }, beats: [[tC, tD, KC(tC, [[tC, 540, 960, 1], [tD, 540, 990, 1.06]], false), 'C2 the cafe pour']] })));
  // ===== D. minute twenty (dorm from the right, dark): he clutches his chest -> push INTO the chest -> the heart pounds -> back out: his hands shake =====
  { const ang = 'dorm_q_dark', p = place(ang, 'head', 'you05', 'clutch', {}, 0.25, 1), hd = [p.hx, p.hy], ch = p.chest; K.dormQ = p; K.chestB = ch;
    const cam = KC(tD, [[tD, hd[0] - 40, hd[1] + 330, 1.12], [tHeart - 0.1, hd[0] - 30, hd[1] + 300, 1.2], [tD2, ch[0], ch[1], 2.8]]);
    P5(ang, tD, tD2, () => ({ people: [{ ...P('you', 'you05', p.x, [[tD - 1, 'clutch', { at: tHeart - (tD - 1) - 0.1, ex: 'worried' }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'D1' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, canState(20), t) })], beats: [[tD, tD2, cam, 'D1 dorm right: heart starts pounding']] }));
    S.push(SC('board', tD2, tD3, () => ({ so: { bg: '#260610', diagram: true, draw: (g, tl2) => G.chestBoard(g, tl2 + (tD2 - tHeart - 0.1), 1.4) }, beats: [[tD2, tD3, KC(tD2, [[tD2, 540, 960, 1], [tD3, 540, 945, 1.0]], false), 'D2 the chest cutaway: pounding']] })));
    const cam3 = KC(tD3, [[tD3, ch[0], ch[1], 2.8], [tD3 + 0.65, hd[0] - 20, hd[1] + 300, 1.22], [tE, hd[0] - 25, hd[1] + 290, 1.28]]);
    P5(ang, tD3, tE, () => ({ people: [{ ...P('you', 'you05', p.x, [[tD3 - 1, 'handsUp', { at: tShake - (tD3 - 1) - 0.25 }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'D3' }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, canState(20), t) })], beats: [[tD3, tE, cam3, 'D3 pull back: his hands shake']] })); }
  // ===== E. minute forty (dorm front, dark): the clock jumps; "it gets bad": he recoils, the light goes red, push-in + roll -> into the chest =====
  { const ang = 'dorm_p_dark', p = K.dormP, hd = [p.hx, p.hy], ch = p.chest, clk = pt(ang, 'clock'); K.chestA = ch;
    const cam = KC(tE, [[tE, (clk[0] + hd[0]) / 2 + 40, (clk[1] + hd[1]) / 2 + 200, 1.06], [tE + 0.75, (clk[0] + hd[0]) / 2 + 20, (clk[1] + hd[1]) / 2 + 220, 1.1], [tBad - 0.1, hd[0] + 30, hd[1] + 180, 1.5], [tF0, hd[0] + 20, hd[1] + 170, 1.65], [tF, ch[0], ch[1], 3.4]]);
    P5(ang, tE, tF, () => ({ people: [{ ...P('you', 'you05', p.x, [[tE - 1, 'recoil', { at: tBad - (tE - 1) - 0.15 }]], { y: p.y, s: p.s }), air: true, clipBelow: pt(ang, 'deskTop')[1] - 6 }],
      so: { part: 'E', red: (t) => ss((t - tBad + 0.1) / 0.5) }, fore: [layer(ang, 'mid', { after: (g, tl2, v, t) => deskCans(g, ang, canState(40), t) }), layer(ang, 'fg', { d: 1.4 })], beats: [[tE, tF, cam, 'E dorm: minute forty, it gets bad']] })); }
  // ===== F. the wiring misfires (inside the chest again) =====
  S.push(SC('board', tF, tG, () => ({ so: { bg: '#071426', diagram: true, draw: (g, tl2) => G.wiresBoard(g, tl2 + (tF - tF0)) }, beats: [[tF, tG, KC(tF, [[tF, 540, 960, 1], [tG, 540, 975, 1.05]], false), 'F the wiring misfires']] })));
  // ===== G. the ER, low side angle: his whole body shakes under the blanket; the monitor alarms; push INTO his head =====
  { const ang = 'er_d', p = place(ang, 'head', 'you05', 'bedHead', {}, 0.27, -1), hd = [p.hx, p.hy]; K.erD = p;
    const cam = KC(tG, [[tG, hd[0] - 60, hd[1] - 40, 1.0], [tShk, hd[0] - 50, hd[1] - 30, 1.06], [tThats - 0.35, hd[0] + 10, hd[1] + 30, 1.35], [tBr, hd[0], hd[1], 4.5]]);
    P5(ang, tG, tBr, () => ({ people: [{ ...P('you', 'you05', p.x, [[tG - 1, 'bedHead', { ex: 'scared', lookAt: [[0, 0]], shake: [[tShk - (tG - 1) - 0.1, 99, 1]], shakeEx: 'pain' }]], { y: p.y, s: p.s, f: -1 }), air: true, clipBelow: p.hy + p.r * 0.95 }],
      so: { part: 'G' }, fore: [layer(ang, 'blanket', { tf: (t) => { const k = cl((t - tShk + 0.1) / 0.3); return { ax: 600, ay: 2100, dx: 8 * k * sin(t * 31), dy: 6 * k * sin(t * 43), sy: 1 + 0.014 * k * sin(t * 37) }; } }), layer(ang, 'rails')],
      beats: [[tG, tBr, cam, 'G ER side: shaking under the blanket']] })); }
  S.push(SC('board', tBr, tH, () => ({ so: { bg: '#12082A', diagram: true, draw: (g, tl2) => G.stormBoard(g, tl2) }, beats: [[tBr, tH, KC(tBr, [[tBr, 540, 960, 1], [tH, 540, 960, 1.06]], false), 'G2 the storm in his head']] })));
  // ===== H. the ER hallway, close: the doctor holds up his clipboard; push into it (frame-in-frame) =====
  { const ang = 'hall_b', p = place(ang, 'head', 'doctor', 'docBoard', {}, 0.25, -1), hd = [p.hx, p.hy]; K.doc = p;
    K.clipR = (t) => { const k = cl((t - tH - 0.1) / 0.3), cw = 3.1 * p.r, chh = cw * 1400 / 860, cx = p.chest[0] - 0.1 * p.r, cy = p.chest[1] + 2.9 * p.r + (1 - k) * 40; return [cx - cw / 2, cy - chh / 2, cw, chh, k]; };
    const R0 = K.clipR(tCl), cc = [R0[0] + R0[2] / 2, R0[1] + R0[3] / 2];
    const cam = KC(tH, [[tH, hd[0], hd[1] + 2.4 * p.r, 1.0], [tFour - 0.55, hd[0], hd[1] + 2.6 * p.r, 1.08], [tCl, cc[0], cc[1] + R0[3] * 0.014, 1400 / R0[3]]]);
    P5(ang, tH, tCl, () => ({ people: [{ ...P('doc', 'doctor', p.x, [[tH - 1, 'docBoard', { at: 1.05 }]], { y: p.y, s: p.s, f: -1 }), air: true }],
      so: { part: 'H' }, fore: [(g, tl2, v, t) => clipInHand(g, t)], beats: [[tH, tCl, cam, 'H hall: the doctor, the clipboard']] })); }
  S.push(SC('board', tCl, tThis, () => ({ so: { bg: '#16243A', diagram: true, draw: (g, tl2) => G.clipDBoard(g, tl2 + (tCl - tH)) }, beats: [[tCl, tThis, KC(tCl, [[tCl, 540, 960, 1], [tThis, 540, 1000, 1.06]], false), 'H2 four cups max']] })));
  // ===== I. THE TWIST, outdoors: a huge elephant thumps down on the savanna with a giant can. Music stops, a thud + dust + shake, the trumpet on "elephant" =====
  S.push(SC('board', tThis, END, () => ({ so: { bg: '#7EC0F0', part: 'I', draw: (g, tl2) => G.savannaBoard(g, tl2) }, beats: [[tThis, END, KC(tThis, [[tThis, 540, 980, 1.0], [tLand, 540, 960, 1.02], [END, 540, 940, 1.03]], false), 'I twist: the elephant outdoors']] })));

  // ---------- living details inside the plates ----------
  const dormLive = (ang) => (g, tl2, v, so, t) => { const dark = /dark/.test(ang);
    if (so.dark) { const k = so.dark(t); if (k > 0) { g.save(); g.globalAlpha = k; g.drawImage(PL['dorm_p_dark'].img.back, 0, 0, PW, PH); g.restore(); } }
    const lp = proj(ang, [0.5, 1.17, -0.6]), lit = !dark && !(so.dark && so.dark(t) > 0.5);
    glow(g, lp[0], lp[1], 380, 'rgba(255,200,120,0.6)', (dark || so.dark ? 0.85 : 0.45) + 0.05 * sin(t * 3.1));
    const lt = proj(ang, [-0.52, 0.95, -0.5]); glow(g, lt[0], lt[1] - 90, 300, 'rgba(140,190,255,0.5)', 0.4 + 0.1 * sin(t * 1.7));   // the laptop's glow on his face
    if (!/_q_/.test(ang)) { const c = pt(ang, 'clock'), r = CLK * hypot(pt(ang, 'clockR')[0] - c[0], pt(ang, 'clockR')[1] - c[1]), m = clockAt(t);   // a bigger 2D clock face over the plate's clock (reads at phone size)
      clockFace(g, c, r);
      if (so.part === 'A3') for (let i = 3; i >= 1; i--) { g.save(); g.globalAlpha = 0.16 * (4 - i); clockHands(g, c, r * 0.95, clockAt(t - i * 0.03)); g.restore(); }   // motion trails on the time-lapse
      clockHands(g, c, r * 0.95, m, { sec: (t * 6) % 60 }); }
    if (!lit) for (let i = 0; i < 9; i++) { const ph = (t * 0.05 + i * 0.111) % 1, x = lp[0] - 300 + 560 * ((i * 0.37) % 1) + 30 * sin(t * 0.6 + i), y = lp[1] + 300 - 600 * ph; g.fillStyle = `rgba(255,235,190,${0.5 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); }   // dust in the lamp light
    if (so.red) { const k = so.red(t); if (k > 0) { g.save(); g.globalAlpha = 0.3 * k; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#FF4A3A'; g.fillRect(0, 0, PW, PH); g.restore(); } }
    const p = /_q_/.test(ang) ? (K.dormQ || K.A2.me) : (K.dormP || K.A1.me); contact(g, p.hx, p.hy + p.r * 3.4, p.r * 2.6, p.r * 0.5, 0.35); };
  for (const a of ['dorm_p_lit', 'dorm_p_dark', 'dorm_q_lit', 'dorm_q_dark']) regPlate(a, dormLive(a));
  const erLive = (ang, key) => (g, tl2, v, so, t) => { const Q = quad(ang, 'monitor'), al = ang === 'er_d' ? cl((t - tShk) / 0.2) : 0;
    onQuad(g, Q, (q) => G.monitorScreenD(q, t, { f: 2.6 + 1.2 * al, chaos: al, alarm: al > 0, blink: al > 0 ? 2.5 : 1.25 }));
    glow(g, (Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2, 340, al > 0 && sin(t * 2 * PI * 1.25) > 0 ? 'rgba(255,60,50,0.55)' : 'rgba(60,240,138,0.45)', 0.7);
    if (ang === 'er_c') { const c = pt(ang, 'clock'), r = CLK * hypot(pt(ang, 'clockR')[0] - c[0], pt(ang, 'clockR')[1] - c[1]); clockFace(g, c, r); clockHands(g, c, r * 0.95, clockAt(t), { sec: (t * 6) % 60 }); }
    const p = K[key]; if (p) { const ix = p.hx + 1.55 * p.r, top = p.hy - 5.2 * p.r, bag = [ix - 0.42 * p.r, top + 0.25 * p.r, 0.84 * p.r, 1.15 * p.r];   // the IV drip beside his head
      g.save(); g.lineCap = 'round'; g.strokeStyle = G.INK; g.lineWidth = 16; g.beginPath(); g.moveTo(ix, top); g.lineTo(ix, p.hy + 3 * p.r); g.stroke(); g.strokeStyle = '#C9CED6'; g.lineWidth = 9; g.stroke();
      g.strokeStyle = G.INK; g.lineWidth = 10; g.beginPath(); g.moveTo(ix - 0.5 * p.r, top); g.lineTo(ix + 0.5 * p.r, top); g.stroke();
      g.fillStyle = 'rgba(214,238,250,0.85)'; g.beginPath(); g.roundRect(...bag, 0.2 * p.r); g.fill(); g.lineWidth = 5; g.strokeStyle = G.INK; g.stroke(); g.fillStyle = 'rgba(150,200,235,0.8)'; g.beginPath(); g.roundRect(bag[0] + 6, bag[1] + bag[3] * 0.35, bag[2] - 12, bag[3] * 0.6, 0.15 * p.r); g.fill();
      const dy = bag[1] + bag[3] + 0.35 * p.r; g.fillStyle = '#EEF6FB'; g.beginPath(); g.roundRect(ix - 0.1 * p.r, bag[1] + bag[3], 0.2 * p.r, 0.35 * p.r, 6); g.fill(); g.stroke(); const dk = (t * 1.3) % 1; g.fillStyle = '#7FC4F0'; g.beginPath(); g.arc(ix, bag[1] + bag[3] + 0.08 * p.r + dk * 0.22 * p.r, 5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(235,240,245,0.95)'; g.lineWidth = 5; g.beginPath(); g.moveTo(ix, dy); g.bezierCurveTo(ix + 0.2 * p.r, dy + 1.5 * p.r, p.hx + 0.6 * p.r, p.hy + 0.4 * p.r, p.hx + 0.2 * p.r, p.hy + 1.3 * p.r); g.stroke(); g.restore();
      g.save(); g.globalCompositeOperation = 'multiply'; const cg = g.createRadialGradient(p.hx, p.hy - p.r, p.r * 2, p.hx, p.hy - p.r, p.r * 9); cg.addColorStop(0, 'rgba(255,255,255,0)'); cg.addColorStop(1, 'rgba(70,110,170,0.55)'); g.fillStyle = cg; g.fillRect(0, 0, PW, PH); g.restore();   // cool falloff away from the pool
      g.save(); g.globalCompositeOperation = 'multiply'; const wg = g.createRadialGradient(p.hx, p.hy, p.r * 0.5, p.hx, p.hy, p.r * 4.5); wg.addColorStop(0, 'rgba(255,214,160,0.9)'); wg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = wg; g.fillRect(0, 0, PW, PH); g.restore();   // the warm pool on the pillow
      glow(g, p.hx, p.hy - p.r * 0.4, p.r * 3.2, 'rgba(255,196,128,0.55)', 0.5); contact(g, p.hx + 6, p.hy + p.r * 0.75, p.r * 1.5, p.r * 0.55, 0.9); }
    for (let i = 0; i < 7; i++) { const ph = (t * 0.04 + i * 0.143) % 1, x = (p ? p.hx : 800) - 500 + 900 * ((i * 0.41) % 1) + 30 * sin(t * 0.5 + i), y = (p ? p.hy : 1800) - 900 * ph; g.fillStyle = `rgba(200,225,255,${0.45 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } };   // dust in the beam
  regPlate('er_c', erLive('er_c', 'erC')); regPlate('er_d', erLive('er_d', 'erD'));
  regPlate('hall_b', (g, tl2, v, so, t) => { const p = K.doc; contact(g, p.hx, p.hy + 9.5 * p.r, 3 * p.r, 0.6 * p.r, 0.6); });
  function clipInHand(g, t) { const [x, y, cw, chh, k] = K.clipR(t); if (k <= 0) return; const pic = boardPic(G.clipDBoard, t - tH); g.save(); g.globalAlpha *= k; g.translate(x + cw / 2, y + chh / 2); g.drawImage(pic, 110, 240, 860, 1400, -cw / 2, -chh / 2, cw, chh); g.restore(); }

  // ---------- portals: the push INTO the chest / head ----------
  const portals = [
    { t0: tHeart + 0.1, t1: tD2, at: (t) => scr(t, K.chestB), fn: (t) => boardPic((g, u) => G.chestBoard(g, u, 1.4), t - tHeart - 0.1), open: true },
    { t0: tD3, t1: tD3 + 0.45, at: (t) => scr(t, K.chestB), fn: (t) => boardPic((g, u) => G.chestBoard(g, u, 1.4), t - tHeart - 0.1), open: false },
    { t0: tF0, t1: tF, at: (t) => scr(t, K.chestA), fn: (t) => boardPic(G.wiresBoard, t - tF0), open: true },
    { t0: tThats - 0.3, t1: tBr, at: (t) => scr(t, [K.erD.hx, K.erD.hy]), fn: (t) => boardPic(G.stormBoard, t - tBr), open: true },
  ];
  const drawPortal = (g, t, log) => { for (const q of portals) { if (t < q.t0 || t >= q.t1) continue; const u = (t - q.t0) / (q.t1 - q.t0), k = q.open ? ss(u) : 1 - ss(u), [x, y] = q.at(t), r = 30 + 2300 * k * k;
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.clip(); g.drawImage(q.fn(t), 0, 0); g.restore(); const ra = cl(min(u, 1 - u) / 0.12); g.save(); g.globalAlpha = ra; g.lineWidth = 14; g.strokeStyle = G.INK; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.stroke(); g.lineWidth = 5; g.strokeStyle = 'rgba(255,240,220,0.9)'; g.beginPath(); g.arc(x, y, r + 8, 0, 2 * PI); g.stroke(); g.restore(); log.zt = 1; } };
  // ---------- whips, rolls, shakes (the hook now uses the same moving transitions as the rest) ----------
  const whips = [{ t: tWhy + 0.27, n: 6, dy: 150 }, { t: tNow, n: 6, zoom: 0.16 }, { t: tB, n: 6, zoom: 0.18 }, { t: tC, n: 6, zoom: 0.2 }, { t: tD, n: 6, dx: 120 }, { t: tE, n: 5, dx: -110 }, { t: tH, n: 6, dx: 130 }];
  const fx = (t) => { const o = {}; for (const q of whips) { const d = abs(t - q.t); if (d < 0.14) { const a = 1 - d / 0.14; o.smear = { n: q.n, dx: (q.dx || 0) * a, dy: (q.dy || 0) * a, zoom: (q.zoom || 0) * a }; } }
    let roll = 0.065 * ss((t - tBad + 0.05) / 0.45) * (t < tF ? 1 : 0); roll += -0.03 * ss((t - tLand) / 0.5) * (t >= tLand ? 1 : 0); o.roll = roll;
    const imp = (t0, amp, len = 0.24) => (t >= t0 && t < t0 + len ? amp * (1 - (t - t0) / len) : 0), a = imp(tShk, 16, 0.3) + imp(tLand, 26, 0.45) + imp(tBad, 6, 0.2) + imp(tNow + 0.05, 3, 0.15);
    o.shake = [a * sin(t * 97), a * cos(t * 83)]; return o; };
  // ---------- the HUD clock (top, from the rewind on; not on the savanna) + captions (clear of faces) ----------
  const tThe = w(1, 'the') - 0.03, capY = (t) => { if (t >= tThis) return 430; if (t >= tA3 && t < tThe) return 340; if (t >= tCl) return 1420; if (t >= tC && t < tD) return 1420; return 1400; };
  const CB = caps(T, { em: ['five', 'hospital', 'chugging', 'fifteen', 'pounding', 'shake', 'bad', 'wrong', 'seizure', 'four', 'elephant'], col: '#3CF08A', yAt: capY, px: 80 });
  const post = (g, t, log) => { drawPortal(g, t, log);
    if (t >= tCl - 0.22 && t < tCl) { g.save(); g.globalAlpha = ss((t - tCl + 0.22) / 0.22); g.drawImage(boardPic(G.clipDBoard, t - tH), 0, 0); g.restore(); }
    if (t >= tB + 0.9 && t < tThis) { const s = hud(clockAt(t)); g.save(); g.fillStyle = 'rgba(10,12,20,0.78)'; g.beginPath(); g.roundRect(600, 236, 400, 88, 44); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(60,240,138,0.6)'; g.stroke();
      g.font = '900 54px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3CF08A'; g.fillText(s, 800, 282); g.restore(); log.hud.push([600, 236, 1000, 324]); }
    CB(g, max(t, 0.2), log); };
  // ---------- sound ----------
  const sfx = []; const sf = (t, name, gain = -10) => sfx.push({ t: +max(0, t).toFixed(3), name, gain });
  sf(0, 'cheer', -18); sf(0.25, 'gulp', -14); sf(1.2, 'gulp', -16); for (let i = 0; i < 5; i++) sf(tA2 + 0.08 + i * 0.17, 'pop', -16);
  sf(tNow - 0.45, 'whoosh', -11); sf(tNow, 'beepfast', -14); sf(tWhy, 'rewind', -12); sf(tB - 0.12, 'whoosh', -10); sf(tChug, 'crack', -12); sf(tChug + 0.35, 'gulp', -14);
  sf(tC - 0.18, 'whoosh', -10); sf(tC + 0.12, 'pour', -14); for (let i = 0; i < 15; i++) sf(tC + 0.18 + i * 0.062, 'pop', -22); sf(tD - 0.12, 'whoosh', -12); sf(tHeart, 'whoosh', -14); sf(tHeart + 0.2, 'heartbeat', -6);
  sf(tD3, 'whoosh', -14); sf(tE - 0.12, 'whoosh', -12); sf(tE + 0.05, 'tick', -16); sf(tBad, 'thump', -7); sf(tF0, 'whoosh', -14); sf(tF0 + 0.3, 'arrhythmia', -7); sf(tF0 + 0.6, 'zap', -16); sf(tG, 'alarm', -14); sf(tShk, 'thump', -8); sf(tShk, 'rattle', -12);
  sf(tThats - 0.3, 'whoosh', -12); sf(tBr, 'zap', -14); sf(tH - 0.12, 'whoosh', -12); sf(tFour - 0.4, 'whoosh', -15); sf(tCl + 0.95, 'stamp', -10);
  sf(tLand, 'giant', -3); sf(tLand, 'lowhit', -8); sf(tEle - 0.05, 'sting', -9); sf(tThis + 0.85, 'slurp', -14);
  return { dur, scenes: S, lines: [], fx, post, sound: { duration: dur, sfx, music: { t0: 0, t1: tThis, gainRel: -18 }, beds: [[0, tNow, 'room'], [tNow, tB, 'ward'], [tB, tC, 'room'], [tD, tD2, 'room'], [tD3, tF0, 'room'], [tG, tBr, 'ward'], [tH, tCl, 'ward']] },
    exempt: S.filter((s) => s.set === 'board').flatMap((s) => s.beats.map((b) => b.n)) };
}
