// kit/lib/boards274b.js (W6a 12-20): s274 K2 rebuild, extra insert board. legsBoard = "his mom props his legs up on the couch" (side view: hers hands grip his ankles and lift them onto the couch seat).
import { INK, ss, lerp, fr, rnd } from './boards.js';
const { sin, cos, PI, hypot, atan2 } = Math;
const rr = (g, x, y, w, h, r, fill, lw = 0) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const cap = (g, a, b, w, fill) => { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 12; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.strokeStyle = fill; g.lineWidth = w; g.stroke(); };
// legsBoard(g, u, o): o.at = seconds when the lift starts; o.pants, o.skin (mom), o.shoe, o.sleeve
export function legsBoard(g, u, o = {}) {
  const at = o.at ?? 0.3, k = ss((u - at) / 0.9), pants = o.pants || '#2F3A5A', skin = o.skin || '#B97C55', sleeve = o.sleeve || '#E8508A';
  g.fillStyle = '#6A34D8'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#E6DDF6'; g.fillRect(0, 0, 1080, 1150);
  rr(g, 90, 300, 520, 380, 14, '#1E1A24'); rr(g, 116, 326, 468, 328, 8, '#F6EBD8'); g.beginPath(); g.moveTo(140, 630); g.lineTo(330, 410); g.lineTo(470, 630); g.closePath(); g.fillStyle = '#3A78E0'; g.fill();
  g.fillStyle = '#C0392B'; g.fillRect(0, 1150, 1080, 770); g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 9; i++) g.fillRect(0, 1190 + i * 80, 1080, 8);
  // couch (right): back, arm, seat
  rr(g, 640, 560, 520, 560, 40, '#F26B1D', 8); rr(g, 600, 960, 560, 220, 30, '#FF8A3A', 8); rr(g, 600, 1170, 560, 70, 10, '#B84A10', 8);
  const hip = [-90, 1175], sit = 960, ank = [lerp(470, 640, k), lerp(1150, sit - 30, k)], L = hypot(ank[0] - hip[0], ank[1] - hip[1]);
  const kn = [lerp(hip[0], ank[0], 0.52), lerp(hip[1], ank[1], 0.52) - 40 * (1 - k) - 14];
  cap(g, hip, kn, 120, pants); cap(g, kn, ank, 100, pants);
  const a = atan2(ank[1] - kn[1], ank[0] - kn[0]);   // sneakers: toes up at the end of the legs
  g.save(); g.translate(ank[0] + 30, ank[1] - 6); g.rotate(-0.25 * (1 - k) - 1.1 * 0 ); rr(g, -10, -70, 150, 110, 40, '#F6F4EE', 8); rr(g, -10, 22, 150, 22, 8, '#DDD', 4); g.restore();
  // mom's hands grip the ankle; forearms come in from the upper right (her sleeve), the lift follows k
  const hand = [ank[0] - 40, ank[1] - 56], el = [hand[0] + 300, hand[1] - 330 + 60 * k];
  cap(g, el, hand, 70, sleeve); cap(g, [el[0] + 130, el[1] - 140], el, 90, sleeve);
  g.beginPath(); g.arc(hand[0], hand[1], 52, 0, 7); g.fillStyle = skin; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  const h2 = [ank[0] - 200, ank[1] - 40 - 0 * k]; cap(g, [h2[0] + 220, h2[1] - 300], h2, 60, sleeve); g.beginPath(); g.arc(h2[0], h2[1], 46, 0, 7); g.fillStyle = skin; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // little dust puffs + a "tick" of motion lines as the legs rise
  g.save(); g.globalAlpha = 0.5 * (1 - k) * ss((u - at) / 0.2); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(300 + i * 90, 1290 - i * 10); g.lineTo(340 + i * 90, 1290 - i * 10); g.stroke(); } g.restore();
}
