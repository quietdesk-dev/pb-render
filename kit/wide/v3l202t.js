// kit/wide/v3l202t.js (builder 5, 2026-11-26): the ONE stills test before any s202 boards (boss ruling 1).
// 0-2 seated at kitchen_b (head on seatHead) | 2-4 seated, head 8 cm lower | 4-7 slam at kitchen_f (stand, lift, drop) | 7-10 slam at kitchen_g | 10-12 counter kitchen_a (no occluder)
import { S0, pt, layer, regPlate, ppm } from '../lib/short.js';
import { chairRail } from '../lib/acts.js';
const ANG = ['kitchen_b', 'kitchen_f', 'kitchen_g', 'kitchen_a'];
const X = await S0('s202-choking-alone', ANG);
// rig hung on the chair rail: chairRail() (the belly at the full slam, rig units) lands on chairBack; size from his body depth (slamBody)
export function railMan(X, ang, who, act, o) { const R = chairRail(), [rx, ry] = pt(ang, 'chairBack'), pp = X.proj(ang, [-1.32, 0.95, -0.5])[2], p = X.place(ang, [rx, ry, pp], who, act, o, 0.25, 1);
  const dx = rx - (p.x + R[0] * p.sc * p.f), dy = ry - (p.y + R[1] * p.sc); p.x += dx; p.y += dy; p.hx += dx; p.hy += dy; p.chest = [p.chest[0] + dx, p.chest[1] + dy]; p.belly = [p.belly[0] + dx, p.belly[1] + dy]; return p; }
// the key chair drawn OVER him only below the rail line (chairRailA-B): his legs behind the solid back, his chest/head/hands in front
export const chairFore = (ang) => (g, tl, v, t) => { const a = pt(ang, 'chairRailA'), b = pt(ang, 'chairRailB'), k = (b[1] - a[1]) / (b[0] - a[0]), y = (x) => a[1] + k * (x - a[0]) - 6;
  g.save(); g.beginPath(); g.moveTo(-1e4, y(-1e4)); g.lineTo(1e4, y(1e4)); g.lineTo(1e4, 1e5); g.lineTo(-1e4, 1e5); g.closePath(); g.clip(); layer(ang, 'chair')(g, tl, v, t); g.restore(); };
export default function spec() {
  const END = X.dur;
  for (const [i, hy] of [[0, 1.3], [1, 1.22]]) { const ang = 'kitchen_b', p = X.place(ang, [0.0, hy, -1.18], 'chokeGuy', 'choke', { seated: 1 }, 0.25, 1), z = X.headZ(p, 400), tb = X.proj(ang, [0, 0.78, -1.03])[1];
    X.shot(ang, 2 * i, 2 * i + 2, { label: `T seated ${hy}`, cam: X.KC(2 * i, [[2 * i, p.hx, p.hy + 1.6 * p.r, z]]), people: [X.who('me', p, [[2 * i - 0.5, 'choke', { seated: 1, at: 0.3 }]], { clipBelow: tb })], fore: [layer(ang, 'mid')] }); }
  for (const [ang, t0, t1] of [['kitchen_f', 4, 7], ['kitchen_g', 7, 10]]) { const p = railMan(X, ang, 'chokeGuy', 'chairSlam', {}), z = X.headZ(p, 380), cb = pt(ang, 'chairPanelBot')[1];
    X.shot(ang, t0, t0 + 1, { label: `T stand ${ang}`, cam: X.KC(t0, [[t0, p.belly[0] + 60, p.belly[1] - 0.6 * p.r, z]]), people: [X.who('me', p, [[t0 - 1, 'fadeOut', { at: 0.5 }]], { clipBelow: cb })], fore: [chairFore(ang)] });
    X.shot(ang, t0 + 1, t1, { label: `T slam ${ang}`, cam: X.KC(t0 + 1, [[t0 + 1, p.belly[0] + 60, p.belly[1] - 0.6 * p.r, z]]), people: [X.who('me', p, [[t0 + 1, 'chairSlam', { slams: [0.6, 1.6] }]], { clipBelow: cb })], fore: [chairFore(ang)] }); }
  { const ang = 'kitchen_a', p = X.place(ang, 'counterHead', 'chokeGuy', 'gasp', {}, 0.25, 1), z = X.headZ(p, 380);
    X.shot(ang, 10, END, { label: 'T counter', cam: X.KC(10, [[10, p.hx, p.hy + 1.6 * p.r, z]]), people: [X.who('me', p, [[9, 'gasp', { at: 0.3 }]])], fore: [layer(ang, 'mid')] }); }
  for (const a of ANG) regPlate(a);
  X.caps({ yAt: () => 1400 });
  return X.done({});
}
