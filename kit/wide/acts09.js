// kit/wide/acts09.js: p09 (Messi time loop) additions to the wide rig: the cast (Messi 2012 as a real-person caricature, YOU in keeper kit,
// Mom, Ben (8), the host's staff, extras), the props (spatula, raffle ticket, controller, tablet, marker, air horn, notebook, bag, coffee
// mug, Ben's shoes) and the keeper / soccer actions (ready stance, the dive, the slide, lying on your back, the two-hand catch, falling on
// the ball, the sole roll, dribble touches, juggling, the hamstring stretch, the shrug, the temple tap, filming with a tablet, cooking).
// Loaded by film.html after acts11.js (so acts11's actions exist) and BEFORE loadClips() (new props are sized to real size at boot).
import { clamp, lerp, E, circ, ell, line, rr, poly, shade } from '../engine.js';
import { ACTIONS, sampleClip, reach, legTo, shoulderOf, headOf, mouthOf, CAST, person, HELD, holdAt, joints, U_IN, PK } from './people.js';
import { SIZE } from '../sizes.js';
const { sin, cos, PI, abs, max, min } = Math;
const sm = (x) => E.inOut(clamp(x)), seg = (t, a, b) => sm((t - a) / (b - a)), bump = (t, a, b) => max(0, sin(clamp((t - a) / (b - a)) * PI));
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
const plant = (P, xF, xB, lF = 0, lB = 0) => { legTo(P, 'F', [xF, -lF]); legTo(P, 'B', [xB, -lB]); };
const ground = (P) => { const J = joints(P), low = max(J.AF[1], J.AB[1]); if (low > 0) P.ry -= low; return P; };
const mixA = (A, B, k) => A.map((v, i) => lerp(v, B[i] ?? 0, k));
// ---------- cast ----------
// Messi in June 2012 (characters/messi-2012.md): short dark hair with a side part, CLEAN-SHAVEN, 5 ft 7 in, compact; Argentina sky-blue/white stripes, #10, black shorts, white socks, black boots
CAST.messi12 = person({ skin: '#EDB892', hair: 'swept', hairCol: '#3B2416', beard: null, ht: SIZE.messi[0], col: '#FFFFFF', stripes: ['#86C5EE', '#FFFFFF'], trim: '#1E2A4A', num: 10, numCol: '#1E2A4A', shorts: '#1C1C22', socks: '#FFFFFF', shoe: '#1E1E22', sole: '#E8473B' });
// YOU: the high-school keeper (black head), lime-green keeper jersey, black shorts, green gloves (the glove Messi signs)
CAST.youKeep = { top: '#7CD23A', kind: 'tee', pants: '#16161A', shorts: 1, socks: '#16161A', skin: '#1C1C1E', glove: '#3FBF4A', shoe: '#F4F4EE', sole: '#C9CED6', s: 1, num: 1, numCol: '#16161A' };
CAST.youHome = { top: '#17B3A6', kind: 'hoodie', pants: '#2F4C82', shoe: '#F4F4EE', sole: '#BFC7D2', s: 1 };
CAST.youTrain = { top: '#9AA8B8', kind: 'tee', sleeveShort: 1, pants: '#16161A', shorts: 1, skin: '#1C1C1E', glove: '#3FBF4A', shoe: '#F4F4EE', sole: '#C9CED6', s: 1 };
CAST.momHome = { top: '#F2A0B8', kind: 'sweater', pants: '#4A6FA5', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'bob', hairCol: '#2B1D16', s: 0.95 };
CAST.ben = { top: '#E8473B', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shorts: 1, skin: '#1C1C1E', glove: '#F7C626', shoe: '#F4F4EE', sole: '#C9CED6', s: SIZE.kid8[0] / 69 };
CAST.benCrown = { ...CAST.ben, hair: 'crown', hat: '#FFD21F' };
CAST.staff = { top: '#1E2A4A', kind: 'tee', sleeveShort: 1, pants: '#24262E', shoe: '#F4F4F4', sole: '#C3C9D0', hair: 'cap', hat: '#1E2A4A', s: 1 };
CAST.photog = { top: '#5C6C8A', kind: 'vest', vest: '#30343C', pants: '#34405A', shoe: '#2E2E33', sole: '#55565E', hair: 'cap', hat: '#30343C', s: 1 };
CAST.waitress = { top: '#F7C626', kind: 'apron', apron: '#FFFFFF', pants: '#30343C', shoe: '#2E2E33', sole: '#55565E', hair: 'bun', hairCol: '#5A3A22', s: 0.95 };
CAST.trucker = { top: '#C9252F', kind: 'shirt', pants: '#3A5A8C', shoe: '#7A4A26', sole: '#3B2A1C', hair: 'cap', hat: '#2E8B3E', s: 1.04, wide: 1.15 };
CAST.jogger = { top: '#FF8A3D', kind: 'tee', sleeveShort: 1, pants: '#16161A', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.98 };
CAST.mower = { top: '#5DBB46', kind: 'shirt', pants: '#5C4A32', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'cap', hat: '#F2C230', s: 1 };
CAST.fanGirl = { top: '#F2A0B8', kind: 'tee', sleeveShort: 1, pants: '#8FB0DA', shoe: '#F6F6F2', sole: '#C9CED6', hair: 'bun', hairCol: '#1A1210', s: 0.8 };
CAST.oldMan = { top: '#9AA0A8', kind: 'coat', inner: '#DADDE2', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#8D939B', s: 0.96, stoop: 0.06 };
// ---------- props (drawn upright, sized to sizes.js at boot) ----------
HELD.spatula = { rot: -PI / 2, use: [0, -16], band: 2.4, draw(g) { rr(g, -0.9, -4, 1.8, 14, 0.8); g.fillStyle = '#2E3038'; g.fill(); rr(g, -3.2, -15, 6.4, 11, 1.4); g.fillStyle = '#8D939B'; g.fill(); for (const x of [-1.4, 0, 1.4]) line(g, [[x, -13.5], [x, -6]], '#5A5E68', 0.6); } };
HELD.ticket = { rot: 0, use: [0, -2], band: 1.4, small: 1, draw(g) { rr(g, -5, -1.6, 10, 3.2, 0.4); g.fillStyle = '#FFD21F'; g.fill(); g.setLineDash([0.6, 0.6]); line(g, [[2.6, -1.6], [2.6, 1.6]], '#8A6A10', 0.3); g.setLineDash([]); } };
HELD.controller = { rot: 0, use: [0, 0], band: 3, draw(g) { rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); circ(g, -3.6, 1.6, 2, '#1E1E22'); circ(g, 3.6, 1.6, 2, '#1E1E22'); circ(g, 3.4, -0.6, 0.6, '#E8473B'); circ(g, -3.2, -0.4, 0.8, '#5A5E68'); } };
HELD.tablet = { rot: 0, use: [0, 0], band: 4, draw(g) { rr(g, -6, -4.2, 12, 8.4, 0.8); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, -5.2, -3.5, 10.4, 7, 0.4); g.fillStyle = '#6FB45A'; g.fill(); circ(g, 0, 0.4, 0.9, '#FAFAFA'); } };
HELD.marker = { rot: -PI / 2, use: [0, -7], band: 1.2, small: 1, draw(g) { rr(g, -0.7, -6, 1.4, 11, 0.6); g.fillStyle = '#1E1E22'; g.fill(); rr(g, -0.7, 3.4, 1.4, 2, 0.5); g.fillStyle = '#FFFFFF'; g.fill(); } };
HELD.horn = { rot: -PI / 2, use: [0, -12], band: 3, draw(g) { rr(g, -2.2, -2, 4.4, 9, 1.4); g.fillStyle = '#E8473B'; g.fill(); poly(g, [[-1.6, -2], [1.6, -2], [4.2, -12], [-4.2, -12]], '#F4F4F4'); rr(g, -4.4, -13, 8.8, 1.6, 0.6); g.fillStyle = '#C9CED6'; g.fill(); } };
HELD.notebook = { rot: 0, use: [0, 0], band: 4, draw(g) { rr(g, -5, -4, 10, 8, 0.5); g.fillStyle = '#F6F6F2'; g.fill(); for (let y = -2.5; y < 4; y += 1.5) line(g, [[-4, y], [4, y]], '#9FC3FF', 0.3); line(g, [[-2, -1], [2, 1.5]], '#2F7FD8', 0.5); } };
HELD.bag = { rot: 0, use: [0, 8], band: 2, draw(g) { line(g, [[-2, -6], [0, -14], [2, -6]], '#1E1E22', 1.2); rr(g, -8, -6, 16, 11, 3); g.fillStyle = '#2C3E66'; g.fill(); rr(g, -5, -3, 10, 3, 1); g.fillStyle = '#7CD23A'; g.fill(); } };
HELD.mug = { rot: -PI / 2, use: [-3, -4], band: 5, draw(g) { rr(g, -3, -5, 6, 9, 1); g.fillStyle = '#FAFAF6'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#FAFAF6'; g.beginPath(); g.arc(3.2, -1, 2, -PI / 2, PI / 2); g.stroke(); rr(g, -3, -5, 6, 1.4, 0.4); g.fillStyle = '#6B4A2E'; g.fill(); } };
HELD.kidShoes = { rot: 0, use: [0, -2], band: 3, draw(g) { for (const [dx, dy] of [[-0.5, 0], [0.8, 2.6]]) { rr(g, -6 + dx, -2 + dy, 12, 4, 2); g.fillStyle = '#2F7FD8'; g.fill(); rr(g, -6 + dx, 1.2 + dy, 12, 1.2, 0.5); g.fillStyle = '#FAFAFA'; g.fill(); } } };
// ---------- actions ----------
const A = ACTIONS;
A.handshake = (t, o) => A.reachTo(t, { ...o, shake: true });   // in TOUCH (BODY-OVERLAP skips it)
// the keeper's ready stance: knees bent, hands out low and open; o.bounce = bouncing on the toes, o.clap = gloves clap at those times
A.keeperSet = (t, o) => { const P = base(t, 'idle2'), b = o.bounce ? abs(sin(t * 7)) : 0.3 + 0.2 * sin(t * 2.4); P.rx = 0; P.ry = -78 - 5 * b; P.lean = 0.32; P.head = -0.12; plant(P, 22, -22, 2 * b, 2 * b);
  const S = shoulderOf(P); let gap = 18; if (o.clap) for (const c of o.clap) gap = min(gap, 18 - 16 * bump(t, c - 0.12, c + 0.12)); reach(P, 'F', [S[0] + 30 + gap / 2, S[1] + 34], 0.9); reach(P, 'B', [S[0] + 28 - gap / 2, S[1] + 36], 0.8);
  P.hF = P.hB = 'spread'; P.ex = o.ex || 'focus'; P.mouth = o.mouth ?? 0; return ground(P); };
// the dive: o.at = take-off (action-local s), o.dir = +1 forward (toward the shooter = screen side the person faces) / -1 back; o.high = to the top corner;
// o.catch = the ball held to the chest on landing; o.miss = fingertips stay stretched (it went past). After the landing you lie on your side.
A.dive = (t, o) => { const at = o.at ?? 0.4, P = base(0, 'idle2'), u = clamp((t - at) / 0.42), land = t > at + 0.42, hi = o.high ? 1 : 0.45;
  if (t < at) { const k = seg(t, 0, at); P.ry = lerp(-80, -66, k); P.lean = 0.35; plant(P, 24, -20); const S = shoulderOf(P); reach(P, 'F', [S[0] + 34, S[1] + 30], 0.9); reach(P, 'B', [S[0] + 30, S[1] + 32], 0.8); P.hF = P.hB = 'spread'; P.ex = 'focus'; return ground(P); }
  const rot = (o.dir ?? 1) * lerp(0.05, 1.45, sm(u * 1.4)), arcH = land ? 0 : sin(u * PI) * 70 * hi;
  P.rot = rot; P.rx = 0; P.ry = land ? -20 : Math.min(-62 - arcH, -92 * cos(rot) - 6);   // in the air the (turned) feet stay above the grass P.dx = (o.dir ?? 1) * lerp(0, o.far ?? 90, sm(u)); P.lean = 0; P.head = -0.1;
  legTo(P, 'F', [8, P.ry + 88]); legTo(P, 'B', [-6, P.ry + 84]); { const Q = base(0, 'idle2'); Q.ry = -66; Q.lean = 0.35; const S0 = shoulderOf(Q); reach(Q, 'F', [S0[0] + 34, S0[1] + 30], 0.9); reach(Q, 'B', [S0[0] + 30, S0[1] + 32], 0.8); const k = land ? 1 : sm(u); P.aF = mixA(Q.aF, [2.9, 2.95, 0], k); P.aB = mixA(Q.aB, [2.75, 2.85, 0], k); }   // the arms swing up from the take-off (no snap) P.hF = P.hB = 'spread'; P.ex = land && o.miss ? 'pain' : 'determined'; P.mouth = land && o.miss ? 0.3 : 0.5;
  if (land && o.catch) { const S = shoulderOf(P); holdAt(P, 'F', 'soccer', [S[0] + 14, S[1] + 26], 0); reach(P, 'B', [S[0] + 12, S[1] + 22], 0.6); P.grips.push({ side: 'F', name: 'soccer' }); P.ex = 'happy'; }
  P.seat = 1; return P; };
// sliding out at the shooter's feet (feet first, on the side) -> lying there
A.slide = (t, o) => { const at = o.at ?? 0.3; if (t < at) { const P = A.run(t, o); return P; } const P = base(0, 'idle2'), u = seg(t, at, at + 0.35); P.rot = lerp(0, -1.2, u); P.ry = lerp(-90, -34, u); P.dx = lerp(0, o.far ?? 120, seg(t, at, at + 0.7)); P.lean = 0;
  legTo(P, 'F', [10, P.ry + 88]); legTo(P, 'B', [-4, P.ry + 86]); const S = shoulderOf(P); reach(P, 'F', [S[0] + 40, S[1] + 10], 1.2); reach(P, 'B', [S[0] - 20, S[1] + 40], -0.4); P.ex = o.ex || 'shocked'; P.mouth = 0.4; P.seat = 1; return P; };
// lying on your back on the grass (o.slap = the hand slaps the grass at those times; o.up = sitting up from..to)
A.lieBack = (t, o) => { const P = base(t, 'idle'), up = 0;   // stays lying (sit up = a later 'sitTrack' act) P.rot = lerp(-1.5, -0.5, up); P.ry = lerp(-14, -40, up); P.rx = 0; P.lean = 0; P.head = 0.1;
  legTo(P, 'F', [6, P.ry + 88]); legTo(P, 'B', [-6, P.ry + 86]); const S = shoulderOf(P); let sl = 0; for (const s of o.slap || []) sl = max(sl, bump(t, s - 0.15, s + 0.2));
  reach(P, 'F', [S[0] - 30, S[1] - 40 + 30 * sl], 2.4); reach(P, 'B', [S[0] - 40, S[1] - 20], 2.6); P.hF = sl > 0.3 ? 'palm' : 'spread'; P.ex = o.ex || 'tired'; P.mouth = 0.3; P.seat = 1; return P; };
// the two-hand catch held to the chest (standing); o.at = the moment the ball lands in the hands
A.catch2 = (t, o) => { const P = base(t, 'idle2'), at = o.at ?? 0.2, k = seg(t, at - 0.2, at + 0.1); P.lean = 0.2 - 0.12 * k; P.ry = -88; plant(P, 18, -18); const S = shoulderOf(P);
  if (t >= at) { holdAt(P, 'F', 'soccer', [S[0] + 18, S[1] + 28], 0); reach(P, 'B', [S[0] + 16, S[1] + 24], 0.6); P.grips.push({ side: 'F', name: 'soccer' }); } else { reach(P, 'F', [S[0] + 34, S[1] + 10], 1.2); reach(P, 'B', [S[0] + 32, S[1] + 14], 1.1); }
  P.hF = P.hB = 'spread'; P.ex = t > at + 0.4 ? (o.ex || 'happy') : 'focus'; P.mouth = t > at + 0.4 ? 0.5 : 0.1; return ground(P); };
// fallen on the ball at his feet, hugging it (lying on the side)
A.hugBall = (t, o) => { const P = base(0, 'idle2'); P.rot = (o.dir ?? 1) * 1.4; P.ry = -20; P.rx = 0; P.lean = 0; legTo(P, 'F', [6, P.ry + 86]); legTo(P, 'B', [-8, P.ry + 80]); const S = shoulderOf(P);
  holdAt(P, 'F', 'soccer', [S[0] + 16, S[1] + 22], 0); reach(P, 'B', [S[0] + 12, S[1] + 18], 0.6); P.grips.push({ side: 'F', name: 'soccer' }); P.ex = o.ex || 'happy'; P.mouth = 0.3 + 0.1 * sin(t * 3); P.seat = 1; return P; };
// Messi's sole roll: the front foot rolls the ball back and forth under the sole (the ball item follows ballSole())
A.soleRoll = (t, o) => { const P = base(t, 'idle'), r = sin(t * 2.6); P.lean = 0.05; plant(P, 26 + 6 * r, -12, 13, 0); P.ex = o.ex || 'calm'; P.head = 0.12; return P; };
// tiny dribble touches while jogging (o.rate) / walking; the ball item follows ballDrib()
A.dribble = (t, o) => { const P = o.walk ? A.walk(t, o) : A.jog(t, { ...o, rate: o.rate || 0.8 }); P.head = (P.head || 0) + 0.25; P.ex = o.ex || 'calm'; return P; };
// juggling: the front foot pops up every 0.55 s (the ball item follows ballJuggle())
A.juggle = (t, o) => { const P = base(t, 'idle'), p = (t % 0.55) / 0.55, k = bump(p, 0, 0.5); P.lean = 0.12; plant(P, 18 + 16 * k, -12, 4 + 22 * k, 0); P.head = 0.3; P.ex = 'calm'; const S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 40], 0.6); reach(P, 'B', [S[0] - 20, S[1] + 42], -0.3); return P; };
// the hamstring stretch: the front heel out, leaning over it, both hands to the knee; o.wince at those times
A.stretchHam = (t, o) => { const P = base(t, 'idle2'), br = 0.04 * sin(t * 1.6); P.ry = -84; P.lean = 0.7 + br; P.head = -0.4; plant(P, 46, -12, 2, 0); const J = joints(P); reach(P, 'F', [J.KF[0] + 6, J.KF[1] - 2], 0.5); reach(P, 'B', [J.KF[0] + 2, J.KF[1] + 2], 0.5);
  let w = 0; for (const s of o.wince || []) w = max(w, bump(t, s, s + 0.9)); P.ex = w > 0.3 ? 'pain' : 'focus'; P.mouth = 0.15 + 0.3 * w; return ground(P); };
// a shrug: palms up, shoulders up
A.shrug = (t, o) => { const P = base(t, 'idle'), k = bump(t, 0.1, 1.2); const S = shoulderOf(P); reach(P, 'F', [S[0] + 34, S[1] + 44 - 16 * k], 0.9); reach(P, 'B', [S[0] + 26, S[1] + 46 - 16 * k], 0.8); P.hF = P.hB = 'palm'; P.ex = o.ex || 'flat'; P.ry -= 2 * k; return P; };
// tapping your temple (o.grin = a small grin)
A.tapTemple = (t, o) => { const P = base(t, 'idle'), Hd = headOf(P), k = seg(t, 0.05, 0.4), tap = 3 * bump((t * 2.5) % 1, 0, 1); reach(P, 'F', [lerp(Hd[0] + 30, Hd[0] + 26, k), lerp(Hd[1] + 90, Hd[1] - 4 - tap, k)], lerp(0.9, 2.2, k)); P.hF = 'point'; P.ex = o.ex || 'grin'; P.mouth = 0.15; return P; };
// filming with a tablet held up in both hands (o.seated)
A.film = (t, o) => { const P = o.seated ? A.seated(t, { furn: false }) : base(t, 'idle'), S = shoulderOf(P), M = mouthOf(P); holdAt(P, 'F', 'tablet', [M[0] + 34, M[1] - 4], o.rot ?? 1.0); reach(P, 'B', [M[0] + 30, M[1] + 2], 1.4); P.grips.push({ side: 'F', name: 'tablet' });
  P.ex = o.ex || 'happy'; if (o.jump) { const j = abs(sin(t * 6)); P.ry -= 8 * j; P.ex = 'grin'; P.mouth = 0.6; } if (o.seated) P.seat = 1; return P; };
// cooking: the spatula flips (o.flip times), the other hand on the pan handle
A.cook = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P); let f = 0; for (const s of o.flip || []) f = max(f, bump(t, s, s + 0.5)); holdAt(P, 'F', 'spatula', [S[0] + 40, S[1] + 36 - 18 * f], -0.3 - 0.4 * f); P.grips.push({ side: 'F', name: 'spatula' });
  reach(P, 'B', [S[0] + 36, S[1] + 48], 0.3); P.ex = o.ex || 'happy'; return P; };
// a prop held out at chest height (give / show): o.prop, o.side
A.showProp = (t, o) => { const P = o.seated ? A.seated(t, { furn: false }) : base(t, 'talk1'), S = shoulderOf(P), k = seg(t, 0.1, 0.6); holdAt(P, 'F', o.prop || 'ticket', [S[0] + lerp(18, o.far ?? 42, k), S[1] + lerp(56, 30, k)], o.rot ?? 0); P.grips.push({ side: 'F', name: o.prop || 'ticket' }); P.ex = o.ex || 'happy'; if (o.seated) P.seat = 1; return P; };
// playing a video game on the couch (seated, both hands at the controller)
A.game = (t, o) => { const P = A.seated(t, { furn: false }), S = shoulderOf(P), j = sin(t * 13) * 1.2; holdAt(P, 'F', 'controller', [S[0] + 30, S[1] + 52 + j], 0); reach(P, 'B', [S[0] + 26, S[1] + 54 + j], 0.3); P.grips.push({ side: 'F', name: 'controller' }); P.ex = o.ex || 'flat'; P.seat = 1; return P; };
// sitting slumped (couch, bed edge): o.ex
A.slump = (t, o) => { const P = A.seated(t, { furn: false }); P.lean = 0.25 + 0.02 * sin(t * 1.3); P.head = 0.25; const S = shoulderOf(P); reach(P, 'F', [S[0] + 26, S[1] + 56], 0.4); reach(P, 'B', [S[0] + 20, S[1] + 58], 0.3); P.ex = o.ex || 'flat'; P.seat = 1; return P; };
// the air horn raised (o.blow = the blast time)
A.hornUp = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P), k = seg(t, 0.05, 0.5); holdAt(P, 'F', 'horn', [S[0] + 24, S[1] - lerp(-30, 40, k)], -0.2); P.grips.push({ side: 'F', name: 'horn' }); P.ex = 'grin'; P.mouth = 0.3; return P; };
// a fist pump with both arms (Ben "Yes!", you after a save)
A.fistPump = (t, o) => { const P = base(t, 'idle'), b = abs(sin(t * 6)); P.aF = [2.5 + 0.3 * b, 2.6 + 0.3 * b, 0]; P.aB = [2.3 + 0.3 * b, 2.4 + 0.3 * b, 0]; P.hF = P.hB = 'fist'; P.ex = 'grin'; P.mouth = 0.6; P.ry -= 6 * b; return ground(P); };
// world-space ball positions (actor-local units -> use with ballAt in p09lib)
export const BALL = { r: () => (HELD.soccer.r || 6) * PK };
// walking / jogging / running with a.xAt moving the person (the clip's own forward travel is switched off: no double motion)
for (const nm of ['walk', 'jog', 'run']) A[nm + '0'] = (t, o) => { const P = A[nm](t, o); P.dx = 0; return P; };
