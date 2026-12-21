// kit/lib/k7body.js (K7 12-20, "a skeleton with a suit"). Creator after K6 (toon 3D, "everyone looks like clay, the head morphed with the body"):
// "Why can't we just have a skeleton that can move all directions the way humans move, and put a suit on it, which is the body ... the same body we used".
// K7 = a hidden 3D skeleton (real motion: bone DIRECTIONS from a mocap clip, bone LENGTHS = our kit rig: LEN, the r 31 head, C.wide) seen through a
// virtual 3D camera; every part of our flat real-look person (real.js face + hair, K4 tapered limbs, shoes, clothes) is drawn at the projected bones.
// Feet, hips, chest and head all come from the same skeleton, so they can never face different ways; the head view (front / 3/4 / profile / 3/4 back /
// back) comes from the head bone vs the camera; draw order (near arm in front, far arm behind) comes from camera depth, with hysteresis.
// OPT-IN: nothing imports this file except a K7 page/spec. Old specs render unchanged. No mocap data lives here (code only; the joints stay private).
import { LEN } from '../wide/people.js';
import { drawReal } from './real.js';
import { clamp, lerp, shade as shadeHex } from '../engine.js';
const { sin, cos, PI, hypot, atan2, abs, max, min, sqrt, sign } = Math;
const shade = (c, k) => { if (c[0] === '#') return shadeHex(c, k); const m = c.match(/\d+(\.\d+)?/g).map(Number), f = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(m[0])},${f(m[1])},${f(m[2])})`; };

// ---------- 3D vectors ----------
export const v3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => hypot(a[0], a[1], a[2]), nrm: (a) => { const l = hypot(a[0], a[1], a[2]) || 1e-9; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], mid: (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2],
  orth: (a, n) => { const d = a[0] * n[0] + a[1] * n[1] + a[2] * n[2]; return v3.nrm([a[0] - n[0] * d, a[1] - n[1] * d, a[2] - n[2] * d]); },
  dist: (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
  rotY: (p, th) => [p[0] * cos(th) + p[2] * sin(th), p[1], -p[0] * sin(th) + p[2] * cos(th)],   // local +z -> world (sin th, 0, cos th)
  qrot: (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)]; },
};
const { add, sub, mul, dot, cross, nrm, mid, orth, dist } = v3;

// ---------- the camera ----------
export function camera(pos, target, fovDeg = 40, W = 1080, H = 1920, roll = 0) {
  const fw = nrm(sub(target, pos)); let rt = nrm(cross(fw, [0, 1, 0])); let up = cross(rt, fw);
  if (roll) { const c = cos(roll), s = sin(roll), r2 = add(mul(rt, c), mul(up, s)), u2 = add(mul(up, c), mul(rt, -s)); rt = r2; up = u2; }
  const f = (H / 2) / Math.tan((fovDeg * PI) / 360);
  const P = (p) => { const d = sub(p, pos), z = max(1, dot(d, fw)); return [W / 2 + (f * dot(d, rt)) / z, H / 2 - (f * dot(d, up)) / z, z]; };
  return { pos, fw, rt, up, f, W, H, P, ppu: (p) => f / max(1, dot(sub(p, pos), fw)), depth: (p) => dot(sub(p, pos), fw) };
}

// ---------- retarget: one mocap frame (metres, Y up, faces +Z) -> OUR skeleton (kit units u, same directions, kit lengths) ----------
// M: bone -> [x,y,z] metres; Q: bone -> quaternion. Returns local skeleton (before placement). Kit: 1 u ~ 0.74 cm (a 1.8 m man ~ 244 u with the r 31 head).
export const U = 135;
export function retarget(M, Q, C, o = {}) {
  const wd = C.wide || 1, sl = C.slim || 1, D = { SW: 15 * wd * sl, HW: 10.5 * wd * sl, LZ: 6.6 * wd * sl, DEP: 11.5 * wd * sl };
  const p = (b) => M[b], hs = o.handK || 0.95, fs = o.footK || 0.9;
  const shM = mid(p('LeftArm'), p('RightArm')); let up = nrm(sub(shM, p('Hips')));
  // K7c: o.sway (0..1) keeps only that share of the upper body's side-to-side ROLL (a walk clip's rocking); forward lean stays
  if (o.sway != null) { const lr = sub(p('LeftUpLeg'), p('RightUpLeg')), lat = nrm([lr[0], 0, lr[2]]); up = nrm(sub(up, mul(lat, dot(up, lat) * (1 - o.sway)))); }
  // the root moves by OUR leg length (a shorter kit leg takes shorter steps): positions scale by kit leg / clip leg, so planted feet stay planted
  const legM = (v3.dist(p('LeftUpLeg'), p('LeftLeg')) + v3.dist(p('LeftLeg'), p('LeftFoot')) + v3.dist(p('RightUpLeg'), p('RightLeg')) + v3.dist(p('RightLeg'), p('RightFoot'))) / 2, kL = (LEN.th + LEN.sh) / (legM * U);
  const H = mul(p('Hips'), U * kL), S = add(H, mul(up, LEN.torso));
  const sideS = orth(sub(p('LeftArm'), p('RightArm')), up), fwdS = cross(sideS, up);
  const sideH = orth(sub(p('LeftUpLeg'), p('RightUpLeg')), up), fwdH = cross(sideH, up);
  // the NECK is capped at o.neckCap (default 20 deg) from the spine: a clip's hanging head (Sad Walk) on OUR big head read as a hunchback / a head
  // fused into the chest; the head still LOOKS down (its own frame below), it just sits up on the neck
  let headDir = nrm(sub(mid(p('Head'), p('HeadTop_End')), shM)); { const cap = ((o.neckCap ?? 7) * PI) / 180, ang = Math.acos(clamp(dot(headDir, up), -1, 1)); if (ang > cap) { const side = v3.orth(headDir, up); headDir = nrm(add(mul(up, cos(cap)), mul(side, sin(cap)))); } }
  // K7b (creator: "I feel like there's no neck"): the head sits 4 u higher than the old 2D rig, so a real neck shows between the collar and the jaw
  const Hd = add(S, mul(headDir, o.neckLen ?? LEN.neck + 2));
  const hq = Q.Head, hF = nrm(v3.qrot(hq, [0, 0, 1])), hU = nrm(v3.qrot(hq, [0, 1, 0]));
  const K = { H, S, Hd, up, sideS, fwdS, sideH, fwdH, head: { f: hF, u: hU }, D, sh: {}, el: {}, wr: {}, hand: {}, hip: {}, kn: {}, an: {}, ball: {}, tip: {}, foot: {} };
  for (const [sd, s, g] of [['L', 'Left', 1], ['R', 'Right', -1]]) {
    // K7b: the shoulder joint sits at the OUTSIDE of our torso (it was inside it, so every arm had to flare out to clear the chest: "elbows flared for nothing")
    const sh = add(sub(S, mul(up, 9)), mul(sideS, g * D.SW * 0.92)); let el = add(sh, mul(nrm(sub(p(s + 'ForeArm'), p(s + 'Arm'))), LEN.ua)), wr = add(el, mul(nrm(sub(p(s + 'Hand'), p(s + 'ForeArm'))), LEN.fa));
    const hb = p(s + 'Hand'), fing = {};
    for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) fing[f] = [1, 2, 3, 4].map((i) => add(wr, mul(sub(p(s + 'Hand' + f + i), hb), U * hs)));
    // K7b: Mixamo actors are bulkier, so a relaxed (hanging) arm is held out from the body. Pull the whole arm in toward the side (keep o.armKeep of the
    // extra angle above a small clearance); arms that reach / hold / gesture up (not hanging) keep the clip's angle. IK holds override this anyway.
    { const sg = mul(sideS, g), down = mul(up, -1), ua = nrm(sub(el, sh)), lat = dot(ua, sg), dn = dot(ua, down), w = clamp((dn - 0.15) / 0.35), aMin = o.armClear ?? 0.12, keep = o.armKeep ?? 0.3;
      if (w > 0 && lat > 0) { const a = atan2(lat, max(1e-3, dn)); if (a > aMin) { const Rr = rotAbout(nrm(cross(sg, down)), (a - aMin) * (1 - keep) * w), f = (q) => add(sh, Rr(sub(q, sh))); el = f(el); wr = f(wr); for (const n in fing) fing[n] = fing[n].map(f); } } }
    K.sh[sd] = sh; K.el[sd] = el; K.wr[sd] = wr;
    K.hand[sd] = fing;
    const hip = add(sub(H, mul(up, 3)), mul(sideH, g * D.LZ)), kn = add(hip, mul(nrm(sub(p(s + 'Leg'), p(s + 'UpLeg'))), LEN.th)), an = add(kn, mul(nrm(sub(p(s + 'Foot'), p(s + 'Leg'))), LEN.sh));
    K.hip[sd] = hip; K.kn[sd] = kn; K.an[sd] = an;
    K.ball[sd] = add(an, mul(sub(p(s + 'ToeBase'), p(s + 'Foot')), U * fs)); K.tip[sd] = add(an, mul(sub(p(s + 'Toe_End'), p(s + 'Foot')), U * fs));
  }
  footFrames(K); return K;
}
// a foot frame (for the shoe + the floor contact): fwd = along the sole (heel -> toe), side, up
const FOOT_PITCH = (24 * PI) / 180;
function footFrames(K) {
  for (const sd of ['L', 'R']) { const an = K.an[sd], tip = K.tip[sd], kn = K.kn[sd], legUp = nrm(sub(kn, an)); let fwd0 = nrm(sub(tip, an));
    { const sd0 = nrm(cross(fwd0, legUp)); if (isFinite(sd0[0])) fwd0 = rotAbout(sd0, FOOT_PITCH)(fwd0); }   // ankle -> toe slopes ~24 deg down on a flat foot: the SOLE runs level
    let side = nrm(cross(fwd0, legUp)); if (!isFinite(side[0])) side = K.sideH; const up = nrm(cross(side, fwd0)), upF = dot(up, legUp) < 0 ? mul(up, -1) : up;
    const fwd = nrm(cross(upF, side)), fwdF = dot(fwd, fwd0) < 0 ? mul(fwd, -1) : fwd, ankH = 9.5;
    K.foot[sd] = { fwd: fwdF, up: upF, side, ankH, soles: [add(add(an, mul(upF, -ankH)), mul(fwdF, -4)), add(K.ball[sd], mul(upF, -3.2)), add(tip, mul(upF, -1.2))] }; }
}
// every point of a skeleton (for placement / grounding / checks)
const PTS = ['H', 'S', 'Hd'], SIDED = ['sh', 'el', 'wr', 'hip', 'kn', 'an', 'ball', 'tip'];
export function mapSkel(K, fn, fnDir) {   // apply a point map (and a direction map) to every point of K, in place
  for (const k of PTS) K[k] = fn(K[k]);
  for (const k of SIDED) for (const sd of ['L', 'R']) K[k][sd] = fn(K[k][sd]);
  for (const sd of ['L', 'R']) { for (const f in K.hand[sd]) K.hand[sd][f] = K.hand[sd][f].map(fn); const F = K.foot[sd]; F.soles = F.soles.map(fn); for (const k of ['fwd', 'up', 'side']) F[k] = fnDir(F[k]); }
  for (const k of ['up', 'sideS', 'fwdS', 'sideH', 'fwdH']) K[k] = fnDir(K[k]); K.head.f = fnDir(K.head.f); K.head.u = fnDir(K.head.u); if (K.box) { K.box.c = fn(K.box.c); for (const k of ['ax', 'ay', 'az']) K.box[k] = fnDir(K.box[k]); }
  return K;
}
export const place = (K, th, T) => mapSkel(K, (p) => add(v3.rotY(p, th), T), (d) => v3.rotY(d, th));
export const soleMin = (K) => min(...['L', 'R'].flatMap((sd) => K.foot[sd].soles.map((q) => q[1])));
export function rebuildFeet(K) { footFrames(K); }

// two-bone IK with OUR lengths (shoulder -> elbow -> wrist), pole = the clip's elbow side; the hand subtree goes with the forearm
export function armIK(K, sd, target, w = 1) {
  if (w <= 0) return; const sh = K.sh[sd], a = LEN.ua, b = LEN.fa, wr0 = K.wr[sd], el0 = K.el[sd];
  const goal = v3.lerp(wr0, target, w), u = sub(goal, sh), d0 = v3.len(u), d = min(d0, (a + b) * 0.995), un = nrm(u);
  let pl = orth(sub(el0, sh), un); if (!isFinite(pl[0])) pl = mul(K.up, -1);
  const al = (a * a - b * b + d * d) / (2 * d), h = sqrt(max(0, a * a - al * al)), el = add(add(sh, mul(un, al)), mul(pl, h)), wr = add(sh, mul(un, d));
  const fa0 = nrm(sub(wr0, el0)), fa1 = nrm(sub(wr, el)), R = rotBetween(fa0, fa1);
  for (const f in K.hand[sd]) K.hand[sd][f] = K.hand[sd][f].map((q) => add(wr, R(sub(q, wr0))));
  K.el[sd] = el; K.wr[sd] = wr;
}
export function rotBetween(a, b) {   // the rotation taking unit a to unit b (Rodrigues)
  const ax = cross(a, b), s = v3.len(ax), c = dot(a, b); if (s < 1e-6) return (v) => v.slice(); const k = mul(ax, 1 / s);
  return (v) => add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c)));
}
export function rotAbout(k, ang) { const c = cos(ang), s = sin(ang); return (v) => add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); }
// K7b: keep the head UPRIGHT (creator: "the head is very weird the way the head moves"): remove most of the roll, clamp the tilt (a look-down up to o.down deg stays)
export function steadyHead(K, o = {}) {
  let f = K.head.f; const up = K.up, fh = v3.orth(f, up), el = Math.asin(clamp(dot(f, up), -1, 1)), e2 = clamp(el, (-(o.down ?? 30) * PI) / 180, ((o.upMax ?? 12) * PI) / 180);
  if (isFinite(fh[0])) f = nrm(add(mul(fh, cos(e2)), mul(up, sin(e2))));
  const uUp = v3.orth(nrm(v3.lerp(up, [0, 1, 0], o.world ?? 0.7)), f), u = nrm(v3.lerp(v3.orth(K.head.u, f), uUp, o.roll ?? 0.9));
  K.head.f = f; K.head.u = v3.orth(u, f);   // upright to the WORLD mostly (a body sway no longer tilts the head)
}
// the head frame + neck direction in the BODY frame (side, up, fwd): average it over neighbour frames so the head does not jitter with every bone wobble
export function headLocal(K) { const B = [K.sideS, K.up, K.fwdS], loc = (v) => B.map((b) => dot(v, b)); return { f: loc(K.head.f), u: loc(K.head.u), n: loc(nrm(sub(K.Hd, K.S))) }; }
export function setHeadLocal(K, L) { const w = (c) => nrm(add(add(mul(K.sideS, c[0]), mul(K.up, c[1])), mul(K.fwdS, c[2]))), r = v3.dist(K.Hd, K.S); K.head.f = w(L.f); K.head.u = v3.orth(w(L.u), K.head.f); K.Hd = add(K.S, mul(w(L.n), r)); }
export function avgHeadLocal(Ls) { const s = (k) => nrm(Ls.reduce((a, L) => add(a, L[k]), [0, 0, 0])); return { f: s('f'), u: s('u'), n: s('n') }; }
// K7b: a box held by its SIDES with real hands: palm on the side face, four fingers curled over the far edge onto the camera-side face (az), the thumb on the
// near face (toward him). The wrist sits behind the box (toward him); the arm is re-solved to it (our lengths). Finger chains are set (no clip fist).
export function gripBox(K, sd, B, o = {}) {
  const sig = o.sig ?? (dot(sub(K.wr[sd], B.c), B.ax) >= 0 ? 1 : -1), { hx, hy, hz } = B, y0 = o.y ?? 0, X = (d) => sig * (hx + d), L = (x, y, z) => add(add(add(B.c, mul(B.ax, x)), mul(B.ay, y)), mul(B.az, z));
  if (o.tuck !== false) K.el[sd] = add(K.sh[sd], mul(nrm(add(add(mul(K.up, -1), mul(K.sideS, (sd === 'L' ? 1 : -1) * 0.3)), mul(K.fwdS, -0.15))), LEN.ua));   // tucked elbow pole
  armIK(K, sd, L(X(2.8), y0 - 0.6, -hz - 6.2), 1);
  const fy = [3.5, 1.2, -1.1, -3.2], ln = [1, 1.08, 1.0, 0.84];
  ['Index', 'Middle', 'Ring', 'Pinky'].forEach((n, i) => { const y = y0 + fy[i], k = ln[i]; K.hand[sd][n] = [L(X(1.8), y, hz + 0.1), L(X(-2.2 * k), y, hz + 1.55), L(X(-5.2 * k), y, hz + 1.5), L(X(-7.3 * k), y, hz + 1.3)]; });
  K.hand[sd].Thumb = [L(X(2.4), y0 + 4.4, -hz - 3.4), L(X(0.4), y0 + 5.0, -hz - 1.7), L(X(-2.5), y0 + 5.2, -hz - 1.55), L(X(-4.7), y0 + 4.8, -hz - 1.45)];
}
// K7c: the head SITS on a neck that bends (no giraffe neck): neck top = shoulders + 23 u (between the body's up and the head's up), head centre = neck top
// + 13 u along the head's up + 2 u forward. Looking down tips the head forward and down over the neck instead of stretching the neck.
export function seatHead(K, L0 = LEN.neck + 2) { const nd = nrm(v3.lerp(K.up, K.head.u, 0.5)), Nt = add(K.S, mul(nd, L0 - 15)); K.Nt = Nt; K.Hd = add(add(Nt, mul(K.head.u, 13)), mul(K.head.f, 2)); K.seat = true; }
// turn the head toward a point (w 0..1): rotates the head frame; a seated head is re-seated on its neck
export function lookAt(K, p, w = 0.6) { const to = nrm(sub(p, K.Hd)), f = K.head.f, f2 = nrm(v3.lerp(f, to, w)), R = rotBetween(f, f2); K.head.f = f2; K.head.u = nrm(R(K.head.u)); if (K.seat) seatHead(K); }
// a hand / arm that the kit's wider torso swallows (the clip's body was thinner): push the hand out along the torso's surface normal, re-solve the arm
// K7b: an ELBOW / upper arm inside our (wider) torso: swing the elbow round the shoulder->wrist line (the hand stays put) to the nearest angle that clears
// the body. Without this a far arm crossing the chest had its upper arm buried in the torso and the forearm seemed to grow out of the chest.
export function resolveElbows(K, sides = ['L', 'R'], pad = 1.5) {
  for (const sd of sides) { const sh = K.sh[sd], wr = K.wr[sd], el0 = K.el[sd], ax = nrm(sub(wr, sh));
    const pen = (el) => { let m = 0; for (const p of [v3.lerp(sh, el, 0.55), v3.lerp(sh, el, 0.8), el, v3.lerp(el, wr, 0.3)]) { const r = torsoInside(K, p, pad); if (r) m = max(m, r.d); } return m; };
    if (pen(el0) <= 0) continue; let best = { p: pen(el0), el: el0 };
    for (let k = 1; k <= 24 && best.p > 0; k++) for (const sg of [1, -1]) { const el = add(sh, rotAbout(ax, (sg * k * PI) / 48)(sub(el0, sh))), p = pen(el); if (p < best.p) best = { p, el }; if (p <= 0) break; }
    const R = rotBetween(nrm(sub(wr, el0)), nrm(sub(wr, best.el))); for (const f in K.hand[sd]) K.hand[sd][f] = K.hand[sd][f].map((q) => add(wr, R(sub(q, wr)))); K.el[sd] = best.el; }
}
export function resolveHands(K, sides = ['L', 'R'], pad = 1.2) {
  resolveElbows(K, sides);
  for (const sd of sides) for (let it = 0; it < 3; it++) { let best = null;
    const pts = [K.wr[sd], v3.lerp(K.el[sd], K.wr[sd], 0.5), ...Object.values(K.hand[sd]).flat()];
    for (const q of pts) { const r = torsoInside(K, q, pad); if (r && (!best || r.d > best.d)) best = r; }
    if (!best) break; armIK(K, sd, add(K.wr[sd], mul(best.n, best.d + 0.3)), 1); }
}
// K4b rule (creator: "the free hand hung in front of the crotch"): an EMPTY hand low in front of the pelvis goes out to beside its own thigh
export function handsOffCrotch(K, sides = ['L', 'R'], out = 19) {
  for (const sd of sides) { const g = sd === 'L' ? 1 : -1, w = K.wr[sd], lat = dot(sub(w, K.H), K.sideH) * g, ht = dot(sub(w, K.H), K.up), fw = dot(sub(w, K.H), K.fwdH);
    const k = clamp((12 - ht) / 10) * clamp((fw + 4) / 8); if (lat >= out || k <= 0) continue; armIK(K, sd, add(w, mul(K.sideH, g * (out - lat) * k)), 1); }
}
export function torsoInside(K, p, pad = 0) { const ax = sub(K.S, K.H), L = v3.len(ax), base = add(K.H, mul(K.up, -4)), v = dot(sub(p, base), nrm(ax)) / (L + 4); if (v < 0.02 || v > 0.98) return null;
  const [w0, d0] = torsoRadii(K, v), w = w0 + pad, d = d0 + pad, side = nrm(v3.lerp(K.sideH, K.sideS, v)), fwd = nrm(v3.lerp(K.fwdH, K.fwdS, v)), c = v3.lerp(base, K.S, v), q = sub(p, c), a = dot(q, side) / w, b = dot(q, fwd) / d, r = hypot(a, b);
  if (r >= 1) return null; const n = nrm(add(mul(side, a / w), mul(fwd, b / d))); return { d: (1 - r) * min(w, d), n }; }
// pin a foot: move the foot (ankle, ball, toe, sole points) by d and re-solve the knee (two-bone IK with OUR thigh / shin, knee on its own side)
export function legIK(K, sd, d) {
  const F = K.foot[sd], an = add(K.an[sd], d), hip = K.hip[sd], a = LEN.th, b = LEN.sh, u = sub(an, hip), d0 = v3.len(u), dd = min(d0, (a + b) * 0.999), un = nrm(u);
  let pl = v3.orth(sub(K.kn[sd], hip), un); const al = (a * a - b * b + dd * dd) / (2 * dd), h = sqrt(max(0, a * a - al * al));
  K.kn[sd] = add(add(hip, mul(un, al)), mul(pl, h)); const an2 = add(hip, mul(un, dd)), d2 = sub(an2, K.an[sd]);
  K.an[sd] = an2; K.ball[sd] = add(K.ball[sd], d2); K.tip[sd] = add(K.tip[sd], d2); F.soles = F.soles.map((q) => add(q, d2)); return v3.len(sub(d2, d)); }
export function orientHand(K, sd, n2, w = 1) {   // turn the hand about the wrist so its palm faces n2 (fingers keep the clip's curl)
  const n1 = palm(K, sd).n, R = rotBetween(n1, nrm(v3.lerp(n1, n2, w))), wr = K.wr[sd]; for (const f in K.hand[sd]) K.hand[sd][f] = K.hand[sd][f].map((q) => add(wr, R(sub(q, wr)))); }
export function palm(K, sd) { const h = K.hand[sd], wr = K.wr[sd], c = v3.lerp(wr, mid(h.Index[0], h.Pinky[0]), 0.6), ax = nrm(sub(h.Middle[0], wr)), ac = orth(sub(h.Index[0], h.Pinky[0]), ax); let n = nrm(cross(ax, ac)); if (dot(n, sub(h.Thumb[2], c)) < 0) n = mul(n, -1); return { c, ax, ac, n }; }

// ---------- 2D shapes ----------
function cap(g, A, B, ra, rb) { const d = hypot(B[0] - A[0], B[1] - A[1]) || 1e-3, ang = atan2(B[1] - A[1], B[0] - A[0]), k = clamp((ra - rb) / d, -0.99, 0.99), al = Math.acos(k);
  g.moveTo(A[0] + cos(ang + al) * ra, A[1] + sin(ang + al) * ra); g.arc(A[0], A[1], ra, ang + al, ang - al + 2 * PI, false); g.arc(B[0], B[1], rb, ang - al, ang + al, false); g.closePath(); }
function limb(g, segs, col, olw = 1.6) { const path = () => { g.beginPath(); for (const [A, B, ra, rb] of segs) cap(g, A, B, ra, rb); };
  path(); g.lineWidth = olw * 2; g.strokeStyle = shade(col, -0.4); g.lineJoin = 'round'; g.stroke(); path(); g.fillStyle = col; g.fill(); }
// K7b: a SLEEVE that grows out of the shirt (creator: "arms pinned onto his shoulders", "circles"): the whole arm is one outlined shape, and around the
// shoulder (a disk) the part that lies over the torso is neither outlined nor filled, so the shirt and the sleeve are one piece with no seam circle.
function sleeve(g, segs, col, olw, root, T) {
  const P = new Path2D(); for (const s of segs) cap(P, ...s);
  const passes = []; if (root && T) { const big = () => { const B = new Path2D(); B.rect(-1e4, -1e4, 2e4, 2e4); return B; }, disk = new Path2D(); disk.ellipse(root.c[0], root.c[1], root.r, root.r, 0, 0, 2 * PI);
    const outD = big(); outD.addPath(disk); const outT = big(); outT.addPath(T); passes.push([[outD, 'evenodd']], [[disk, 'nonzero'], [outT, 'evenodd']]); } else passes.push([]);
  const run = (fn) => { for (const cl of passes) { g.save(); for (const [p, r] of cl) g.clip(p, r); fn(); g.restore(); } };
  g.lineWidth = olw * 2; g.strokeStyle = shade(col, -0.4); g.lineJoin = 'round'; run(() => g.stroke(P)); g.fillStyle = col; run(() => g.fill(P)); }
export function hull(pts) { const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
export function blobPath(pts) { const h = hull(pts), P = new Path2D(); if (h.length < 3) return P; const md = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let m = md(h[h.length - 1], h[0]); P.moveTo(...m); for (let i = 0; i < h.length; i++) { const n = md(h[i], h[(i + 1) % h.length]); P.quadraticCurveTo(h[i][0], h[i][1], n[0], n[1]); } P.closePath(); return P; }
export function polyPath(pts) { const P = new Path2D(); P.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) P.lineTo(...pts[i]); P.closePath(); return P; }

// ---------- the person ----------
// st: per-person state (hysteresis) {}. o: { ex, mouth, legs:false (under a quilt), arms: {L:false} hide, front: fn(g) extra, box: {...} }
export function drawPerson(g, cam, K, C, t, st, o = {}) {
  const items = [], toCam = (p) => nrm(sub(cam.pos, p)), pp = (p) => cam.P(p), sc = (p) => cam.ppu(p), sk = C.skin, wd = C.wide || 1, sl = C.slim || 1, D = K.D;
  const torsoDepth = (p) => { const ax = sub(K.S, K.H), L2 = dot(ax, ax), u = clamp(dot(sub(p, K.H), ax) / L2, -0.2, 1.1); return cam.depth(add(K.H, mul(ax, u))); };
  const layer = (key, p, margin = 4) => {   // 1 = in front of the torso, 0 = behind (hysteresis 3 u)
    const d = cam.depth(p) - torsoDepth(p), prev = st[key]; let v = d < margin ? 1 : 0; if (prev != null && abs(d - margin) < 3) v = prev; st[key] = v; return v; };
  // legs
  if (o.legs !== false) for (const sd of ['L', 'R']) {
    const far = dot(sub(K.kn[sd], K.H), cam.fw) > 0, col = far ? shade(C.pants, -0.08) : C.pants, hip = K.hip[sd], kn = K.kn[sd], an = K.an[sd];
    const thighFront = cam.depth(mid(hip, kn)) < cam.depth(K.H) - 12 && dot(nrm(sub(kn, hip)), K.up) > -0.5 ? 1 : 0;   // only a RAISED thigh (seated, knee up) comes over the torso; a walking leg never covers the hoodie
    const draw = (gg) => { const A = pp(hip), B = pp(kn), Cc = pp(an), s1 = sc(hip), s2 = sc(kn), s3 = sc(an);
      if (o.shoesFirst !== false) drawShoe(gg, cam, K, sd, C, far);
      limb(gg, [[A, B, 7.6 * wd * sl * s1, 6.0 * wd * sl * s2], [B, Cc, 6.0 * wd * sl * s2, 4.9 * wd * sl * s3]], col, 0.9 * s2); };   // K7b: no ankle cuff disc: the pant leg is one piece down onto the shoe
    items.push({ z: cam.depth(mid(kn, an)), grp: thighFront && !o.allBack ? 1 : -1, draw, name: 'leg' + sd });
  }
  // arms
  for (const sd of ['L', 'R']) { if (o.arms && o.arms[sd] === false) continue;
    const sh = K.sh[sd], el = K.el[sd], wr = K.wr[sd], farSide = dot(sub(sh, K.S), cam.fw) > 3, fr = layer('arm' + sd, mid(el, wr)), up = farSide && cam.depth(el) - torsoDepth(el) > -K.D.DEP * 0.9 ? 0 : layer('ua' + sd, mid(sh, el), 6);   // K7b: unless its elbow is clearly IN FRONT of the chest (an arm across the front)   // the FAR-side upper arm is always behind the torso (it hangs from the far shoulder); a far hand crossing in front is the forearm's own layer
    const sleeveC = C.sleeve || C.top, q = 0.75 + 0.25 * wd, far = dot(sub(sh, K.S), cam.fw) > 2, sl2 = far ? shade(sleeveC, -0.1) : sleeveC;
    const cuff = (gg) => { const Cc = pp(wr), cA = pp(add(wr, mul(nrm(sub(el, wr)), 3.2))), dx = Cc[0] - cA[0], dy = Cc[1] - cA[1], L = hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, r = 4.0 * q * sc(wr);   // K7b: a cuff BAND (no round ends)
      gg.beginPath(); gg.moveTo(cA[0] + nx * r, cA[1] + ny * r); gg.lineTo(Cc[0] + nx * r * 0.97, Cc[1] + ny * r * 0.97); gg.lineTo(Cc[0] - nx * r * 0.97, Cc[1] - ny * r * 0.97); gg.lineTo(cA[0] - nx * r, cA[1] - ny * r); gg.closePath(); gg.fillStyle = shade(sl2, -0.16); gg.fill(); gg.lineWidth = 0.8 * sc(wr); gg.strokeStyle = shade(sl2, -0.4); gg.stroke(); };
    const segsAll = () => [[pp(sh), pp(el), 6.0 * q * sc(sh), 5.0 * q * sc(el)], [pp(el), pp(wr), 5.0 * q * sc(el), 3.9 * q * sc(wr)]];
    // the forearm in front of a hidden upper arm: the forearm + the lower third of the upper arm (a bent sleeve, never a round end at the elbow)
    const segsFore = () => { const e0 = v3.lerp(el, sh, 0.35); return [[pp(e0), pp(el), 5.35 * q * sc(e0), 5.0 * q * sc(el)], [pp(el), pp(wr), 5.0 * q * sc(el), 3.9 * q * sc(wr)]]; };
    const root = () => ({ c: pp(add(sh, mul(K.up, 1))), r: 6.0 * q * sc(sh) * 1.6 });
    const drawArm = (gg, front) => { drawHand(gg, cam, K, sd, C, o.box); sleeve(gg, segsAll(), sl2, 0.9 * sc(el), front ? root() : null, front ? TP.T : null); cuff(gg); };
    const drawFore = (gg) => { drawHand(gg, cam, K, sd, C, o.box); sleeve(gg, segsFore(), sl2, 0.9 * sc(el)); cuff(gg); };
    if (o.box && o.box.front && o.box.hands.includes(sd)) items.push({ z: cam.depth(o.box.c) - 0.5, grp: 1, draw: (gg) => drawHand(gg, cam, K, sd, C, o.box, 'fingers'), name: 'fingers' + sd });
    const forceBack = o.allBack || (o.backSides && o.backSides.includes(sd));
    const gU = up && !forceBack ? 1 : -1, gF = fr && !forceBack ? 1 : -1;
    if (gU === gF) items.push({ z: min(cam.depth(mid(sh, el)), cam.depth(mid(el, wr))), grp: gU, draw: (gg) => drawArm(gg, gU > 0), name: 'arm' + sd });   // one layer: the whole arm as ONE sleeve
    else { items.push({ z: cam.depth(mid(sh, el)), grp: gU, draw: (gg) => drawArm(gg, gU > 0), name: 'ua' + sd }); items.push({ z: cam.depth(mid(el, wr)) - 0.01, grp: gF, draw: drawFore, name: 'fa' + sd }); }
  }
  if (o.box) items.push({ z: cam.depth(o.box.c), grp: 1, draw: (gg) => drawBox(gg, cam, o.box), name: 'box' });
  // sort: behind-the-torso group far -> near, then torso + neck, then the front group far -> near, then the head
  const back = items.filter((i) => i.grp < 0).sort((a, b) => b.z - a.z), front = items.filter((i) => i.grp > 0).sort((a, b) => b.z - a.z), TP = {};
  for (const i of back) i.draw(g);
  drawNeck(g, cam, K, C);
  if (o.under) o.under(g);
  TP.T = drawTorso(g, cam, K, C, st);
  if (o.mid && !o.midLate) o.mid(g);
  const headZ = cam.depth(K.Hd); for (const i of front) if (o.midLate || i.z > headZ - 14) i.draw(g);
  if (o.mid && o.midLate) o.mid(g);   // a blanket over the arms too (lying under it): every arm first, then the blanket, then the head
  drawHead(g, cam, K, C, t, st, o);
  if (!o.midLate) for (const i of front) if (i.z <= headZ - 14) i.draw(g);
  st._order = [...back.map((i) => i.name), 'torso', ...front.map((i) => i.name)].join(','); st._groups = back.map((i) => i.name).sort().join(',') + '|' + front.map((i) => i.name).sort().join(',');
}

// the shoe: a solid around the foot frame; its hull drawn flat (sole + upper)
function drawShoe(g, cam, K, sd, C, far) {
  const F = K.foot[sd], an = K.an[sd], ball = K.ball[sd], tip = K.tip[sd], at = (base, f, u, w) => add(add(add(base, mul(F.fwd, f)), mul(F.up, u)), mul(F.side, w));
  const pts = [], sole = [], hl = add(an, mul(F.fwd, -4));
  for (const s of [-1, 1]) { pts.push(at(hl, -1, -F.ankH + 1, s * 4.2), at(hl, -1, 3, s * 4.3), at(an, 1, 5.5, s * 4.6), at(ball, -2, 4.8, s * 5.0), at(ball, 0, -2.4, s * 5.0), at(tip, 0, 2.2, s * 3.6), at(tip, 0.6, -0.8, s * 3.0));
    sole.push(at(hl, -1.5, -F.ankH + 0.6, s * 4.4), at(hl, -1.5, -F.ankH - 1.6, s * 4.4), at(ball, 0, -2.6, s * 5.2), at(ball, 0, -4.6, s * 5.2), at(tip, 1, -0.4, s * 3.2), at(tip, 1.2, -2.2, s * 3.2)); }
  const col = far ? shade(C.shoe || '#F4F4EE', -0.1) : (C.shoe || '#F4F4EE'), so = C.sole || '#C3C9D0', s1 = cam.ppu(an);
  const Ps = blobPath(sole.map((p) => cam.P(p))); g.fillStyle = so; g.fill(Ps); g.lineWidth = 0.9 * s1; g.strokeStyle = shade(so, -0.4); g.stroke(Ps);
  const Pu = blobPath(pts.map((p) => cam.P(p))); g.fillStyle = col; g.fill(Pu); g.strokeStyle = shade(col, -0.4); g.stroke(Pu);
  // laces / top line: a short line along the instep (only when the top of the foot faces the camera)
  if (dot(F.up, nrm(sub(cam.pos, an))) > 0.1) { const a1 = cam.P(at(an, 3, 4.6, 0)), a2 = cam.P(at(ball, -3, 4.2, 0)); g.beginPath(); g.moveTo(...a1); g.lineTo(...a2); g.lineWidth = 1.4 * s1; g.strokeStyle = shade(col, -0.25); g.stroke(); }
}
// the hand: palm + fingers from the clip's finger bones (skin NEVER shaded: the same colour as the face)
function drawHand(g, cam, K, sd, C, box, part = 'all') {
  const h = K.hand[sd], wr = K.wr[sd], sk = C.skin, ol = shade(sk, -0.32), s1 = cam.ppu(wr), pl = palm(K, sd);
  const holding = box && box.hands && box.hands.includes(sd), fingersAfter = holding && box.front;
  if (part === 'fingers') { drawFingers(g, cam, h, sk, ol, s1, ['Index', 'Middle', 'Ring', 'Pinky']); return; }
  const pts = [add(wr, mul(pl.ac, 3.2)), add(wr, mul(pl.ac, -3.2)), h.Index[0], h.Pinky[0], h.Middle[0], h.Ring[0], h.Thumb[0], add(h.Index[0], mul(pl.n, 1.5)), add(h.Pinky[0], mul(pl.n, 1.5))].map((p) => cam.P(p));
  const Pp = blobPath(pts); g.lineWidth = 1.8 * s1; g.strokeStyle = ol; g.lineJoin = 'round'; g.stroke(Pp); g.fillStyle = sk; g.fill(Pp);
  drawFingers(g, cam, h, sk, ol, s1, ['Thumb']);
  if (!fingersAfter) drawFingers(g, cam, h, sk, ol, s1, ['Index', 'Middle', 'Ring', 'Pinky']);
}
function drawFingers(g, cam, h, sk, ol, s1, which) {
  // K7b: each finger is its own outlined shape, drawn pinky -> index (then the thumb), so the gaps between fingers show (no mitten / fist)
  for (const f of ['Pinky', 'Ring', 'Middle', 'Index', 'Thumb'].filter((n) => which.includes(n))) { const ch = h[f], r = f === 'Thumb' ? 1.9 : f === 'Pinky' ? 1.35 : 1.6, segs = [];
    for (let i = 0; i < 3; i++) segs.push([cam.P(ch[i]), cam.P(ch[i + 1]), r * s1 * (1 - i * 0.07), r * s1 * (0.93 - i * 0.07)]);
    const P = new Path2D(); for (const sg of segs) cap(P, ...sg); g.lineWidth = 1.3 * s1; g.strokeStyle = ol; g.lineJoin = 'round'; g.stroke(P); g.fillStyle = sk; g.fill(P); }
}
// a medicine box: a 3D box (centre c, half sizes, axes) drawn with its visible faces + a label on the big face
export function drawBox(g, cam, B) {
  const { c, ax, ay, az, hx, hy, hz } = B, corner = (i, j, k) => add(add(add(c, mul(ax, i * hx)), mul(ay, j * hy)), mul(az, k * hz));
  const faces = [[ax, hx, [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]]], [mul(ax, -1), hx, [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]],
    [ay, hy, [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]]], [mul(ay, -1), hy, [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]],
    [az, hz, [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]], [mul(az, -1), hz, [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]]];
  const s1 = cam.ppu(c);
  for (const [n, , cs] of faces) { const fc = add(c, mul(n, 1)); if (dot(n, nrm(sub(cam.pos, c))) <= 0.02) continue; const P = polyPath(cs.map((q) => cam.P(corner(...q))));
    const big = abs(dot(n, az)) > 0.9, lit = 0.12 * dot(n, [0.3, 0.8, 0.5]); g.fillStyle = big ? shade(B.col, lit) : shade(B.col2 || B.col, -0.1 + lit); g.fill(P); g.lineWidth = 1.2 * s1; g.strokeStyle = shade(B.col, -0.45); g.lineJoin = 'round'; g.stroke(P);
    if (big) { const sgn = dot(n, az) > 0 ? 1 : -1, q = (u, v) => cam.P(add(add(add(c, mul(az, sgn * (hz + 0.05))), mul(ax, u * hx)), mul(ay, v * hy)));
      g.fillStyle = '#FFFFFF'; g.fill(polyPath([q(-0.8, 0.05), q(0.8, 0.05), q(0.8, 0.75), q(-0.8, 0.75)]));
      g.fillStyle = B.accent || '#E8503A'; g.fill(polyPath([q(-0.8, -0.2), q(0.8, -0.2), q(0.8, -0.05), q(-0.8, -0.05)]));
      const m = q(0, 0.4); g.beginPath(); g.arc(m[0], m[1], 0.18 * hy * s1 * 1.3, 0, 2 * PI); g.fillStyle = B.accent || '#E8503A'; g.fill(); } }
}
// the neck: one skin column from inside the shirt up into the head
// K7b: a REAL neck (creator: "I feel like there's no neck"): a skin column from inside the collar up under the jaw / skull, set a little behind the head
// centre (necks join the back half of the skull), darker under the jaw, outlined. Seen in every view (front, 3/4, profile, back).
function drawNeck(g, cam, K, C) {
  // K7c: in a side view the neck is shorter-looking, thinner (about the jaw's depth) and joins the head BEHIND the jaw, slanting forward from the collar
  const tc = nrm(sub(cam.pos, K.Hd)), hr = nrm(cross(K.head.f, K.head.u)), phi = (atan2(abs(dot(tc, hr)), dot(tc, K.head.f)) * 180) / PI, pr = clamp((phi - 35) / 30) * clamp((150 - phi) / 30);
  const w = lerp(C.lash ? 20 : 23.5, C.lash ? 16.5 : 18.5, pr) * (C.neckW || 1), hu = K.head.u, hf = K.head.f, base = add(add(K.S, mul(K.up, -5)), mul(K.fwdS, -2.5 * pr)), top = add(add(K.Hd, mul(hu, -13)), mul(hf, -2 - 4.5 * pr)), sk = C.skin;
  const P = new Path2D(), s = cam.ppu(top); cap(P, cam.P(base), cam.P(top), (w / 2) * cam.ppu(base), (w / 2) * s);
  g.fillStyle = shade(sk, -0.06); g.fill(P);
  const j0 = cam.P(add(K.Hd, mul(hu, -16))), j1 = cam.P(add(K.Hd, mul(hu, -31))); g.save(); g.clip(P); const G = g.createLinearGradient(j0[0], j0[1], j1[0], j1[1]);
  G.addColorStop(0, shade(sk, -0.3)); G.addColorStop(1, shade(sk, -0.06)); g.fillStyle = G; g.fillRect(0, 0, cam.W, cam.H); g.restore();
  g.lineWidth = 0.9 * s; g.strokeStyle = shade(sk, -0.32); g.stroke(P);
}
// the torso: rings from the hip to the shoulders (each an ellipse in the body frame), projected, one hull; clothes details on the side that faces us
function ringFrame(K, v) {   // v 0 = hips .. 1 = shoulders
  const side = nrm(v3.lerp(K.sideH, K.sideS, v)), fwd = nrm(v3.lerp(K.fwdH, K.fwdS, v)), c = v3.lerp(add(K.H, mul(K.up, -4)), K.S, v); return { side, fwd, c };
}
const RINGS = (D) => [[0, D.HW * 1.32, D.DEP * 0.95], [0.3, D.HW * 1.4, D.DEP * 0.92], [0.55, D.SW * 1.12, D.DEP * 0.98], [0.82, D.SW * 1.22, D.DEP * 1.0], [0.93, D.SW * 1.1, D.DEP * 0.9], [1.0, D.SW * 0.62, D.DEP * 0.7]];
export function torsoPoint(K, v, a, b) { const R = RINGS(K.D); let i = 0; while (i < R.length - 2 && R[i + 1][0] < v) i++; const [v0, w0, d0] = R[i], [v1, w1, d1] = R[i + 1], u = clamp((v - v0) / (v1 - v0));
  const F = ringFrame(K, v), w = lerp(w0, w1, u), d = lerp(d0, d1, u); return add(add(F.c, mul(F.side, a * w)), mul(F.fwd, b * d)); }
export function torsoRadii(K, v) { const R = RINGS(K.D); let i = 0; while (i < R.length - 2 && R[i + 1][0] < v) i++; const [v0, w0, d0] = R[i], [v1, w1, d1] = R[i + 1], u = clamp((v - v0) / (v1 - v0)); return [lerp(w0, w1, u), lerp(d0, d1, u)]; }
function drawTorso(g, cam, K, C, st) {
  const pts = []; for (const [v] of RINGS(K.D)) for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI; pts.push(cam.P(torsoPoint(K, v, cos(a), sin(a)))); }
  const T = blobPath(pts), top = C.top, s1 = cam.ppu(K.S), fw = K.fwdS, tc = nrm(sub(cam.pos, mid(K.H, K.S))), facing = dot(fw, tc), side = dot(K.sideS, tc);
  if (C.coat) drawCoatSkirt(g, cam, K, C);
  g.fillStyle = top; g.fill(T); g.save(); g.clip(T);
  // the shade: the side that turns away from the light (light from the camera's upper left)
  const sP = cam.P(torsoPoint(K, 0.6, -1, 0)), sQ = cam.P(torsoPoint(K, 0.6, 1, 0)), lightL = sP[0] < sQ[0] ? 1 : -1;
  const ed = cam.P(torsoPoint(K, 0.6, 0, -1)), ef = cam.P(torsoPoint(K, 0.6, 0, 1));
  const G = g.createLinearGradient(...(abs(facing) > 0.5 ? [min(sP[0], sQ[0]), 0, max(sP[0], sQ[0]), 0] : [ed[0], 0, ef[0], 0]));
  G.addColorStop(0, 'rgba(20,10,30,0.0)'); G.addColorStop(0.65, 'rgba(20,10,30,0.0)'); G.addColorStop(1, 'rgba(20,10,30,0.2)'); g.fillStyle = G; g.fillRect(0, 0, cam.W, cam.H);
  const surf = (v, a, b = null) => { const [w, d] = torsoRadii(K, v), bb = b ?? sqrt(max(0, 1 - a * a)); return cam.P(torsoPoint(K, v, a, bb * 1.01)).slice(0, 2); };
  const back = (v, a) => { const bb = -sqrt(max(0, 1 - a * a)); return cam.P(torsoPoint(K, v, a, bb * 1.01)).slice(0, 2); };
  const k = C.kind;
  // hem band (all around)
  { const band = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * 2 * PI; band.push(cam.P(torsoPoint(K, 0.0, cos(a) * 1.02, sin(a) * 1.02))); } for (let i = 24; i >= 0; i--) { const a = (i / 24) * 2 * PI; band.push(cam.P(torsoPoint(K, 0.1, cos(a) * 1.02, sin(a) * 1.02))); }
    if (k === 'hoodie' || k === 'sweater') { g.fillStyle = shade(top, -0.18); g.fill(blobPath(band.filter((_, i) => true))); } }
  if (facing > -0.15) {   // FRONT details
    if (k === 'hoodie') { const P = polyPath([surf(0.13, -0.55), surf(0.13, 0.55), surf(0.36, 0.42), surf(0.36, -0.42)]); g.fillStyle = shade(top, -0.1); g.fill(P); g.lineWidth = 1 * s1; g.strokeStyle = shade(top, -0.28); g.stroke(P); }
    if (C.coat) { const ins = polyPath([surf(1.0, -0.25), surf(1.0, 0.25), surf(0.5, 0.08), surf(0.0, 0.05), surf(0.0, -0.05), surf(0.5, -0.08)]); g.fillStyle = C.inner || '#5C8AC9'; g.fill(ins);
      for (const sx of [-1, 1]) { const lp = polyPath([surf(0.98, sx * 0.28), surf(0.6, sx * 0.12), surf(0.78, sx * 0.55)]); g.fillStyle = shade(top, -0.06); g.fill(lp); g.lineWidth = 1 * s1; g.strokeStyle = shade(top, -0.3); g.stroke(lp);
        const pk = polyPath([surf(0.14, sx * 0.4), surf(0.14, sx * 0.78), surf(0.26, sx * 0.78), surf(0.26, sx * 0.4)]); g.strokeStyle = shade(top, -0.25); g.stroke(pk); }
      const lft = [surf(0.0, 0.06), surf(0.5, 0.1)]; g.beginPath(); g.moveTo(...lft[0]); g.lineTo(...lft[1]); g.lineWidth = 1.1 * s1; g.strokeStyle = shade(top, -0.3); g.stroke();
      const pen = [surf(0.72, 0.5), surf(0.82, 0.5)]; g.beginPath(); g.moveTo(...pen[0]); g.lineTo(...pen[1]); g.lineWidth = 1.6 * s1; g.strokeStyle = '#3A6AC8'; g.stroke(); }
    // neckline: a U of neck skin + the collar band
    const nw = ((C.lash ? 16 : 18.5) / 2 + 0.8) / torsoRadii(K, 1)[0];
    const U = [surf(1.0, -nw), surf(0.93, -nw * 0.8), surf(0.86, 0), surf(0.93, nw * 0.8), surf(1.0, nw)];
    if (!C.coat && facing > 0.55) { g.beginPath(); g.moveTo(...U[0]); g.quadraticCurveTo(...U[1], ...U[2]); g.quadraticCurveTo(...U[3], ...U[4]); g.lineTo(...surf(1.02, nw)); g.lineTo(...surf(1.02, -nw)); g.closePath(); g.fillStyle = shade(C.skin, -0.06); g.fill();
      g.beginPath(); g.moveTo(...U[0]); g.quadraticCurveTo(...U[1], ...U[2]); g.quadraticCurveTo(...U[3], ...U[4]); g.lineWidth = (k === 'hoodie' ? 3.2 : 2.2) * s1; g.strokeStyle = shade(top, -0.2); g.lineCap = 'round'; g.stroke(); }
    if (k === 'hoodie') for (const a of [-0.18, 0.18]) { const p1 = surf(0.88, a), p2 = surf(0.66, a * 1.1); g.beginPath(); g.moveTo(...p1); g.lineTo(...p2); g.lineWidth = 1.4 * s1; g.strokeStyle = '#F2F5F5'; g.stroke(); g.beginPath(); g.arc(p2[0], p2[1], 1.5 * s1, 0, 2 * PI); g.fillStyle = '#F2F5F5'; g.fill(); }
  }
  if (facing < 0.25 && k === 'hoodie') {   // BACK: the hood lies flat on the upper back (K7b: a hood shape with a centre seam, not a round patch)
    const a = back(0.995, -0.5), b = back(0.995, 0.5), P = new Path2D(); P.moveTo(...a); P.quadraticCurveTo(...back(0.94, 0), ...b); P.quadraticCurveTo(...back(0.8, 0.66), ...back(0.64, 0.06));
    P.quadraticCurveTo(...back(0.62, 0), ...back(0.64, -0.06)); P.quadraticCurveTo(...back(0.8, -0.66), ...a); P.closePath();
    g.fillStyle = shade(top, -0.07); g.fill(P); g.lineWidth = 1.1 * s1; g.strokeStyle = shade(top, -0.3); g.lineJoin = 'round'; g.stroke(P);
    const m0 = back(0.95, 0), m1 = back(0.64, 0); g.beginPath(); g.moveTo(...m0); g.lineTo(...m1); g.lineWidth = 0.9 * s1; g.strokeStyle = shade(top, -0.22); g.stroke();
  }
  g.restore(); g.lineWidth = 1.4 * s1; g.strokeStyle = shade(top, -0.42); g.stroke(T);
  // K7c: the COLLAR closes round the neck in every view (no skin wedge, nothing like a joint): the half of a ribbed band that faces the camera, over the neck base
  if (!C.coat) { const nr = (C.lash ? 20 : 23.5) / 2 + 1.2, c0 = add(K.S, mul(K.up, -1.5)), toC = nrm(sub(cam.pos, c0)), pts = [];
    for (let i = 0; i <= 32; i++) { const a = (i / 32) * 2 * PI, d = add(mul(K.sideS, cos(a)), mul(K.fwdS, sin(a))); if (dot(d, toC) > -0.15) pts.push(cam.P(add(add(c0, mul(d, nr)), mul(K.up, (C.kind === 'hoodie' ? 7 * max(0, -sin(a)) ** 1.5 : 0) - 3.5 * max(0, sin(a)) ** 1.5))).slice(0, 2)); else if (pts.length) pts.push(null); }   // a hoodie's hood bunches up behind the neck
    const segs = []; let cur = []; for (const q of pts) { if (q) cur.push(q); else if (cur.length) { segs.push(cur); cur = []; } } if (cur.length) segs.push(cur);
    if (segs.length > 1 && dot(add(K.sideS, [0, 0, 0]), toC) > -2) { const a0 = segs[0], b0 = segs[segs.length - 1]; if (hypot(a0[0][0] - b0[b0.length - 1][0], a0[0][1] - b0[b0.length - 1][1]) < 6 * s1) { segs[0] = b0.concat(a0); segs.pop(); } }
    for (const sg of segs) { if (sg.length < 2) continue; const P = new Path2D(); P.moveTo(...sg[0]); for (const q of sg.slice(1)) P.lineTo(...q);
      g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = (C.kind === 'hoodie' ? 7 : 5.2) * s1; g.strokeStyle = shade(top, -0.4); g.stroke(P); g.lineWidth = (C.kind === 'hoodie' ? 5.2 : 3.4) * s1; g.strokeStyle = shade(top, -0.12); g.stroke(P); } }
  return T;
}
function drawCoatSkirt(g, cam, K, C) {   // a doctor's coat below the hips: a short cone over the upper thighs (drawn before the torso, after the legs)
  const pts = []; for (const [dv, k] of [[0, 1.0], [-30, 1.18], [-38, 1.2]]) for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI, F = ringFrame(K, 0), [w, d] = torsoRadii(K, 0);
    pts.push(cam.P(add(add(add(F.c, mul(K.up, dv)), mul(F.side, cos(a) * w * k * 1.12)), mul(F.fwd, sin(a) * d * k)))); }
  const P = blobPath(pts); g.fillStyle = shade(C.top, -0.04); g.fill(P); g.lineWidth = 1.4 * cam.ppu(K.H); g.strokeStyle = shade(C.top, -0.42); g.stroke(P);
}

// ---------- the head: front .. 3/4 (real.js drawReal), profile, 3/4 back, back (new here), all in the same style ----------
export const HEADV = { q3: 50, prof: 118, back: 152, hyst: 5 };
export function headView(cam, K, st) {   // the camera direction in the HEAD's own frame: yaw (around the head's up axis) picks the view, pitch moves the eyes
  const tc = nrm(sub(cam.pos, K.Hd)), f = K.head.f, u = K.head.u, hr = nrm(cross(f, u)), cx = dot(tc, hr), cy = dot(tc, u), cz = dot(tc, f), phi = (atan2(abs(cx), cz) * 180) / PI;
  const fs = [dot(f, cam.rt), -dot(f, cam.up)], uS = [dot(u, cam.rt), -dot(u, cam.up)], roll = atan2(uS[0], -uS[1]);
  const right = abs(cx) > 0.02 ? cx > 0 : fs[0] > 0;   // the camera on his right side (cx > 0) = we see his right cheek = drawn facing +x (unmirrored)
  const lim = [HEADV.q3, HEADV.prof, HEADV.back], prev = st.view ?? -1; let v = phi < lim[0] ? 0 : phi < lim[1] ? 1 : phi < lim[2] ? 2 : 3;
  if (prev >= 0 && v !== prev && abs(phi - lim[min(v, prev)]) < HEADV.hyst) v = prev; st.view = v;
  return { phi, roll, right, view: v, pitch: cy, lookUp: clamp(-cy * 1.4, -1, 1) };
}
HEADV.hyst = 3;
function drawHeadView(g, v, hv, C, P, t, o) {
  if (v === 0) { const y = clamp(hv.phi / 42, 0, 1) * (hv.right ? 1 : -1); drawReal(g, { Hd: [0, 0] }, P, C, t, { yaw: y, seed: o.seed || 1 }); return; }
  g.rotate(hv.roll); g.scale(C.hk || 0.86, C.hk || 0.86); if (!hv.right) g.scale(-1, 1);
  if (v === 1) headProfile(g, C, P, t, o); else headBack(g, C, v === 2 ? 1 : 0);
}
const LAYERS = [];
const headLayer = (i, n) => { let c = LAYERS[i]; if (!c || c.width < n) { c = LAYERS[i] = document.createElement('canvas'); c.width = c.height = Math.max(n, 256); } return c; };
function drawHead(g, cam, K, C, t, st, o) {
  const hv = headView(cam, K, st), p = cam.P(K.Hd), s = cam.ppu(K.Hd);
  // K7c: exactly ONE solid head per frame (the K7b crossfade showed two faces): the drawing swaps at the border (small hysteresis) and the new view comes in
  // with a 2-frame turn squash (narrow -> full width), like a quick head turn in 2D animation
  if (st.lastT == null || abs(t - st.lastT) > 0.1 || st.vCur == null) { st.vCur = hv.view; st.swapAt = -99; } else if (hv.view !== st.vCur) { st.vCur = hv.view; st.swapAt = t; }
  st.lastT = t; const k = Math.round((t - st.swapAt) * 30), sq = k === 0 ? 0.9 : k === 1 ? 0.96 : 1;
  st.hv = hv; st.headPx = 31 * s; st.headMix = st.vCur + ':' + sq;
  const P = { lean: hv.roll, head: 0, ex: o.ex || 'neutral', mouth: o.mouth || 0, lookCam: 0, lookUp: hv.lookUp * 0.8, browUp: o.browUp || 0 };
  if (HEADV.frontOnly) { drawHeadFront(g, cam, K, C, t, st, o, hv, p, s); return; }
  g.save(); g.translate(p[0], p[1]); g.scale(s * sq, s); drawHeadView(g, st.vCur, hv, C, P, t, o); g.restore();
}
// K7d (HEADV.frontOnly): story-animation rule: heads are only ever drawn front .. 3/4 (staging + cuts cover other sides, no profile/back swaps).
// The face side keeps its sign until the turn is clearly past front (no mirror pop); the far ear slides behind the skull; the EYES look at o.gaze
// (a world point: screen direction -> the head's own drawn frame), blinks / brows / expression come from the acting layer (o.blink, o.browUp, o.ex).
function drawHeadFront(g, cam, K, C, t, st, o, hv, p, s) {
  const y0 = clamp(hv.phi / 42, 0, 1); let sg = hv.right ? 1 : -1; if (st.sg != null && sg !== st.sg && y0 < 0.15) sg = st.sg; st.sg = sg; st.hv = hv; st.headMix = 'F' + sg;
  // a 2D animator never rolls a looking-down head sideways: the drawn roll stays within ~8 deg of the BODY's screen up (the look down goes to the eyes)
  const uS = [dot(K.up, cam.rt), -dot(K.up, cam.up)], b0 = atan2(uS[0], -uS[1]), br = abs(b0) < 1.1 ? 0 : b0;
  let dr = hv.roll - br; while (dr > PI) dr -= 2 * PI; while (dr < -PI) dr += 2 * PI; hv = { ...hv, roll: br + clamp(dr, -0.1, 0.1) };
  let ex = null, ey = null;
  if (o.gaze) { const e = nrm(sub(o.gaze, K.Hd)), dx = dot(e, cam.rt), dy = -dot(e, cam.up), c = cos(hv.roll), sn = sin(hv.roll);
    let lx = dx * c + dy * sn, ly = -dx * sn + dy * c; if (sg < 0) lx = -lx; ex = clamp(lx * 3.6, -3.2, 3.2); ey = clamp(ly * 3.2, -2.6, 2.6); }
  const P = { lean: hv.roll, head: 0, ex: o.ex || 'neutral', mouth: o.mouth || 0, lookCam: 0, browUp: o.browUp || 0, eyeX: ex, eyeY: ey, blink: o.blink };
  g.save(); g.translate(p[0], p[1]); g.scale(s, s); drawReal(g, { Hd: [0, 0] }, P, C, t, { yaw: y0 * sg, seed: o.seed || 1, earSlide: true }); g.restore();
}
const fillP = (g, pts, col) => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const q = pts[i]; if (q.length === 4) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.lineTo(q[0], q[1]); } g.closePath(); g.fillStyle = col; g.fill(); };
// PROFILE (faces +x): skull + face line (brow, nose, lips, chin), one eye, the ear in the middle, hair by style
function headProfile(g, C, P, t, o) {
  const sk = C.skin, dk = shade(sk, -0.3), hc = C.hairCol, st = C.hair;
  if (st === 'long' || st === 'bob') fillP(g, [[-6, -28], [-34, -18, -32, st === 'long' ? 30 : 20], [-10, st === 'long' ? 32 : 22], [-12, 0, -6, -28]], shade(hc, -0.12));
  if (st === 'ponytail') fillP(g, [[-24, -18], [-40, -10, -38, 12], [-34, 24, -30, 26], [-32, 6, -22, -8]], shade(hc, -0.1));
  if (st === 'afro') { g.beginPath(); g.ellipse(-4, -8, 33, 28, 0, 0, 2 * PI); g.fillStyle = shade(hc, -0.12); g.fill(); }
  const skull = () => { g.beginPath(); g.moveTo(-2, -31); g.quadraticCurveTo(20, -31, 24, -14); g.quadraticCurveTo(25, -6, 24.5, -3); g.quadraticCurveTo(31, 3, 31.5, 6.5); g.quadraticCurveTo(29, 9, 25, 10);
    g.quadraticCurveTo(26.5, 13, 25.5, 15.5); g.quadraticCurveTo(26, 18, 24, 21); g.quadraticCurveTo(21, 28, 12, 28.5); g.quadraticCurveTo(2, 29, -6, 22); g.quadraticCurveTo(-26, 16, -27, -4); g.quadraticCurveTo(-27, -30, -2, -31); g.closePath(); };
  skull(); g.fillStyle = sk; g.fill(); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke();
  g.save(); skull(); g.clip(); g.beginPath(); g.ellipse(-22, 4, 10, 30, 0, 0, 2 * PI); g.fillStyle = 'rgba(60,20,10,0.10)'; g.fill(); if (C.beard === 'stubble' || C.beard === 'full') { g.globalAlpha = C.beard === 'stubble' ? 0.3 : 1; fillP(g, [[-6, 10], [6, 14], [24, 17], [24, 21], [12, 29], [-6, 23]], C.beardCol || hc); g.globalAlpha = 1; } g.restore();
  // nostril + mouth
  g.beginPath(); g.moveTo(25, 6.5); g.quadraticCurveTo(26.5, 8.5, 25.5, 9.5); g.lineWidth = 1; g.strokeStyle = dk; g.stroke();
  const mo = P.mouth || 0; if (mo > 0.12) { g.beginPath(); g.ellipse(22.5, 14.8, 2.6, 1 + 3.2 * mo, 0, 0, 2 * PI); g.fillStyle = '#4A1418'; g.fill(); }
  else { g.beginPath(); g.moveTo(25.2, 14.2); g.lineTo(20, 14.6); g.lineWidth = 1.6; g.strokeStyle = shade(sk, -0.42); g.lineCap = 'round'; g.stroke(); }
  // the eye (seen from the side: a narrow almond, iris toward the front)
  const ex = { neutral: 1, tired: 0.5, sad: 0.72, pain: 0.35, worried: 1.05, calm: 0.9, focus: 0.75 }[P.ex] ?? 1, op = ex * blink(t, o.seed || 1), ey = -1.5, exx = 16.5;
  if (op < 0.14) { g.beginPath(); g.moveTo(exx - 3.5, ey); g.quadraticCurveTo(exx, ey + 2, exx + 3.5, ey); g.lineWidth = 1.6; g.strokeStyle = '#24160F'; g.stroke(); }
  else { const ry = 5.3 * min(op, 1.2); g.save(); g.beginPath(); g.moveTo(exx - 3.2, ey); g.quadraticCurveTo(exx + 1, ey - ry * 1.1, exx + 4.5, ey - 0.5); g.quadraticCurveTo(exx + 1, ey + ry * 1.0, exx - 3.2, ey); g.closePath(); g.fillStyle = '#FFFFFF'; g.fill(); g.clip();
    g.beginPath(); g.arc(exx + 2.2, ey - 1.9 * (P.lookUp || 0), 3.4, 0, 2 * PI); g.fillStyle = C.eye || '#6B4226'; g.fill(); g.beginPath(); g.arc(exx + 2.8, ey - 1.9 * (P.lookUp || 0), 1.7, 0, 2 * PI); g.fillStyle = '#0E0908'; g.fill();
    if (op < 0.95) { g.fillStyle = shade(sk, -0.05); g.fillRect(exx - 5, ey - ry - 1, 11, ry * 2 * (1 - op) + 0.5); }
    g.restore(); g.beginPath(); g.moveTo(exx - 3.4, ey - 0.2); g.quadraticCurveTo(exx + 1, ey - ry * 1.1 + 2 * ry * (1 - min(op, 1)), exx + 4.7, ey - 0.6); g.lineWidth = C.lash ? 2.1 : 1.6; g.strokeStyle = '#24160F'; g.stroke(); }
  // brow
  g.beginPath(); g.moveTo(exx - 5, -9.5 - 3 * (ex - 1)); g.quadraticCurveTo(exx, -12 - 3 * (ex - 1), exx + 6, -10 - 3 * (ex - 1)); g.lineWidth = C.lash ? 2.4 : 3.2; g.strokeStyle = C.brow || hc; g.lineCap = 'round'; g.stroke();
  if (C.glasses) { g.lineWidth = 1.3; g.strokeStyle = C.glasses; g.beginPath(); g.ellipse(exx + 1.5, ey + 0.3, 5, 6.6, 0, 0, 2 * PI); g.stroke(); g.beginPath(); g.moveTo(exx - 3.5, ey - 1); g.lineTo(-4, -1); g.stroke(); }
  // hair (front cap from the hairline over the top and the back)
  if (st === 'bald') { fillP(g, [[-26, 10], [-28, -4, -22, -12], [-12, -8], [-16, 2, -12, 10]], hc); g.beginPath(); g.ellipse(-6, 3, 4.6, 7, 0.1, 0, 2 * PI); g.fillStyle = sk; g.fill(); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); return; }
  const thick = st === 'afro' ? 6 : st === 'curly' ? 3 : 0, a = (pts) => fillP(g, pts, hc);
  if (st === 'long' || st === 'bob') a([[18, -22], [16, -34, -4, -34], [-30, -30, -30, 0], [-26, st === 'long' ? 30 : 20], [-10, st === 'long' ? 30 : 20], [-12, 2, -6, -14], [6, -18, 18, -22]]);
  else if (st === 'buzz' || st === 'fade') { g.globalAlpha = st === 'buzz' ? 0.65 : 0.5; a([[19, -22], [14, -33, -4, -32], [-28, -28, -27, -2], [-22, 10], [-12, 8], [-10, -4, -4, -12], [8, -18, 19, -22]]); g.globalAlpha = 1; if (st === 'fade') a([[17, -24], [12, -34, -6, -33], [-20, -30, -22, -20], [-4, -24, 17, -24]]); }
  else { a([[20 + thick * 0.3, -21], [16, -35 - thick, -4, -34 - thick], [-30 - thick, -30 - thick, -29 - thick, 0], [-24, 13], [-15, 11], [-12, 4], [-12, -6], [-6, -10], [-1, -12], [0, -5], [3, -4], [4, -13], [11, -18], [20 + thick * 0.3, -21]]);
    if (st === 'curly' || st === 'afro') for (let i = 0; i < 6; i++) { const an = PI * (1.0 + i * 0.13); g.beginPath(); g.arc(cos(an) * (27 + thick) - 3, sin(an) * (25 + thick) - 6, 4.5 + thick * 0.4, 0, 2 * PI); g.fillStyle = hc; g.fill(); }
    if (st === 'quiff') { g.beginPath(); g.ellipse(10, -32, 13, 5.5, -0.2, 0, 2 * PI); g.fillStyle = hc; g.fill(); } }
  if (st === 'bun') { g.beginPath(); g.arc(-22, -24, 8, 0, 2 * PI); g.fillStyle = hc; g.fill(); }
  if (st === 'puffs') { g.beginPath(); g.arc(-8, -32, 8, 0, 2 * PI); g.fillStyle = hc; g.fill(); }
  const hi = shade(hc, 0.22); g.beginPath(); g.moveTo(10, -30); g.quadraticCurveTo(-6, -34, -18, -26); g.lineWidth = 1.2; g.strokeStyle = hi; g.stroke();
  if (!(st === 'long' || st === 'bob')) { g.beginPath(); g.ellipse(-6, 3, 4.6, 7, 0.1, 0, 2 * PI); g.fillStyle = sk; g.fill(); g.lineWidth = 1; g.strokeStyle = dk; g.stroke(); g.beginPath(); g.arc(-6, 3, 2.4, -1.2, 1.4); g.stroke(); }
}
// BACK (q = 0) and 3/4 BACK (q = 1: turned toward +x; the cheek, jaw and ear on that side show). Hair never covers the ears or the nape:
// the back of a head must still read as a PERSON with skin (creator: no "black-head people"), not a dark ball.
// K7b (creator: the 3/4 back head was a blob): a clear skull shape with the jaw + cheek on the face side, the hair as a cap with a real hairline (sideburn in
// front of the ear, up and over the ear, down behind it to the nape), hair texture, a sheen, the ear in skin; the neck (drawNeck) shows under it.
function headBack(g, C, q) {
  const sk = C.skin, dk = shade(sk, -0.32), hc = C.hairCol, st = C.hair, hi = shade(hc, 0.32), curly = st === 'curly' || st === 'afro';
  const skull = () => { g.beginPath(); if (q) { g.moveTo(-27, -4); g.quadraticCurveTo(-27, -31, -1, -31); g.quadraticCurveTo(22, -31, 25, -12); g.quadraticCurveTo(27.5, 2, 24.5, 13); g.quadraticCurveTo(21, 23, 13, 26.5); g.quadraticCurveTo(5, 29, -3, 26.5); g.quadraticCurveTo(-20, 23, -25.5, 10); g.closePath(); }
    else g.ellipse(0, -2, 27, 30, 0, 0, 2 * PI); };
  skull(); g.fillStyle = sk; g.fill(); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke();
  g.save(); skull(); g.clip(); g.beginPath(); if (q) g.ellipse(6, 28, 16, 5, -0.12, 0, 2 * PI); else g.ellipse(0, 28, 20, 5, 0, 0, 2 * PI); g.fillStyle = 'rgba(40,15,5,0.1)'; g.fill();   // shade under the jaw / skull
  if (q) { g.beginPath(); g.ellipse(22, 4, 5, 16, 0.1, 0, 2 * PI); g.fillStyle = 'rgba(255,240,225,0.10)'; g.fill(); } g.restore();   // the lit cheek edge
  if (st === 'bald') { fillP(g, [[-27, 2], [-20, 13, 0, 14], [20, 13, 27, 2], [24, 9, 0, 17], [-24, 9, -27, 2]], hc); }
  else {
    const top = st === 'afro' ? -37 : -33.5, lowY = st === 'long' ? 34 : st === 'bob' ? 22 : 13.5, side = st === 'afro' ? -31 : -28.5;
    const pts = q ? [[side, 2], [side - 1.5, top + 1, -2, top], [20, top + 1, 23.5, -15], [19.5, -11], [16.5, -3], [15.5, 3], [15.5, -6, 10.5, -7], [5, -6.5, 4, 2], [3, lowY - 2, -4, lowY], [-19, lowY + 0.5, side, 2]]
      : [[side, 2], [side - 1, top, 0, top], [-side + 1, top, -side, 2], [27, 8], [20, lowY - 1, 8, lowY], [0, lowY + 1.6, -8, lowY], [-20, lowY - 1, -27, 8]];
    g.save(); if (st === 'buzz') g.globalAlpha = 0.72; if (st === 'fade') g.globalAlpha = 0.62; fillP(g, pts, hc);
    // texture: curls along the crown + small curls on the nape line (curly / afro); combed strands otherwise
    g.save(); g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p); g.closePath(); g.clip();
    if (curly) for (const [x, yy] of [[-14, -20], [2, -24], [-20, -4], [-6, -8], [8, -12], [-12, 6]]) { g.beginPath(); g.arc(x, yy, 3.2, PI * 1.1, PI * 1.75); g.lineWidth = 1; g.strokeStyle = shade(hc, 0.22); g.stroke(); }
    else for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 6, top + 3); g.quadraticCurveTo(i * 7.5, -8, i * 6.5, lowY - 3); g.lineWidth = 0.9; g.strokeStyle = shade(hc, 0.18); g.stroke(); }
    g.restore();
    if (curly) { const r0 = st === 'afro' ? 6.5 : 4.4; for (let i = 0; i < 9; i++) { const an = PI * (1.0 + i * 0.125), x = cos(an) * (-side - 1), y = sin(an) * (-side - 3) - 4; if (q && x > 17) continue; g.beginPath(); g.arc(x, y, r0, 0, 2 * PI); g.fillStyle = hc; g.fill(); g.beginPath(); g.arc(x - 1, y - 1.2, r0 * 0.55, PI * 1.1, PI * 1.7); g.lineWidth = 1; g.strokeStyle = hi; g.stroke(); }
      for (let x = q ? -22 : -18; x <= (q ? 2 : 18); x += 5) { g.beginPath(); g.arc(x, lowY - 1 + (q ? 0 : 1.2 - abs(x) * 0.06), 2.4, 0, 2 * PI); g.fillStyle = hc; g.fill(); } }
    g.restore();
  }
  if (st === 'ponytail') fillP(g, [[-5, -2], [-8, 22, -2, 30], [6, 22, 5, -2]], hc);
  if (st === 'bun') { g.beginPath(); g.arc(0, -24, 8.5, 0, 2 * PI); g.fillStyle = hc; g.fill(); }
  g.beginPath(); g.moveTo(-15, -26); g.quadraticCurveTo(-2, -33, 13, -27); g.lineWidth = 1.6; g.strokeStyle = hi; g.stroke();   // the sheen
  // the ears (skin, over the hair edge): both in a back view; the near one in a 3/4 back, set between the sideburn and the hair behind it
  for (const x of q ? [10.5] : [-26.5, 26.5]) { g.beginPath(); g.ellipse(x, 3, 4.6, 7.2, 0, 0, 2 * PI); g.fillStyle = sk; g.fill(); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke(); g.beginPath(); g.arc(x + (x < 0 ? 1 : -1), 3, 2.4, x < 0 ? -1.4 : 1.7, x < 0 ? 1.4 : 4.5); g.lineWidth = 1; g.stroke(); }
  if (C.glasses && q) { g.lineWidth = 1.3; g.strokeStyle = C.glasses; g.beginPath(); g.moveTo(26, -1); g.lineTo(14, -1); g.stroke(); }
}
function blink(t, seed) { const per = 3.1 + (seed % 5) * 0.37, ph = ((t + seed * 0.71) % per) / per; return ph > 0.965 ? 0.05 : 1; }
