// kit/lib/k2sheet.js (K2 12-19): the POSE SHEET + before/after boards for the pose kit (cloud only: lib.yml mode=peek).
//   gh workflow run lib.yml -f mode=peek -f args="kit/lib/k2sheet.js 'poses@0,1,2,3,4,5,6,7,8,9,10,11' --tile 1080"
//   poses@p : page p, 3 poses a row: [front settled | 3/4 settled | front mid-move 1 | front mid-move 2]
//   close@p : page p, 6 poses at 2.2x (upper body: arms + hands at full detail)
//   ba@p    : page p, before (K1 draw, k2: false) | after (K2), same pose + time
import { drawPerson, poseAt, joints, SC, loadClips } from '../wide/people.js';
import './real.js';
import { POSES } from './poses.js';
await loadClips();   // the mocap clips (walk / run / sit) are not loaded on a peek page by default
let NAMES = Object.keys(POSES);
// K2b 12-20: fix@p = the boss's fixed poses only (same layout as poses@p)
const FIX = ['stand', 'talk', 'point', 'thinking', 'handsFace', 'eat', 'drink', 'phoneCall', 'run', 'wave', 'fall', 'walk', 'holdCup', 'phone', 'docTool'];
const WHO = (n) => (/^doc/.test(n) ? 'docA' : /^(hug|handsFace|clutchChest|phoneCall|carryBag|shrug|drink)$/.test(n) ? 'girlB' : 'guyA');
const T = { walk: [0.9, 0.3, 0.6], run: [0.9, 0.2, 0.45], fall: [1.8, 0.3, 0.6], getUp: [2.0, 0.45, 0.9], sitDown: [1.6, 0.5, 1.0], standUp: [1.6, 0.5, 1.0], drink: [1.6, 0.4, 2.6], eat: [1.0, 0.4, 2.2], openDoor: [1.6, 0.4, 1.2], cheer: [1.0, 0.25, 0.5], wave: [1.5, 0.3, 0.9], shocked: [1.0, 0.1, 0.3], talk: [0.75, 0.35, 1.2], shrug: [0.9, 0.2, 0.4] };
const times = (n) => T[n] || [1.6, 0.25, 0.45];
const bg = (g) => { const G = g.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, '#DCEFF8'); G.addColorStop(1, '#F6EAD6'); g.fillStyle = G; g.fillRect(0, 0, 1080, 1920); };
function fig(g, n, t, cx, floorY, s, o = {}) {
  const a = { who: o.who || WHO(n), x: cx, y: floorY, s, f: 1, act: [[0, 'pose', { pose: n }]], seed: 3, yaw: o.yaw ?? 0.15, k2: o.k2 };
  const P = poseAt(a, t), J = joints(P); a.x = cx - (P.x - a.x) - J.H[0] * SC(a) * 0.3; drawPerson(g, a, t);
}
const label = (g, txt, x, y, col = '#1A1A22') => { g.save(); g.fillStyle = col; g.font = '700 21px Arial'; g.textAlign = 'center'; g.fillText(txt, x, y); g.restore(); };
export function poses(g, u) { bg(g); const p = Math.round(u), rows = 3, ch = 640, cw = 270;
  for (let r = 0; r < rows; r++) { const n = NAMES[p * rows + r]; if (!n) continue; const [tS, t1, t2] = times(n), y0 = r * ch;
    g.fillStyle = r % 2 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.25)'; g.fillRect(0, y0, 1080, ch);
    label(g, `${n}`, 540, y0 + 30, '#B0302A');
    [[tS, 0.15, 'front'], [tS, 1, '3/4'], [t1, 0.15, `t ${t1}s`], [t2, 0.15, `t ${t2}s`]].forEach(([t, yaw, tag], c) => {
      g.save(); g.beginPath(); g.rect(c * cw, y0 + 40, cw, ch - 40); g.clip(); fig(g, n, t, c * cw + cw * 0.42, y0 + ch - 34, 0.86, { yaw }); g.restore(); label(g, tag, c * cw + cw / 2, y0 + ch - 8); }); }
}
export function close(g, u) { bg(g); const p = Math.round(u), cw = 540, ch = 640;
  for (let i = 0; i < 6; i++) { const n = NAMES[p * 6 + i]; if (!n) continue; const c = i % 2, r = (i / 2) | 0, [tS] = times(n);
    g.save(); g.beginPath(); g.rect(c * cw + 2, r * ch + 2, cw - 4, ch - 4); g.clip(); g.fillStyle = i % 3 ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.3)'; g.fill();
    fig(g, n, tS, c * cw + cw * 0.42, r * ch + ch + 330, 2.0, { yaw: 0.5 }); g.restore(); label(g, n, c * cw + cw / 2, r * ch + 30, '#B0302A'); }
}
const BA = ['holdCup', 'phone', 'clutchStomach', 'handsFace', 'talk', 'drink', 'winceHand', 'docExam', 'armsCrossed', 'thinking', 'hug', 'shrug'];
export function ba(g, u) { bg(g); const p = Math.round(u), ch = 640;
  for (let r = 0; r < 3; r++) { const n = BA[p * 3 + r]; if (!n) continue; const [tS] = times(n), y0 = r * ch;
    g.fillStyle = r % 2 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.25)'; g.fillRect(0, y0, 1080, ch); label(g, n, 540, y0 + 30, '#B0302A');
    [[false, 'BEFORE (K1)'], [true, 'AFTER (K2)']].forEach(([on, tag], c) => { g.save(); g.beginPath(); g.rect(c * 540, y0 + 40, 540, ch - 40); g.clip(); fig(g, n, tS, c * 540 + 240, y0 + ch - 24, 0.95, { yaw: 0.4, k2: on ? undefined : false }); g.restore(); label(g, tag, c * 540 + 270, y0 + 64, on ? '#1F7A3A' : '#8A2A2A'); }); }
}
export function fix(g, u) { const keep = NAMES; NAMES = FIX; try { poses(g, u); } finally { NAMES = keep; } }
export const PAGES = { fix: Math.ceil(FIX.length / 3), poses: Math.ceil(NAMES.length / 3), close: Math.ceil(NAMES.length / 6), ba: Math.ceil(BA.length / 3) };
