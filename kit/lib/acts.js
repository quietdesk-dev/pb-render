// kit/lib/acts.js (Shorts library, 2026-11-25): pose-to-pose ACTS + small held PROPS for the HYBRID D Shorts (imports kit/wide/v3dacts.js,
// which pulls in v3cacts.js: bedHead chug clutch handsUp recoil docBoard hype calmCheer ...). Times are act-local (s after the act starts).
// Every move: anticipation (a small dip the other way) -> the action with overshoot -> a settle (p2p). No filler motion: each act IS the line.
//   popGum    {per, n, ex}      pops pieces of gum into the mouth one after another, chewing between (s194 "swallowed forty pieces")
//   chewing   {ex}              hands at rest, the jaw chews (gum, a mint)
//   bellyClutch {at, rock}      both hands fly to the belly, hunch forward, pain, a slow rock
//   rubEye    {at, until, at2, side}  a fist rubs one eye in small circles, the face squints (contacts); until = hand down; at2 = rubs again
//   sneeze    {at, held}        held = pinch nose + clamp mouth, the body jolts at `at` (the sneeze slams inside); else ah-ah-CHOO forward
//   lieAwake  {ex, toss}        a head on the pillow, eyes wide open at the ceiling, slow blinks, a small toss (use with clipBelow like bedHead)
//   yawn      {at}              a big yawn: the head tips back, the mouth opens wide, one hand covers it
//   gag       {at}              a hand flies to the mouth, the body lurches forward, cheeks puff, eyes squeeze (hot pepper)
//   blank     {}                a blank stare, the mouth slack, the head sways a little (no sleep, day eleven)
//   calmWatch {ph, ex}          BACKGROUND people: calm, small nods, a slow look change, hands at rest (never steals focus)
//   docScope  {at}              the doctor feeds a scope tube down with both hands (the tube itself is drawn by the spec / board)
//   holdShow  {at, prop}        holds a prop up at chest height to show it (the gum ball, a pepper), a small presenting move
// Props (real sizes for the SCALE check): gum (a stick piece), gumball (the pulled-out ball), pepper (a small red chili), mint.
import { clamp, lerp } from '../engine.js';
import { ACTIONS, CAST, HELD, PK, U_IN, sampleClip, reach, shoulderOf, headOf, mouthOf, useAt, holdAt, scaleMark, LIB, K4S, baseK4 } from '../wide/people.js';
import { SIZE } from '../sizes.js';
import { p2p } from '../wide/v3cacts.js';
import '../wide/v3dacts.js';
const { sin, cos, max, min, PI, abs } = Math, A = ACTIONS;
const cl = (x) => clamp(x), ss = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const base = (t, clip = 'idle') => { if (K4S.cur && K4S.still.has(clip)) return baseK4(t, clip);   /* K4b: a K4 pose = no mocap sway */ const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const baseS = (t, o, clip = 'idle') => (o && o.seated ? A.seated(t, { furn: false }) : base(t, clip));   // o.seated: the same act sitting (on a bed edge / a log / a seat in the plate)
// o.dangle (builder 11, the clinic exam table): a seated act with the shins HANGING (thighs forward, shins near vertical, a slow small swing) instead of the
// low-chair feet that stick out level on a tall seat (table edge, counter, bed edge). o.swing = an optional slow leg swing (rad, e.g. 0.05 for a bored patient; never on a doctor). Only the acts built on baseS: chewing bellyClutch rubEye gag calmWatch choke headPound sickBed.
const baseSD = (t, o, clip) => { const P = baseS(t, o, clip); return o && o.seated && o.dangle ? dangleLegs(P, t, o) : P; }, dangleLegs = (P, t, o) => { const sw = (o.swing || 0) * sin(t * 1.6 + (o.ph || 0)); P.lF = [1.42, 0.16 + sw, 0]; P.lB = [1.3, 0.04 - sw, 0]; return P; };
const restArm = (P, side, t, k = 0) => { P['a' + side] = [0.06 + 0.04 * sin(t * 1.3 + k), 0.32 + 0.05 * sin(t * 1.3 + k + 0.5), 0.1]; };
const exAt = (list, t, def) => { let e = def; for (const [t0, x] of list || []) if (t >= t0) e = x; return e; };

// ---------- new props, calibrated to real size here (the kit's calibrate() ran before this file loads) ----------
export function addProp(name, inches, dim, def) { if (HELD[name]) return; SIZE[name] = [inches, dim, name]; HELD[name] = def;
  if (typeof OffscreenCanvas === 'undefined') return; const N = 400, S = 20, c = new OffscreenCanvas(N, N), g = c.getContext('2d', { willReadFrequently: true });
  g.setTransform(S, 0, 0, S, N / 2, N / 2); def.draw(g, {}); const d = g.getImageData(0, 0, N, N).data; let x0 = N, x1 = -1, y0 = N, y1 = -1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (d[(y * N + x) * 4 + 3] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const wx = (x1 - x0 + 1) / S, wy = (y1 - y0 + 1) / S, nat = dim === 'w' ? wx : dim === 'd' ? max(wx, wy) : wy, k = inches * U_IN / (nat * PK), d0 = def.draw;
  def.draw = (gg, o = {}) => { gg.save(); gg.scale(k, k); d0(gg, o); gg.restore(); scaleMark(gg, name, nat * k); };
  def.use = def.use.map((v) => v * k); def.band = (def.band || 0) * k; def.r = (def.r ?? wy / 2) * k; def.small = max(wx, wy) * k * PK < 22; def._k = k; }
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
addProp('gum', 1.0, 'w', { rot: -PI / 2, use: [0, -3], band: 3, draw(g) { rr(g, -5, -2, 10, 4, 1.6); g.fillStyle = '#FF8FB8'; g.fill(); g.lineWidth = 0.6; g.strokeStyle = '#120e18'; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-3.6, -1.3, 5, 0.9); } });
addProp('gumball', 2.6, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fillStyle = '#FF7AAE'; g.fill(); g.lineWidth = 0.8; g.strokeStyle = '#120e18'; g.stroke();
  g.strokeStyle = 'rgba(190,60,110,0.6)'; g.lineWidth = 0.6; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-2 + i * 1.2, -1 + (i % 2) * 2, 2.2, i, i + 2.2); g.stroke(); } g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-2.2, -2.4, 1.6, 1, -0.5, 0, 7); g.fill(); } });
addProp('pepper', 2.2, 'w', { rot: -PI / 2, use: [-4, 0], band: 3, draw(g) { g.beginPath(); g.moveTo(-5, 0); g.bezierCurveTo(-5, -3.4, 2, -3.6, 5.5, -1); g.bezierCurveTo(6.6, 0.4, 3, 3.2, -1, 2.8); g.bezierCurveTo(-4, 2.6, -5, 1.6, -5, 0); g.closePath();
  g.fillStyle = '#E0202E'; g.fill(); g.lineWidth = 0.6; g.strokeStyle = '#120e18'; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(0, -1.6, 2.4, 0.6, -0.1, 0, 7); g.fill();
  g.fillStyle = '#2E8B3E'; g.beginPath(); g.moveTo(-5, -1.2); g.lineTo(-7.4, -2.4); g.lineTo(-7, 0.6); g.lineTo(-5, 1); g.closePath(); g.fill(); g.stroke(); } });
addProp('mint', 0.7, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fillStyle = '#F4F8F4'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#120e18'; g.stroke(); g.strokeStyle = '#E8303A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(i) * 2.6, sin(i) * 2.6); g.stroke(); } } });

// ---------- the acts ----------
A.popGum = (t, o = {}) => { const P = base(t, 'idle'), per = o.per || 0.62, n = o.n || 99, i = Math.floor(t / per), u = (t - i * per) / per, live = i < n;
  // one cycle: up to the mouth (0-0.4), the mouth opens + closes on the piece (0.3-0.55), back down (0.55-1); near is smooth + periodic (no snaps)
  const near = live ? 0.5 - 0.5 * cos(2 * PI * min(1, u / 0.95)) : 0, open = live ? max(0, sin(PI * cl((u - 0.3) / 0.25))) : 0;
  P.head = 0.08 * near - 0.02; P.lean += 0.04 * near; P.mouth = 0.55 * open; P.chew = 1 - open; P.chewT = t; P.ex = exAt(o.exAt, t, o.ex || 'happy');
  const M0 = mouthOf(P), S = shoulderOf(P), rest = [S[0] + 26, S[1] + 44], M = [lerp(rest[0], M0[0] + 2, near), lerp(rest[1], M0[1], near)];
  useAt(P, 'F', 'gum', M, -0.1, near > 0.97);
  // the other hand holds the next piece low, at the ready
  holdAt(P, 'B', 'gum', [S[0] + 30, S[1] + 56 + 2 * sin(t * 2.3)], -1.2); return P; };
A.chewing = (t, o = {}) => { const P = baseSD(t, o); P.chew = 1; P.chewT = t; P.ex = exAt(o.exAt, t, o.ex || 'calm'); P.head = 0.03 * sin(t * 1.4); restArm(P, 'F', t); restArm(P, 'B', t, 1); return P; };
A.bellyClutch = (t, o = {}) => { const P = baseSD(t, o), at = o.at ?? 0.2, k = clamp(p2p(t, at, 0.32, 0.14, 0.15), -0.3, 1.2), kk = clamp(k, 0, 1), S = shoulderOf(P), rock = (o.rock ?? 1) * kk * sin((t - at) * 2 * PI * 0.9);
  P.lean += 0.16 * kk + 0.04 * rock; P.head += 0.14 * kk - 0.04 * rock; const by = S[1] + lerp(62, 74, kk);
  reach(P, 'F', [S[0] + lerp(28, 22, kk), lerp(S[1] + 62, by, kk)], 1.1); reach(P, 'B', [S[0] + lerp(24, 14, kk), lerp(S[1] + 60, by + 6, kk)], 1.1); P.hF = P.hB = 'palm';
  P.ex = k > 0.3 ? 'pain' : o.ex || 'worried'; P.mouth = 0.3 * kk * (0.7 + 0.3 * sin(t * 7)); return P; };
A.rubEye = (t, o = {}) => { const P = baseSD(t, o), at = o.at ?? 0.15, k0 = ss((t - at) / 0.55) * (o.until != null ? 1 - ss((t - o.until) / 0.5) : 1), k2 = o.at2 != null ? ss((t - o.at2) / 0.55) : 0,   /* smooth reach, no overshoot (p2p snapped the forearm: FLOP) */ k = max(k0, k2), kk = clamp(k, 0, 1), side = o.side || 'F';   // until: the hand comes down; at2: rubs again
  P.head += 0.08 * kk + (o.look ? 0.07 * sin(t * 1.6) * (1 - kk) : 0); const H = headOf(P), c = kk * (t > at + 0.55 ? 1 : 0), E2 = [H[0] + 17 + 1.8 * cos(t * 9) * c, H[1] - 4 + 1.8 * sin(t * 9) * c], S = shoulderOf(P);
  reach(P, side, [lerp(S[0] + 26, E2[0], kk), lerp(S[1] + 62, E2[1], kk)], 1.6); P['h' + side] = 'fist'; restArm(P, side === 'F' ? 'B' : 'F', t, 1);
  P.ex = kk > 0.4 ? 'pain' : exAt(o.exAt, t, o.ex || 'worried'); P.mouth = 0.15 * kk; return P; };
A.sneeze = (t, o = {}) => { if (o.held) return A.pinch(t, { ...o, joltAt: o.at ?? 0.6, ahAt: o.ahAt ?? null });
  const P = base(t, 'idle2'), at = o.at ?? 0.9, ah = ss((t - at + 0.8) / 0.6) * (1 - ss((t - at) / 0.06)), hit = max(0, sin(clamp((t - at) / 0.4) * PI)), S = shoulderOf(P);
  P.head -= 0.38 * ah - 0.42 * hit; P.lean += -0.08 * ah + 0.24 * hit; P.mouth = 0.6 * ah + 0.8 * hit; P.ex = t < at ? 'scared' : t < at + 0.5 ? 'pain' : 'flat';
  const H = headOf(P); reach(P, 'F', [lerp(S[0] + 26, H[0] + 16, max(ah, hit)), lerp(S[1] + 62, H[1] + 18, max(ah, hit))], 1.4); P.hF = 'palm'; restArm(P, 'B', t); return P; };
A.lieAwake = (t, o = {}) => { const P = A.bedHead(t, { ex: o.ex || 'tired', lookAt: [[0, 0]], ...o }); P.lookUp = (o.up ?? 0.7) + 0.08 * sin(t * 0.7); P.head += (o.toss ?? 0.06) * sin(t * 0.55); P.mouth = 0.05; return P; };
A.yawn = (t, o = {}) => { const P = base(t, 'idle'), at = o.at ?? 0.2, k = ss((t - at) / 0.5) * (1 - ss((t - at - 1.4) / 0.4)), S = shoulderOf(P);
  P.head -= 0.28 * k; P.lean -= 0.05 * k; P.mouth = 0.95 * k; P.ex = k > 0.3 ? 'tired' : o.ex || 'tired'; const M = mouthOf(P);
  reach(P, 'F', [lerp(S[0] + 26, M[0] + 6, k), lerp(S[1] + 62, M[1] + 2, k)], 1.5); P.hF = 'palm'; restArm(P, 'B', t, 1); return P; };
A.gag = (t, o = {}) => { const P = baseSD(t, o), at = o.at ?? 0.15, k = clamp(p2p(t, at, 0.25, 0.1, 0.12), -0.3, 1.2), kk = clamp(k, 0, 1), heave = kk * max(0, sin((t - at) * 2 * PI * 1.6)) ** 3, S = shoulderOf(P);
  P.lean += 0.12 * kk + 0.12 * heave; P.head += 0.16 * kk + 0.1 * heave; P.puff = kk > 0.3 ? 1 : 0; P.ex = 'pain'; P.mouth = 0;
  const M = mouthOf(P); reach(P, 'F', [lerp(S[0] + 26, M[0] + 6, kk), lerp(S[1] + 62, M[1] + 4, kk)], 1.5); P.hF = 'palm';
  reach(P, 'B', [S[0] + 24, S[1] + lerp(60, 66, kk)], 1.1); P.hB = 'palm'; return P; };
A.blank = (t, o = {}) => { const P = base(t, 'idle'); P.ex = o.ex || 'flat'; P.mouth = 0.18 + 0.05 * sin(t * 0.8); P.head = 0.06 + 0.05 * sin(t * 0.9); P.lean += 0.02 * sin(t * 0.6); P.lookCam = o.lookCam ?? 0.6; restArm(P, 'F', t); restArm(P, 'B', t, 1); return P; };
A.calmWatch = (t, o = {}) => { const P = baseSD(t, o), ph = o.ph || 0; P.head = 0.05 * sin((t * 0.55 + ph) * 2 * PI) - 0.02; P.lean += 0.015 * sin((t * 0.3 + ph) * 2 * PI);
  if (o.doze) { const d = max(0, sin(t * 2.6)) ** 2; P.head += 0.32 * d; P.lean += 0.06 * d; }   // dozing off: the head drops and jerks back up
  P.ex = exAt(o.exAt, t, o.ex || 'curious'); P.mouth = o.talk ? 0.2 + 0.2 * max(0, sin(t * 7 + ph)) : 0; restArm(P, 'F', t, ph); restArm(P, 'B', t, ph + 1);
  if (o.arms === 'crossed') { const S = shoulderOf(P); reach(P, 'F', [S[0] + 22, S[1] + 40], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 44], 1.0); } return P; };
A.docScope = (t, o = {}) => { const P = base(t, 'talk1'), at = o.at ?? 0.2, k = clamp(p2p(t, at, 0.35, 0.15, 0.1), -0.3, 1.15), kk = clamp(k, 0, 1), feed = kk * 5 * sin(max(0, t - at - 0.4) * 2 * PI * 0.9), S = shoulderOf(P);
  reach(P, 'F', [S[0] + lerp(26, 44, kk), S[1] + lerp(64, 50, kk) + feed], 1.1); reach(P, 'B', [S[0] + lerp(22, 30, kk), S[1] + lerp(62, 28, kk) - feed * 0.4], 1.2); P.hF = P.hB = 'fist';
  P.head = 0.12 * kk; P.ex = exAt(o.exAt, t, 'focus'); return P; };
A.holdShow = (t, o = {}) => { const P = base(t, 'idle2'), nm = o.prop || 'gumball', at = o.at ?? 0.2, k = clamp(p2p(t, at, 0.4, 0.15, 0.1), -0.3, 1.15), kk = clamp(k, 0, 1), S = shoulderOf(P);
  holdAt(P, 'F', nm, [S[0] + lerp(24, 40, kk), S[1] + lerp(46, 8, kk) + 1.5 * sin(t * 2) * kk], lerp(-1.4, -0.2, kk)); restArm(P, 'B', t, 1);
  P.ex = exAt(o.exAt, t, o.ex || 'determined'); P.lookCam = o.lookCam ?? 0.6; P.head = -0.04 * kk; return P; };
// sneezeHold {pinchAt, joltAt}: ONE act for "a sneeze was coming, so he pinched his nose and shut his mouth": the ah-ah (head back, chest up)
// while both hands rise to the face, then the kit's pinch from pinchAt (the same hand targets: no blend between acts, no elbow snap)
A.sneezeHold = (t, o = {}) => { const pa = o.pinchAt ?? 1.2; if (t >= pa) return A.pinch(t - pa, { ...o, joltAt: o.joltAt != null ? o.joltAt - pa : null });
  const P = base(t, 'idle2'), up = ss((t - pa + 0.45) / 0.45), ah = ss(t / 0.6) * (1 - 0.3 * up); P.head -= 0.38 * ah; P.lean -= 0.08 * ah; P.ex = 'scared'; P.mouth = 0.55 * ah * (1 - up);
  const S = shoulderOf(P), Hd = headOf(P);   // IK the hands along a path to the pinch's own targets (no angle lerp: no elbow snap / hyperextension)
  const arc = Math.sin(Math.PI * up);   // the hands travel on an arc in FRONT of the chest (a straight path passes near the shoulder: the elbow over-bends)
  reach(P, 'F', [lerp(S[0] + 26, Hd[0] + 18, up) + 24 * arc, lerp(S[1] + 62, Hd[1] + 13, up)], lerp(1.1, 1.6, up)); reach(P, 'B', [lerp(S[0] + 22, Hd[0] + 24, up) + 20 * arc, lerp(S[1] + 60, Hd[1] + 26, up)], lerp(1.1, 1.8, up));
  P.hF = up > 0.5 ? 'fist' : 'open'; P.hB = up > 0.5 ? 'palm' : 'open'; P.puff = up > 0.8 ? 1 : 0; return P; };
// sipHurt {prop}: drinks, then the free hand goes to the throat (the neckGrab target: a natural elbow), a wince (s193 "swallowing hurt")
A.sipHurt = (t, o = {}) => { const P = A.drink(t, { prop: o.prop || 'cup' }); if (t > 1.5) { const k = ss((t - 1.5) / 0.3), S = shoulderOf(P), Hd = headOf(P); reach(P, 'B', [lerp(S[0] + 20, S[0] + 32, k), lerp(S[1] + 60, S[1] + 4, k)], 1.0); P.hB = 'palm'; P.ex = 'pain'; P.head += 0.1 * k; } return P; };   // the hand at the front of the throat, from the shoulder (an open elbow)
// wag {}: a doctor's warning: the pointing finger wags side to side while he talks (s193 "never block a sneeze")
A.wag = (t, o = {}) => { const P = A.point(t, o), S = shoulderOf(P), k = ss((t - 0.4) / 0.3); if (k > 0) { reach(P, 'F', [S[0] + 62 + 4 * k * Math.sin(t * 13), S[1] - 6 + 9 * k * Math.sin(t * 13)], PI / 2 + 0.05); P.hF = 'point'; }
  P.mouth = 0.15 + 0.3 * Math.max(0, Math.sin(t * 9)); P.ex = 'determined'; P.head += 0.04 * Math.sin(t * 6.5) * k; return P; };
LIB.push('wag', 'sneezeHold', 'sipHurt', 'popGum', 'chewing', 'bellyClutch', 'rubEye', 'sneeze', 'lieAwake', 'yawn', 'gag', 'blank', 'calmWatch', 'docScope', 'holdShow');

// ---------- library cast (black heads; new looks get their own entry the moment they're invented) ----------
CAST.kidL = { ...CAST.you, top: '#3F8FE0', kind: 'hoodie', pants: '#3A3F58', s: 0.68 };                  // s194: the boy (blue hoodie)
CAST.guyR = { ...CAST.you, top: '#E8503A', kind: 'hoodie', pants: '#2F3A5A', s: 1 };                       // s193 / s198 hero (red hoodie)
CAST.hunter = { ...CAST.you, top: '#F28C28', kind: 'hoodie', pants: '#4A5A3A', s: 1 };                    // s196: the hunter (blaze-orange hoodie)
CAST.doctorL = { top: '#F4F4F4', kind: 'coat', inner: '#5C8AC9', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 0.98 };   // = acts12's doctor (loaded here so any --ep works)
CAST.nurseL = { top: '#5FB8A8', kind: 'coat', inner: '#4A9A8C', pants: '#3E8C7E', shoe: '#F4F4F4', sole: '#C3C9D0', s: 0.96 };  // a nurse in teal scrubs  // a nurse in teal scrubs
CAST.guyG = { ...CAST.you, top: '#3FAF6A', kind: 'hoodie', pants: '#2F3A5A', s: 1 };                       // s198 hero (green hoodie)
CAST.guyN = { ...CAST.you, top: '#3A4A8A', kind: 'hoodie', pants: '#2A2E3A', s: 1 };                       // s199 'you' (navy hoodie)
CAST.contestL = { ...CAST.you, top: '#F2C230', kind: 'hoodie', pants: '#3A3F58', s: 1 };                  // diner contestants (calm, background)
CAST.contestR = { ...CAST.you, top: '#7A5AC8', kind: 'hoodie', pants: '#2A2E3A', s: 1 };

// ---------- builder 4 (2026-11-26): choking + the chair slam (s202); the surgeons (s203) ----------
//   choke     {at, cough: [t..], phone, seated, ex}   both hands fly to the throat (the choking sign), eyes wide, mouth open, a shudder;
//                                                    cough = dry spasms that move no air; phone = the back hand holds a phone at the ear instead
//   fadeOut   {at, seated}                           passing out: the eyes droop, the head lolls, a slow sway, one hand still at the throat
//   chairSlam {slams: [t..], base}                   bent over a chair back, both hands on the rail (chairRail(o) = the rail point in rig units):
//                                                    each slam = a lift (anticipation), a hard drop of the belly onto the rail, a rebound
//   gasp      {at}                                   after the steak flies out: upright, big heaving breaths, relief
const neckOf = (P) => { const S = shoulderOf(P), Hd = headOf(P); return [lerp(S[0], Hd[0], 0.55) + 8, lerp(S[1], Hd[1], 0.55) + 4]; };
A.choke = (t, o = {}) => { const P = baseSD(t, o), at = o.at ?? 0, k = clamp(p2p(t, at, 0.25, 0.1, 0.12), -0.3, 1.2), kk = clamp(k, 0, 1); let sp = 0;
  for (const c of o.cough || []) { const d = t - c; if (d > 0 && d < 0.42) sp = max(sp, sin(d / 0.42 * PI)); }
  P.lean += 0.08 * kk + 0.14 * sp; P.head += 0.08 * kk + 0.16 * sp + 0.035 * sin(t * 9) * kk; const N = neckOf(P), S = shoulderOf(P), Hd = headOf(P);
  reach(P, 'F', [lerp(S[0] + 26, N[0] + 12, kk), lerp(S[1] + 62, N[1] + 4, kk)], 1.1);
  if (o.phone) { reach(P, 'B', [Hd[0] - 4, Hd[1] + 12], 1.1); } else reach(P, 'B', [lerp(S[0] + 20, N[0] + 16, kk), lerp(S[1] + 60, N[1] + 24, kk)], 1.1);
  P.hF = P.hB = 'palm'; P.ex = o.ex || (kk > 0.3 ? 'scared' : 'worried'); P.mouth = 0.4 + 0.35 * sp + 0.08 * sin(t * 5); P.mouthO = 1; return P; };
A.fadeOut = (t, o = {}) => { const P = A.choke(t, { ...o, at: -1 }), k = ss((t - (o.at ?? 0)) / 1.2); P.ex = k > 0.4 ? 'tired' : 'scared'; P.head += 0.18 * k * (0.6 + 0.4 * sin(t * 2.2)); P.lean += 0.06 * k;
  if (!o.seated) P.rx += 5 * k * sin(t * 2.6); const S = shoulderOf(P); reach(P, 'B', [S[0] + 14, S[1] + 70 + 10 * k], 1.1); P.mouth = 0.3; return P; };
const SLAM_LEAN = 1.05;
const slamBase = (t, o) => { const P = base(t); P.lean += o.base ?? SLAM_LEAN; return P; };
// the rail point (rig units, relative to the rig origin) = the belly at the full slam: the spec places the rig so this lands on the plate's chairBack point
export const chairRail = (o = {}) => { const P = slamBase(0, o); P.lean += 0.2; const S = shoulderOf(P); return [lerp(S[0], P.rx, 0.72) + 6, lerp(S[1], P.ry, 0.72) + 10]; };
A.chairSlam = (t, o = {}) => { const P = slamBase(t, o), R = chairRail(o); let d = 0, up = 0;
  for (const s of o.slams || [0.3]) { const u = t - s; if (u > -0.3 && u < 0) up = max(up, sin((u + 0.3) / 0.3 * PI / 2)); if (u >= 0 && u < 0.6) d = max(d, u < 0.1 ? ss(u / 0.1) : Math.exp(-(u - 0.1) * 6)); }
  P.lean += -0.28 * up + 0.2 * d; P.head += 0.05 - 0.12 * up + 0.22 * d; reach(P, 'F', [R[0] + 12, R[1] + 2], 1.1); reach(P, 'B', [R[0] + 4, R[1] + 6], 1.1); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'pain'; P.mouth = 0.35 + 0.5 * d; P.mouthO = 1; return P; };
A.gasp = (t, o = {}) => { const P = base(t), k = ss((t - (o.at ?? 0)) / 0.5), br = 0.5 + 0.5 * sin(t * 2 * PI * 0.9); P.lean += 0.32 * (1 - k) + 0.18 + 0.05 * br; P.head -= 0.12 * k * br;
  const S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 92], 1.1); reach(P, 'B', [S[0] + 18, S[1] + 96], 1.1); P.hF = P.hB = 'palm'; P.ex = k > 0.5 ? 'tired' : 'shocked'; P.mouth = 0.3 + 0.4 * br; P.mouthO = 1; return P; };
CAST.chokeGuy = { ...CAST.you, top: '#F2C230', kind: 'hoodie', pants: '#2F3A5A', s: 1 };                    // s202 hero (sunflower hoodie: pops on the teal cabinets)
CAST.surgeonA = { top: '#2F9AC0', kind: 'coat', inner: '#2F9AC0', pants: '#2A86A8', shoe: '#E8EEF2', sole: '#B8C4CE', s: 1 };     // s203 surgeons: cerulean gowns (cap + mask drawn by the spec, kit/lib/short.js scrubs())
CAST.surgeonB = { top: '#3FB89A', kind: 'coat', inner: '#3FB89A', pants: '#2F9A80', shoe: '#E8EEF2', sole: '#B8C4CE', s: 0.97 };
CAST.patientG = { ...CAST.you, top: '#9AD0F0', kind: 'shirt', pants: '#9AD0F0', s: 1 };                    // s203 you on the table (a pale hospital gown)

// ---------- builder 8 (2026-11-26): s201 old pasta ----------
//   headPound {at, seated, ex}   both hands fly to the temples, the head throbs (small pulses), pain (a headache)
//   sleepHead {at}               a head on the pillow whose eyes close at `at` (ex 'asleep' in people.js), then slow breathing (use with clipBelow like bedHead)
//   proudNod  {at}               behind a counter: a confident nod, one hand up in a small thumbs-up beside the chest ("the microwave will fix it")
A.headPound = (t, o = {}) => { const P = baseSD(t, o), at = o.at ?? 0, k = clamp(p2p(t, at, 0.22, 0.08, 0.1), -0.3, 1.15), kk = clamp(k, 0, 1), th = max(0, sin((t - at) * 2 * PI * 1.6)) ** 3 * kk;
  P.head += 0.06 * kk + 0.05 * th; P.lean += 0.05 * kk; const Hd = headOf(P), S = shoulderOf(P);
  reach(P, 'F', [lerp(S[0] + 26, Hd[0] + 22, kk), lerp(S[1] + 60, Hd[1] + 4, kk)], 1.1); reach(P, 'B', [lerp(S[0] + 18, Hd[0] - 16, kk), lerp(S[1] + 62, Hd[1] + 2, kk)], 1.1);
  P.hF = P.hB = 'palm'; P.ex = o.ex || (kk > 0.3 ? 'pain' : 'worried'); P.mouth = 0.15 + 0.15 * th; return P; };
A.sleepHead = (t, o = {}) => { const P = A.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }), at = o.at ?? 0.4; P.ex = t >= at ? 'asleep' : 'tired'; P.head = 0.03 * sin(t * 1.2); P.mouth = 0; return P; };
A.proudNod = (t, o = {}) => { const P = base(t), at = o.at ?? 0.2, k = clamp(p2p(t, at, 0.25, 0.1, 0.12), -0.3, 1.15), kk = clamp(k, 0, 1), nod = sin(clamp((t - at - 0.3) / 0.5) * PI) * kk;
  P.head += 0.12 * nod; const S = shoulderOf(P); reach(P, 'F', [lerp(S[0] + 24, S[0] + 30, kk), lerp(S[1] + 64, S[1] + 6, kk)], 1.1); P.hF = kk > 0.5 ? 'fist' : 'open';
  P.ex = kk > 0.3 ? 'proud' : 'calm'; P.mouth = 0.1; return P; };
CAST.pastaKid = { ...CAST.you, top: '#D6336C', kind: 'hoodie', pants: '#2F3A5A', s: 1 };                      // s201 hero (raspberry hoodie: pops on emerald + mustard)
CAST.momP = { ...CAST.maya, top: '#F28CA8', kind: 'sweater', pants: '#5A4A7A', hair: 'wavy', hairCol: '#2A1A14', s: 0.96 };     // s201 parents (calm, worried)
CAST.dadP = { ...CAST.you, top: '#3A6AC8', kind: 'shirt', pants: '#3A3F4A', shoe: '#5A3A22', sole: '#3A2A1E', s: 1.02, tash: 1 };
// a fork with a twirl of old pasta (s201 eat {prop: 'forkPasta'})
addProp('forkPasta', 7, 'w', { rot: -2.3, use: [5, 0], band: 2, draw(g) { g.lineCap = 'round'; g.strokeStyle = '#120e18'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-9, 0); g.lineTo(4, 0); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.9; g.stroke();
  for (const d of [-0.9, 0, 0.9]) { g.strokeStyle = '#D8DEE6'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(4, d * 0.6); g.lineTo(7.4, d); g.stroke(); }
  g.fillStyle = '#C9873A'; g.beginPath(); g.ellipse(6.6, 0, 2.4, 2.0, 0, 0, 7); g.fill(); g.lineWidth = 0.4; g.strokeStyle = '#120e18'; g.stroke(); g.strokeStyle = '#E8B860'; g.lineWidth = 0.35; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(6.6, 0, 0.6 + i * 0.55, 0.4 + i, 4 + i); g.stroke(); }
  g.fillStyle = '#C8402A'; g.beginPath(); g.arc(6.0, -0.8, 0.8, 0, 7); g.fill(); g.fillStyle = 'rgba(150,190,130,0.9)'; g.beginPath(); g.arc(7.4, 0.9, 0.55, 0, 7); g.arc(5.6, 1.2, 0.4, 0, 7); g.fill(); } });
LIB.push('headPound', 'sleepHead', 'proudNod');
//   sickBed   {gagAt, seated}       the headache then the throwing up, as ONE act (no arm-angle blend): both hands at the temples (headPound), then at gagAt the
//                                   hands move by IK to the bucket rim in front, the body lurches forward over it in heaves (cheeks puff; no vomit drawn)
A.sickBed = (t, o = {}) => { const P = baseSD(t, o), ga = o.gagAt ?? 0.9, k0 = clamp(p2p(t, 0, 0.22, 0.08, 0.1), -0.3, 1.15), kp = clamp(k0, 0, 1), kg = ss((t - ga + 0.2) / 0.4),
    th = max(0, sin(t * 2 * PI * 1.6)) ** 3 * kp * (1 - kg), heave = kg * max(0, sin((t - ga) * 2 * PI * 1.3)) ** 3;
  P.lean += 0.05 * kp * (1 - kg) + 0.22 * kg + 0.12 * heave; P.head += 0.06 * kp + 0.05 * th + 0.14 * kg + 0.1 * heave; const Hd = headOf(P), S = shoulderOf(P);
  const tF = [lerp(lerp(S[0] + 26, Hd[0] + 22, kp), S[0] + 46, kg), lerp(lerp(S[1] + 60, Hd[1] + 4, kp), S[1] + 74, kg)], tB = [lerp(lerp(S[0] + 18, Hd[0] - 16, kp), S[0] + 30, kg), lerp(lerp(S[1] + 62, Hd[1] + 2, kp), S[1] + 78, kg)];
  reach(P, 'F', tF, 1.1); reach(P, 'B', tB, 1.1); P.hF = P.hB = 'palm'; P.ex = 'pain'; P.puff = heave > 0.2 ? 1 : 0; P.mouth = kg > 0.5 ? 0 : 0.15 + 0.15 * th; return P; };
LIB.push('sickBed');

// ---------- CAR (builder 9, 2026-11-26) ----------
//   drive {gF, gB, hub, sq, steer, shake, jolt, ex, exAt, look}   SEATED at the wheel, both hands ON the rim (IK to the grip points), always seated.
//     gF / gB / hub = rig units RELATIVE TO THE HIP (make them with driveGrips(p, gripF, gripB, hub, sq) from the plate points of the car set);
//     sq = the rim squash in screen x (1 = the front views, ~0.35 = the profile car_s); steer = a wobble amplitude (rad) or keys [[t, rad], ...] (the grips turn round the hub);
//     shake = white-knuckle tremble (0..1); jolt = [t, ...] a hard brake: the body lurches toward the wheel and back (0.55 s); ex / exAt = the face; look = the eyes.
const exAt2 = (list, t, def) => { let e = def; for (const [t0, x] of list || []) if (t >= t0) e = x; return e; };
const steerAt = (s, t) => { if (!s) return 0; if (typeof s === 'number') return s * sin(t * 1.15) * 0.6 + s * 0.4 * sin(t * 0.47 + 1); let i = 0; while (i + 1 < s.length && t >= s[i + 1][0]) i++;
  const a = s[i], b = s[Math.min(i + 1, s.length - 1)]; if (a === b || t <= a[0]) return a[1]; return lerp(a[1], b[1], ss((t - a[0]) / (b[0] - a[0]))); };
A.drive = (t, o = {}) => { const P = A.seated(t, { furn: false }), hub = o.hub || [44, -40], sq = o.sq ?? 1, gF = o.gF || [56, -52], gB = o.gB || [64, -36], ang = steerAt(o.steer, t);
  let jk = 0; for (const tj of o.jolt || []) { const u = (t - tj) / 0.55; if (u > -0.1 && u < 1) jk = max(jk, u < 0 ? -0.15 * sin(PI * (u + 0.1) / 0.1) : sin(PI * u) * Math.exp(-1.2 * u)); }
  P.lean += 0.2 * jk; P.head += 0.12 * jk - 0.02 + 0.02 * sin(t * 0.8); const sh = (o.shake || 0) * 1.6;
  const rot = (g, k) => { const dx = (g[0] - hub[0]) / sq, dy = g[1] - hub[1], c = cos(ang), s = sin(ang); return [P.rx + hub[0] + sq * (dx * c - dy * s) + sh * sin(t * 31 + k), P.ry + hub[1] + dx * s + dy * c + sh * cos(t * 27 + k)]; };
  for (const [side, g, k] of [['F', gF, 0], ['B', gB, 2]]) { const T = rot(g, k), S = shoulderOf(P); reach(P, side, T, Math.atan2(T[0] - S[0], T[1] - S[1]), true); }
  P.hF = P.hB = 'grip'; P.ex = exAt2(o.exAt, t, o.ex || 'calm'); if (o.look != null) P.look = o.look; P.mouth = jk > 0.3 ? 0.35 * jk : P.mouth; return P; };
LIB.push('drive');
// the grip points of a placed driver (p = X.place(ang, 'dHip', who, 'drive', {}, 0.25, f, {by: 'hip'})) from plate px points -> the drive options (rig units from the hip)
export function driveGrips(p, gF, gB, hub, sq = 1) { const P = A.drive(0, {}), f = (q) => [(q[0] - p.x) / (p.sc * p.f) - P.rx, (q[1] - p.y) / p.sc - P.ry]; return { gF: f(gF), gB: f(gB), hub: f(hub), sq }; }
