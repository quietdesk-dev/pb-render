// kit/lib/boards326.js (W8b 12-20): s326 "What If You Took Cold Medicine Wrong". Boards 1080x1920, u = seconds since the board started.
// Cartoon level: no blood, NO faces on objects, no flashing. NO brands, NO dose numbers. Facts (v3\s326-took-cold-medicine\facts.md): many cold products hold the same medicine (acetaminophen, FDA);
// taking two at once is the main route to an accidental overdose; too much can harm the liver.
//   boxesBoard  two different boxes slide in, flip to their backs, and the same word glows on both (o.flipAt = s the flip starts)
//   props: box326 (a blue box, the front), box326b (a green box)        rings: ringLiver (a liver under strain), ringDays (a calendar flips, a check), ringWarn (the back of a box: WARNING)
import { INK, cl, ss, lerp, grain, vig, rad, rnd } from './boards.js';
import { fitText } from './short.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI, abs } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const bgf = (g, c0, c1, cx = 540, cy = 900) => { g.fillStyle = rad(g, cx, cy, 80, 1350, [[0, c0], [1, c1]]); g.fillRect(0, 0, 1080, 1920); };

// a medicine box, front (flip 0) or back (flip 1): w x h around 0,0; col = the box colour, tag = the front word (made-up, no brand)
function box(g, w, h, col, tag, flip, glow = 0, t = 0) {
  g.save(); g.lineJoin = 'round'; const sx = cos(flip * PI), back = flip > 0.5; g.scale(max(0.04, abs(sx)), 1);
  g.fillStyle = 'rgba(0,0,0,0.3)'; rr(g, -w / 2 + 14, -h / 2 + 22, w, h, 22); g.fill();
  g.fillStyle = INK; rr(g, -w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 26); g.fill();
  if (!back) {
    g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, 20); g.fill(); g.fillStyle = '#FFFFFF'; rr(g, -w / 2 + 24, -h / 2 + 26, w - 48, h * 0.34, 14); g.fill();
    fitText(g, tag, 0, -h / 2 + 26 + h * 0.17, w - 70, h * 0.22, { col: '#10182E' });
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(0, h * 0.12, h * 0.1, 0, 7); g.fill(); g.fillStyle = col; g.fillRect(-h * 0.03, h * 0.12 - h * 0.075, h * 0.06, h * 0.15); g.fillRect(-h * 0.075, h * 0.12 - h * 0.03, h * 0.15, h * 0.06);   // a plus sign
    g.fillStyle = 'rgba(255,255,255,0.6)'; rr(g, -w / 2 + 40, h * 0.34, w - 80, h * 0.07, 8); g.fill(); rr(g, -w / 2 + 40, h * 0.44, (w - 80) * 0.7, h * 0.07, 8); g.fill();
  } else {
    g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, 20); g.fill(); g.fillStyle = '#F4F2EA'; rr(g, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 12); g.fill();
    g.fillStyle = '#C8C4B8'; for (let i = 0; i < 9; i++) { const y = -h / 2 + 40 + i * h * 0.075; if (i === 3) continue; rr(g, -w / 2 + 34, y, (w - 68) * (i % 2 ? 0.8 : 1), h * 0.032, 6); g.fill(); }
    // the same ingredient word, tiny among the other lines, glowing
    const y = -h / 2 + 40 + 3 * h * 0.075 + h * 0.016; g.save(); g.shadowColor = `rgba(255,70,50,${0.9 * glow})`; g.shadowBlur = 40 * glow; g.fillStyle = glow > 0.05 ? `rgb(${Math.round(lerp(120, 230, glow))},${Math.round(lerp(120, 50, glow))},${Math.round(lerp(120, 40, glow))})` : '#78788A';
    fitText(g, 'ACETAMINOPHEN', 0, y + 8, w - 60, h * 0.07, { col: glow > 0.05 ? '#E83A28' : '#78788A' }); g.restore();
    if (glow > 0.05) { g.strokeStyle = '#E83A28'; g.lineWidth = 7; rr(g, -w / 2 + 22, y - h * 0.035, w - 44, h * 0.085 + 4 * sin(t * 6), 10); g.stroke(); }
  }
  g.restore();
}

// ---------- boxesBoard (line 4): two different boxes, flipped over: the same word on both backs ----------
export function boxesBoard(g, u, o = {}) {
  bgf(g, '#3A5A9A', '#10183A', 540, 800); const fl = o.flipAt ?? 1.1, f = ss((u - fl) / 0.55), gl = ss((u - fl - 0.5) / 0.35), inK = ss(u / 0.4);
  g.save(); g.fillStyle = 'rgba(255,255,255,0.08)'; rr(g, 60, 1660, 960, 24, 12); g.fill(); g.restore();
  g.save(); g.translate(300, 760); g.scale(inK, inK); g.rotate(-0.05 + 0.01 * sin(u * 2)); box(g, 440, 700, '#2A8AE8', 'COLD RELIEF', f, gl, u); g.restore();
  g.save(); g.translate(780, 900); g.scale(inK, inK); g.rotate(0.05 - 0.01 * sin(u * 2)); box(g, 440, 700, '#2FA860', 'NIGHT COLD', f, gl, u + 0.3); g.restore();
  const eq = ss((u - fl - 0.7) / 0.3); if (eq > 0) { g.save(); g.globalAlpha = eq; g.translate(540, 1270); g.scale(0.8 + 0.2 * eq, 0.8 + 0.2 * eq); fitText(g, 'SAME MEDICINE', 0, 0, 940, 130, { col: '#FFD23A', stroke: [INK, 10] }); g.restore(); }
  fitText(g, 'TWO BOXES', 540, 160, 900, 130, { col: '#FFFFFF', stroke: [INK, 10] });
  vig(g, 0.3, 520, 1300); grain(g, u);
}

// ---------- hand props (1 unit = 1 inch): a box the hero holds up, front side out ----------
for (const [nm, col, tag] of [['box326', '#2A8AE8', 'COLD RELIEF'], ['box326b', '#2FA860', 'NIGHT COLD']]) addProp(nm, 8, 'h', { rot: -PI / 2, use: [0, 0], band: 5, draw(g) {
  g.save(); g.scale(0.0125, 0.0125); box(g, 400, 600, col, tag, 0, 0, 0); g.restore(); } });

// ---------- zoom-ring art (r = ring radius) ----------
export function ringLiver(g, r, t) {
  g.fillStyle = '#FFF4D6'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, pul = 0.5 + 0.5 * sin(t * 5);
  g.save(); g.scale(1 + 0.02 * pul, 1 + 0.02 * pul); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-120 * k, -20 * k); g.bezierCurveTo(-100 * k, -90 * k, 60 * k, -100 * k, 120 * k, -30 * k); g.bezierCurveTo(130 * k, 10 * k, 90 * k, 70 * k, 20 * k, 80 * k); g.bezierCurveTo(-60 * k, 90 * k, -130 * k, 50 * k, -120 * k, -20 * k); g.closePath();
  g.fillStyle = '#9A3A2A'; g.fill(); g.lineWidth = 8 * k; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(-40 * k, -40 * k, 40 * k, 14 * k, -0.3, 0, 7); g.fill();
  const gr = g.createRadialGradient(40 * k, 10 * k, 4 * k, 40 * k, 10 * k, 90 * k); gr.addColorStop(0, `rgba(255,70,50,${0.55 + 0.3 * pul})`); gr.addColorStop(1, 'rgba(255,70,50,0)'); g.fillStyle = gr; g.fillRect(-150 * k, -150 * k, 300 * k, 300 * k); g.restore();
  g.strokeStyle = '#E8503A'; g.lineWidth = 7 * k; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(40 * k, 10 * k, (104 + 14 * pul + i * 12) * k, -PI + 0.4 + i * 0.1, -PI + 0.95 + i * 0.1); g.stroke(); }
}
export function ringDays(g, r, t) {
  g.fillStyle = '#E8F4F0'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150, n = min(3, Math.floor(t / 0.5)), ok = ss((t - 1.7) / 0.25);
  g.save(); g.lineJoin = 'round'; g.fillStyle = INK; rr(g, -100 * k, -112 * k, 200 * k, 224 * k, 22 * k); g.fill(); g.fillStyle = '#F6F6F2'; rr(g, -92 * k, -104 * k, 184 * k, 208 * k, 16 * k); g.fill(); g.fillStyle = '#E8503A'; rr(g, -92 * k, -104 * k, 184 * k, 54 * k, 16 * k); g.fill(); g.fillRect(-92 * k, -70 * k, 184 * k, 20 * k);
  fitText(g, 'DAY ' + (n + 1), 0, 10 * k, 160 * k, 90 * k, { col: INK }); g.restore();
  if (ok > 0) { g.save(); g.translate(60 * k, 56 * k); g.scale(ok, ok); g.fillStyle = '#2FB36A'; g.beginPath(); g.arc(0, 0, 44 * k, 0, 7); g.fill(); g.lineWidth = 6 * k; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 11 * k; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-20 * k, 2 * k); g.lineTo(-5 * k, 18 * k); g.lineTo(22 * k, -16 * k); g.stroke(); g.restore(); }
}
export function ringWarn(g, r, t) {
  g.fillStyle = '#10182E'; g.fillRect(-r, -r, 2 * r, 2 * r); const k = r / 150; g.save(); g.lineJoin = 'round'; g.fillStyle = INK; rr(g, -96 * k, -128 * k, 192 * k, 256 * k, 14 * k); g.fill(); g.fillStyle = '#F4F2EA'; rr(g, -88 * k, -120 * k, 176 * k, 240 * k, 10 * k); g.fill();
  g.fillStyle = '#E83A28'; rr(g, -78 * k, -110 * k, 156 * k, 54 * k, 8 * k); g.fill(); fitText(g, 'WARNING', 0, -83 * k, 140 * k, 38 * k, { col: '#FFFFFF' });
  g.fillStyle = '#C8C4B8'; for (let i = 0; i < 6; i++) { rr(g, -70 * k, (-36 + i * 24) * k, (i % 2 ? 120 : 140) * k, 10 * k, 4 * k); g.fill(); } g.restore();
  g.fillStyle = '#FFD23A'; g.beginPath(); g.arc(0.7 * r, -0.7 * r, 0.1 * r + 0.01 * r * sin(t * 5), 0, 7); g.fill();
}
