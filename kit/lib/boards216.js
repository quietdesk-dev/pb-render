// kit/lib/boards216.js (W1c 12-18, s216 "What If You Yawned So Wide Your Jaw Got Stuck"): five boards, all text through fitText.
//   tvRoomBoard {next}  a classroom: teacher + remote at a TV cart, slumped students; o.next = the NEXT DAY pill, students sit up shocked
//   tvBoard {t, big}    the TV close-up: a rock movie with a timer (2:00:00 / 3:00:00); big = a '3 HOURS' stamp
//   jawBoard {}         a cutaway of the head: the jaw bone swings open, slides out of its socket and jams (the joint glows red)
//   droolBoard {}       his face close-up, mouth locked wide, a string of drool grows and drops on the notebook
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, shade } from './boards.js';
import { fitText } from './short.js';
import { REAL_CAST } from './real.js';
const { sin, cos, max, min, PI } = Math;
const SK = REAL_CAST.guyB.skin, HAIR = REAL_CAST.guyB.hairCol || '#D9B25A';   // the hero's own skin + hair (never changed)
const rr = (g, x, y, w, h, r, fill, line) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = INK; g.lineWidth = line; g.stroke(); } };
const ell = (g, x, y, a, b, fill, line, rot = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = INK; g.lineWidth = line; g.stroke(); } };
function head(g, x, y, r, skin, hair, o = {}) {   // a round student head, front view: o.mouth 0-1 open, o.ex 'sleepy'|'wide'
  ell(g, x, y, r * 1.02, r * 1.08, INK); ell(g, x, y, r * 0.94, r, skin);
  g.fillStyle = hair; g.beginPath(); g.moveTo(x - r * 0.98, y - r * 0.1); g.quadraticCurveTo(x - r * 0.9, y - r * 1.25, x, y - r * 1.2); g.quadraticCurveTo(x + r * 0.95, y - r * 1.25, x + r * 0.98, y - r * 0.1); g.quadraticCurveTo(x + r * 0.4, y - r * 0.55, x - r * 0.1, y - r * 0.6); g.quadraticCurveTo(x - r * 0.6, y - r * 0.45, x - r * 0.98, y - r * 0.1); g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.05; g.stroke();
  for (const d of [-1, 1]) { const wide = o.ex === 'wide'; ell(g, x + d * r * 0.36, y + r * 0.02, r * (wide ? 0.2 : 0.18), r * (wide ? 0.24 : 0.07 + 0.1 * (o.open ?? 1)), '#FFFFFF', r * 0.04); if (o.ex !== 'sleepy') ell(g, x + d * r * 0.36, y + r * 0.04, r * 0.07, r * 0.08, INK); }
  if (o.mouth) { ell(g, x, y + r * 0.52, r * (0.2 + 0.18 * o.mouth), r * (0.06 + 0.3 * o.mouth), '#5A1A22', r * 0.045); if (o.mouth > 0.5) ell(g, x, y + r * 0.64, r * 0.2, r * 0.1, '#E8708A'); }
  else { g.strokeStyle = INK; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(x - r * 0.2, y + r * 0.5); g.lineTo(x + r * 0.2, y + r * 0.5); g.stroke(); }
}
function room(g, u) {   // yellow wall, teal wainscot, a green chalkboard, a window, a tiled floor
  g.fillStyle = '#F2B33D'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#2E9C9A'; g.fillRect(0, 980, 1080, 260); g.fillStyle = INK; g.fillRect(0, 975, 1080, 10);
  g.fillStyle = lin(g, 0, 1240, 0, 1920, [[0, '#E8D9B8'], [1, '#C9B48E']]); g.fillRect(0, 1240, 1080, 680);
  rr(g, 60, 220, 520, 330, 16, '#9A6A42', 10); rr(g, 80, 240, 480, 290, 8, '#1F5A3E'); g.strokeStyle = 'rgba(245,245,230,0.85)'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.arc(190, 380, 60, 0, 7); g.moveTo(260, 330); g.lineTo(520, 330); g.moveTo(260, 400); g.lineTo(470, 400); g.moveTo(260, 470); g.lineTo(520, 470); g.stroke();
  rr(g, 740, 200, 260, 300, 14, '#F7F2E6', 10); g.fillStyle = lin(g, 0, 210, 0, 490, [[0, '#6AB8F0'], [1, '#C8E8FF']]); g.fillRect(752, 212, 236, 276); g.fillStyle = INK; g.fillRect(868, 212, 8, 276); g.fillRect(752, 346, 236, 8);
}
function rock(g, x, y, s) { g.fillStyle = INK; g.beginPath(); g.moveTo(x - 130 * s, y + 70 * s); g.lineTo(x - 100 * s, y - 40 * s); g.lineTo(x - 20 * s, y - 100 * s); g.lineTo(x + 90 * s, y - 70 * s); g.lineTo(x + 140 * s, y + 70 * s); g.closePath(); g.fill();
  g.fillStyle = '#9A9AA6'; g.beginPath(); g.moveTo(x - 118 * s, y + 62 * s); g.lineTo(x - 90 * s, y - 32 * s); g.lineTo(x - 20 * s, y - 88 * s); g.lineTo(x + 84 * s, y - 62 * s); g.lineTo(x + 128 * s, y + 62 * s); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(x - 90 * s, y - 32 * s); g.lineTo(x - 20 * s, y - 88 * s); g.lineTo(x + 20 * s, y - 20 * s); g.closePath(); g.fill(); }
function tvScreen(g, x, y, w, h, u, timer) {   // the movie: a blue sky, a hill, a rock, a corner timer box
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = lin(g, 0, y, 0, y + h, [[0, '#4A9AE0'], [1, '#B8E0FF']]); g.fillRect(x, y, w, h); g.fillStyle = '#6AA860'; g.beginPath(); g.ellipse(x + w * 0.5, y + h * 1.05, w * 0.8, h * 0.35, 0, 0, 7); g.fill();
  rock(g, x + w * 0.5, y + h * 0.62, w / 520); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(x + w * (0.2 + 0.02 * sin(u * 0.4)), y + h * 0.2, w * 0.1, h * 0.05, 0, 0, 7); g.fill(); g.restore();
  if (timer) { const bw = w * 0.42, bh = h * 0.16; rr(g, x + w - bw - 14, y + h - bh - 14, bw, bh, 10, 'rgba(10,10,20,0.85)'); fitText(g, timer, x + w - bw / 2 - 14, y + h - bh / 2 - 14, bw * 0.86, bh * 0.7, { col: '#FFFFFF' }); } }
export function tvRoomBoard(g, u, o = {}) { const k = ss(u / 0.4); room(g, u);
  // the TV cart (centre-right): a black cart, a TV with the rock movie
  g.fillStyle = INK; g.fillRect(560, 1000, 14, 300); g.fillRect(900, 1000, 14, 300); rr(g, 520, 960, 440, 40, 10, '#4A4A5A', 6); rr(g, 540, 640, 400, 300, 18, '#22222C', 8); tvScreen(g, 556, 656, 368, 268, u, o.next ? '3:00:00' : '2:00:00');
  // the teacher: grey bun, glasses, a green cardigan, an arm out with a remote (pointing at the TV)
  const tx = 360, ty = 760; ell(g, tx, ty + 330, 110, 260, INK); ell(g, tx, ty + 330, 98, 248, '#3E9A62'); head(g, tx, ty, 78, '#E7B896', '#B8B8C0', { mouth: o.next ? 0.35 : 0 });
  g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx + 80, ty + 190); g.lineTo(tx + 200, ty + 150 - 10 * sin(u * 2)); g.stroke(); g.strokeStyle = '#3E9A62'; g.lineWidth = 20; g.stroke(); rr(g, tx + 190, ty + 130 - 10 * sin(u * 2), 60, 26, 8, '#222', 4);
  // the students: three desks, heads slumped on their arms; HIM in front, bored (next day: sitting up, eyes wide)
  for (const [x, y, s, hr, c] of [[220, 1300, 0.8, 60, '#6A4327'], [860, 1280, 0.8, 60, '#222'], [540, 1560, 1.0, 84, HAIR]]) {
    rr(g, x - 200 * s, y + 110 * s, 400 * s, 90 * s, 14, '#E6C48E', 7); ell(g, x, y + 210 * s, 90 * s, 50 * s, INK);
    const up = o.next ? 1 : 0, hy = y - up * 20 + (up ? 0 : 60 * s + 8 * sin(u * 1.4 + x));
    ell(g, x, hy + 130 * s, 120 * s, 70 * s, c === HAIR ? '#E8503A' : '#4A90E2', 6); head(g, x, hy, hr, c === HAIR ? SK : '#C8946A', c, { ex: up ? 'wide' : 'sleepy', mouth: up ? 0.5 : 0 }); }
  if (o.next) { const pk = ss(u / 0.35); g.save(); g.translate(540, 130); g.scale(0.8 + 0.2 * pk, 0.8 + 0.2 * pk); g.globalAlpha = pk; rr(g, -250, -62, 500, 124, 40, INK); rr(g, -240, -52, 480, 104, 32, '#FFE14A'); fitText(g, 'NEXT DAY', 0, 0, 420, 76, { col: '#120e18' }); g.restore(); }
  grain(g, u); vig(g, 0.25); }
// W1g 12-18: tvBoard {t, big, on, heads}: on = the teacher's arm + remote clicks the TV ON (black -> a white line -> the picture); heads = the class from
//   behind in the front row: 'nod' (slumped, nodding off) | 'pop' (they jolt upright at the 3 HOURS stamp and shake their heads). Both keep the board ALIVE (subject motion).
function backHeads(g, u, mode) { const pop = mode === 'pop' ? ss((u - 0.28) / 0.18) : 0;
  for (const [i, x, c, top] of [[0, 210, '#2A1E14', '#4A90E2'], [1, 540, HAIR, '#E8503A'], [2, 870, '#6A4327', '#7ED321']]) {
    const nod = mode === 'nod' ? 34 * (0.5 + 0.5 * sin(u * 4.2 + i * 1.9)) + 10 * sin(u * 9 + i) : 0, sh = pop * 16 * sin(u * 21 + i * 1.3), y = 1720 + nod + 70 * (1 - pop) * (mode === 'pop' ? 1 : 0), r = 128;
    ell(g, x + sh * 0.4, 1930, r * 1.75, r * 0.95, INK); ell(g, x + sh * 0.4, 1930, r * 1.66, r * 0.86, top);   // shoulders (tee)
    ell(g, x + sh, y, r * 1.02, r * 1.1, INK); ell(g, x + sh, y, r * 0.94, r * 1.02, c);   // the back of the head (hair)
    for (const d of [-1, 1]) ell(g, x + sh + d * r * 0.95, y + r * 0.12, r * 0.14, r * 0.22, i === 1 ? SK : '#C8946A', 5); } }
export function tvBoard(g, u, o = {}) { const k = ss(u / 0.3); g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2A1E5A'], [1, '#5A3A9A']]); g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 6; i++) g.fillRect(0, 150 + i * 280, 1080, 90);
  rr(g, 70, 420, 940, 760, 40, '#16161E', 12); rr(g, 100, 450, 880, 700, 22, '#0A0A12');
  const onAt = 0.42, pw = o.on ? ss((u - onAt) / 0.22) : 1;   // the power-on: the screen is black, a white line opens into the picture
  if (pw >= 1) tvScreen(g, 110, 460, 860, 680, u, null);
  else { g.fillStyle = '#05050A'; g.fillRect(110, 460, 860, 680); if (u > onAt) { g.save(); g.beginPath(); g.rect(110, 800 - 340 * pw, 860, 680 * pw + 6); g.clip(); tvScreen(g, 110, 460, 860, 680, u, null); g.restore(); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(110, 797 - 340 * pw, 860, 6); } }
  if (pw > 0.6) { const bw = 520, bh = 150; rr(g, 540 - bw / 2 + 60, 1000 - 4, bw, bh, 18, 'rgba(10,10,20,0.9)', 6); fitText(g, o.t || '2:00:00', 540 + 60, 1000 + bh / 2 - 4, bw * 0.84, bh * 0.66, { col: o.big ? '#FF5A4A' : '#FFFFFF' }); }
  rr(g, 120, 1260, 840, 40, 20, '#3A3A4A', 5); rr(g, 120, 1260, 840 * (o.big ? 0.02 : 0.04), 40, 20, '#FF5A4A');
  g.fillStyle = '#4A4A5A'; g.fillRect(450, 1190, 180, 40); rr(g, 330, 1210, 420, 30, 10, '#4A4A5A', 5);
  if (o.heads) backHeads(g, u, o.heads);
  if (o.on) {   // the teacher's arm (green cardigan sleeve + hand) slides in from the right, the remote clicks at onAt (red LED), then the arm leaves
    const a = ss(u / 0.32) * (1 - ss((u - 1.15) / 0.35)), hx = lerp(1240, 760, a), hy = lerp(1500, 1360, a), click = u > onAt - 0.06 && u < onAt + 0.1;
    g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 104; g.beginPath(); g.moveTo(hx + 420, hy + 150); g.lineTo(hx + 60, hy + 18); g.stroke(); g.strokeStyle = '#3E9A62'; g.lineWidth = 86; g.stroke();
    rr(g, hx - 120, hy - 30, 150, 58, 14, '#222230', 6); ell(g, hx - 100, hy - 2, 12, 12, click ? '#FF3030' : '#6A2020');
    ell(g, hx + 10, hy + 8, 58, 50, INK); ell(g, hx + 10, hy + 8, 50, 42, '#E7B896');
    if (click) { g.strokeStyle = '#FFE14A'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { const a2 = -2.4 + i * 0.4; g.beginPath(); g.moveTo(hx - 140 + cos(a2) * 30, hy + sin(a2) * 30); g.lineTo(hx - 140 + cos(a2) * 70, hy + sin(a2) * 70); g.stroke(); } } }
  if (o.big) { const s = 0.6 + 0.4 * ss(u / 0.25); g.save(); g.translate(540, 1620); g.rotate(-0.07); g.scale(s, s); rr(g, -330, -100, 660, 200, 24, INK); rr(g, -318, -88, 636, 176, 18, '#FF5A4A'); fitText(g, '3 HOURS', 0, 0, 560, 130, { col: '#FFFFFF' }); g.restore(); }
  grain(g, u); vig(g, 0.28); }
export function jawBoard(g, u, o = {}) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#E8F4FF'], [1, '#BFD8F0']]); g.fillRect(0, 0, 1080, 1920);
  const open = ss(u / 0.7), slide = ss((u - 0.55) / 0.35), stuck = ss((u - 0.9) / 0.1); const hx = 540, hy = 900;
  // the head, side view facing right: skin outline with a cut-open window onto the skull
  ell(g, hx, hy - 120, 330, 380, INK); ell(g, hx, hy - 120, 318, 368, SK);
  g.fillStyle = HAIR; g.beginPath(); g.ellipse(hx - 30, hy - 330, 300, 190, -0.1, PI, 0); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  ell(g, hx + 190, hy - 190, 36, 46, '#FFFFFF', 7); ell(g, hx + 202, hy - 186, 14, 17, INK);
  // the cutaway: a rounded window showing the skull + the jaw joint
  const cx = hx - 20, cy = hy - 10; rr(g, cx - 270, cy - 280, 540, 520, 60, '#F2F6FA', 10);
  g.fillStyle = '#EDE8DC'; g.beginPath(); g.moveTo(cx - 250, cy - 100); g.quadraticCurveTo(cx - 240, cy - 250, cx, cy - 250); g.quadraticCurveTo(cx + 240, cy - 250, cx + 250, cy - 90); g.lineTo(cx + 250, cy - 40); g.lineTo(cx - 250, cy - 40); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();   // the cranium + upper jaw
  for (let i = 0; i < 7; i++) rr(g, cx + 70 + i * 24, cy - 40, 20, 34, 6, '#FFFFFF', 4);   // upper teeth
  const hjx = cx - 95, hjy = cy - 55, socketX = hjx;   // the joint (condyle socket)
  ell(g, socketX, hjy - 10, 54, 36, '#D8CFBC', 6); g.fillStyle = '#B8AE98'; g.beginPath(); g.arc(socketX + 40, hjy - 6, 30, PI, 0); g.fill(); g.stroke();   // the socket + its bump
  // the jaw (mandible): hinged at the joint; swings open by up to 0.62 rad, then the hinge slides forward past the bump and jams
  g.save(); g.translate(hjx + 120 * slide, hjy + 20 * slide); g.rotate(0.62 * open + 0.1 * slide - 0.09 * stuck * Math.abs(sin((u - 1.0) * 7)));   // W1g: after it jams, it tries to close and bounces back
  g.fillStyle = '#F4EEDC'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-14, -26); g.quadraticCurveTo(-30, 70, 10, 160); g.quadraticCurveTo(160, 220, 320, 120); g.lineTo(330, 70); g.lineTo(60, 70); g.quadraticCurveTo(40, 0, 36, -40); g.closePath(); g.fill(); g.stroke();
  ell(g, 6, -34, 34, 24, '#F4EEDC', 7); for (let i = 0; i < 6; i++) rr(g, 120 + i * 32, 36, 24, 34, 6, '#FFFFFF', 4); g.restore();
  // the stuck flash: a red glow at the joint + CLICK marks + an arrow label
  if (slide > 0.2) { const a = 0.35 + 0.35 * sin(u * 16) * stuck + 0.3 * stuck; const r = 120 + 40 * stuck; const gr = g.createRadialGradient(hjx + 100 * slide, hjy, 10, hjx + 100 * slide, hjy, r); gr.addColorStop(0, `rgba(255,50,40,${a})`); gr.addColorStop(1, 'rgba(255,50,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(hjx + 100 * slide, hjy, r, 0, 7); g.fill();
    g.strokeStyle = '#E8302A'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const a2 = -2.6 + i * 0.5; g.beginPath(); g.moveTo(hjx + 100 * slide + cos(a2) * 90, hjy + sin(a2) * 90); g.lineTo(hjx + 100 * slide + cos(a2) * 135, hjy + sin(a2) * 135); g.stroke(); } }
  const ly = 1190; rr(g, 150, ly, 780, 150, 36, INK); rr(g, 162, ly + 12, 756, 126, 28, stuck > 0.5 ? '#FF5A4A' : '#FFE14A'); fitText(g, stuck > 0.5 ? 'STUCK OPEN' : 'JAW JOINT', 540, ly + 75, 640, 84, { col: stuck > 0.5 ? '#FFFFFF' : '#120e18' });
  grain(g, u); vig(g, 0.22); }
export function droolBoard(g, u, o = {}) { g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#CDE6FA'], [1, '#9CC4E8']]); g.fillRect(0, 0, 1080, 1920);
  // his face, big: wide eyes, the mouth locked wide open (the same hair + skin)
  const fx = 540, fy = 680, r = 420; head(g, fx, fy, r, SK, HAIR, { ex: 'wide' }); const my = fy + r * 0.52;
  ell(g, fx, my + 20, r * 0.42, r * 0.34, '#5A1A22', 10); ell(g, fx, my + 130, r * 0.28, r * 0.12, '#E8708A'); rr(g, fx - r * 0.3, my - r * 0.1, r * 0.6, 40, 12, '#FFFFFF', 6); rr(g, fx - r * 0.3, my + r * 0.3, r * 0.6, 34, 12, '#FFFFFF', 6);
  // the drool: a string grows from the bottom lip, a drop swells and falls onto the notebook
  const ly = my + r * 0.34, L = 80 + 460 * ss((u - 0.1) / 0.9), nbY = 1480; g.strokeStyle = 'rgba(210,235,255,0.95)'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(fx + 20, ly); g.lineTo(fx + 20 + 6 * sin(u * 5), ly + min(L, nbY - ly - 30)); g.stroke(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  const dropY = ly + min(L, nbY - ly - 30); ell(g, fx + 20 + 6 * sin(u * 5), dropY + 14, 22, 30, 'rgba(210,235,255,0.95)', 4);
  rr(g, 190, nbY, 700, 260, 16, '#FFFFFF', 8); g.strokeStyle = '#7FB8F0'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(215, nbY + 60 + i * 55); g.lineTo(865, nbY + 60 + i * 55); g.stroke(); }
  const pud = ss((u - 0.75) / 0.25); if (pud > 0) ell(g, fx + 20, nbY + 90, 30 + 120 * pud, 12 + 36 * pud, 'rgba(190,225,250,0.95)', 5);
  grain(g, u); vig(g, 0.22); }

export function crowdBoard(g, u, o = {}) {   // the whole class turns around: three rows of students flip from the back of the head to a staring face, one after another
  room(g, u); const SKINS = ['#EDBA94', '#C8946A', '#8A5A3A', '#F2C9A8', '#A8704A'], HAIRS = ['#2A1E14', '#6A4327', '#D9B25A', '#1A1A20', '#A8502A'];
  const rows = [[1090, 62, 5, 0.0], [1350, 84, 4, 0.6], [1660, 108, 3, 1.2]]; let n = 0;
  for (const [y, r, c, d0] of rows) { for (let i = 0; i < c; i++) { n++; const x = 1080 / c * (i + 0.5) + (rnd(n) - 0.5) * 20, k = ss((u - (0.12 + d0 + 0.5 * rnd(n + 9))) / 0.3), sx = Math.abs(cos(k * PI)), hop = Math.max(0, sin(k * PI)) * 14;
      rr(g, x - r * 1.5, y + r * 1.15, r * 3, r * 0.5, 10, '#E6C48E', 5);
      g.save(); g.translate(x, y - hop); g.scale(max(0.05, sx), 1); g.translate(-x, -y);
      if (k < 0.5) { ell(g, x, y, r * 1.02, r * 1.08, INK); ell(g, x, y, r * 0.94, r, HAIRS[n % 5]); ell(g, x, y + r * 1.4, r * 1.2, r * 0.6, ['#4A90E2', '#7ED321', '#F5A623', '#9B59B6', '#E84A5F'][n % 5], 5); }
      else { ell(g, x, y + r * 1.4, r * 1.2, r * 0.6, ['#4A90E2', '#7ED321', '#F5A623', '#9B59B6', '#E84A5F'][n % 5], 5); head(g, x, y, r, SKINS[(n * 2) % 5], HAIRS[(n * 3) % 5], { ex: 'wide', mouth: 0.3 }); }
      g.restore(); } }
  grain(g, u); vig(g, 0.25); }
