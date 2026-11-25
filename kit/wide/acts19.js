// kit/wide/acts19.js: p19 (everyone believes every word) cast; reuses all earlier actions (acts18 -> acts17 -> ...).
// YOU 17 (the teal hoodie; at night the puffy gray coat), JADA (braids in a high puff, mustard hoodie, jeans, white sneakers), MISS ROSE (light-blue scrubs + a
// cardigan; at Grandma's a robe), MOM (the house Mom; at night a big coat over pajamas), BEN (9), MR. FISHER (tall, a tie), GRANDMA (tiny, pink nightgown,
// a frying pan), the waitress, the salesman, the shoe man, the strongman, bus riders (extras).
import './acts18.js';
import { ACTIONS, CAST, HELD, holdAt, shoulderOf } from './people.js';
import { rr, circ, line } from '../engine.js';
const A = ACTIONS;
HELD.pan = { rot: -Math.PI / 2, use: [0, 6], band: 3, draw(g) { circ(g, 0, -4, 5, '#2E3038'); circ(g, 0, -4, 4, '#4A4E58'); rr(g, -0.7, 0, 1.4, 7, 0.4); g.fillStyle = '#16161A'; g.fill(); } };
HELD.cup4 = { rot: -Math.PI / 2, use: [0, 0], band: 3, draw(g) { rr(g, -1.6, -2, 3.2, 4, 0.5); g.fillStyle = '#F4F4F4'; g.fill(); rr(g, -1.7, -2.4, 3.4, 0.8, 0.3); g.fillStyle = '#7A5232'; g.fill(); } };
HELD.box18 = { rot: 0, use: [0, 0], r: 9, band: 10, draw(g) { rr(g, -9, -6, 18, 12, 0.6); g.fillStyle = '#C9A876'; g.fill(); rr(g, -9, -1, 18, 1.4, 0.2); g.fillStyle = '#E8D8B0'; g.fill(); } };
// panUp: Grandma holds the pan raised in two hands; o.lower (0-1) brings it down
A.panUp = (t, o = {}) => { const P = A.talk(t, o), S = shoulderOf(P), d = o.lower || 0; holdAt(P, 'F', 'pan', [S[0] + 20, S[1] - 50 + 70 * d], -0.4 + 0.6 * d); P.grips.push({ side: 'F', name: 'pan' }); P.ex = o.ex || 'angry'; P.mouth = 0; return P; };
CAST.you19 = { ...CAST.you };
CAST.you19c = { ...CAST.you, top: '#8A8E96', kind: 'coat', inner: '#17B3A6', boots: 1, shoe: '#3A2A1E', sole: '#1E1610' };
CAST.jada = { top: '#D9A21F', kind: 'hoodie', inner: '#D9A21F', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'bun', hairCol: '#16161A', s: 65 / 69, slim: 0.94 };
CAST.rose = { top: '#9FC8E8', kind: 'coat', inner: '#9FC8E8', trim: '#C9A8D8', pants: '#9FC8E8', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 66 / 69 };
CAST.roseR = { ...CAST.rose, top: '#C9A8D8', inner: '#F4F4F4', pants: '#C9A8D8' };
CAST.mom19 = { ...CAST.mom6, top: '#C9A8D8', pants: '#5A5E68' };
CAST.mom19c = { ...CAST.mom6, top: '#3A4A6A', kind: 'coat', inner: '#E8B8C8', pants: '#E8B8C8', boots: 1, shoe: '#3A2A1E', sole: '#1E1610' };
CAST.ben19 = { ...CAST.ben6 };
CAST.fisher = { top: '#F4F4F4', kind: 'shirt', pants: '#3A3E48', shoe: '#3A2A1E', sole: '#1E1610', hair: 'crop', hairCol: '#8A8E96', s: 75 / 69, slim: 0.92 };
CAST.grandma = { top: '#F4A8C8', kind: 'shirt', pants: '#F4A8C8', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'bun', hairCol: '#E8E8E8', s: 58 / 69 };
CAST.waitress = { ...CAST.mom6, hairCol: '#B3562D' };
CAST.salesman = { top: '#2E3038', kind: 'coat', inner: '#F4F4F4', pants: '#2E3038', shoe: '#16161A', sole: '#000000', hair: 'swept', hairCol: '#2B1D16', s: 70 / 69 };
CAST.shoeMan = { top: '#5C6C8A', kind: 'coat', inner: '#F4F4F4', pants: '#3A3E48', shoe: '#7A5232', sole: '#3A2A1E', hair: 'crop', hairCol: '#8A8E96', s: 68 / 69 };
CAST.strong = { top: '#B3262D', kind: 'tee', sleeveShort: 1, pants: '#30343C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#16161A', s: 73 / 69, wide: 1.25 };
export { CAST };
