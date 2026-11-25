// kit/wide/acts15.js: p15 ($1 every time someone says your name) cast; reuses all earlier actions + props (acts14 -> acts08 -> ...).
// YOU = CALEB (the teal hoodie; at the diner a red apron), MOM (a red diner apron over a gray T-shirt, hair up; at the game a puffy coat),
// BEN (9, a green beanie), AVA (a purple jacket; at the game face paint), the HOST (Ava's dad, the red blazer), MR. PRATT (tall, thin,
// a gray suit under a long camel coat), the regulars (a man in a cap, a grandma), the other Caleb.
import './acts14.js';
import { CAST } from './people.js';
CAST.you15 = { ...CAST.you };
CAST.you5 = { ...CAST.you, s: 0.62 };
CAST.you15a = { ...CAST.you, kind: 'apron', top: '#17B3A6', apron: '#C0272D' };
CAST.mom15 = { ...CAST.mom6, top: '#9AA0A8', kind: 'apron', apron: '#C0272D', hair: 'bun' };
CAST.mom15c = { ...CAST.mom6, top: '#5C7AA8', kind: 'coat', inner: '#E8473B', hair: 'bun' };
CAST.ben15 = { ...CAST.ben6, hair: 'cap', hat: '#2BA84A', hat2: '#1E7A3A' };
CAST.ava15 = { ...CAST.ava, top: '#7A4AB8', kind: 'coat', inner: '#F4F4F4' };
CAST.pratt = { top: '#C8A27A', kind: 'coat', inner: '#6E7480', pants: '#6E7480', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'swept', hairCol: '#3A3A40', s: 1.07, slim: 0.88 };
CAST.capMan = { top: '#5C7AA8', kind: 'shirt', pants: '#4A4E58', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'cap', hat: '#E8473B', hat2: '#B3262D', s: 1.0, wide: 1.1 };
CAST.grandma15 = { top: '#C9A0C8', kind: 'sweater', pants: '#6E7480', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'bun', hairCol: '#E8E8E8', s: 0.92 };
CAST.otherCaleb = { top: '#F7C626', kind: 'hoodie', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.98 };
CAST.lunchLady = { top: '#F4F4F4', kind: 'apron', apron: '#86C5EE', pants: '#4A4E58', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'bun', hairCol: '#5A3A22', s: 0.95 };
export { CAST };
