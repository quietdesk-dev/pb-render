// kit/wide/acts08.js: p08 (trillionaire) cast; reuses all earlier actions (acts07 -> acts06 -> acts12 -> acts10 -> acts09).
import './acts07.js';
import { CAST } from './people.js';
CAST.you8 = { ...CAST.you };
CAST.leo8 = { ...CAST.leo };
CAST.holloway = { top: '#4A4E58', kind: 'coat', inner: '#1E1E22', pants: '#30343C', shoe: '#1E1E22', sole: '#3A3A40', hair: 'bob', hairCol: '#C9CED6', s: 1.03, slim: 0.95 };   // a charcoal coat over the black turtleneck (no silhouette)
CAST.darryl = { top: '#C9A0E8', kind: 'blazer', inner: '#F7C626', pants: '#C9A0E8', shoe: '#8A5A34', sole: '#5A3A22', hair: 'swept', hairCol: '#16161A', s: 0.98, wide: 1.15 };
CAST.tigerMan = { top: '#C9A876', kind: 'shirt', pants: '#3A5A8C', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'bucket', hat: '#8A5A34', hat2: '#5A3A22', s: 1.02 };
CAST.teacher = { top: '#86C5EE', kind: 'sweater', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bob', hairCol: '#5A3A22', s: 0.96 };
CAST.reporter = { top: '#5C6C8A', kind: 'blazer', inner: '#F4F4F4', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', s: 1 };
CAST.judge = { top: '#2E3038', kind: 'coat', inner: '#F4F4F4', pants: '#2E3038', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bob', hairCol: '#E8E8E8', s: 1 };
