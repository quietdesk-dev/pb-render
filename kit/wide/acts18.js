// kit/wide/acts18.js: p18 (one word over every head) cast; reuses all earlier actions (acts17 -> acts16 -> ...).
// YOU 17 (the teal hoodie; Tuesday lunch: the bright yellow "WORLD'S BEST SON" tee), OWEN (messy hair, green flannel over gray), TANNER (slick hair,
// white designer jacket), SOFIA (long dark hair, paint-spattered overalls), MOM (the house Mom), BEN (9), the new kid (small, a huge backpack),
// the teachers, the coach, the three judges, the host, students (extras: all different).
import './acts17.js';
import { ACTIONS, CAST, HELD, holdAt, shoulderOf } from './people.js';
import { rr, circ, line } from '../engine.js';
const A = ACTIONS;
// props: the fries carton (5 in), the ruler (12 in, held like a sword), the lunch tray (14 in)
HELD.fries = { rot: -Math.PI / 2, use: [0, -2], band: 3, draw(g) { rr(g, -2, -2.5, 4, 5, 0.5); g.fillStyle = '#D11F2D'; g.fill(); for (let k = 0; k < 5; k++) { rr(g, -1.8 + k * 0.8, -4.5 - (k % 2), 0.5, 2.5, 0.2); g.fillStyle = '#F7C626'; g.fill(); } } };
HELD.ruler = { rot: -Math.PI / 2, use: [0, 5], band: 2, draw(g) { rr(g, -0.6, -6, 1.2, 12, 0.2); g.fillStyle = '#E8C86A'; g.fill(); for (let k = -5; k < 6; k++) line(g, [[-0.6, k], [0, k]], '#5A4A2E', 0.15); } };
HELD.tray = { rot: 0, use: [0, 0], r: 7, band: 8, draw(g) { rr(g, -7, -0.8, 14, 1.6, 0.4); g.fillStyle = '#C9A876'; g.fill(); circ(g, -3, -1.4, 1.6, '#F4F4F4'); rr(g, 1, -2.4, 3, 1.8, 0.4); g.fillStyle = '#86C5EE'; g.fill(); } };
// sword: the ruler raised high (the general's charge); o.wave swings it
A.sword = (t, o = {}) => { const P = A.talk(t, o), S = shoulderOf(P), k = Math.sin(t * 3) * (o.wave ? 0.5 : 0.1); holdAt(P, 'F', 'ruler', [S[0] + 40, S[1] - 40 + 10 * k], -0.6 + k); P.grips.push({ side: 'F', name: 'ruler' }); P.ex = o.ex || 'grin'; P.mouth = 0.3 + 0.3 * Math.max(0, Math.sin(t * 11)); return P; };
CAST.you18 = { ...CAST.you };
CAST.you18y = { ...CAST.you, top: '#F7D21F', kind: 'tee', sleeveShort: 1, print: "WORLD'S BEST SON" };
CAST.owen = { top: '#2E7A4A', kind: 'coat', inner: '#8A8E96', pants: '#2A3550', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'wavy', hairCol: '#2B1D16', s: 69 / 69 };
CAST.tanner = { top: '#F4F6F8', kind: 'coat', inner: '#2E3038', trim: '#C9A86A', pants: '#2E3038', shoe: '#7A5232', sole: '#3A2A1E', hair: 'swept', hairCol: '#C9A86A', s: 71 / 69 };
CAST.sofia = { top: '#5C8AC8', kind: 'shirt', pants: '#5C8AC8', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'bun', hairCol: '#16161A', s: 65 / 69, slim: 0.92 };
CAST.mom18 = { ...CAST.mom6, top: '#C9A8D8', pants: '#5A5E68' };
CAST.mom18r = { ...CAST.mom6, top: '#E8B8C8', kind: 'coat', inner: '#F4F4F4', pants: '#E8B8C8' };
CAST.ben18 = { ...CAST.ben6 };
CAST.newKid = { top: '#E8762B', kind: 'hoodie', pants: '#2A3550', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'crop', hairCol: '#2B1D16', s: 60 / 69 };
CAST.teacherM = { top: '#8A5A34', kind: 'shirt', pants: '#3A3E48', shoe: '#3A2A1E', sole: '#1E1610', hair: 'bun', hairCol: '#8A8E96', s: 66 / 69 };
CAST.coach18 = { top: '#B3262D', kind: 'tee', sleeveShort: 1, pants: '#30343C', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'cap', hat: '#2E3A7A', hat2: '#1E2A5A', s: 72 / 69, wide: 1.1 };
CAST.host = { top: '#2E3A7A', kind: 'coat', inner: '#F4F4F4', pants: '#2E3A7A', shoe: '#16161A', sole: '#000000', hair: 'crop', hairCol: '#16161A', s: 70 / 69 };
const JT = ['#5C6C8A', '#8A5A34', '#2E6FD8'], JH = ['crop', 'bun', 'crop'];
for (let i = 0; i < 3; i++) CAST['judge' + i] = { top: JT[i], kind: 'coat', inner: '#F4F4F4', pants: '#30343C', shoe: '#16161A', sole: '#000000', hair: JH[i], hairCol: i === 0 ? '#C9CED6' : '#2B1D16', s: (66 + i * 2) / 69 };
// students (extras): different heights + colors
const ST = ['#E8473B', '#2BA84A', '#F7C626', '#5C6C8A', '#B35AD8', '#E8762B', '#2E6FD8', '#8A5A34', '#F4F4F4', '#17B3A6', '#C94A3A', '#3A3E48'], SH = ['crop', 'bun', 'cap', 'wavy', 'bob', 'crop', 'swept', 'bun', 'cap', 'crop', 'bob', 'wavy'];
for (let i = 0; i < 12; i++) CAST['stu' + i] = { top: ST[i], kind: i % 3 ? 'hoodie' : 'tee', sleeveShort: i % 3 ? 0 : 1, inner: ST[i], pants: i % 2 ? '#2A3550' : '#3A3E48', shoe: '#F4F4EE', sole: '#C9CED6', hair: SH[i], hairCol: '#2B1D16', hat: '#2E3A7A', hat2: '#1E2A5A', s: (62 + (i * 5) % 12) / 69, slim: i % 4 === 1 ? 0.92 : 1 };
export { CAST };
