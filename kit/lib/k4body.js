// kit/lib/k4body.js (K4 12-20, the body rebuild). Creator on the cold medicine Short: "his feet are facing one way and his body's facing another way",
// "one hand is one color and one hand is a different shade", "why do they always sway", "running in place", "doesn't look like he's even in the bed".
// Cause: the rig is a SIDE-view skeleton (both legs from one hip point, profile shoes, a profile torso) under a near-FRONT face, the far arm was shaded
// darker (dark skin read as another skin color), every standing clip swayed, run cadence ignored o.rate, the bed body was shading on the plate.
// K4 = a 3D read of the same rig: every rig point (x forward, y down) gets a side offset z (hips +-LZ, shoulders +-zS, hands by where they are) and is
// drawn from ONE facing angle th per person (k4face.js): screenX = rx + (x - rx) sin th + z cos th. Feet, hips, chest, arms and head (yaw = th) all
// come from that th, so they can't disagree. Skin is never shaded (clothes may be). Opt-in per spec: S0(stub, ANG, { K4: true }); old specs: unchanged.
// Also here: the K4 BODY CHECK (FACING / SKIN / SLIDE / LIE, per frame; film.js logs it, filmc.mjs reports it = a cheap gate).
import { LOOK, LEN, CAST, bodyK, wrap, headOf } from '../wide/people.js';
import { armPlan, drawHandK2 } from './k2body.js';
import { faceAt } from './k4face.js';
import { clamp, lerp, shade as shadeHex } from '../engine.js';
const shade = (c, k) => { if (c[0] === '#') return shadeHex(c, k); const m = c.match(/\d+(\.\d+)?/g).map(Number), f = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(m[0])},${f(m[1])},${f(m[2])})`; };
const { sin, cos, PI, hypot, atan2, abs, max, min, sqrt, sign } = Math;
const V = (a, l = 1) => [sin(a) * l, cos(a) * l];
const dirTo = (p, q) => atan2(q[0] - p[0], q[1] - p[1]);
const dist = (p, q) => hypot(q[0] - p[0], q[1] - p[1]);
const ss = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };
export const K4 = { on: true, kappa: 0.16 };   // kappa: the camera is a little above, so the toe (nearer) sits a little lower than the heel

// ---------- shapes ----------
function cap(g, A, B, ra, rb) { const d = dist(A, B) || 1e-3, ang = atan2(B[1] - A[1], B[0] - A[0]), k = clamp((ra - rb) / d, -0.99, 0.99), al = Math.acos(k);
  g.moveTo(A[0] + cos(ang + al) * ra, A[1] + sin(ang + al) * ra); g.arc(A[0], A[1], ra, ang + al, ang - al + 2 * PI, false); g.arc(B[0], B[1], rb, ang - al, ang + al, false); g.closePath(); }
function limb(g, segs, col) { const path = () => { g.beginPath(); for (const [A, B, ra, rb] of segs) cap(g, A, B, ra, rb); };
  for (const sg of segs) { g.beginPath(); cap(g, ...sg); g.lineWidth = 1.5; g.strokeStyle = shade(col, -0.36); g.stroke(); }
  path(); g.fillStyle = shade(col, -0.12); g.fill(); g.save(); path(); g.clip(); g.translate(-1.1, -1.6); path(); g.fillStyle = col; g.fill(); g.restore(); }
function hull(pts) { const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
function blob(g, pts, col, ol) { const h = hull(pts); if (h.length < 3) return; g.beginPath(); const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let m = mid(h[h.length - 1], h[0]); g.moveTo(...m); for (let i = 0; i < h.length; i++) { const n = mid(h[i], h[(i + 1) % h.length]); g.quadraticCurveTo(h[i][0], h[i][1], n[0], n[1]); }
  g.closePath(); g.fillStyle = col; g.fill(); if (ol) { g.lineWidth = 0.9; g.strokeStyle = ol; g.stroke(); } }

// ---------- the 3D read of the rig ----------
export function k4Frame(J, P, C, th) {
  const wd = C.wide || 1, sl = C.slim || 1, sx = sin(th), cx = cos(th), rx = P.rx;
  const D = { SW: 15 * wd * sl, HW: 10.5 * wd * sl, LZ: 6.6 * wd * sl, DEP: 11.5 * wd * sl, fx: 11 * wd * sl };
  const pr = (q, z = 0) => [rx + (q[0] - rx) * sx + z * cx, q[1]], dep = (q, z = 0) => (q[0] - rx) * cx + z * sx;
  return { th, sx, cx, rx, D, pr, dep };
}
const torsoPt = (P, x, y) => { const c = cos(P.lean), s = sin(P.lean); return [P.rx + x * c - y * s, P.ry + x * s + y * c]; };
function shoe(g, F, A, toe, zA, C, far) {   // a shoe as a small solid: heel -> toe along the foot, +-w across; its hull from the facing (toes point where he faces)
  const sa = clamp(-toe * 0.9, -0.7, 0.9), c = cos(sa), s = sin(sa), pts = [], sole = [];
  const at = (u, v, w) => { const q = [A[0] + u * c - v * s, A[1] + u * s + v * c]; const p = F.pr(q, zA + w); return [p[0], p[1] + F.dep(q, zA + w) * K4.kappa]; };
  for (const [u, top, w] of [[-8, -6.5, 5.0], [-2, -7, 5.4], [9, -4.5, 5.2], [16, -2, 4.0], [17.5, 0, 3.2]]) for (const sw of [-1, 1]) { pts.push(at(u, top, sw * w), at(u, 2, sw * w)); sole.push(at(u, 1.5, sw * w), at(u, 4.6, sw * w)); }
  const col = far ? shade(C.shoe || '#F4F4EE', -0.1) : (C.shoe || '#F4F4EE');
  blob(g, sole, C.sole || '#C3C9D0', shade(C.sole || '#C3C9D0', -0.35)); blob(g, pts, col, shade(col, -0.35));
}
function arm3(F, J, P, C, sd, t) {   // shoulder (side of the chest) -> elbow (a 3D two-bone solve, bent like the rig) -> the rig's own wrist + hand
  const zg = sd === 'F' ? 1 : -1, D = F.D, Ss = torsoPt(P, 0, -66), zS = zg * (D.SW - 5), W = J['W' + sd], Cc = J['C' + sd], wd = C.wide || 1;
  const Hd = headOf(P), ha = P.lean + P.head, hf = (q) => { const dx = q[0] - Hd[0], dy = q[1] - Hd[1]; return [dx * cos(ha) + dy * sin(ha), -dx * sin(ha) + dy * cos(ha)]; };   // a point in the head frame (x = across the face)
  const swing = String((P.k2 || {}).side || '').includes(sd), kHead = swing ? 0 : ss((44 - dist(Cc, Hd)) / 14), [hfx] = hf(Cc);   // a swinging arm (walk / run / wave / fall) stays at its own side
  const c = cos(P.lean), s = sin(P.lean), dx = Cc[0] - J.H[0], dy = Cc[1] - J.H[1], hx = dx * c + dy * s, hy = -dx * s + dy * c;
  const held = !!(P.hold && P.hold[sd]), flagF = ((P.k2 || {})[sd] || '') === 'front', lowFree = held || flagF ? 0 : ss((hy + 18) / 6);   // K4b: 1 = an EMPTY hand at / below the belt (creator: the free hand hung in front of the crotch)
  const kFwd = swing ? 0 : ss((hx - 4) / 6) * ss((8 - hy) / 6) * ss((hy + 86) / 6) * (1 - lowFree) * (1 - ((P.k4g && P.k4g[sd]) || 0)), kIn = kFwd;   // a hand forward of the hanging line, ABOVE the belt (or holding / flagged), comes in front of the body
  const kG = (P.k4g && P.k4g[sd]) || 0;   // K4b: a talking gesture (k4life.js) lifts the forearm OUT at the side, palm up
  const kThigh = P.seat ? lowFree * ss((hx - 6) / 6) * (1 - kG) : 0;   // K4b: seated, an empty hand forward on the lap rests on ITS OWN thigh (never between the legs)
  const zBody = lerp(lerp(lerp(zg * (D.SW - 1.5), zg * (D.SW - 5) * 0.42, kIn), zg * D.LZ * 1.08, kThigh), zg * (D.SW + 6), kG), comp = P.hold && P.hold[sd] && /^(drink|eat)$/.test(P.pose || '') ? 0.3 : 1, zW = lerp(zBody, clamp(hfx * comp, -30, 30), kHead)   /* a cup / food at the mouth comes in front of the mouth (the rig's hand sits beside it) */, xs = lerp(0, Hd[0] + 6 - Cc[0], kHead * 0.85);
  const zU = P.k4ws || 0, W3 = [W[0] + xs, W[1], zW + zU], C3 = [Cc[0] + xs, Cc[1], zW + zU], S3 = [Ss[0], Ss[1], zS + zU];   // K4b: zU = the shoulders' side shift (weight shift, k4life.js); the arm goes with them
  const a = LEN.ua, b = LEN.fa, u = [W3[0] - S3[0], W3[1] - S3[1], W3[2] - S3[2]], d0 = hypot(...u) || 1e-3, d = min(d0, (a + b) * 0.999), un = u.map((v) => v / d0);
  const Er = J['E' + sd], pole0 = [Er[0] - J.S[0], Er[1] - J.S[1], zg * 3], pd = pole0[0] * un[0] + pole0[1] * un[1] + pole0[2] * un[2];
  let pl = pole0.map((v, i) => v - pd * un[i]); const pn = hypot(...pl); pl = pn < 1e-3 ? [0, 0, zg] : pl.map((v) => v / pn);
  const al = (a * a - b * b + d * d) / (2 * d), h = sqrt(max(0, a * a - al * al)), E3 = [0, 1, 2].map((i) => S3[i] + un[i] * al + pl[i] * h);
  const P2 = (q) => F.pr([q[0], q[1]], q[2]), Sp = P2(S3), Ep = P2(E3), Wp = P2(W3), Cp = P2(C3);
  let hd = dist(Wp, Cp) > 2.2 ? dirTo(Wp, Cp) : dirTo(Ep, Wp); const fd = dirTo(Ep, Wp), dv = wrap(hd - fd); if (abs(dv) > 0.7) hd = fd + sign(dv) * 0.7;
  const Cd = P.hold && P.hold[sd] ? Cp : [Wp[0] + sin(hd) * 6.5, Wp[1] + cos(hd) * 6.5];
  const fl = (P.k2 || {})[sd] || 'auto', front = fl === 'hide' || fl === 'back' ? false : sd === 'F' ? F.th >= 0.3 || kFwd > 0.5 || kHead > 0.5 || kThigh > 0.5 : kFwd > 0.5 || kHead > 0.5 || kThigh > 0.5 || fl === 'front';
  return { sd, S: Sp, E: Ep, W: Wp, Cc: Cd, hd, front, kHead, q: 0.75 + 0.25 * wd };
}
function drawArm4(g, L, C, P, far) {
  const q = L.q, sk = C.skin || '#D9A178', sleeve = far ? shade(C.sleeve || C.top, -0.12) : (C.sleeve || C.top), rS = 5.75 * q, rE = 4.8 * q, rW = 3.7 * q;   // K4: skin NEVER shaded; only the far sleeve (cloth) is a little darker
  const pb = [L.Cc[0] - sin(L.hd) * 4.2, L.Cc[1] - cos(L.hd) * 4.2]; (P._k4skin = P._k4skin || []).push(sk);
  if (C.sleeveShort) { const M = [lerp(L.S[0], L.E[0], 0.55), lerp(L.S[1], L.E[1], 0.55)]; limb(g, [[L.S, L.E, 4.6 * q, 4.1 * q]], sk); limb(g, [[L.E, L.W, 4.1 * q, 3.1 * q], [L.W, pb, 3.1 * q, 3.2 * q]], sk); limb(g, [[L.S, M, rS * 1.02, rS * 0.98]], sleeve); }
  else { limb(g, [[L.W, pb, 3.0 * q, 3.25 * q]], sk); limb(g, [[L.S, L.E, rS, rE], [L.E, L.W, rE, rW]], sleeve); const u = [L.W[0] - L.E[0], L.W[1] - L.E[1]], n = hypot(u[0], u[1]) || 1, cA = [L.W[0] - u[0] / n * 2.6, L.W[1] - u[1] / n * 2.6]; g.beginPath(); cap(g, cA, L.W, rW * 1.06, rW * 1.06); g.fillStyle = shade(sleeve, -0.22); g.fill(); }
  drawHandK2(g, L, C, P, false);   // dark = false: the same skin as the face
}
function torso4(g, F, Hs, Ss, P, C) {
  const D = F.D, v = [Ss[0] - Hs[0], Ss[1] - Hs[1]], Lt = hypot(v[0], v[1]) || 1, ang = atan2(v[0], -v[1]), ws = hypot(D.DEP * 0.85 * F.sx, D.SW * F.cx), wh = hypot(D.DEP * 0.8 * F.sx, D.HW * F.cx), top = C.top;
  g.save(); g.translate(Hs[0], Hs[1]); g.rotate(ang); g.scale(1, Lt / 74);
  const T = new Path2D(); T.moveTo(-wh, 4); T.bezierCurveTo(-wh - 1.5, -24, -ws + 0.5, -44, -ws, -60); T.quadraticCurveTo(-ws, -72.5, -ws + 8, -73.5); T.lineTo(ws - 8, -73.5); T.quadraticCurveTo(ws, -72.5, ws, -60);
  T.bezierCurveTo(ws - 0.5, -44, wh + 1.5, -24, wh, 4); T.quadraticCurveTo(0, 7.5, -wh, 4); T.closePath();
  g.fillStyle = top; g.fill(T); g.save(); g.clip(T);
  g.fillStyle = shade(top, -0.12); g.fillRect(-ws - 4, -92, 4 + 7 * F.sx, 104);   // the far side in shade (cloth)
  const k = C.kind;
  if (k === 'hoodie') { g.fillStyle = shade(top, -0.2); g.fillRect(-ws - 4, -4, 2 * ws + 8, 10); g.beginPath(); g.roundRect(-ws * 0.55, -33, ws * 1.1, 15, 4); g.fillStyle = shade(top, -0.09); g.fill(); }
  if (k === 'sweater') { g.fillStyle = shade(top, -0.12); g.fillRect(-ws - 4, -2, 2 * ws + 8, 8); }
  if (k === 'coat') { g.fillStyle = shade(top, -0.08); g.fillRect(-ws - 4, -2, 2 * ws + 8, 10); for (const sx2 of [-1, 1]) { g.beginPath(); g.roundRect(sx2 * ws * 0.62 - 4, -28, 8, 9, 1.5); g.fillStyle = shade(top, -0.1); g.fill(); } }
  if (LOOK.torso) LOOK.torso(g, C, P, ws, ws);
  g.restore(); g.lineWidth = 0.8; g.strokeStyle = 'rgba(0,0,0,0.14)'; g.stroke(T); g.restore();
}

// ---------- the K4 body draw (people.js drawPerson calls it for a person with a.k4 and the real look) ----------
LOOK.body4 = function k4body(g, J, P, C, t, a) {
  if (a._k4bed === 'lie') { P.k4w = P.k4ws = P.k4wn = 0; P.k4yaw = 0; } else if (a._k4bed) P.k4w = 0;   // K4b: lying in a K4 bed = still (the quilt is drawn for that body); sitting up = the upper body + head still move
  const th = faceAt(a, t, P), F = k4Frame(J, P, C, th), D = F.D, zH = P.k4w || 0, zU = P.k4ws || 0, zN = P.k4wn ?? zU, Hs = F.pr(J.H, zH), Ss = F.pr(torsoPt(P, 0, -74), zU), HdS = F.pr(headOf(P), zN);   // K4b: zH / zU / zN = the hips / shoulders / head side shift of a weight shift (k4life.js); feet stay put
  // ARM CHECK keeps reading the rig arms (elbows, wrists, detached hands); K4 draws every hand (no body hides one in 3D unless the pose says so)
  P._a = a; const L2 = armPlan(J, P, C); for (const sd of ['F', 'B']) L2[sd].hidden = false; P._arm = L2;
  const arms = { F: arm3(F, J, P, C, 'F', t), B: arm3(F, J, P, C, 'B', t) };
  const legs = ['B', 'F'].map((sd) => { const zg = sd === 'F' ? 1 : -1, z0 = zg * D.LZ; return { sd, z0, d: F.dep(J['K' + sd], z0) }; }).sort((p, q) => p.d - q.d);
  // projected head / lean for the neck + face: a forward lean is foreshortened in a front view (no sideways head tilt)
  const lean0 = P.lean, head0 = P.head, lc0 = P.lookCam, ha = lean0 + head0, leanS = atan2(sin(lean0) * F.sx, cos(lean0)), haS = atan2(sin(ha) * F.sx, cos(ha)), Jp = { ...J, S: Ss, Hd: HdS, H: Hs };
  P.lean = leanS; P.head = haS - leanS; P.lookCam = 0;
  try {
    for (const sd of ['B', 'F']) if (!arms[sd].front) drawArm4(g, arms[sd], C, P, sd === 'B');
    if (LOOK.neck) LOOK.neck(g, Jp, P, C, t, a);
    P.lean = lean0; P.head = head0;
    for (const L of (a._k4bed === 'sit' ? [] : legs)) { const sd = L.sd,   /* sitting up in a K4 bed: the quilt draws the legs (knees under it) */ far = L === legs[0] && F.th > 0.25, col = far ? shade(C.pants, -0.08) : C.pants, wd = C.wide || 1, sl = C.slim || 1;
      const Hh = F.pr([J.H[0], J.H[1] - 3], L.z0 + zH), K = F.pr(J['K' + sd], L.z0 * 1.04 + zH * 0.5), A = F.pr(J['A' + sd], L.z0 * 1.08);   // K4b: the hips shift, the knees half, the ankles stay planted
      if (C.shorts) { const M = [lerp(Hh[0], K[0], 0.62), lerp(Hh[1], K[1], 0.62)]; limb(g, [[M, K, 5.2 * sl, 5 * sl], [K, A, 5 * sl, 4.2 * sl]], C.skin); limb(g, [[Hh, M, 7.6 * wd * sl, 6.6 * wd * sl]], col); (P._k4skin = P._k4skin || []).push(C.skin); }
      else limb(g, [[Hh, K, 7.4 * wd * sl, 5.9 * wd * sl], [K, A, 5.9 * wd * sl, 4.7 * wd * sl]], col);
      shoe(g, F, J['A' + sd], P['l' + sd][2] || 0, L.z0 * 1.08, C, far); }
    P.lean = leanS; P.head = haS - leanS;
    torso4(g, F, Hs, Ss, P, C);
    if (P.mid) P.mid(g);
    LOOK.head(g, Jp, P, C, t, { ...a, yaw: th + (P.k4yaw || 0), yawAt: undefined });   // K4b: k4yaw = a small look-aside (<= 0.25, k4life.js)
  } finally { P.lean = lean0; P.head = head0; P.lookCam = lc0; }
  for (const sd of ['B', 'F']) if (arms[sd].front) drawArm4(g, arms[sd], C, P, sd === 'B');
  P._k4 = { th, feet: th, chest: th, head: th + (P.k4yaw || 0), Hd: HdS, arms };   // what was DRAWN (film.js: FACE ZONE + the K4 BODY CHECK read it)
};

// ---------- the K4 BODY CHECK (per person per frame): [[side, CODE, detail], ...] ----------
const rgb = (c) => { if (c[0] === '#') { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; } return c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number); };
const SLIDE = new Map();   // id|shot -> { F: [t, x, slid], B: ... }
export const K4C = { facing: 0.45, skin: 6, slide: 12, slipV: 10, lieSets: /^(bed_|er2?_)/ };
export function k4Check(P, a, J, tl, s1, shot, clipY) {
  const out = [], C = CAST[a.who] || {}, id = (a.id || a.who) + '|' + shot;
  // FACING: the feet + chest vs the head, as drawn. The K2/K1 draw = profile shoes + a profile torso (th 1.57) under the head's yaw.
  const K = P._k4, yaw = K ? K.head : typeof a.yawAt === 'function' ? a.yawAt(tl) : a.yaw ?? C.yaw ?? 0.15, feet = K ? K.feet : PI / 2, chest = K ? K.chest : PI / 2;
  const legsShown = clipY == null;
  if (legsShown && abs(abs(feet) - abs(yaw)) > K4C.facing) out.push(['body', 'FACING', `feet ${(feet * 57.3).toFixed(0)} deg vs head ${(yaw * 57.3).toFixed(0)} deg`]);
  else if (abs(abs(chest) - abs(yaw)) > K4C.facing) out.push(['body', 'FACING', `chest ${(chest * 57.3).toFixed(0)} deg vs head ${(yaw * 57.3).toFixed(0)} deg`]);
  // SKIN: every arm / hand / leg skin fill vs the face skin
  if (C.skin) { const f = rgb(C.skin); for (const c of new Set([...(P._k4skin || []), ...(P._skinLog || [])])) { const q = rgb(c), d = max(...q.map((v, i) => abs(v - f[i]))); if (d > K4C.skin) { out.push(['body', 'SKIN', `a hand / arm drawn ${c} vs face ${C.skin} (off by ${d})`]); break; } } }
  // SLIDE: a foot that is ON the floor must stay put in the world (running in place, a pinned walk, a glide = FAIL)
  const st = SLIDE.get(id) || {}; SLIDE.set(id, st);
  const still = P.seat || P.seatless || P.floor || P.rot || a.clipBelow != null || /^(lie|fall|getUp|sitDown|standUp|drive|kneel|tieShoe)/.test(P.pose || P.act || '');
  for (const sd of ['F', 'B']) { const A = J['A' + sd], on = !still && A[1] > -3 && A[1] >= J[sd === 'F' ? 'AB' : 'AF'][1] - 0.5, ax = K ? P.rx + (A[0] - P.rx) * sin(K.th) : A[0], wx = P.x + ax * s1 * P.f, p = st[sd];   // K4: the foot where it is DRAWN
    if (on && p && tl - p[0] > 0 && tl - p[0] < 0.16) { const sl = p[2] + abs(wx - p[1]) / s1; st[sd] = [tl, wx, sl]; if (sl > K4C.slide) out.push([sd, 'SLIDE', `${P.pose || P.act}: the planted ${sd} foot slid ${sl.toFixed(0)} u`]); }
    else st[sd] = on ? [tl, wx, 0] : null; }
  // SLIDE (analytic, walk / run): P._slip = how far the body moved minus how far the planted foot carried it (people.js); its rate = the feet skating (running in place = huge)
  if (P._slip != null && !still) { const q = st.slip; if (q && tl - q[0] > 0 && tl - q[0] < 0.16) { const v = abs(P._slip - q[1]) / (tl - q[0]); if (v > K4C.slipV) out.push(['body', 'SLIDE', `${P.pose || P.act}: the feet skate ${v.toFixed(0)} u/s (the body and the steps disagree: walking / running in place)`]); } st.slip = [tl, P._slip]; }
  // LIE: a person placed at a bed / ER-bed lie point must be under a drawn blanket with the head on a pillow (K4 bed)
  if (a.lieSpot && !a._k4bed) out.push(['body', 'LIE', `at ${a.lieSpot}: not under a blanket (use the K4 bed: lieBed / sitBed in a K4 spec)`]);
  return out;
}
