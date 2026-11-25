// kit/wide/acts12.js: p12 (10 years in the future) cast; reuses the p09 + p10 actions and props (acts10 imports acts09).
import './acts10.js';
import { CAST } from './people.js';
// YOU at 27 (the same teal hoodie, older; broader) and at 17 (the flashback)
CAST.you27 = { ...CAST.you, s: 1.03, wide: 1.08 };
CAST.you17 = { ...CAST.you };
// THEO at 27 (grey tee under a red taco-truck apron, a backwards cap) and at 17 (green hoodie)
CAST.theo27 = { top: '#9AA0A8', kind: 'apron', apron: '#D23A30', pants: '#3D4250', shoe: '#2E2E33', sole: '#55565E', hair: 'cap', hat: '#16161A', s: 1.0, slim: 0.94 };
CAST.theo17 = { top: '#2BB673', kind: 'hoodie', pants: '#3A5A8C', shoe: '#F4F4EE', sole: '#C9CED6', s: 0.97, slim: 0.94 };
CAST.maya12 = { ...CAST.maya, s: 0.96 };
// MARCUS: tall, slim, a long camel coat over a navy suit
CAST.marcus = { top: '#C8A27A', kind: 'coat', inner: '#1E2A4A', pants: '#1E2A4A', shoe: '#6B4A2E', sole: '#3A2A1E', s: 1.06, slim: 0.92 };
CAST.mom12 = { top: '#F2A0B8', kind: 'sweater', pants: '#4A6FA5', shoe: '#E9E4DA', sole: '#B9B2A2', hair: 'bob', hairCol: '#7A7F88', s: 0.95 };
CAST.ben19 = { top: '#E8473B', kind: 'hoodie', pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C9CED6', s: 1.1 };
CAST.doctor = { top: '#F4F4F4', kind: 'coat', inner: '#5C8AC9', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 0.98 };
CAST.guard12 = { top: '#4A5468', kind: 'tee', sleeveShort: 1, pants: '#24262E', shoe: '#2A2A2E', sole: '#4A4A50', s: 1.08, wide: 1.2 };
CAST.lawyer = { top: '#5A5070', kind: 'blazer', inner: '#F4F4F4', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bun', hairCol: '#2B1D16', s: 0.96 };
CAST.buyer = { top: '#5C6C8A', kind: 'blazer', inner: '#DADDE2', pants: '#34405A', shoe: '#2E2E33', sole: '#55565E', s: 1 };
