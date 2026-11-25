// kit/wide/acts10.js: p10 (IShowSpeed body swap) additions: the cast (YOU in Speed's body = the Speed caricature; SPEED in your body = you
// in the teal hoodie, black head; Tony the camera guy, Big Ron, Wade in his three outfits, Mom, Ben, crew/fans/staff extras), the props
// (Tony's camera on a gimbal, laptop, megaphone, banana, the ad card, a backpack) and a few actions (filming with the camera, holding a card
// in both hands, typing, the crowd-guard arm lock, the knock). Loaded after acts11 + acts09 actions are not needed (acts09 is p09 only).
import './acts09.js';   // reuse the p09 actions (showProp, film, fistPump, shrug, slump, dive, lieBack, walk0 ...) + props
import { clamp, lerp, E, circ, ell, line, rr, poly, shade } from '../engine.js';
import { ACTIONS, sampleClip, reach, legTo, shoulderOf, headOf, mouthOf, CAST, person, HELD, holdAt, joints, U_IN, PK } from './people.js';
import { SIZE } from '../sizes.js';
const { sin, cos, PI, abs, max, min } = Math;
const sm = (x) => E.inOut(clamp(x)), seg = (t, a, b) => sm((t - a) / (b - a)), bump = (t, a, b) => max(0, sin(clamp((t - a) / (b - a)) * PI));
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
// ---------- cast ----------
// YOU (H) wear Speed's body all day: the caricature (CAST.speed from people.js: dark-brown skin, crop + line-up, thin moustache, red #7 kit)
CAST.youSpeed = { ...CAST.speed };
// SPEED wears YOUR body (teal hoodie, black head) with his energy
CAST.speedYou = { ...CAST.you };
CAST.tony = { top: '#9AA0A8', kind: 'hoodie', pants: '#2F3440', shoe: '#F4F4EE', sole: '#BFC7D2', hair: 'cap', hat: '#16161A', s: 1.0 };
CAST.bigRon = { top: '#5A6272', kind: 'coat', inner: '#16161A', pants: '#2E3440', shoe: '#2A2A2E', sole: '#4A4A50', s: 1.12, wide: 1.32 };   // a slate jacket over the black SECURITY tee: the black head must not merge into a black body (no silhouettes)
CAST.wadeVest = { top: '#5C6C8A', kind: 'vest', vest: '#F7C626', pants: '#34405A', shoe: '#2E2E33', sole: '#55565E', s: 0.99 };
CAST.wadeCap = { top: '#5A6070', kind: 'coat', inner: '#8D939B', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#30343C', s: 0.99 };
CAST.wadeStaff = { top: '#C9252F', kind: 'varsity', sleeve: '#9AA0A8', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 0.99 };
CAST.mom10 = { top: '#F2A0B8', kind: 'sweater', pants: '#4A6FA5', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'bob', hairCol: '#2B1D16', s: 0.95 };
CAST.ben10 = { top: '#E8473B', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C9CED6', skin: '#1C1C1E', s: SIZE.kid8[0] / 69 };
CAST.crew = { top: '#1E2A4A', kind: 'tee', sleeveShort: 1, pants: '#24262E', shoe: '#F4F4F4', sole: '#C3C9D0', hair: 'cap', hat: '#E8473B', s: 1 };
CAST.staffer = { top: '#2BB673', kind: 'vest', vest: '#2BB673', pants: '#24262E', shoe: '#F4F4F4', sole: '#C3C9D0', s: 1 };
CAST.fanKid = { top: '#F7C626', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.8 };
CAST.fanKid2 = { top: '#2F7FD8', kind: 'hoodie', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.78 };
CAST.conductor = { top: '#1E2A4A', kind: 'coat', inner: '#DADDE2', pants: '#1E2A4A', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#1E2A4A', s: 1 };
CAST.driver = { top: '#5C6C8A', kind: 'shirt', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#30343C', s: 1 };
// ---------- props ----------
HELD.camera = { rot: 0, use: [0, 0], band: 3, draw(g) { rr(g, -6, -3.4, 12, 6.8, 1.4); g.fillStyle = '#1E1E22'; g.fill(); circ(g, 6.2, 0, 2.8, '#3A3D46'); circ(g, 6.2, 0, 1.6, '#6FA8DC'); rr(g, -3, -5.6, 5, 2.2, 0.6); g.fillStyle = '#FFE9B0'; g.fill(); line(g, [[-1, 3.4], [-1, 8]], '#3A3D46', 1.4); } };
HELD.laptop = { rot: 0, use: [0, 0], band: 3, draw(g) { rr(g, -7, -0.5, 14, 1.4, 0.4); g.fillStyle = '#8D939B'; g.fill(); rr(g, -6.5, -9, 13, 8.4, 0.6); g.fillStyle = '#1B1F2A'; g.fill(); rr(g, -6, -8.5, 12, 7.4, 0.4); g.fillStyle = '#2F7FD8'; g.fill(); } };
HELD.megaphone = { rot: 0, use: [7, 0], band: 2.5, draw(g) { poly(g, [[-5, -1.6], [4, -4.4], [4, 4.4], [-5, 1.6]], '#F4F4F4'); rr(g, -7, -1.6, 2.4, 3.2, 0.6); g.fillStyle = '#E8473B'; g.fill(); line(g, [[-4, 1.6], [-4, 5]], '#3A3D46', 1.2); } };
HELD.banana = { rot: 0, use: [0, 0], band: 1.6, small: 1, draw(g) { g.lineWidth = 2.2; g.lineCap = 'round'; g.strokeStyle = '#F7D23A'; g.beginPath(); g.arc(0, -6, 7, 0.5, 2.6); g.stroke(); } };
HELD.adCard = { rot: -PI / 2, use: [0, -6], band: 1.8, draw(g) { rr(g, -4.2, -7, 8.4, 14, 0.6); g.fillStyle = '#FAFAF6'; g.fill(); for (let y = -5; y < 6; y += 2) line(g, [[-3, y], [3, y]], '#5A5E68', 0.4); } };
HELD.backpack = { rot: 0, use: [0, 6], band: 2, draw(g) { rr(g, -6, -8, 12, 16, 3); g.fillStyle = '#E8473B'; g.fill(); rr(g, -4, -1, 8, 5, 1.5); g.fillStyle = '#C0393B'; g.fill(); line(g, [[-2, -8], [0, -11], [2, -8]], '#1E1E22', 1); } };
// ---------- actions ----------
const A = ACTIONS;
// Tony films: the camera on its gimbal held out at chest height with both hands (o.selfie = turned to film himself / the chat)
A.filmCam = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P), bob = 2 * sin(t * 2.2); holdAt(P, 'F', 'camera', [S[0] + 40, S[1] + 26 + bob], 0); reach(P, 'B', [S[0] + 34, S[1] + 32 + bob], 0.6); P.grips.push({ side: 'F', name: 'camera' }); P.ex = o.ex || 'grin'; P.mouth = o.mouth ?? 0; return P; };
// a card / phone held in both hands in front, reading (o.prop)
A.readCard = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P); holdAt(P, 'F', o.prop || 'adCard', [S[0] + 30, S[1] + 34], o.rot ?? -0.2); reach(P, 'B', [S[0] + 26, S[1] + 38], 0.5); P.grips.push({ side: 'F', name: o.prop || 'adCard' }); P.head += 0.25; P.ex = o.ex || 'flat'; return P; };
// typing on a laptop (seated at the table): both hands down, little fast moves
A.typeLaptop = (t, o) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), a = sin(t * 17) * 1.5, b = cos(t * 19) * 1.5; reach(P, 'F', [S[0] + 46 + a, S[1] + 40], 0.2); reach(P, 'B', [S[0] + 40 + b, S[1] + 42], 0.2); P.hF = P.hB = 'open'; P.head += 0.2; P.ex = o.ex || 'focus'; P.seat = 1; return P; };
// the guard's arm lock around someone in front (both arms forward at chest height; o.wide)
A.guard = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P); reach(P, 'F', [S[0] + (o.reach ?? 46), S[1] + 30], 0.4); reach(P, 'B', [S[0] + (o.reach ?? 46) - 6, S[1] + 34], 0.4); P.hF = P.hB = 'open'; P.ex = o.ex || 'focus'; return P; };
// knocking on a door (o.at = the door point, actor-local)
A.knock = (t, o) => { const P = base(t, 'idle'), S = shoulderOf(P), k = bump((t * 2.6) % 1, 0, 0.5); reach(P, 'F', [S[0] + 34 + 8 * k, S[1] + 4], 1.4); P.hF = 'fist'; P.ex = o.ex || 'flat'; return P; };
for (const nm of ['walk', 'jog', 'run']) if (!A[nm + '0']) A[nm + '0'] = (t, o) => { const P = A[nm](t, o); P.dx = 0; return P; };
