// kit/lib/realpeek.js (A2, 2026-12-16): peek boards for the REAL-CARTOON look (kit/lib/real.js): a cast line-up and a face/expression grid.
//   node kit/lib/peek.mjs out.png kit/lib/realpeek.js 'lineup@0' 'faces@0.4' --tile 540
import { drawPerson, poseAt, joints, SC } from '../wide/people.js';
import { REAL_CAST } from './real.js';
const bg = (g) => { const G = g.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, '#BFE3F5'); G.addColorStop(1, '#F4E3C8'); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
// the old black-head YOU first (for comparison), then the real cast
const BODY = ['you', 'youR', 'guyA', 'guyB', 'guyC', 'guyD', 'guyE', 'girlA', 'girlB', 'girlC', 'girlD', 'girlE', 'kidA', 'kidB', 'oldA', 'oldB', 'docA', 'nurseA'];
export function lineup(g, u) { bg(g); const cols = 6, rows = 3, cw = 1080 / cols, ch = 1920 / rows;
  BODY.forEach((who, i) => { const c = i % cols, r = (i / cols) | 0, a = { who, x: c * cw + cw / 2 - 10, y: (r + 1) * ch - 40, s: 0.72, f: 1, act: [[0, 'stand', {}]], seed: i + 1 };
    g.save(); g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4); drawPerson(g, a, u); g.fillStyle = '#1A1A22'; g.font = '700 22px Arial'; g.textAlign = 'center'; g.fillText(who, c * cw + cw / 2, r * ch + 30); g.restore(); }); }
const FACES = [['youR', 'neutral'], ['girlB', 'happy'], ['guyA', 'grin'], ['guyB', 'shocked', 0.75, 1], ['girlE', 'scared', 0.4], ['guyC', 'angry', 0.3],
  ['oldB', 'sad'], ['guyD', 'pain', 0, 0, 1], ['kidA', 'asleep'], ['girlA', 'neutral', 0.5], ['docB', 'worried'], ['oldA', 'curious'], ['girlD', 'proud'], ['kidB', 'happy', 0.45], ['guyE', 'determined'], ['girlC', 'sly']];
export function faces(g, u) { bg(g); const cols = 4, rows = 4, cw = 1080 / cols, ch = 1920 / rows;
  FACES.forEach(([who, ex, mouth = 0, O = 0, puff = 0], i) => { const c = i % cols, r = (i / cols) | 0, a = { who, x: 0, y: 0, s: 1.75, f: 1, act: [[0, 'stand', {}]], seed: i + 1 };
    const P = poseAt(a, u); P.ex = ex; P.mouth = mouth; P.mouthO = O; P.puff = puff; const J = joints(P), s = SC(a);
    a.x = c * cw + cw / 2 - J.Hd[0] * s; a.y = r * ch + ch * 0.47 - J.Hd[1] * s; P.x = a.x;
    g.save(); g.beginPath(); g.rect(c * cw + 2, r * ch + 2, cw - 4, ch - 4); g.clip(); g.fillStyle = 'rgba(0,0,0,0.06)'; g.fill(); drawPerson(g, a, u, { P });
    g.fillStyle = '#1A1A22'; g.font = '700 22px Arial'; g.textAlign = 'center'; g.fillText(`${who} ${ex}`, c * cw + cw / 2, r * ch + 28); g.restore(); }); }
export const _cast = REAL_CAST;
