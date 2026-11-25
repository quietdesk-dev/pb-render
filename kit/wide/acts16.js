// kit/wide/acts16.js: p16 (real life had a save and load button) cast; reuses all earlier actions + props (acts15 -> acts14 -> ...).
// YOU (the teal hoodie; outside a black puffer coat + a gray beanie), BEN (9, 4'2", a blue snowsuit jacket, the RED POM-POM HAT, a small
// backpack), MOM (a work jacket with a name badge), NIA (dark curls, a mustard puffer coat, a cream/teal scarf, white sneakers), the DRIVER.
import './acts15.js';
import { CAST, HELD } from './people.js';
import { rr, circ } from '../engine.js';
const { PI } = Math;
CAST.you16 = { ...CAST.you };
CAST.you16c = { ...CAST.you, top: '#3C404A', kind: 'coat', inner: '#17B3A6', hair: 'cap', hat: '#7A808C', hat2: '#5A606A', boots: 1, shoe: '#3A2A1E', sole: '#1E1610' };
CAST.ben16 = { ...CAST.ben6, top: '#2E6FD8', kind: 'coat', inner: '#86C5EE', hair: 'cap', hat: '#E8473B', hat2: '#F4F4F4', boots: 1, shoe: '#3A2A1E', sole: '#1E1610', s: 50 / 69 };
CAST.ben16n = { ...CAST.ben16, hair: 'crop', hairCol: '#16161A' };
CAST.mom16 = { ...CAST.mom6, top: '#5C6C8A', kind: 'coat', inner: '#F4F4F4', trim: '#F7C626' };
CAST.nia = { top: '#E8B030', kind: 'coat', inner: '#F0E6CC', trim: '#2BB0A0', pants: '#2F4C82', shoe: '#F4F4EE', sole: '#C9CED6', hair: 'wavy', hairCol: '#16161A', s: 0.97, slim: 0.95 };
CAST.driver16 = { top: '#8A5A34', kind: 'coat', inner: '#5A606A', pants: '#3A3E48', shoe: '#3A2A1E', sole: '#1E1610', hair: 'cap', hat: '#2E6FD8', hat2: '#1E4A9A', s: 1.02, wide: 1.1 };
HELD.spoon = { rot: -PI / 2, use: [0, -6], band: 3, draw(g) { rr(g, -0.5, -6, 1, 10, 0.4); g.fillStyle = '#C9CED6'; g.fill(); circ(g, 0, -6.5, 1.6, '#C9CED6'); } };
HELD.snowball = { rot: 0, use: [0, 0], band: 3, draw(g) { circ(g, 0, 0, 3, '#F4F7FB'); } };
HELD.quizSheet = { rot: -PI / 2, use: [0, -5], band: 6, draw(g) { rr(g, -4.2, -5.5, 8.5, 11, 0.4); g.fillStyle = '#FAFAF6'; g.fill(); } };
export { CAST };
