// kit/wide/acts14.js: p14 (the last two people) cast; reuses all earlier actions (acts08 -> acts07 -> acts06 -> acts12 -> acts10 -> acts09).
// YOU 5'8" (the teal hoodie; day 2-3: the puffy gray coat), MASON 6'1" (red letter jacket, cream sleeves, gray beanie, brown work boots),
// RAY 45 (yellow hard hat, orange work jacket with reflective stripes, gray pants), THE 12 (hard hats + lab jackets), the flashback family.
import './acts08.js';
import { ACTIONS, sampleClip, shoulderOf, CAST, HELD, holdAt } from './people.js';
import { rr, circ, line } from '../engine.js';
const { sin, PI } = Math;
const base = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };
// props (sized to real size at boot from sizes.js): the 5-gallon gas can (held by the top handle), the flashlight, the ice-cream tub, the key + tag, the wall-phone handset
HELD.gasCan = { rot: -PI / 2, use: [0, 0], band: 9, draw(g) { rr(g, -5.5, 1.5, 11, 14, 1.6); g.fillStyle = '#D11F2D'; g.fill(); rr(g, -2.5, -0.8, 5, 2.6, 1); g.lineWidth = 1.2; g.strokeStyle = '#16161A'; g.stroke(); line(g, [[4.5, 2.5], [7, -0.5]], '#F7C626', 1.6); } };
HELD.flashlight = { rot: -PI / 2, use: [-1.5, -9], band: 4, draw(g) { rr(g, -1.4, -8, 2.8, 12, 1); g.fillStyle = '#2E3038'; g.fill(); rr(g, -2, -9.5, 4, 2.4, 0.8); g.fillStyle = '#FFF4C0'; g.fill(); } };
HELD.tub = { rot: -PI / 2, use: [-3, -4], band: 5, draw(g) { rr(g, -3.4, -3.5, 6.8, 7, 1.2); g.fillStyle = '#F4E6D0'; g.fill(); rr(g, -3.6, -4.2, 7.2, 1.6, 0.6); g.fillStyle = '#C0503A'; g.fill(); } };
HELD.keyTag = { rot: -PI / 2, use: [0, -3], band: 2.5, draw(g) { rr(g, -0.6, -3, 1.2, 3, 0.4); g.fillStyle = '#C9CED6'; g.fill(); rr(g, -1.2, 0, 2.4, 3, 0.6); g.fillStyle = '#E8473B'; g.fill(); } };
HELD.handset = { rot: -PI / 2, use: [-1.5, -7], band: 4, draw(g) { rr(g, -1.6, -7, 3.2, 14, 1.4); g.fillStyle = '#16161A'; g.fill(); circ(g, 0, -6, 2.2, '#2A2C32'); circ(g, 0, 6, 2.2, '#2A2C32'); } };
// carry2: walking with a can in each hand, arms straight down, a slight lean; o.rate slows the walk (deep snow)
ACTIONS.carry2 = (t, o = {}) => { const P = base(t * (o.rate || 0.8), 'walk'); P.dx = 0; P.lean = (o.lean ?? 0.12); P.ex = o.ex || 'focus'; const S = shoulderOf(P);
  holdAt(P, 'F', o.prop || 'gasCan', [S[0] + 8, S[1] + 70], 0); holdAt(P, 'B', o.prop || 'gasCan', [S[0] - 6, S[1] + 70], 0); P.grips.push({ side: 'F', name: o.prop || 'gasCan' }, { side: 'B', name: o.prop || 'gasCan' }); return P; };
CAST.you14 = { ...CAST.you, s: 68 / 69 };
CAST.you14c = { ...CAST.you, top: '#8A8E96', kind: 'coat', inner: '#17B3A6', boots: 1, shoe: '#4A3A2E', sole: '#2A1E16', s: 68 / 69 };
CAST.mason = { top: '#B3262D', kind: 'coat', inner: '#B3262D', sleeve: '#F0E6CC', trim: '#F0E6CC', pants: '#2A3550', shoe: '#7A5232', sole: '#3A2A1E', boots: 1, hair: 'cap', hat: '#7A808C', hat2: '#5A606A', s: 73 / 69 };
CAST.ray = { top: '#E8762B', kind: 'coat', inner: '#5A606A', stripes: '#E8F0F4', pants: '#6E7480', shoe: '#3A2A1E', sole: '#1E1610', boots: 1, hair: 'cap', hat: '#F7C626', hat2: '#C9A020', s: 70 / 69, wide: 1.08 };
CAST.mom14 = { ...CAST.mom6 };
CAST.ben14 = { ...CAST.ben6 };
CAST.coach14 = { top: '#2E6FD8', kind: 'tee', sleeveShort: 1, pants: '#30343C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 1.02, wide: 1.1 };
// the twelve (Ray + eleven): hard hats + lab jackets, different heights, two women, one older man with a cane
const HAT = ['#F7C626', '#F4F4F4', '#E8762B', '#2E6FD8', '#F7C626', '#F4F4F4', '#2BA84A', '#F7C626', '#E8473B', '#F4F4F4', '#F7C626'];
const TOP = ['#F4F4F4', '#E8762B', '#5C6C8A', '#F4F4F4', '#3A5A8C', '#F4F4F4', '#E8762B', '#8A5A34', '#F4F4F4', '#5C6C8A', '#E8762B'];
const SZ = [0.97, 1.03, 0.94, 1.0, 1.05, 0.92, 0.99, 1.02, 0.96, 1.01, 0.98];
for (let i = 0; i < 11; i++) CAST['miner' + i] = { top: TOP[i], kind: TOP[i] === '#F4F4F4' ? 'coat' : 'hoodie', inner: '#5A606A', pants: i % 3 ? '#3A3E48' : '#5A5E66', shoe: '#3A2A1E', sole: '#1E1610', boots: 1, hair: i === 3 || i === 8 ? 'bun' : 'cap', hairCol: '#2B1D16', hat: HAT[i], hat2: '#9A9EA6', s: SZ[i], slim: i === 3 || i === 8 ? 0.92 : 1 };
CAST.miner5.hair = 'crop'; CAST.miner5.hairCol = '#E8E8E8';   // the older man with the cane: gray hair, no hat
export { CAST };
