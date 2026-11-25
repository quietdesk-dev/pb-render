// kit/wide/acts06.js: p06 (24 hours left) cast + a few props; reuses the p09/p10/p12 actions (acts12 -> acts10 -> acts09).
import './acts12.js';
import { CAST, HELD } from './people.js';
import { rr, circ, line, ell } from '../engine.js';
CAST.you6 = { ...CAST.you };
CAST.you6h = { ...CAST.you, hair: 'cap', hat: '#2E3038' };   // the black bike helmet (040-054, 118)
CAST.mom6 = { top: '#F2E6A6', kind: 'shirt', pants: '#F2E6A6', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'bun', hairCol: '#2B1D16', s: 0.95 };   // the pale-yellow diner uniform
CAST.ben6 = { top: '#5DBB46', kind: 'tee', sleeveShort: 1, pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C9CED6', s: CAST.ben10 ? CAST.ben10.s : 0.6 };
CAST.leo = { top: '#FF8A3D', kind: 'hoodie', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.99 };
CAST.ava = { top: '#F7C626', kind: 'sweater', pants: '#8FB0DA', shoe: '#F6F6F2', sole: '#C9CED6', hair: 'wavy', hairCol: '#2A1A14', s: 0.95 };
CAST.avaCheer = { top: '#2F7FD8', kind: 'tee', sleeveShort: 1, pants: '#FFFFFF', shorts: 1, skin: '#1C1C1E', shoe: '#F6F6F2', sole: '#C9CED6', hair: 'wavy', hairCol: '#2A1A14', s: 0.95 };
CAST.ruiz = { top: '#9AA0A8', kind: 'hoodie', pants: '#8D939B', shoe: '#F4F4F4', sole: '#C3C9D0', s: 1.03 };
CAST.tyler = { top: '#D11F2D', kind: 'hoodie', pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.98 };
CAST.grady = { top: '#8D939B', kind: 'apron', apron: '#6E7480', pants: '#6E7480', shoe: '#5A4A40', sole: '#3A2E2A', hair: 'cap', hat: '#5A6070', s: 1.02, wide: 1.1 };
CAST.player = { top: '#E8473B', kind: 'tee', sleeveShort: 1, pants: '#FFFFFF', shorts: 1, skin: '#1C1C1E', shoe: '#F4F4EE', sole: '#C9CED6', s: 1.08 };
CAST.cheer = { ...CAST.avaCheer, hair: 'bun', hairCol: '#1A1210' };
CAST.mailman = { top: '#5C7AA8', kind: 'shirt', sleeveShort: 1, pants: '#30406A', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#30406A', s: 1 };
CAST.firefighter = { top: '#C9A030', kind: 'coat', inner: '#F2C230', pants: '#C9A030', shoe: '#1E1E22', sole: '#3A3A40', hair: 'cap', hat: '#D11F2D', s: 1.03 };
CAST.principal = { top: '#5A5070', kind: 'blazer', inner: '#F4F4F4', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 1 };
HELD.skateboard = { rot: 0, use: [0, 0], band: 2, draw(g) { rr(g, -14, -1, 28, 2.4, 1.2); g.fillStyle = '#E8473B'; g.fill(); circ(g, -9, 2.4, 1.6, '#F4F4F4'); circ(g, 9, 2.4, 1.6, '#F4F4F4'); } };
HELD.pomPom = { rot: 0, use: [0, 0], band: 2, draw(g) { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; ell(g, Math.cos(a) * 2.4, Math.sin(a) * 2.4, 2.4, 1.2, a, k % 2 ? '#2F7FD8' : '#FFFFFF'); } } };
HELD.headphones = { rot: 0, use: [0, 0], band: 2, draw(g) { g.lineWidth = 1.4; g.strokeStyle = '#1E1E22'; g.beginPath(); g.arc(0, 0, 4, Math.PI, 0); g.stroke(); rr(g, -5, -0.5, 2.4, 3.6, 1); g.fillStyle = '#E8473B'; g.fill(); rr(g, 2.6, -0.5, 2.4, 3.6, 1); g.fill(); } };
