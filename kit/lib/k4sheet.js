// kit/lib/k4sheet.js (K4 12-20): the K4 POSE SHEET (cloud only: lib.yml mode=peek).
//   gh workflow run lib.yml -f mode=peek -f args="kit/lib/k4sheet.js 'grid@0,1,2,...' 'ba@0,1' --tile 1080"
//   grid@p : page p, 3 poses a row x [front | 3/4 | side] x [light skin (guyB) | dark skin (guyA)], every pose at its settled time
//   ba@p   : page p, 3 poses a row: K2 (before) | K4 front | K4 3/4 | K4 side, dark skin, bigger
import { drawPerson, poseAt, joints, SC, loadClips } from '../wide/people.js';
import './real.js';
import { POSES } from './poses.js';
await loadClips();
const NAMES = Object.keys(POSES);
const T = { walk: 0.9, run: 0.45, fall: 1.8, getUp: 2.0, sitDown: 1.6, standUp: 1.6, drink: 1.6, eat: 1.0, openDoor: 1.6, cheer: 1.0, wave: 1.5, shocked: 1.0, talk: 0.75, shrug: 0.9, lieBed: 1, lieBedPhone: 1 };
const tOf = (n) => T[n] ?? 1.6;
const WHO = (n, dark) => (/^doc/.test(n) ? (dark ? 'docB' : 'docA') : /^(hug|handsFace|phoneCall|drink)$/.test(n) ? (dark ? 'girlE' : 'girlB') : dark ? 'guyA' : 'guyB');
const bg = (g) => { const G = g.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, '#DCEFF8'); G.addColorStop(1, '#F6EAD6'); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
function fig(g, n, t, cx, floorY, s, o = {}) {
  const k4 = o.k4 !== false, a = { id: 'x', who: o.who, x: cx, y: floorY, s, f: 1, act: [[0, 'pose', { pose: n, ...(k4 ? { k4: 1, face: o.face } : {}), ...(o.po || {}) }]], seed: 3, ...(k4 ? { k4: 1 } : {}) };
  const P = poseAt(a, t), J = joints(P); a.x = cx - (P.x - a.x) - J.H[0] * SC(a) * 0.15; drawPerson(g, a, t);
  g.save(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 80, floorY + 1); g.lineTo(cx + 80, floorY + 1); g.stroke(); g.restore();
}
const label = (g, txt, x, y, col = '#1A1A22', px = 19) => { g.save(); g.fillStyle = col; g.font = `700 ${px}px Arial`; g.textAlign = 'center'; g.fillText(txt, x, y); g.restore(); };
const COLS = [['front', 0], ['q3', 0], ['side', 0], ['front', 1], ['q3', 1], ['side', 1]];
export function grid(g, u) { bg(g); const p = Math.round(u), ch = 640, cw = 180;
  for (let r = 0; r < 3; r++) { const n = NAMES[p * 3 + r]; if (!n) continue; const y0 = r * ch, seated = /^(sit|drive|lie)/.test(n);
    g.fillStyle = r % 2 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.25)'; g.fillRect(0, y0, 1080, ch); label(g, n, 540, y0 + 26, '#B0302A', 24);
    COLS.forEach(([face, dark], c) => { g.save(); g.beginPath(); g.rect(c * cw, y0 + 34, cw, ch - 34); g.clip();
      try { fig(g, n, tOf(n), c * cw + cw * 0.5, y0 + ch - 40, seated ? 0.78 : 0.8, { face, who: WHO(n, dark) }); } catch (e) { label(g, 'ERR ' + e.message.slice(0, 18), c * cw + cw / 2, y0 + 300, '#C00', 13); }
      g.restore(); label(g, `${face} ${dark ? 'dark' : 'light'}`, c * cw + cw / 2, y0 + ch - 10, '#333', 15); }); }
}
const BA = ['stand', 'talk', 'clutchStomach', 'holdUp', 'drink', 'phone', 'bendOver', 'walk', 'run', 'sitChair', 'winceHand', 'thinking'];
export function ba(g, u) { bg(g); const p = Math.round(u), ch = 640, cw = 270;
  for (let r = 0; r < 3; r++) { const n = BA[p * 3 + r]; if (!n) continue; const y0 = r * ch;
    g.fillStyle = r % 2 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.25)'; g.fillRect(0, y0, 1080, ch); label(g, n, 540, y0 + 26, '#B0302A', 24);
    [['K2 BEFORE', null], ['K4 front', 'front'], ['K4 3/4', 'q3'], ['K4 side', 'side']].forEach(([tag, face], c) => { g.save(); g.beginPath(); g.rect(c * cw, y0 + 34, cw, ch - 34); g.clip();
      fig(g, n, tOf(n), c * cw + cw * 0.5, y0 + ch - 40, 0.86, { face, who: WHO(n, 1), k4: !!face }); g.restore(); label(g, tag, c * cw + cw / 2, y0 + ch - 10, face ? '#1F7A3A' : '#8A2A2A', 18); }); }
}
// big close-ups of hands + feet (upper body / feet at 2x): close@p, 2 poses a row x [front, 3/4] dark skin
export function close(g, u) { bg(g); const p = Math.round(u), cw = 540, ch = 640;
  for (let i = 0; i < 6; i++) { const n = NAMES[p * 3 + (i >> 1)]; if (!n) continue; const c = i % 2, r = i >> 1, face = c ? 'q3' : 'front';
    g.save(); g.beginPath(); g.rect(c * cw + 2, r * ch + 2, cw - 4, ch - 4); g.clip(); fig(g, n, tOf(n), c * cw + cw * 0.5, r * ch + ch + 300, 1.9, { face, who: WHO(n, 1) }); g.restore(); label(g, `${n} ${face}`, c * cw + cw / 2, r * ch + 28, '#B0302A', 22); }
}
// bent + floor poses need room (they reach past a 180 px cell): wide@p, 3 poses a page, [front | 3/4 | side] x [light row, dark row], cells 360 x 320
const WIDE = ['bendOver', 'stuckBent', 'tieShoe', 'docSqueeze', 'fall', 'kneelLift'];
export function wide(g, u) { bg(g); const p = Math.round(u), cw = 360, ch = 320;
  for (let k = 0; k < 3; k++) { const n = WIDE[p * 3 + k]; if (!n) continue;
    for (const dark of [0, 1]) { const r = k * 2 + dark, y0 = r * ch; g.fillStyle = k % 2 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.25)'; g.fillRect(0, y0, 1080, ch);
      ['front', 'q3', 'side'].forEach((face, c) => { g.save(); g.beginPath(); g.rect(c * cw + 2, y0 + 30, cw - 4, ch - 32); g.clip();
        try { fig(g, n, tOf(n), c * cw + cw * (n === 'fall' ? 0.62 : 0.4), y0 + ch - 34, 0.5, { face, who: WHO(n, dark) }); } catch (e) { label(g, 'ERR ' + e.message.slice(0, 18), c * cw + cw / 2, y0 + 160, '#C00', 13); }
        g.restore(); label(g, `${n} ${face} ${dark ? 'dark' : 'light'}`, c * cw + cw / 2, y0 + 24, '#B0302A', 17); }); } }
}
export const PAGES = { grid: Math.ceil(NAMES.length / 3), ba: Math.ceil(BA.length / 3), close: Math.ceil(NAMES.length / 3), wide: 2 };
