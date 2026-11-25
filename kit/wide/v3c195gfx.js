// kit/wide/v3c195gfx.js (s195 route A hybrid, 2026-11-25): the boards, drawn in SCREEN space (0..1080 x 0..1920; the board camera is
// {x 540, y 960, z 1}, so world = screen). Rich: gradients, glow sprites, a grain texture, ink outlines (#120e18, like the plates), vignette.
// Every board keeps changing (pop-ins with overshoot, count-ups, pulses, traces). No board label repeats the caption.
// u = seconds since the board's start (may be negative while a portal opens onto it).
import { glow, can2D, shadeC } from './v3cplates.js';
const { sin, cos, max, min, PI, abs, floor, exp } = Math;
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const back = (x, s = 1.70158) => { const u = cl(x) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
export const INK = '#120e18';
const GRAIN = (() => { const c = new OffscreenCanvas(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256); let s = 7; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } g.putImageData(d, 0, 0); return c; })();
let GP = null;
export function richBg(g, top, bot, glowAt, glowCol, glowR = 700) { const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-200, -200, 1480, 2320);
  if (glowAt) glow(g, glowAt[0], glowAt[1], glowR, glowCol, 0.9); if (!GP) GP = g.createPattern(GRAIN, 'repeat'); g.save(); g.fillStyle = GP; g.fillRect(-200, -200, 1480, 2320); g.restore(); }
export function vignette(g, a = 0.55) { const r = g.createRadialGradient(540, 960, 500, 540, 960, 1250); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = r; g.fillRect(-200, -200, 1480, 2320); }
export const T9 = (g, s, x, y, px, col, o = {}) => { g.save(); g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; if (o.stroke !== false) { g.lineJoin = 'round'; g.lineWidth = px * 0.16; g.strokeStyle = o.sc || INK; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
const heartPath = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + 0.42 * s); g.bezierCurveTo(x - 1.15 * s, y - 0.3 * s, x - 0.6 * s, y - 1.05 * s, x, y - 0.48 * s); g.bezierCurveTo(x + 0.6 * s, y - 1.05 * s, x + 1.15 * s, y - 0.3 * s, x, y + 0.42 * s); g.closePath(); };
// a glossy cartoon heart with vessels (beat = 0..1 squash, tw = twitch offset)
export function heart(g, x, y, s, beat, o = {}) { g.save(); g.translate(x + (o.tw || 0), y); g.rotate(o.rot || 0); const k = 1 + 0.2 * beat;
  g.strokeStyle = '#7A1020'; g.lineWidth = s * 0.16; g.lineCap = 'round'; g.lineWidth = s * 0.2; g.beginPath(); g.moveTo(0.05 * s, -0.45 * s); g.quadraticCurveTo(0.1 * s, -0.95 * s, 0.5 * s, -0.8 * s); g.stroke(); g.lineWidth = s * 0.13; g.beginPath(); g.moveTo(-0.22 * s, -0.5 * s); g.lineTo(-0.3 * s, -0.82 * s); g.stroke();
  g.scale(k, 2 - k * 0.98); const gr = g.createRadialGradient(-0.35 * s, -0.45 * s, s * 0.1, 0, 0, s * 1.2); gr.addColorStop(0, o.hi || '#FF8A80'); gr.addColorStop(0.45, o.col || '#E8283A'); gr.addColorStop(1, o.lo || '#7A1020');
  heartPath(g, 0, 0, s); g.fillStyle = gr; g.fill(); g.lineWidth = s * 0.05; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-0.42 * s, -0.5 * s, 0.16 * s, 0.09 * s, -0.6, 0, 7); g.fill(); g.restore(); }
// an ECG trace in a box: (u = time, speed, chaos 0..1)
export function ecg(g, x0, y0, w, h, u, o = {}) { const ch = o.chaos || 0, sp = o.speed || 1.6; g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  g.strokeStyle = o.grid || 'rgba(60,240,138,0.12)'; g.lineWidth = 2; for (let x = x0; x < x0 + w; x += 40) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + h); g.stroke(); } for (let y = y0; y < y0 + h; y += 40) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); }
  const col = o.col || '#3CF08A', N = 220, ym = y0 + h * 0.58, pts = [];
  for (let i = 0; i <= N; i++) { const x = x0 + w * i / N, q = i / N * (o.beats || 3) + u * sp, p = q - floor(q), spike = p < 0.06 ? -h * 0.42 * sin(p / 0.06 * PI) : p > 0.06 && p < 0.1 ? h * 0.12 * sin((p - 0.06) / 0.04 * PI) : p > 0.3 && p < 0.42 ? -h * 0.08 * sin((p - 0.3) / 0.12 * PI) : 0;
    const junk = ch * (h * 0.3 * sin(q * 23.1) * sin(q * 5.3 + 1) + h * 0.12 * sin(q * 61)); pts.push([x, ym + spike * (1 - 0.5 * ch) + junk]); }
  const head = cl(((u * 0.7) % 1)); g.lineJoin = 'round'; for (const [lw, a] of [[18, 0.18], [7, 1]]) { g.strokeStyle = col; g.globalAlpha = a; g.lineWidth = lw; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); }
  g.globalAlpha = 1; const hx = x0 + w * head, hp = pts[min(N, floor(head * N))]; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hp[1], 9, 0, 7); g.fill(); glow(g, hx, hp[1], 60, col, 0.8); g.restore(); }
// a coffee cup (white mug, toon shaded, ink outline, steam)
export function cup(g, x, y, s, k = 1, u = 0) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k);
  const gr = g.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, '#D8DEE6'); gr.addColorStop(0.4, '#FFFFFF'); gr.addColorStop(1, '#AEB6C2'); g.fillStyle = gr; g.lineWidth = 6; g.strokeStyle = INK;
  g.beginPath(); g.arc(52, -48, 22, -1.3, 1.3); g.stroke(); g.beginPath(); g.moveTo(-50, -92); g.lineTo(50, -92); g.lineTo(40, 0); g.quadraticCurveTo(0, 10, -40, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#5A2E14'; g.beginPath(); g.ellipse(0, -90, 46, 9, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 7; g.lineCap = 'round'; for (let j = 0; j < 2; j++) { const ph = (u * 0.8 + j * 0.5) % 1; g.globalAlpha = sin(ph * PI) * 0.8; g.beginPath(); g.moveTo(-12 + j * 24, -100 - ph * 60); g.bezierCurveTo(-30 + j * 24, -120 - ph * 60, 6 + j * 24, -140 - ph * 60, -10 + j * 24, -165 - ph * 60); g.stroke(); }
  g.restore(); }
// ---------------- C. five cans -> fifteen cups (line 3): the can from the match cut tips and pours, cups pop onto a counter ----------------
export function cupsBoard(g, u) { richBg(g, '#3A1E0E', '#120804', [540, 560], 'rgba(255,170,90,0.55)', 760);
  // wooden counter
  const cy = 880; const wg = g.createLinearGradient(0, cy, 0, 1920); wg.addColorStop(0, '#8A5634'); wg.addColorStop(1, '#3A2010'); g.fillStyle = wg; g.fillRect(-200, cy, 1480, 900); g.fillStyle = 'rgba(255,220,170,0.25)'; g.fillRect(-200, cy, 1480, 8);
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(30,14,4,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-200, cy + 60 + i * 80); g.bezierCurveTo(300, cy + 50 + i * 80, 700, cy + 75 + i * 80, 1280, cy + 58 + i * 80); g.stroke(); }
  // the can (big, from the match cut) tips and pours
  const tip = ss((u - 0.05) / 0.35), cx = 540 - 300 * ss((u - 0.0) / 0.4), cyy = 900 - 280 * ss(u / 0.4), h = 560 - 290 * ss(u / 0.4);
  can2D(g, cx, cyy, h, '#1E9BF0', { tilt: 1.9 * tip }); if (tip > 0.7) { g.save(); g.strokeStyle = '#6B3A1A'; g.lineWidth = 14; g.lineCap = 'round'; g.globalAlpha = 0.8; const sx = cx + h * 0.95 * sin(1.9 * tip), sy = cyy - h * 0.95 * cos(1.9 * tip); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 60, sy + 40, sx + 40 + 30 * sin(u * 20), 900); g.stroke(); g.restore(); }
  // fifteen cups pop in (3 rows of 5), each with its number; the last glows
  for (let i = 0; i < 15; i++) { const r = floor(i / 5), c = i % 5, k = back((u - 0.35 - i * 0.055) / 0.22); if (k <= 0) continue; const x = 150 + c * 195, y = 1010 + r * 150 + 8 * sin(u * 5 + i);
    cup(g, x, y, 0.95, k, u + i * 0.3); if (k > 0.6) { const last = i === 14, p = last ? 1 + 0.12 * sin(u * 9) : 1; g.save(); g.translate(x - 4, y - 46); g.scale(p, p); g.fillStyle = last ? '#3CF08A' : '#FFD21F'; g.beginPath(); g.arc(0, 0, 27, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); T9(g, String(i + 1), 0, 2, 26, INK, { stroke: false }); g.restore(); if (last) glow(g, x, y - 46, 130, 'rgba(60,240,138,0.7)', 0.7); } }
  vignette(g, 0.5); }
// ---------------- D2. the heart pounds (line 4): ribs, vessels, BPM climbing on a pill, a fast regular ECG ----------------
export function heartBoard(g, u, d = 1.2) { richBg(g, '#3A0E1E', '#12040A', [540, 820], 'rgba(255,60,80,0.6)', 820);
  const bpm = 82 + 66 * ss(u / d), f = bpm / 60, ph = (u * f) % 1, beat = exp(-ph * 7) + 0.55 * exp(-((ph + 0.78) % 1) * 7);
  g.strokeStyle = 'rgba(255,210,220,0.13)'; g.lineWidth = 34; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const y = 420 + i * 175; g.beginPath(); g.moveTo(120, y + 70); g.quadraticCurveTo(540, y - 70, 960, y + 70); g.stroke(); }   // ribs behind
  for (let r = 0; r < 3; r++) { const k = (ph + r / 3) % 1; g.strokeStyle = `rgba(255,90,100,${0.55 * (1 - k)})`; g.lineWidth = 10; heartPath(g, 540, 660, 300 + 280 * k); g.stroke(); }
  heart(g, 540, 660, 300, beat); glow(g, 540, 620, 500 * (0.8 + 0.3 * beat), 'rgba(255,60,80,0.5)', 0.6);
  g.save(); g.fillStyle = 'rgba(10,4,8,0.82)'; g.beginPath(); g.roundRect(300, 930, 480, 150, 75); g.fill(); g.lineWidth = 6; g.strokeStyle = '#FF5A6A'; g.stroke(); g.restore(); T9(g, String(Math.round(bpm)), 480, 1008, 104, '#FFFFFF'); T9(g, 'BPM', 680, 1012, 46, '#FF8A96', { stroke: false });
  ecg(g, 60, 1400, 960, 230, u, { col: '#FF5A6A', grid: 'rgba(255,90,100,0.12)', speed: f * 1.2, beats: 4 }); vignette(g, 0.55); }
// ---------------- F. beating all wrong (line 6): the heart quivers off-beat, the trace goes chaotic, the BPM number can't settle ----------------
export function wrongBoard(g, u) { richBg(g, '#2A0612', '#0A0206', [540, 800], 'rgba(255,40,60,0.55)', 780);
  const w = ss((u - 0.25) / 0.5), j1 = sin(u * 31) * sin(u * 7.3), j2 = sin(u * 23 + 1) * sin(u * 4.1), beat = max(0, sin(u * 17 + 2 * sin(u * 5))) * (0.6 + 0.4 * sin(u * 3.3));
  heart(g, 540, 640, 300, lerp(exp(-((u * 1.7) % 1) * 7), beat, w), { tw: 34 * w * j1, rot: 0.12 * w * j2 }); glow(g, 540, 620, 520, 'rgba(255,40,60,0.45)', 0.4 + 0.25 * w * abs(j1));
  g.save(); g.fillStyle = 'rgba(10,4,8,0.85)'; g.beginPath(); g.roundRect(300, 930, 480, 150, 75); g.fill(); g.lineWidth = 6; g.strokeStyle = '#FFD21F'; g.stroke(); g.restore();
  const vals = [148, 61, 192, 37, 176, 88, 204, 52], v = w > 0.3 ? vals[floor(u * 3.5) % vals.length] : 148; T9(g, String(v), 480, 1008, 104, w > 0.3 ? '#FFD21F' : '#FFFFFF'); T9(g, 'BPM', 680, 1012, 46, '#FFB0B8', { stroke: false });
  ecg(g, 60, 1400, 960, 250, u, { col: '#FF3B4E', grid: 'rgba(255,60,80,0.12)', speed: 1.9, beats: 3, chaos: w }); vignette(g, 0.6 + 0.08 * w * (0.5 + 0.5 * sin(u * 2 * PI * 1.4))); }
const lerp = (a, b, k) => a + (b - a) * k;
// ---------------- G2. a seizure (line 7): his head in cut-away, the brain's signals storm out of control (slow pulses; no full-screen flashes) ----------------
export function brainBoard(g, u) { richBg(g, '#1A0E3A', '#06040F', [540, 820], 'rgba(150,90,255,0.55)', 760);
  const k = ss(u / 0.25); g.save(); g.translate(540, 740); g.scale(0.9, 0.9);
  g.fillStyle = '#0E0E0F'; g.beginPath(); g.arc(0, 0, 470, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.stroke();   // his black head (the kit's look)
  const bg2 = g.createRadialGradient(-80, -90, 40, 0, 0, 380); bg2.addColorStop(0, '#FFC2DA'); bg2.addColorStop(0.6, '#F28DB4'); bg2.addColorStop(1, '#B4507A'); g.fillStyle = bg2;
  g.beginPath(); g.ellipse(0, -30, 360 * k, 290 * k, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(120,30,70,0.55)'; g.lineWidth = 10; g.lineCap = 'round'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 95 * k - 20, -250 * k); g.bezierCurveTo(i * 95 * k + 50, -120 * k, i * 95 * k - 60, 40 * k, i * 95 * k + 20, 200 * k); g.stroke(); }
  // the storm: bolts that grow from the centre in waves + neuron sparks (each wave ~0.6 s: under 3 flashes a second)
  for (let wv = 0; wv < 3; wv++) { const ph = ((u * 1.6 + wv / 3) % 1), R = 60 + 320 * ph; for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7 + wv * 0.8 + u * 0.4; g.strokeStyle = `rgba(255,232,90,${0.95 * (1 - ph) * k})`; g.lineWidth = 12 * (1 - ph) + 3; g.beginPath();
      let x = cos(a) * 40, y = sin(a) * 34 - 30; g.moveTo(x, y); for (let s = 1; s <= 4; s++) { const rr = R * s / 4; x = cos(a + (s % 2 ? 0.22 : -0.22)) * rr; y = sin(a + (s % 2 ? 0.22 : -0.22)) * rr * 0.8 - 30; g.lineTo(x, y); } g.stroke(); } }
  for (let i = 0; i < 14; i++) { const a = i * 2.4 + u * 0.7, r = 120 + 180 * ((i * 37) % 10) / 10, on = 0.5 + 0.5 * sin(u * 8 + i * 1.7); glow(g, cos(a) * r, sin(a) * r * 0.75 - 30, 46, 'rgba(255,240,120,0.9)', on * k); }
  g.restore(); glow(g, 540, 700, 600, 'rgba(255,220,80,0.35)', 0.3 + 0.2 * sin(u * 2 * PI * 1.6)); vignette(g, 0.6); }
// ---------------- H2. the clipboard (line 8): 4 cups is the max in one day; a red line + a MAX stamp; a day clock ----------------
export function clipBoard(g, u, d = 1.8) { richBg(g, '#28405A', '#0E1826', [540, 900], 'rgba(150,200,255,0.4)', 800);
  g.save(); g.translate(540, 1000); g.rotate(-0.025);
  g.fillStyle = '#9A6A3E'; g.beginPath(); g.roundRect(-430, -720, 860, 1400, 40); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const pg = g.createLinearGradient(0, -640, 0, 640); pg.addColorStop(0, '#FFFFFF'); pg.addColorStop(1, '#ECE7DA'); g.fillStyle = pg; g.beginPath(); g.roundRect(-380, -630, 760, 1270, 10); g.fill(); g.lineWidth = 4; g.stroke();
  g.strokeStyle = 'rgba(80,120,200,0.25)'; g.lineWidth = 3; for (let y = -520; y < 620; y += 70) { g.beginPath(); g.moveTo(-350, y); g.lineTo(350, y); g.stroke(); }
  g.fillStyle = '#B8BEC8'; g.beginPath(); g.roundRect(-150, -760, 300, 110, 22); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // a day clock (sun -> moon) at the top
  const dk = ss(u / 1.0); g.save(); g.translate(0, -470); g.fillStyle = '#FFF4D6'; g.beginPath(); g.arc(0, 0, 95, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#FFB020'; g.lineWidth = 16; g.beginPath(); g.arc(0, 0, 70, -PI / 2, -PI / 2 + 2 * PI * dk); g.stroke(); T9(g, '24H', 0, 4, 44, INK, { stroke: false }); g.restore();
  for (let i = 0; i < 4; i++) { const k = back((u - 0.2 - i * 0.12) / 0.25); cup(g, -255 + i * 170, 60, 1.35, k, u + i); }
  const ln = ss((u - 0.75) / 0.4); g.strokeStyle = '#E8283A'; g.lineWidth = 12; g.setLineDash([34, 20]); g.beginPath(); g.moveTo(-350, 160); g.lineTo(-350 + 700 * ln, 160); g.stroke(); g.setLineDash([]);
  if (u > 1.0) { const k = back((u - 1.0) / 0.25), p = 1 + 0.04 * sin(u * 6); g.save(); g.translate(170, 380); g.rotate(-0.18); g.scale(k * p, k * p); g.strokeStyle = '#E8283A'; g.lineWidth = 14; g.beginPath(); g.roundRect(-170, -78, 340, 156, 20); g.stroke(); T9(g, 'MAX', 0, 6, 120, '#E8283A', { stroke: false }); g.restore(); }
  g.restore(); vignette(g, 0.45); }
// the ER monitor screen content in a unit square (drawn with onQuad): trace + BPM + an alarm dot
export function monitorScreen(g, u, o = {}) { g.save(); g.fillStyle = '#02140A'; g.fillRect(0, 0, 1, 1); g.scale(1 / 540, 1 / 370);
  ecg(g, 10, 40, 360, 300, u, { col: '#3CF08A', speed: o.speed || 2.6, beats: 3, chaos: o.chaos || 0.35 });
  T9(g, String(o.bpm ?? (152 + Math.round(14 * abs(sin(u * 2.1))))), 460, 150, 92, '#3CF08A', { stroke: false }); T9(g, 'HR', 460, 80, 34, '#3CF08A', { stroke: false }); T9(g, '96%', 460, 270, 50, '#5FD3FF', { stroke: false });
  const on = sin(u * 2 * PI * 1.25) > 0; g.fillStyle = on ? '#FF3B30' : '#5A1010'; g.beginPath(); g.arc(510, 30, 18, 0, 7); g.fill(); if (on) glow(g, 510, 30, 60, 'rgba(255,60,50,0.9)', 0.8); g.restore(); }
// the elephant in his bed (the twist): head on the pillow, ears flapping slowly, trunk lifting a can to its mouth, bubbles
export function elephantInBed(g, x, y, s, u) { g.save(); g.translate(x, y); g.scale(s, s);
  const flap = 1 + 0.1 * sin(u * 4), ear = (sd) => { g.save(); g.scale(sd, 1); const eg = g.createRadialGradient(150, -10, 20, 150, -10, 190); eg.addColorStop(0, '#C9A8B8'); eg.addColorStop(0.5, '#9AA4AF'); eg.addColorStop(1, '#6E7884'); g.fillStyle = eg;
    g.beginPath(); g.ellipse(150 * flap, -10, 140 * flap, 170, 0.25, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); };
  ear(-1); ear(1); const hg = g.createRadialGradient(-50, -70, 20, 0, 0, 200); hg.addColorStop(0, '#C4CCD4'); hg.addColorStop(1, '#7E8893'); g.fillStyle = hg; g.beginPath(); g.ellipse(0, 0, 150, 160, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // the trunk curls up to the mouth holding a can (sip cycle)
  const sip = 0.5 + 0.5 * sin(u * 5.5), tx = 210 + 20 * sip, ty = -40 - 40 * sip; g.strokeStyle = INK; g.lineWidth = 78; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 90); g.bezierCurveTo(10, 250, 200, 260, tx, ty); g.stroke(); g.strokeStyle = '#98A2AD'; g.lineWidth = 64; g.stroke();
  g.strokeStyle = 'rgba(40,40,50,0.35)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const k = 0.15 + i * 0.12, bx = (1 - k) ** 3 * 0 + 3 * (1 - k) ** 2 * k * 10 + 3 * (1 - k) * k * k * 200 + k ** 3 * tx, by = (1 - k) ** 3 * 90 + 3 * (1 - k) ** 2 * k * 250 + 3 * (1 - k) * k * k * 260 + k ** 3 * ty; g.beginPath(); g.arc(bx, by, 26, 0.3, 2.6); g.stroke(); }
  can2D(g, tx + 40, ty + 80, 150, '#2BD46A', { tilt: -2.3 + 0.25 * sip });
  for (let j = 0; j < 7; j++) { const ph = (u * 1.3 + j / 7) % 1; g.fillStyle = `rgba(255,255,255,${0.85 * sin(ph * PI)})`; g.beginPath(); g.arc(tx + 70 + 30 * sin(j * 2.1 + u), ty - 30 - ph * 160, 9 + 3 * (j % 3), 0, 7); g.fill(); }
  for (const sd of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(sd * 58, -34, 24, PI * 1.1, PI * 1.9); g.stroke(); g.fillStyle = 'rgba(255,120,150,0.55)'; g.beginPath(); g.ellipse(sd * 92, 6, 26, 15, 0, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(sd * 30, -92); g.lineTo(sd * 86, -84 - 10 * sip); g.stroke(); }
  for (const sd of [-1, 1]) { g.fillStyle = '#FFF8E8'; g.beginPath(); g.moveTo(sd * 60, 90); g.quadraticCurveTo(sd * 90, 150, sd * 70, 190); g.lineTo(sd * 52, 100); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  g.restore(); }
