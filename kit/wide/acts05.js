// kit/wide/acts05.js: p05 ("What If You Faked Your Own Death?") cast + props + actions; reuses every earlier action (acts19 -> acts18 -> ...).
// YOU (teal hoodie Tue-Thu; the borrowed gray sweatshirt at the cabin; the gardener's coat + floppy hat at the funeral; sweatshirt + hat on Monday),
// MOM (cardigan; the funeral dress; the coat over pajamas), BEN (9: green tee; black suit; pajamas; green hoodie), LEO (orange hoodie; black shirt),
// MR. KESSLER (silver suit, white lapel flower; the long dark coat at the fire), DETECTIVE SHAW (the kit's shaw: dark-green coat, bob),
// COACH RUIZ (gray tracksuit, cap), the guard, the judge, the lawyer, the fisherman, Leo's grandma, officers, mourners, residents, players, divers.
import './acts19.js';
import { ACTIONS, CAST, HELD, holdAt, reach, shoulderOf, headOf, mouthOf } from './people.js';
import { rr, circ, line, ell, poly } from '../engine.js';
const A = ACTIONS, { sin, cos, PI, max, min } = Math;
const seg = (t, a, b) => max(0, min(1, (t - a) / (b - a)));
// ---------- props (drawn in u, about 1 cm; the kit draws held props 1.8x) ----------
HELD.rake = { rot: -PI / 2, use: [0, -70], band: 2.4, draw(g) { rr(g, -1, -70, 2, 140, 1); g.fillStyle = '#B08A5A'; g.fill(); rr(g, -9, -72, 18, 3, 1); g.fillStyle = '#6A6E76'; g.fill(); for (let k = -8; k <= 8; k += 3.2) { line(g, [[k, -70], [k, -64]], '#6A6E76', 1.1); } } };
HELD.tissue = { rot: 0, use: [0, 0], band: 3, draw(g) { poly(g, [[-3, -2], [3, -3], [4, 2], [-2, 3]], '#FAFAFA'); } };
HELD.paper = { rot: 0, use: [0, 0], band: 4, draw(g) { rr(g, -11, -8, 22, 15, 0.6); g.fillStyle = '#EDEAE0'; g.fill(); rr(g, -10, -7, 20, 3, 0.4); g.fillStyle = '#2E3038'; g.fill(); rr(g, -10, -3, 9, 8, 0.4); g.fillStyle = '#8D939B'; g.fill(); for (let y = -3; y < 5; y += 1.6) line(g, [[1, y], [10, y]], '#9AA0A8', 0.5); } };
HELD.match = { rot: -PI / 2, use: [0, -3], band: 1.5, draw(g, o = {}) { rr(g, -0.3, -3, 0.6, 5, 0.2); g.fillStyle = '#E8D8B0'; g.fill(); circ(g, 0, -3.2, 0.7, '#B3262D'); if (o.lit !== false) { ell(g, 0, -5.2, 1.2, 2.2, 0, '#FFB030'); ell(g, 0, -4.8, 0.6, 1.2, 0, '#FFF2A0'); } } };
HELD.evBag = { rot: 0, use: [0, 0], band: 4, draw(g) { rr(g, -8, -10, 16, 18, 1); g.fillStyle = 'rgba(220,235,245,0.55)'; g.fill(); g.lineWidth = 0.5; g.strokeStyle = '#C9D6E4'; g.stroke(); rr(g, -8, -10, 16, 3, 0.4); g.fillStyle = '#D8262D'; g.fill(); rr(g, -3.5, -4, 7, 11, 1); g.fillStyle = '#16161A'; g.fill(); rr(g, -3.2, -2.6, 2, 2, 0.4); g.fillStyle = '#17B3A6'; g.fill(); } };
HELD.brickNote = { rot: 0, use: [0, 0], band: 5, draw(g) { rr(g, -9, -4, 18, 8, 0.8); g.fillStyle = '#B3562D'; g.fill(); rr(g, -7, -5, 14, 10, 0.4); g.fillStyle = '#F4F4F0'; g.fill(); line(g, [[-9, 0], [9, 0]], '#C9A876', 0.8); } };
HELD.paddle = { rot: -PI / 2, use: [0, 60], band: 2.4, draw(g) { rr(g, -1.2, -55, 2.4, 100, 1); g.fillStyle = '#B08A5A'; g.fill(); ell(g, 0, 58, 6, 15, 0, '#9A7448'); } };
HELD.carrot = { rot: 0, use: [10, 0], band: 2, draw(g) { poly(g, [[-6, -1.5], [10, 0], [-6, 1.5]], '#F28A2E'); line(g, [[-6, 0], [-9, -2]], '#3A8A3A', 1); line(g, [[-6, 0], [-9, 2]], '#3A8A3A', 1); } };
HELD.hoodieBall = { rot: 0, use: [0, 0], band: 9, draw(g) { ell(g, 0, 0, 13, 9, 0, '#17B3A6'); ell(g, -3, -2, 7, 4, 0.3, '#139C90'); line(g, [[-6, 3], [6, 4]], '#0E8A80', 1); } };
HELD.coffee5 = { rot: -PI / 2, use: [0, 0], band: 3, draw(g) { rr(g, -2.4, -4, 4.8, 8, 1); g.fillStyle = '#2E3038'; g.fill(); rr(g, -2.6, -4.6, 5.2, 1.4, 0.5); g.fillStyle = '#16161A'; g.fill(); rr(g, -2.4, -1, 4.8, 2.4, 0.3); g.fillStyle = '#17B3A6'; g.fill(); } };
// ---------- actions ----------
// pour: the red can tipped low along the door (o.tilt 0-1)
A.pour = (t, o = {}) => { const P = A.look(t, { ex: o.ex || 'flat' }), S = shoulderOf(P), k = seg(t, 0.1, 0.6); P.lean += 0.12 * k; holdAt(P, 'F', 'gasCan', [S[0] + 36, S[1] + 62 + 3 * sin(t * 3)], 0.5 + 0.5 * k * (o.tilt ?? 1)); P.grips.push({ side: 'F', name: 'gasCan' }); return P; };
// strike: the lit match held up (then o.drop at a time: the hand opens low)
A.strike = (t, o = {}) => { const P = A.look(t, { ex: o.ex || 'flat' }), S = shoulderOf(P), d = o.drop != null ? seg(t, o.drop, o.drop + 0.3) : 0; holdAt(P, 'F', 'gasCan', [S[0] + 8, S[1] + 68], 0); reach(P, 'B', [S[0] + 30 - 4 * d, S[1] + 22 + 40 * d], 1.2); if (d < 0.5) holdAt(P, 'B', 'match', [S[0] + 30, S[1] + 22], 0); P.grips.push({ side: 'F', name: 'gasCan' }); return P; };
// canHold: the man stands with the can hanging at his side (calm)
A.canHold = (t, o = {}) => { const P = A[o.talk ? 'talk' : 'stand'](t, o), S = shoulderOf(P); holdAt(P, 'F', 'gasCan', [S[0] + 8, S[1] + 70], 0); P.grips.push({ side: 'F', name: 'gasCan' }); P.ex = o.ex || 'calm'; return P; };
// rake: the gardener's rake held upright at the side
A.rake = (t, o = {}) => { const P = A[o.talk ? 'talk' : 'stand'](t, o), S = shoulderOf(P); holdAt(P, 'F', 'rake', [S[0] + 16, S[1] + 40], 0.02 * sin(t * 1.1)); P.grips.push({ side: 'F', name: 'rake' }); P.ex = o.ex || 'focus'; return P; };
// hugProp: something hugged to the chest in both arms (Ben + your hoodie)
A.hugProp = (t, o = {}) => { const P = o.seated ? A.seated(t, { furn: false }) : A.stand(t, o), S = shoulderOf(P); holdAt(P, 'F', o.prop || 'hoodieBall', [S[0] + 16, S[1] + 34 + 1.5 * sin(t * 1.4)], 0); reach(P, 'B', [S[0] + 12, S[1] + 30], 1.2); P.grips.push({ side: 'F', name: o.prop || 'hoodieBall' }); P.ex = o.ex || 'sad'; return P; };
// readPaper: a paper held open in both hands at chest height (o.prop: paper / note / evBag; o.up raises it toward the face)
A.readPaper = (t, o = {}) => { const P = o.seated ? A.seated(t, { furn: false }) : A.stand(t, o), S = shoulderOf(P), u = o.up || 0, X = [S[0] + 30, S[1] + 34 - 18 * u + 2 * sin(t * (o.shake ? 22 : 1.3)) * (o.shake ? 0.8 : 1)];
  holdAt(P, 'F', o.prop || 'paper', X, 0); reach(P, 'B', [X[0] - 8, X[1] + 2], 1.1); P.grips.push({ side: 'F', name: o.prop || 'paper' }); P.head = 0.18 - 0.2 * u; P.ex = o.ex || 'focus'; return P; };
// earPhone: a handset (or phone) at the ear; o.slam (time): it comes down fast
A.earPhone = (t, o = {}) => { const P = A.look(t, { ex: o.ex || 'focus' }), S = shoulderOf(P), s = o.slam != null ? seg(t, o.slam, o.slam + 0.25) : 0;
  holdAt(P, 'F', o.prop || 'handset', [S[0] + 30 + 4 * s, S[1] + 10 + 40 * s + 1.2 * sin(t * 1.5)], -0.75 + 0.4 * s); P.grips.push({ side: 'F', name: o.prop || 'handset' }); return P; };
// hug: arms around the other person at chest height (touch pair: BODY-OVERLAP is skipped)
A.hug = (t, o = {}) => { const P = A.stand(t, o), S = shoulderOf(P), k = seg(t, 0.05, 0.45), sq = 1.5 * sin(t * 2.2); P.lean += 0.14 * k; P.head = 0.12 * k; reach(P, 'F', [S[0] + 30 + 8 * k, S[1] + 26 + sq], 1.0); reach(P, 'B', [S[0] + 26 + 8 * k, S[1] + 14 - sq], 1.0); P.hF = P.hB = 'open'; P.ex = o.ex || 'happy'; return P; };
A.hug.touch = true;
// paddle: seated in the canoe, the paddle swinging in a stroke cycle (o.rate)
A.paddle = (t, o = {}) => { const P = A.seated(t, { furn: false }), S = shoulderOf(P), ph = t * (o.rate || 1.1) * 2 * PI, sw = sin(ph), up = cos(ph);
  P.lean += 0.12 + 0.04 * sw; holdAt(P, 'F', 'paddle', [S[0] + 30 + 12 * sw, S[1] + 34 - 4 * up], 0.2 * sw - 0.1); reach(P, 'B', [S[0] + 22 + 10 * sw, S[1] + 30 - 3 * up], 0.8); P.grips.push({ side: 'F', name: 'paddle' }); P.ex = o.ex || 'determined'; return P; };
// steer: seated driving, both hands forward on a wheel (the wheel is the set's)
A.steer = (t, o = {}) => { const P = A.seated(t, { furn: false, talk: o.talk }), S = shoulderOf(P), w = 3 * sin(t * 0.7); reach(P, 'F', [S[0] + 40, S[1] + 26 + w], 1.4); reach(P, 'B', [S[0] + 36, S[1] + 34 - w], 1.4); P.hF = P.hB = 'fist'; P.ex = o.ex || 'focus'; return P; };
// cupHold: a coffee cup at chest height (Shaw, Ruiz)
A.cupHold = (t, o = {}) => { const P = A[o.talk ? 'talk' : 'stand'](t, o), S = shoulderOf(P); holdAt(P, 'F', 'coffee5', [S[0] + 22, S[1] + 40 + 1.5 * sin(t * 1.2)], 0); P.grips.push({ side: 'F', name: 'coffee5' }); P.ex = o.ex || 'calm'; return P; };
// raiseHand: one hand straight up (the tall kid on the bus), seated
A.raiseHand = (t, o = {}) => { const P = A.seated(t, { furn: false }), Hd = headOf(P), k = seg(t, 0.1, 0.5); reach(P, 'F', [Hd[0] + 10, Hd[1] - 30 - 40 * k], 2.6); P.hF = 'spread'; P.ex = o.ex || 'curious'; return P; };
// seatBack: seated, the head turns to look behind (Kessler at the funeral); o.at = when the turn starts
A.seatBack = (t, o = {}) => { const P = A.seated(t, { furn: false }), k = seg(t, o.at ?? 0.2, (o.at ?? 0.2) + 0.9); P.lookBack = k; P.ex = o.ex || 'calm'; return P; };
// lookCam: standing, the eyes to the lens (the last line)
A.lookCam = (t, o = {}) => { const P = A.look(t, { ex: o.ex || 'flat' }); P.lookCam = 1; return P; };
// seatEx: seated with a face (o.ex) and no chair of its own (the set's chairs / cot / benches are marked seats)
A.seatEx = (t, o = {}) => { const P = A.seated(t, { furn: false, talk: o.talk }); P.ex = o.ex || 'calm'; return P; };
// ---------- cast ----------
CAST.you05 = { ...CAST.you };
CAST.you05s = { ...CAST.you, top: '#9AA0A8', inner: '#9AA0A8', wide: 1.12 };
CAST.you05g = { ...CAST.you, top: '#7A5A3A', kind: 'coat', inner: '#9AA0A8', hair: 'bucket', hat: '#C9B88A', hat2: '#A8966A', boots: 1, shoe: '#4A3A2A', sole: '#2A1E14' };
CAST.you05h = { ...CAST.you05s, hair: 'bucket', hat: '#C9B88A', hat2: '#A8966A' };
CAST.mom05 = { ...CAST.mom6, top: '#C98A5A', kind: 'coat', inner: '#F2E6A6', pants: '#5A5E68' };
CAST.mom05f = { ...CAST.mom6, top: '#3E4256', kind: 'shirt', pants: '#3E4256', shoe: '#2A2A2E', sole: '#16161A' };
CAST.mom05c = { ...CAST.mom19c };
CAST.ben05 = { ...CAST.ben6 };
CAST.ben05s = { ...CAST.ben6, top: '#3E4256', kind: 'coat', inner: '#F4F4F4', sleeveShort: 0, pants: '#3E4256', shoe: '#2A2A2E', sole: '#16161A' };
CAST.ben05p = { ...CAST.ben6, top: '#8FC8F2', pants: '#8FC8F2', sleeveShort: 0 };
CAST.ben05h = { ...CAST.ben6, top: '#2BA84A', kind: 'hoodie', sleeveShort: 0 };
CAST.leo05 = { top: '#F28A2E', kind: 'hoodie', inner: '#F28A2E', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 1.0 };
CAST.leo05b = { ...CAST.leo05, top: '#3E4256', kind: 'shirt', pants: '#30343C', shoe: '#2A2A2E', sole: '#16161A' };
CAST.kessler = { top: '#B8BEC8', kind: 'coat', inner: '#F4F4F4', trim: '#FFFFFF', pants: '#9AA0A8', shoe: '#2A2A2E', sole: '#16161A', hair: 'swept', hairCol: '#C9CED6', s: 73 / 69, panel: null };
CAST.kesslerC = { ...CAST.kessler, top: '#4A4E5A', inner: '#B8BEC8', pants: '#4A4E5A' };
CAST.shaw05 = { ...CAST.shaw };
CAST.shaw05s = { ...CAST.shaw, shoe: '#8D939B', sole: '#8D939B' };
CAST.ruiz = { top: '#8D939B', kind: 'hoodie', inner: '#8D939B', pants: '#8D939B', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'cap', hat: '#2E3E6A', s: 71 / 69 };
CAST.guard05 = { top: '#3A4A7A', kind: 'shirt', pants: '#2E3A5A', shoe: '#16161A', sole: '#000000', hair: 'cap', hat: '#2E3A5A', s: 70 / 69, wide: 1.15 };
CAST.officer05 = { ...CAST.guard05, wide: 1.0 };
CAST.judge05 = { top: '#3E4050', kind: 'coat', inner: '#F4F4F4', pants: '#3E4050', shoe: '#16161A', sole: '#000000', hair: 'bun', hairCol: '#C9CED6', s: 66 / 69 };
CAST.lawyer05 = { top: '#33416A', kind: 'coat', inner: '#F4F4F4', pants: '#33416A', shoe: '#16161A', sole: '#000000', hair: 'crop', hairCol: '#2B1D16', s: 72 / 69, slim: 0.88 };
CAST.fisher05 = { top: '#5A7A4A', kind: 'coat', inner: '#C9B88A', pants: '#4A4E5A', shoe: '#4A3A2A', sole: '#2A1E14', hair: 'bucket', hat: '#F2C21F', hat2: '#D9A21F', s: 68 / 69, stoop: 0.08, tash: 1 };
CAST.grandma05 = { ...CAST.grandma };
const MC = ['#3E4256', '#4A3E56', '#3A4A5A', '#4E4A44', '#3E5250', '#52404A'];
MC.forEach((c, i) => { CAST['mourn' + i] = { top: c, kind: i % 2 ? 'coat' : 'shirt', inner: '#E8E8E8', pants: '#30343C', shoe: '#2A2A2E', sole: '#16161A', hair: ['crop', 'bun', 'bob', 'swept', 'crop', 'bun'][i], hairCol: ['#2B1D16', '#16161A', '#7A4A2A', '#8A8E96', '#16161A', '#B3562D'][i], s: [1, 0.95, 0.94, 1.03, 0.98, 0.93][i] }; });
const RC = ['#F4A8C8', '#8FC8F2', '#F2E6A6', '#B8E0B0', '#C9A8D8', '#F2B880'];
RC.forEach((c, i) => { CAST['res' + i] = { top: c, kind: i % 2 ? 'coat' : 'shirt', inner: '#FFFFFF', pants: c, shoe: '#F4F4EE', sole: '#C9CED6', hair: ['bun', 'crop', 'bob', 'crop', 'swept', 'bun'][i], hairCol: ['#E8E8E8', '#16161A', '#7A4A2A', '#2B1D16', '#8A8E96', '#16161A'][i], s: [0.92, 1.0, 0.95, 1.02, 0.97, 0.9][i] }; });
for (let i = 0; i < 6; i++) CAST['player' + i] = { top: '#2E6FD8', kind: 'jersey', trim: '#FFD21F', num: 10 + i * 3, numCol: '#FFFFFF', pants: '#2E6FD8', shoe: '#F4F4EE', sole: '#C9CED6', s: i === 5 ? 76 / 69 : 0.97 + 0.02 * (i % 3) };
CAST.diver05 = { top: '#2A3A5A', kind: 'shirt', pants: '#2A3A5A', shoe: '#16161A', sole: '#000000', s: 1 };
export { CAST };
