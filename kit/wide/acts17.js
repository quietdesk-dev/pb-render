// kit/wide/acts17.js: p17 (only 1,000 left) cast; reuses all earlier actions (acts16 -> acts15 -> acts14 -> acts08 ...).
// YOU 17 (the teal hoodie; pajamas at dawn; outside: the puffy gray coat + a blue knit hat), RAE (braid, brown cowboy hat, sheepskin coat),
// WYATT (cap backwards, orange road-crew vest over a hoodie) + his taller brother, the radio voices (Aiko, Tomas, the Norway girl, the Kenya
// brothers, the Scotland kid), the eleven at the marker (made-up 17-year-olds in winter coats, all different).
import './acts16.js';
import { ACTIONS, CAST, HELD, holdAt, shoulderOf } from './people.js';
import { rr, circ, line } from '../engine.js';
const A = ACTIONS;
// props (real size from sizes.js): the car battery (two hands under it), the folded note, the fridge photo, the tow strap
HELD.battery = { rot: 0, use: [0, 0], r: 6, band: 7, draw(g) { rr(g, -6, -4, 12, 8, 0.8); g.fillStyle = '#1E2026'; g.fill(); rr(g, -6, -4, 12, 1.6, 0.6); g.fillStyle = '#3A3E48'; g.fill(); rr(g, -4.6, -5.2, 1.8, 1.4, 0.3); g.fillStyle = '#D11F2D'; g.fill(); rr(g, 2.8, -5.2, 1.8, 1.4, 0.3); g.fillStyle = '#16161A'; g.fill(); rr(g, -3, -1, 6, 2.4, 0.4); g.fillStyle = '#F7C626'; g.fill(); } };
HELD.note = { rot: -Math.PI / 2, use: [0, -3], band: 3, draw(g) { rr(g, -2, -3, 4, 6, 0.3); g.fillStyle = '#FFFDF4'; g.fill(); line(g, [[-1.2, -1.5], [1.2, -1.5]], '#2E6FD8', 0.35); line(g, [[-1.2, 0], [1.2, 0]], '#2E6FD8', 0.35); } };
HELD.photo = { rot: -Math.PI / 2, use: [0, -3], band: 4, draw(g) { rr(g, -2, -3, 4, 6, 0.3); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, -1.6, -2.6, 3.2, 4.4, 0.2); g.fillStyle = '#5C8AC8'; g.fill(); circ(g, -0.5, -0.6, 0.6, '#16161A'); circ(g, 0.7, -0.4, 0.6, '#16161A'); } };
HELD.strap = { rot: 0, use: [0, 0], band: 5, draw(g) { rr(g, -1, -12, 2, 24, 0.5); g.fillStyle = '#F7C626'; g.fill(); rr(g, -1.4, 10, 2.8, 2.4, 0.6); g.fillStyle = '#8D939B'; g.fill(); } };
// micTalk: the handheld radio mic at the chin, thumb on the key (seated at a bench/desk when o.seated; o.talk = mouth moves)
A.micTalk = (t, o = {}) => { const P = o.seated ? A.seated(t, { furn: o.furn, talk: o.talk }) : A.talk ? A.talk(t, o) : A.stand(t, o); const S = shoulderOf(P);
  holdAt(P, 'F', 'mic', [S[0] + 34, S[1] + 24 + 1.2 * Math.sin(t * 1.5)], -1.35); P.grips.push({ side: 'F', name: 'mic' }); P.ex = o.ex || (o.talk ? 'focus' : 'calm'); P.mouth = o.talk ? 0.25 + 0.25 * Math.max(0, Math.sin(t * 11)) : 0; return P; };
// carryBat: the car battery low against the body, two hands under it, knees a little bent
A.carryBat = (t, o = {}) => { const P = A.hold2(t, { prop: 'battery', at: [26, 70], hF: 1.6, hB: 1.8 }); P.ry += 4; P.lean = (P.lean || 0) + 0.12; P.ex = o.ex || 'focus'; return P; };
CAST.you17 = { ...CAST.you };
CAST.you17pj = { ...CAST.you, top: '#7A8FB8', kind: 'tee', pants: '#7A8FB8', shoe: '#C9CED6', sole: '#9A9EA6' };
CAST.you17c = { ...CAST.you, top: '#8A8E96', kind: 'coat', inner: '#17B3A6', hair: 'cap', hat: '#2E6FD8', hat2: '#1E4FA8', boots: 1, shoe: '#3A2A1E', sole: '#1E1610' };
CAST.rae = { top: '#9A6A3E', kind: 'coat', inner: '#F0E6CC', trim: '#F0E6CC', pants: '#2A3550', shoe: '#6E4A2E', sole: '#3A2A1E', boots: 1, hair: 'sunhat', hairCol: '#4A2E1A', hat: '#7A5232', hat2: '#5A3A22', s: 66 / 69, slim: 0.94 };
CAST.raeIn = { ...CAST.rae, top: '#C94A3A', kind: 'hoodie', inner: '#C94A3A' };
CAST.wyatt = { top: '#5A606A', kind: 'hoodie', vest: '#E8762B', stripes: '#E8F0F4', pants: '#2A3550', shoe: '#3A2A1E', sole: '#1E1610', boots: 1, hair: 'cap', hat: '#16161A', hat2: '#2E3038', s: 70 / 69 };
CAST.wyattBro = { ...CAST.wyatt, top: '#3A3E48', hat: '#8A5E3A', hat2: '#5A3A22', s: 74 / 69 };
CAST.aiko = { top: '#8A8E96', kind: 'hoodie', inner: '#8A8E96', pants: '#30343C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'bob', hairCol: '#16161A', s: 62 / 69, slim: 0.9 };
CAST.tomas = { top: '#D11F2D', kind: 'tee', sleeveShort: 1, pants: '#2A3550', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'wavy', hairCol: '#2B1D16', s: 68 / 69 };
CAST.nora = { top: '#F4F4F4', kind: 'hoodie', inner: '#2E6FD8', pants: '#30343C', shoe: '#3A2A1E', sole: '#1E1610', hair: 'bun', hairCol: '#E8D28A', s: 65 / 69, slim: 0.92 };
CAST.kenyaA = { top: '#2BA84A', kind: 'tee', sleeveShort: 1, pants: '#5A5E66', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 69 / 69 };
CAST.kenyaB = { top: '#F7C626', kind: 'tee', sleeveShort: 1, pants: '#2A3550', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 64 / 69 };
CAST.scot = { top: '#2E6FD8', kind: 'coat', inner: '#F4F4F4', pants: '#30343C', shoe: '#3A2A1E', sole: '#1E1610', hair: 'crop', hairCol: '#B3562D', s: 67 / 69 };
// the eleven at the marker (you + Rae + Wyatt + his brother + seven more): coats in different colors, hats, different heights
const TOP = ['#2E6FD8', '#2BA84A', '#8A5A34', '#B3262D', '#5C6C8A', '#E8762B', '#F4F4F4'], HAT = ['#E8473B', '#F7C626', null, '#2E6FD8', '#F4F4F4', null, '#2BA84A'], SZ = [76 / 69, 64 / 69, 67 / 69, 70 / 69, 62 / 69, 72 / 69, 66 / 69];
for (let i = 0; i < 7; i++) CAST['teen' + i] = { top: TOP[i], kind: 'coat', inner: '#3A3E48', pants: i % 2 ? '#2A3550' : '#3A3E48', shoe: '#3A2A1E', sole: '#1E1610', boots: 1, hair: HAT[i] ? 'cap' : i === 2 ? 'bun' : 'crop', hairCol: '#2B1D16', hat: HAT[i] || undefined, hat2: '#5A606A', s: SZ[i], slim: i === 1 || i === 4 ? 0.92 : 1 };
export { CAST };
