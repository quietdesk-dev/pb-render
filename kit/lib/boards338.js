// kit/lib/boards338.js (W8d 12-20): s338 "What If You Googled Your Symptoms". Boards 1080x1920, u = seconds since the board started. NO faces on objects, no flashing, phone screens = simple shapes (no readable results).
// Facts (v3\s338-googled-his-symptoms\facts.md): online symptom searching can raise health worry; the ER visit is normal.
// Board: resultsBoard338 (a big phone, a list of red/orange bars scrolling, a warning triangle).  Overlay: warnFx338 (a red warning triangle over a phone screen glow).
import { INK, cl, ss, lerp, grain, vig } from './boards.js';
const { sin, cos, max, min, PI } = Math;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export function warnTri338(g, x, y, s, k = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(0, -1); g.lineTo(0.95, 0.65); g.lineTo(-0.95, 0.65); g.closePath(); g.fillStyle = '#FF3B2F'; g.fill(); g.lineWidth = 0.1; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#FFFFFF'; rr(g, -0.08, -0.5, 0.16, 0.7, 0.07); g.fill(); g.beginPath(); g.arc(0, 0.43, 0.09, 0, 7); g.fill(); g.restore();
}
// a glow on the face side + a floating red warning triangle above the phone (plate coords; (x, y) = just above the phone)
export function warnFx338(g, x, y, r, k, t) {
  if (k <= 0) return; g.save(); const pulse = 1 + 0.06 * sin(t * 6); warnTri338(g, x, y - r * 0.9 * k, r * 1.1 * pulse, k); g.restore();
}
export function resultsBoard338(g, u) {
  const W = 1080, H = 1920; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#14213D'); gr.addColorStop(1, '#2B1B4A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H / 2); g.rotate(-0.04 + 0.01 * sin(u * 2));
  rr(g, -330, -640, 660, 1280, 70); g.fillStyle = '#0B0B14'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#E6E9F0'; g.stroke();
  g.save(); rr(g, -300, -600, 600, 1200, 46); g.clip(); g.fillStyle = '#F4F6FA'; g.fillRect(-300, -600, 600, 1200);
  rr(g, -270, -570, 540, 84, 42); g.fillStyle = '#DDE3EE'; g.fill();   // the search bar
  g.fillStyle = '#9AA6BC'; g.beginPath(); g.arc(-228, -528, 18, 0, 7); g.fill();
  const sc = u * 260;   // a slow scroll
  for (let i = 0; i < 9; i++) { const y = -440 + i * 210 - (sc % 210) + (i === 0 ? 0 : 0), hot = (Math.floor(sc / 210) + i) % 2 === 0;
    rr(g, -270, y, 540, 180, 22); g.fillStyle = hot ? '#FFE3DD' : '#FFF1D6'; g.fill();
    g.fillStyle = hot ? '#E0392B' : '#F2992E'; rr(g, -250, y + 24, 330 + 40 * ((i * 7) % 3), 26, 13); g.fill();
    g.fillStyle = '#B7BFCE'; rr(g, -250, y + 78, 460, 18, 9); g.fill(); rr(g, -250, y + 114, 380, 18, 9); g.fill(); }
  g.restore(); g.restore();
  const k = ss((u - 0.15) / 0.3); warnTri338(g, 850, 360, 150, k * (1 + 0.05 * sin(u * 7)));
  vig(g, 0.45);
}
