// kit/wide/acts07.js: p07 (20 wives: comedy, family-friendly) cast + props; reuses the p06/p12/p10/p09 actions.
import './acts06.js';
import { CAST, HELD } from './people.js';
import { rr, circ, line, ell, poly } from '../engine.js';
CAST.you7 = { top: '#E8473B', kind: 'tee', sleeveShort: 1, pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', skin: '#1C1C1E', s: 1 };            // the pizza guy
CAST.king7 = { top: '#2F4C82', kind: 'blazer', inner: '#F4F4F4', pants: '#24262E', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'crown', hat: '#FFD21F', s: 1 };   // the king (a paper-gold crown)
CAST.biker7 = { ...CAST.you7, hair: 'cap', hat: '#E8473B' };   // the night delivery helmet
CAST.bastian = { top: '#6A2A3A', kind: 'coat', inner: '#F4F4F4', pants: '#24262E', shoe: '#2A2A2E', sole: '#4A4A50', glove: '#FAFAFA', s: 1.1, slim: 0.92 };
CAST.corvin = { top: '#E8DCC0', kind: 'blazer', inner: '#C9A876', pants: '#E8DCC0', shoe: '#8A5A34', sole: '#5A3A22', s: 1.02, slim: 0.95 };
CAST.greta = { top: '#1E2A4A', kind: 'coat', inner: '#F4F4F4', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'cap', hat: '#FAFAFA', s: 0.97 };
CAST.ilse = { top: '#5A3A5A', kind: 'coat', inner: '#7A5A7A', pants: '#3A2E3A', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bun', hairCol: '#D9D9D9', s: 0.78, stoop: 0.08 };
CAST.pia = { top: '#F2E6C9', kind: 'apron', apron: '#FFFFFF', pants: '#8A6A52', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'bun', hairCol: '#5A3A22', s: 0.95 };
CAST.hilda = { top: '#3FA34D', kind: 'sweater', pants: '#3FA34D', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'wavy', hairCol: '#C9A040', s: 1.0 };
CAST.piaDad = { top: '#2F5FA8', kind: 'shirt', pants: '#5C4A32', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'cap', hat: '#F2C230', s: 1.02, wide: 1.1 };
CAST.goatLady = { top: '#C9A876', kind: 'sweater', pants: '#6E5A4A', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'bun', hairCol: '#8D939B', s: 0.93 };
const WIFE = ['#F2A0B8', '#86C5EE', '#F7C626', '#9FE6A0', '#FF8A3D', '#C9A0E8', '#FAFAFA', '#E8473B', '#2BE0D0', '#F2D49A'];
WIFE.forEach((c, i) => { CAST['wife' + i] = { top: c, kind: i % 2 ? 'sweater' : 'shirt', pants: i % 3 ? '#3A5A8C' : '#8A6A52', shoe: '#F4F4EE', sole: '#C9CED6', hair: ['wavy', 'bob', 'bun'][i % 3], hairCol: ['#2A1A14', '#5A3A22', '#C9A040'][i % 3], s: 0.93 + (i % 3) * 0.02 };
  CAST['mil' + i] = { top: ['#5A3A5A', '#6E7480', '#8A5A34', '#3A5A8C'][i % 4], kind: 'coat', inner: '#D9D9D9', pants: '#3A2E3A', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bun', hairCol: '#C9C9C9', s: 0.88, stoop: 0.05 }; });
HELD.pizzaBox = { rot: 0, use: [0, 0], band: 3, draw(g) { rr(g, -8, -1.4, 16, 2.8, 0.4); g.fillStyle = '#F2E6C9'; g.fill(); rr(g, -6, -1.4, 6, 1, 0.3); g.fillStyle = '#E8473B'; g.fill(); } };
HELD.bread = { rot: 0, use: [0, 0], band: 2.4, draw(g) { ell(g, 0, 0, 6, 2.6, 0, '#D9A050'); for (const x of [-3, 0, 3]) line(g, [[x - 1, -2], [x + 1, 1]], '#B8803A', 0.5); } };
HELD.cane = { rot: 0, use: [0, 16], band: 1.4, draw(g) { line(g, [[0, -16], [0, 16]], '#5A3A22', 1.4); g.lineWidth = 1.4; g.strokeStyle = '#5A3A22'; g.beginPath(); g.arc(2, -16, 2, Math.PI, 0); g.stroke(); } };
HELD.envelope2 = { rot: 0, use: [0, 0], band: 2, draw(g) { rr(g, -4.5, -3, 9, 6, 0.4); g.fillStyle = '#F2C230'; g.fill(); line(g, [[-4.5, -3], [0, 0.5], [4.5, -3]], '#C9A030', 0.4); } };
