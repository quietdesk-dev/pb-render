// kit/lib/boards242.js (W2i, 2026-12-18): s242 "What If You Texted While Walking" boards + props. Every label through fitText. No gore (the hit = a flash + a burst).
//   chatBoard {mode: 'omw'|'send', sendAt}  his phone in both hands (POV): the friends' group chat; 'omw' he types + sends "omw"; 'send' = the cracked screen, "running a little late", thumb on SEND
//   curbBoard {stepAt}       low side view: his sneaker steps off the curb down onto the crosswalk stripes (the phone glow from above)
//   hitBoard {hitAt}         the cobalt car's grille + glaring headlights rush in, a white flash, a comic burst, his phone spins away
//   blackBoard {closeAt}     his POV on his back in the road: the sky, the signal pole, double vision, the eyelids close (never full black)
//   scanBoard242 {legAt, headAt}  the ER lightbox: a leg X-ray (the shin bone cracks, glows) + a head scan (a bruise pulses on the brain)
//   crosswalk / msgBubble / redHandGlow    props drawn on plates (plate px)
import { INK, cl, ss, lerp, fr, rnd, grain, vig, lin, rad, shade } from './boards.js';
import { glow } from '../wide/v3cplates.js';
import { fitText } from './short.js';
const { sin, cos, max, min, PI, abs, hypot } = Math;
export const SKIN242 = '#E8B48E';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

// ---------- props on plates ----------
// zebra crosswalk on a road in perspective: near edge y0 (wide w0), far edge y1 (wide w1), centred at cx; n bars
export function crosswalk(g, cx, y0, w0, y1, w1, n = 6, a = 0.92) { g.save(); g.globalAlpha = a;
  for (let i = 0; i < n; i++) { const k0 = i / n, k1 = (i + 0.55) / n, xa = (k) => lerp(cx - w0 / 2, cx - w1 / 2, 0), _ = xa;
    const L = (k, y) => [lerp(cx - w0 / 2, cx + w0 / 2, k), y], F = (k, y) => [lerp(cx - w1 / 2, cx + w1 / 2, k), y];
    const p = [L(k0, y0), L(k1, y0), F(k1, y1), F(k0, y1)]; g.beginPath(); p.forEach((q, j) => (j ? g.lineTo(...q) : g.moveTo(...q))); g.closePath();
    g.fillStyle = lin(g, 0, y0, 0, y1, [[0, '#FFFFFF'], [1, '#D8DCE8']]); g.fill(); }
  g.restore(); }
// a chat bubble (plate or screen px): the friends' phone pops "running a little late" (k = pop 0..1)
export function msgBubble(g, x, y, w, h, txt, k, col = '#2F7BFF') { if (k <= 0) return; g.save(); g.translate(x, y); const s = 0.6 + 0.4 * ss(k) + 0.08 * sin(PI * cl(k)) ; g.scale(s, s); g.globalAlpha = min(1, k * 2);
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 10, -h / 2 + 14, w, h, h * 0.42); g.fill();
  g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, h * 0.42); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(w / 2 - 60, h / 2 - 6); g.lineTo(w / 2 - 6, h / 2 + 40); g.lineTo(w / 2 - 110, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = col; g.fillRect(w / 2 - 112, h / 2 - 16, 110, 14);
  fitText(g, txt, 0, 4, w * 0.88, h * 0.62, { col: '#FFFFFF' }); g.restore(); }
// the red hand of the crossing signal, glowing (pulses)
export function redHandGlow(g, x, y, r, t) { glow(g, x, y, r, 'rgba(255,90,30,0.95)', 0.55 + 0.3 * (sin(t * 7) > 0 ? 1 : 0.4)); }

// ---------- hands holding a phone (POV, from the bottom edge): mitten palms + thumbs only ----------
function povHands(g, cx, cy, W, H, thumb, skin = SKIN242) {
  for (const s of [-1, 1]) { g.save(); g.translate(cx + s * (W / 2 + 10), cy + H * 0.28); g.scale(s, 1);
    g.fillStyle = shade(skin, -0.12); rr(g, -60, -40, 150, 420, 70); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();   // palm round the phone side
    g.fillStyle = '#2E5FD0'; g.fillRect(-70, 330, 170, 300); g.strokeRect(-70, 330, 170, 300);   // sleeve
    g.restore(); }
  // thumbs (from the palms, over the screen bottom): rounded capsules
  for (const [s, tx, ty] of [[-1, thumb[0][0], thumb[0][1]], [1, thumb[1][0], thumb[1][1]]]) { const bx = cx + s * (W / 2 - 10), by = cy + H * 0.36, a = Math.atan2(ty - by, tx - bx), L = hypot(tx - bx, ty - by);
    g.save(); g.translate(bx, by); g.rotate(a); g.fillStyle = skin; rr(g, -10, -34, L + 30, 68, 34); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    g.fillStyle = 'rgba(255,240,230,0.8)'; rr(g, L - 22, -20, 36, 32, 14); g.fill(); g.restore(); }
}
export function chatBoard(g, u, o = {}) { const send = o.mode === 'send', SA = o.sendAt ?? 0.9, bob = 8 * sin(u * 2.2), CX = 540, CY = 930 + bob, W = 660, H = 1260;
  // background: a blurred sunny sidewalk (omw) / the ER room (send)
  g.fillStyle = send ? lin(g, 0, 0, 0, 1920, [[0, '#7FE0D8'], [0.55, '#3FB8C8'], [1, '#2A6ACB']]) : lin(g, 0, 0, 0, 1920, [[0, '#4FB2FF'], [0.45, '#8FD8FF'], [0.62, '#4CC85A'], [1, '#B7B7C4']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 14; i++) { const x = fr(rnd(i) + u * 0.04) * 1180 - 50, y = 200 + rnd(i + 7) * 1500, r = 50 + 90 * rnd(i + 3); g.fillStyle = send ? `rgba(255,255,255,${0.18 + 0.15 * rnd(i + 1)})` : `rgba(255,240,170,${0.2 + 0.2 * rnd(i + 1)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.save(); g.translate(CX, CY); g.rotate(-0.05 + 0.015 * sin(u * 1.7)); g.translate(-CX, -CY);
  glow(g, CX, CY - 100, 700, 'rgba(140,220,255,0.8)', 0.5);
  // the phone: bezel + screen
  g.fillStyle = '#16161E'; rr(g, CX - W / 2, CY - H / 2, W, H, 80); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  const sx = CX - W / 2 + 26, sy = CY - H / 2 + 30, sw = W - 52, sh = H - 60;
  g.save(); rr(g, sx, sy, sw, sh, 60); g.clip(); g.fillStyle = lin(g, 0, sy, 0, sy + sh, [[0, '#F4F7FF'], [1, '#DDE6FF']]); g.fillRect(sx, sy, sw, sh);
  g.fillStyle = '#5A3FD8'; g.fillRect(sx, sy, sw, 150); fitText(g, 'THE CREW', CX, sy + 92, sw * 0.6, 60, { col: '#FFFFFF' });
  g.fillStyle = '#FFD84A'; g.beginPath(); g.arc(sx + 80, sy + 92, 34, 0, 7); g.fill();
  const pop = (t0) => ss((u - t0) / 0.18), bub = (x, y, w, h, txt, k, me) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.globalAlpha = k;
    g.fillStyle = me ? '#2F7BFF' : '#FFFFFF'; rr(g, -w / 2, -h / 2, w, h, 44); g.fill(); g.lineWidth = 5; g.strokeStyle = me ? '#1A4FC0' : '#B8C0D8'; g.stroke();
    fitText(g, txt, 0, 3, w * 0.84, h * 0.56, { col: me ? '#FFFFFF' : '#2A2A3A' }); g.restore(); };
  if (!send) {
    bub(sx + 230, sy + 300, 380, 110, 'where r u??', pop(0.05), 0); bub(sx + 250, sy + 450, 420, 110, 'pizza is here', pop(0.35), 0);
    const typed = 'omw', n = Math.floor(cl((u - 0.5) / 0.35) * 3.999); const sent = ss((u - 0.95) / 0.2);
    bub(sx + sw - 170, sy + 600 - 40 * sent, 220, 110, typed, sent, 1);
    g.fillStyle = '#FFFFFF'; rr(g, sx + 30, sy + sh - 330, sw - 160, 100, 50); g.fill(); g.lineWidth = 4; g.strokeStyle = '#B8C0D8'; g.stroke();
    if (sent < 0.5 && n > 0) fitText(g, typed.slice(0, n), sx + 60, sy + sh - 280, 200, 56, { col: '#2A2A3A', align: 'left' });
    g.fillStyle = '#2F7BFF'; g.beginPath(); g.arc(sx + sw - 70, sy + sh - 280, 48, 0, 7); g.fill();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { g.fillStyle = '#C8D0E8'; rr(g, sx + 40 + c * 92, sy + sh - 200 + r * 62 - 0, 78, 50, 10); g.fill(); }
  } else {
    bub(sx + 230, sy + 300, 380, 110, 'where r u??', 1, 0); bub(sx + 250, sy + 450, 400, 110, 'hello???', 1, 0); bub(sx + 240, sy + 600, 380, 110, 'dude', 1, 0);
    const sent = ss((u - SA) / 0.22);
    g.fillStyle = '#FFFFFF'; rr(g, sx + 30, sy + sh - 330, sw - 160, 100, 50); g.fill(); g.lineWidth = 4; g.strokeStyle = '#B8C0D8'; g.stroke();
    if (sent < 0.5) fitText(g, 'running a little late', sx + 50, sy + sh - 280, sw - 210, 52, { col: '#2A2A3A', align: 'left' });
    bub(sx + sw - 250, sy + 780 - 60 * sent, 470, 110, 'running a little late', sent, 1);
    const pr = u > SA - 0.08 && u < SA + 0.25 ? 0.85 : 1; g.fillStyle = '#2F7BFF'; g.beginPath(); g.arc(sx + sw - 70, sy + sh - 280, 48 * pr, 0, 7); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(sx + sw - 92, sy + sh - 300); g.lineTo(sx + sw - 44, sy + sh - 280); g.lineTo(sx + sw - 92, sy + sh - 258); g.closePath(); g.fill();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { g.fillStyle = '#C8D0E8'; rr(g, sx + 40 + c * 92, sy + sh - 200 + r * 62, 78, 50, 10); g.fill(); }
    // the cracks (white lines from a corner impact)
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 5; const O = [sx + sw - 120, sy + 230];
    for (let i = 0; i < 7; i++) { let p = O; g.beginPath(); g.moveTo(...p); for (let k = 1; k < 5; k++) { const a = 1.7 + i * 0.42 + 0.3 * (rnd(i * 9 + k) - 0.5); p = [p[0] + cos(a) * (70 + 50 * rnd(i + k)), p[1] + sin(a) * (70 + 50 * rnd(i * 3 + k))]; g.lineTo(...p); } g.stroke(); }
  }
  g.restore();
  // thumbs: typing (omw) / the right thumb presses SEND (send)
  const ty = sy + sh - 180, tap = max(0, sin(u * 2 * PI * 3.5));
  const th = send ? [[sx + 160, ty + 10], [lerp(sx + sw - 200, sx + sw - 70, ss((u - SA + 0.35) / 0.3)), lerp(ty, sy + sh - 280, ss((u - SA + 0.35) / 0.3)) + (u > SA - 0.05 && u < SA + 0.2 ? 6 : 0)]]
    : [[sx + 170 + 40 * sin(u * 9), ty - 8 * tap], [sx + sw - 200 - 30 * sin(u * 7), ty - 8 * max(0, sin(u * 2 * PI * 3.5 + 1.6))]];
  povHands(g, CX, CY, W, H, th);
  g.restore(); vig(g, 0.35, 520, 1300); grain(g, u); }

export function curbBoard(g, u, o = {}) { const SA = o.stepAt ?? 0.55, k = ss((u - SA) / 0.4), push = 1 + 0.05 * ss(u / 1.4);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  g.fillStyle = lin(g, 0, 0, 0, 900, [[0, '#7FD0FF'], [1, '#C8ECFF']]); g.fillRect(-100, -100, 1300, 1000);   // sky band behind (blurred street)
  g.fillStyle = '#5ACB5A'; g.fillRect(-100, 560, 1300, 140); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(40,140,60,0.6)'; g.beginPath(); g.arc(80 + i * 200, 560, 120, PI, 0); g.fill(); }
  // the sidewalk (top-left) + the curb face + the road (bottom) with zebra stripes
  g.fillStyle = lin(g, 0, 700, 0, 1050, [[0, '#C9CBD6'], [1, '#A8AAB8']]); g.fillRect(-100, 700, 760, 350);
  g.fillStyle = '#8C8E9C'; g.fillRect(-100, 1050, 760, 160); g.lineWidth = 7; g.strokeStyle = INK; g.strokeRect(-100, 700, 760, 510);
  g.fillStyle = lin(g, 0, 700, 0, 2000, [[0, '#4A4C66'], [1, '#30324A']]); g.beginPath(); g.moveTo(660, 700); g.lineTo(1200, 700); g.lineTo(1200, 2100); g.lineTo(-100, 2100); g.lineTo(-100, 1210); g.lineTo(660, 1210); g.closePath(); g.fill();
  for (let i = 0; i < 5; i++) { g.fillStyle = '#F4F4F8'; g.beginPath(); g.moveTo(-100 + i * 300, 1290); g.lineTo(60 + i * 300, 1290); g.lineTo(220 + i * 330, 2000); g.lineTo(20 + i * 330, 2000); g.closePath(); g.fill(); }
  // the leg (jeans) + the sneaker: from standing on the curb to stepping down on the road
  const fx = lerp(430, 820, k), fy = lerp(1040, 1580, k) - 90 * sin(PI * k), rot = lerp(0.05, -0.12, k) + 0.25 * sin(PI * k);
  g.fillStyle = '#2E4FA8'; g.beginPath(); g.moveTo(fx - 70, fy - 120); g.lineTo(fx + 40, fy - 120); g.lineTo(fx + 120 + 30 * k, -200); g.lineTo(fx - 60 + 30 * k, -200); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.save(); g.translate(fx, fy); g.rotate(rot);
  g.fillStyle = '#E8343A'; rr(g, -110, -150, 300, 150, 60); g.fill(); g.stroke();     // the upper
  g.fillStyle = '#FFFFFF'; rr(g, -120, -40, 330, 50, 22); g.fill(); g.stroke();      // the sole
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-20 + i * 40, -140); g.lineTo(10 + i * 40, -100); g.stroke(); }
  g.restore();
  glow(g, fx, fy - 600, 380, 'rgba(120,220,255,0.7)', 0.45);   // the phone glow from above
  if (k > 0.85) { const d = ss((u - SA - 0.34) / 0.3); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(230,230,240,${0.6 * (1 - d)})`; g.beginPath(); g.arc(fx - 140 + i * 60, fy + 10 - 40 * d * rnd(i), 18 + 22 * d, 0, 7); g.fill(); } }
  g.restore(); vig(g, 0.4, 500, 1250); grain(g, u); }

export function hitBoard(g, u, o = {}) { const HA = o.hitAt ?? 0.45, come = ss(u / HA), fl = u > HA ? max(0, 1 - (u - HA) / 0.22) : 0, s = lerp(0.55, 1.55, come * come) + 0.08 * ss((u - HA) / 0.3), sh = u > HA ? 18 * sin((u - HA) * 70) * max(0, 1 - (u - HA) / 0.35) : 0;
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#3FA0FF'], [0.45, '#9FDCFF'], [0.5, '#5ACB5A'], [0.56, '#55576E'], [1, '#30324A']]); g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI, r0 = 300 + 80 * rnd(i), r1 = 1400; g.strokeStyle = `rgba(255,255,255,${0.25 + 0.2 * rnd(i + 2)})`; g.lineWidth = 6 + 6 * rnd(i); g.beginPath(); g.moveTo(540 + cos(a) * r0, 1000 + sin(a) * r0); g.lineTo(540 + cos(a) * r1, 1000 + sin(a) * r1); g.stroke(); }
  g.save(); g.translate(540 + sh, 1060); g.scale(s, s);
  g.fillStyle = '#1F3FD8'; rr(g, -480, -260, 960, 420, 90); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();     // the front of the car
  g.fillStyle = '#7FB0FF'; g.beginPath(); g.moveTo(-330, -260); g.lineTo(330, -260); g.lineTo(250, -470); g.lineTo(-250, -470); g.closePath(); g.fill(); g.stroke();   // windshield
  g.fillStyle = '#20222E'; rr(g, -220, -30, 440, 120, 30); g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { g.strokeStyle = '#4A4C60'; g.lineWidth = 6; g.beginPath(); g.moveTo(-200, -5 + i * 28); g.lineTo(200, -5 + i * 28); g.stroke(); }
  for (const x of [-350, 350]) { g.fillStyle = '#FFF6C8'; g.beginPath(); g.ellipse(x, -100, 100, 64, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); glow(g, x, -100, 330, 'rgba(255,250,200,0.95)', 0.85); }
  g.fillStyle = '#E8E8F0'; rr(g, -500, 120, 1000, 70, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.restore();
  // the phone spins up + away after the hit
  if (u > HA) { const q = (u - HA) / 0.6, px = lerp(560, 900, q), py = lerp(820, 260, q) + 200 * q * q; g.save(); g.translate(px, py); g.rotate(q * 9); g.fillStyle = '#16161E'; rr(g, -55, -100, 110, 200, 22); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#8FE0FF'; rr(g, -42, -84, 84, 168, 14); g.fill(); g.restore(); }
  // the comic burst + THUMP
  const bk = ss((u - HA) / 0.12); if (bk > 0) { g.save(); g.translate(540, 760); g.scale(bk, bk); g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, R = i % 2 ? 190 : 330; g.lineTo(cos(a) * R * 1.15, sin(a) * R * 0.8); } g.closePath();
    g.fillStyle = '#FFE14A'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#E8343A'; g.stroke(); fitText(g, 'THUMP!', 0, 8, 440, 150, { col: '#E8343A', stroke: [INK, 12] }); g.restore(); }
  if (fl > 0) { g.fillStyle = `rgba(255,255,255,${0.85 * fl})`; g.fillRect(0, 0, 1080, 1920); }
  vig(g, 0.35, 520, 1300); grain(g, u); }

export function blackBoard(g, u, o = {}) { const CA = o.closeAt ?? 0.5, sw = 0.05 * sin(u * 2.1), cls = 0.88 * ss((u - CA) / 1.1) + 0.04 * sin(u * 5) * ss((u - CA) / 0.6);
  const sky = (dx, a) => { g.save(); g.globalAlpha = a; g.translate(540 + dx, 960); g.rotate(sw); g.translate(-540, -960);
    g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#2E7BFF'], [0.7, '#8FD0FF'], [1, '#D8F0FF']]); g.fillRect(-300, -300, 1700, 2600);
    for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,255,255,0.85)'; const x = 150 + i * 260, y = 380 + 160 * (i % 2); g.beginPath(); g.arc(x, y, 70, 0, 7); g.arc(x + 70, y - 20, 85, 0, 7); g.arc(x + 150, y, 65, 0, 7); g.fill(); }
    g.fillStyle = '#20222E'; g.save(); g.translate(880, 2100); g.rotate(-0.42); g.fillRect(-28, -1900, 56, 1900); g.fillStyle = '#E89A2A'; rr(g, -110, -1880, 220, 260, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#FF6A2A'; g.beginPath(); g.arc(0, -1750, 70, 0, 7); g.fill(); glow(g, 0, -1750, 220, 'rgba(255,110,40,0.9)', 0.6); g.restore();
    g.fillStyle = '#2E9A3A'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-60 + i * 50, 1500 + 60 * sin(i), 160, 0, 7); g.fill(); }
    g.restore(); };
  sky(0, 1); sky(40 + 30 * sin(u * 3), 0.35);   // double vision
  // the eyelids (warm dark skin tone, never pure black); a slit stays open
  const lid = cls * 960; g.fillStyle = lin(g, 0, 0, 0, lid + 60, [[0, '#2A1A22'], [0.85, '#4A2A30'], [1, 'rgba(74,42,48,0)']]); g.fillRect(0, 0, 1080, lid + 60);
  g.fillStyle = lin(g, 0, 1920 - lid - 60, 0, 1920, [[0, 'rgba(74,42,48,0)'], [0.15, '#4A2A30'], [1, '#2A1A22']]); g.fillRect(0, 1920 - lid - 60, 1080, lid + 60);
  vig(g, 0.55 + 0.3 * cls, 380, 1150); grain(g, u); }

export function scanBoard242(g, u, o = {}) { const LA = o.legAt ?? 0.3, HA = o.headAt ?? 1.3, crack = ss((u - LA) / 0.25), bruise = ss((u - HA) / 0.25), push = 1 + 0.04 * ss(u / 2.2);
  g.fillStyle = lin(g, 0, 0, 0, 1920, [[0, '#1FA8B8'], [1, '#0E6A8A']]); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(push, push); g.translate(-540, -960);
  // the lightbox
  g.fillStyle = '#E8ECF2'; rr(g, 60, 300, 960, 1260, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  glow(g, 540, 930, 800, 'rgba(200,240,255,0.9)', 0.55);
  for (const [x, lab] of [[90, 'LEG'], [560, 'HEAD']]) { g.fillStyle = lin(g, 0, 340, 0, 1500, [[0, '#14285A'], [1, '#0A1838']]); rr(g, x, 340, 430, 1170, 18); g.fill(); g.lineWidth = 6; g.strokeStyle = '#7FD8FF'; g.stroke();
    fitText(g, lab, x + 215, 1450, 300, 70, { col: '#8FE8FF' }); }
  // the leg film: femur, knee, tibia + fibula; the tibia cracks
  g.save(); g.translate(305, 900); const bone = 'rgba(225,245,255,0.95)'; g.fillStyle = bone; g.strokeStyle = 'rgba(140,220,255,0.9)'; g.lineWidth = 5;
  rr(g, -40, -520, 80, 400, 36); g.fill(); g.beginPath(); g.ellipse(-20, -110, 70, 50, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(25, -110, 60, 46, 0, 0, 7); g.fill();
  const gap = 12 * crack; rr(g, -48, -60, 70, 230, 30); g.fill(); rr(g, -48, 170 + gap, 70, 300, 30); g.fill(); rr(g, 40, -50, 32, 520, 16); g.fill();
  if (crack > 0) { g.strokeStyle = '#FF3A3A'; g.lineWidth = 10; g.beginPath(); g.moveTo(-60, 168); g.lineTo(-30, 150 + gap); g.lineTo(-10, 182); g.lineTo(15, 158 + gap); g.lineTo(35, 175); g.stroke(); glow(g, -12, 168, 170, 'rgba(255,60,60,0.95)', 0.5 + 0.35 * sin(u * 9)); }
  g.restore();
  // the head film: a skull side view + the brain; a bruise pulses (the concussion)
  g.save(); g.translate(775, 880); g.fillStyle = 'rgba(225,245,255,0.9)'; g.beginPath(); g.ellipse(0, -60, 170, 200, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-140, 40); g.lineTo(-120, 220); g.lineTo(60, 240); g.lineTo(150, 80); g.closePath(); g.fill();
  g.fillStyle = '#F2A8C0'; g.beginPath(); g.ellipse(0, -70, 140, 165, 0, 0, 7); g.fill(); g.strokeStyle = '#C86A90'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-40 + 25 * i, -80 + 20 * sin(i * 2), 40, 0.4 + i, 2.6 + i); g.stroke(); }
  if (bruise > 0) { glow(g, 80, -120, 200 * bruise, 'rgba(255,200,40,0.95)', 0.6 + 0.3 * sin(u * 10)); g.fillStyle = `rgba(230,60,90,${0.8 * bruise})`; g.beginPath(); g.ellipse(80, -120, 55 * bruise, 45 * bruise, 0.3, 0, 7); g.fill();
    for (let i = 0; i < 2; i++) { const q = fr(u * 1.8 + i / 2); g.strokeStyle = `rgba(255,230,80,${0.9 * (1 - q) * bruise})`; g.lineWidth = 7; g.beginPath(); g.arc(80, -120, 60 + 120 * q, 0, 7); g.stroke(); } }
  g.restore();
  g.restore(); vig(g, 0.35, 520, 1300); grain(g, u); }
