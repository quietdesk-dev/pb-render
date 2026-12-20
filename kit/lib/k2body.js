// kit/lib/k2body.js (K2 12-19, the creator: "the videos are okay, the only problem is the people"): the REAL-LOOK BODY draw.
// Imported by real.js, so every real-look person gets it with no spec edit (the old black-head look never uses it).
//  - ARMS: tapered limbs (shoulder > elbow > wrist), a sleeve with a cuff (long sleeves) or a sleeve edge + skin arm (short sleeves), a soft under-shade,
//    a skin wrist that joins the hand: no stick arms, no hand floating off the sleeve.
//  - JOINT LIMITS: the drawn elbow comes from armE (people.js), which clamps it (natural fold only, wrist near straight, no stub upper arm).
//  - LAYERING per frame: the far arm (B) draws IN FRONT of the torso when its hand is in front of the chest / belly or reaching forward past the body
//    (the forearm + hand over the torso, the upper arm behind); a hand is hidden only when the pose says so (P.k2 = { B: 'hide' | 'back' | 'front', F: ... }).
//  - HANDS: palm + four fingers + thumb in six shapes (open, palm, spread/wave, point, fist, grip around a held prop), readable at phone size.
// Every frame it leaves P._arm = { F, B } (drawn geometry + flags) for the engine's ARM CHECK (film.js -> filmc.mjs).
// Kill switches: K2.on = false (people.js) for everyone, or `k2: false` on one person spec = the K1 draw.
import { LOOK, HELD, LEN, armS, armE, propK, wrap, bodyK } from '../wide/people.js';
import { clamp, lerp, shade as shadeHex } from '../engine.js';
const shade = (c, k) => { if (c[0] === '#') return shadeHex(c, k); const m = c.match(/\d+(\.\d+)?/g).map(Number), f = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(m[0])},${f(m[1])},${f(m[2])})`; };   // engine shade() only reads hex
const { sin, cos, PI, hypot, atan2, abs, max, min } = Math;
const V = (a, l = 1) => [sin(a) * l, cos(a) * l];
const dirTo = (p, q) => atan2(q[0] - p[0], q[1] - p[1]);
const dist = (p, q) => hypot(q[0] - p[0], q[1] - p[1]);
const ss = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const HR = 6.5, WMAX = 0.6;
const has = (s, sd) => !!s && String(s).includes(sd);

// ---------- the plan: drawn joints + the layer of each arm ----------
export function armPlan(J, P, C) {
  const wd = C.wide || 1, sl = C.slim || 1, bx = 12 * wd * sl, fx = 11 * wd * sl, c = cos(P.lean), s = sin(P.lean), H = J.H, K = P.k2 || {};
  const tf = (q) => { const dx = q[0] - H[0], dy = q[1] - H[1]; return [dx * c + dy * s, -dx * s + dy * c]; };   // world -> torso frame (hip 0, up = -y, front = +x)
  const out = {};
  for (const sd of ['F', 'B']) {
    const S = armS(J, P, C, sd), W = J['W' + sd], hold = P.hold && P.hold[sd]; let E = armE(J, P, C, sd);
    if (has(K.straight, sd)) { const k = 0.65 * bodyK(J['C' + sd], J, P, C), St = lerpP(S, W, LEN.ua / (LEN.ua + LEN.fa)); E = lerpP(E, St, k); }   // a hanging, loaded arm (a bag) hangs nearly straight
    const fd = dirTo(E, W); let hd = J['h' + sd], Cc = J['C' + sd];
    const dev = wrap(hd - fd), lim = hold ? 0.8 : WMAX; if (abs(dev) > lim) { hd = fd + Math.sign(dev) * lim; if (!hold) Cc = [W[0] + sin(hd) * HR, W[1] + cos(hd) * HR]; }   // the wrist stays near straight (a held prop keeps its place + angle; only the palm turns)
    const [hx, hy] = tf(Cc), flag = K[sd] || 'auto';
    let w = sd === 'F' ? 1 : max(ss((hx - 0.25 * fx) / 6) * ss((-4 - hy) / 6), ss((hx - fx - 6) / 6));   // far hand in front of the chest / belly, or reaching past the body
    if (flag === 'front') w = 1; else if (flag === 'back' || flag === 'hide') w = 0;
    const inBody = hx > -bx + 3 && hx < fx - 1 && hy > -72 && hy < 1;   // the hand centre inside the torso outline
    const hidden = (w < 0.5 && inBody && sd === 'B') || (sd === 'F' && (flag === 'back' || flag === 'hide') && inBody);
    out[sd] = { sd, S, E, W, Cc, hd, w, flag, hidden, hideOK: flag === 'hide' || has(K.hideOK, sd),
      flex: wrap(dirTo(E, W) - dirTo(S, E)), uRel: wrap(dirTo(S, E) + P.lean), dev: wrap(hd - fd),
      body: bodyK(J['C' + sd], J, P, C), straightOK: has(K.straight, sd), backOK: has(K.backOK, sd), reach: dist(S, W) / (LEN.ua + LEN.fa), q: 0.75 + 0.25 * wd };
  }
  return out;
}

// ---------- limb drawing (tapered capsules, same winding so a union clip works) ----------
function cap(g, A, B, ra, rb) {   // a tapered capsule A(ra) -> B(rb) as one path (two arcs + tangents)
  const d = dist(A, B) || 1e-3, ang = atan2(B[1] - A[1], B[0] - A[0]), k = clamp((ra - rb) / d, -0.99, 0.99), al = Math.acos(k);
  g.moveTo(A[0] + cos(ang + al) * ra, A[1] + sin(ang + al) * ra);
  g.arc(A[0], A[1], ra, ang + al, ang - al + 2 * PI, false);
  g.arc(B[0], B[1], rb, ang - al, ang + al, false);
  g.closePath();
}
const lerpP = (A, B, u) => [lerp(A[0], B[0], u), lerp(A[1], B[1], u)];
function limb(g, segs, col, dark) {   // segs: [[A, B, ra, rb], ...] one colour: a base fill, an under-shade, a thin outline
  const path = () => { g.beginPath(); for (const [A, B, ra, rb] of segs) cap(g, A, B, ra, rb); };
  for (const sg of segs) { g.beginPath(); cap(g, ...sg); g.lineWidth = 1.5; g.strokeStyle = shade(col, dark ? -0.42 : -0.34); g.stroke(); }   // outline first: the fills cover the inner seams (no ball joints)
  path(); g.fillStyle = shade(col, -0.16); g.fill();
  g.save(); path(); g.clip(); g.translate(-1.1, -1.6); path(); g.fillStyle = col; g.fill(); g.restore();
}
function drawArm(g, L, C, P, dark, part) {
  const q = L.q, S = L.S, E = L.E, W = L.W, sk = shade(C.skin || '#D9A178', dark ? -0.15 : 0), sleeve = dark ? shade(C.sleeve || C.top, -0.2) : (C.sleeve || C.top);
  const rS = 5.75 * q, rE = 4.8 * q, rW = 3.7 * q, fore = part === 'fore';
  (P._skinLog = P._skinLog || []).push(sk);   // K4 check: the skin actually drawn
  const pb = [L.Cc[0] - sin(L.hd) * 4.2, L.Cc[1] - cos(L.hd) * 4.2];   // palm base (the hand starts here)
  if (C.sleeveShort) {
    const M = lerpP(S, E, 0.55);
    if (!fore) limb(g, [[S, E, 4.6 * q, 4.1 * q]], sk, dark);
    limb(g, [[E, W, 4.1 * q, 3.1 * q], [W, pb, 3.1 * q, 3.2 * q]], sk, dark);
    if (!fore) limb(g, [[S, M, rS * 1.02, rS * 0.98]], sleeve, dark);
  } else {
    limb(g, [[W, pb, 3.0 * q, 3.25 * q]], sk, dark);   // the skin wrist under the cuff
    limb(g, fore ? [[E, W, rE, rW]] : [[S, E, rS, rE], [E, W, rE, rW]], sleeve, dark);
    const u = [W[0] - E[0], W[1] - E[1]], n = hypot(u[0], u[1]) || 1, cA = [W[0] - u[0] / n * 2.6, W[1] - u[1] / n * 2.6];
    g.beginPath(); cap(g, cA, W, rW * 1.06, rW * 1.06); g.fillStyle = shade(sleeve, -0.22); g.fill();   // the cuff
  }
  if (L.flex > 0.7 && !fore) { const a = dirTo(S, E) + 1.0, p = [E[0] + sin(a) * rE * 0.5, E[1] + cos(a) * rE * 0.5]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(E[0] + sin(a) * rE * 0.05, E[1] + cos(a) * rE * 0.05); g.lineWidth = 0.6; g.strokeStyle = shade(C.sleeveShort ? sk : sleeve, -0.3); g.stroke(); }   // elbow crease
  drawHandK2(g, L, C, P, dark);
}

// ---------- hands ----------
function finger(g, A, ang, len, wid, col, ol) { const B = [A[0] + sin(ang) * len, A[1] + cos(ang) * len]; g.beginPath(); cap(g, A, B, wid * 0.52, wid * 0.46); g.fillStyle = col; g.fill(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); }
let FW = 0.85;   // K2b 12-20 (boss: hands read as mittens at phone size): finger outlines thick enough to separate the fingers on a phone
export function drawHandK2(g, L, C, P, dark) {
  const sd = L.sd, Cc = L.Cc, h = L.hd, kind = P['h' + sd] || 'open', hold = P.hold && P.hold[sd], col = shade(C.skin || '#D9A178', dark ? -0.15 : 0), ol = shade(C.skin || '#D9A178', dark ? -0.45 : -0.36);
  const HK = (C.handK || 1.05) * 1.19, ax = V(h), pv = [ax[1], -ax[0]], at = (u, v) => [Cc[0] + (ax[0] * u + pv[0] * v), Cc[1] + (ax[1] * u + pv[1] * v)];
  const fa = (d) => h + d, thumbDir = (d) => h + d;   // + v = the thumb side (forward on a hanging hand); a bigger angle turns toward + v
  g.save(); g.translate(Cc[0], Cc[1]); g.scale(HK, HK); g.translate(-Cc[0], -Cc[1]); g.lineJoin = 'round';
  const palm = (u0 = -4.6, u1 = 1.6, v0 = -3.5, v1 = 3.4) => { const p = [at(u0, v0 + 0.6), at(u0, v1 - 0.6), at(u1, v1), at(u1, v0)]; g.beginPath(); g.moveTo(...p[0]); for (const x of p.slice(1)) g.lineTo(...x); g.closePath(); g.lineWidth = 2.2; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.fill(); g.beginPath(); g.moveTo(...p[0]); for (const x of p.slice(1)) g.lineTo(...x); g.closePath(); };
  const fingers = (spread, lens, curl = 0) => { const vs = [2.45, 0.82, -0.82, -2.45]; for (let i = 0; i < 4; i++) finger(g, at(1.0, vs[i] * (1 + 0.15 * abs(spread))), fa(spread * (1.5 - i) / 1.5), lens[i] * (1 - 0.42 * curl), 1.78, col, ol); };
  const thumb = (d, len = 4.5, u = -2.4) => { const w0 = FW; FW = 1.1; finger(g, at(u, 3.1), thumbDir(d), len * 1.12, 2.5, col, ol); FW = w0; };   // K2b: a bigger thumb with a strong outline (it is what makes a hand read as a hand)
  const folded = (u0 = 0.4, u1 = 3.4) => { const vs = [2.45, 0.82, -0.82, -2.45]; for (const v of vs) { g.beginPath(); cap(g, at(u0, v), at(u1, v), 0.95, 0.95); g.fillStyle = col; g.fill(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); } };
  if (hold) {   // the wrap: palm behind the prop, the prop, then fingers + thumb in front
    const H = HELD[hold.name] || {}, sm = !!H.small, PKc = propK(P._a || {});
    if (sm) palm(-3.8, 1.0, -2.8, 2.7); else palm(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke();
    if (H.draw) { g.save(); g.translate(Cc[0], Cc[1]); g.rotate(-hold.a); g.scale(PKc / HK, PKc / HK); H.draw(g, hold.o || {}); g.restore(); }
    if (H.band) { const bw = sm ? 3 : 5, bd = H.band * PKc / HK * (sm ? 0.8 : 1); g.save(); g.translate(Cc[0], Cc[1]); g.rotate(-hold.a); for (let i = 0; i < 4; i++) { const x0 = -bd / 2 - 1.2 + i * (bd + 2.4) / 4; g.beginPath(); g.roundRect(x0, -bw / 2, (bd + 2.4) / 4 - 0.2, bw, 1.2); g.fillStyle = col; g.fill(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); } g.restore(); }
    else if (hold.name !== 'ball' && hold.name !== 'basketball' && hold.name !== 'medball') folded(sm ? 0.2 : 0.4, sm ? 2.6 : 3.3);
    thumb(0.25, sm ? 3.4 : 4.0, sm ? -1.6 : -2.0);
  } else if (kind === 'fist' || kind === 'knob' || kind === 'grip') {
    palm(-4.4, 1.2, -3.4, 3.4); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); folded(0.2, 3.4); thumb(-0.55, 4.0, -2.2);
  } else if (kind === 'point') {
    palm(-4.4, 1.2, -3.4, 3.4); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); { const vs = [0.82, -0.82, -2.45]; for (const v of vs) { g.beginPath(); cap(g, at(0.2, v), at(3.0, v), 0.92, 0.92); g.fillStyle = col; g.fill(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); } }
    finger(g, at(0.6, 2.35), fa(0), 7.2, 1.85, col, ol); thumb(-0.15, 3.8, -1.8);
  } else if (kind === 'wave' || kind === 'spread') {
    palm(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); fingers(0.34, [5.7, 6.3, 5.9, 4.8]); thumb(0.95, 4.8);
  } else if (kind === 'palm') {
    palm(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); fingers(0.05, [5.5, 6.1, 5.7, 4.6]); thumb(0.4, 4.6);
  } else {   // open / relaxed: fingers together, a light curl
    palm(); g.lineWidth = FW; g.strokeStyle = ol; g.stroke(); fingers(0.08, [5.4, 6.0, 5.6, 4.5], 0.22); thumb(0.5, 4.4);
  }
  g.restore();
}

// ---------- the body hook: draw order with per-frame arm layers ----------
LOOK.body = function k2body(g, J, P, C, t, a, cb) {
  P._a = a; const L = armPlan(J, P, C); P._arm = L;
  if (LOOK.neck) LOOK.neck(g, J, P, C, t, a);
  drawArm(g, L.B, C, P, true, 'all');                                     // the far arm behind the body (always: a far forearm in front still shows its upper arm at the back edge, never a pole)
  const Fback = L.F.flag === 'back' || L.F.flag === 'hide'; if (Fback) drawArm(g, L.F, C, P, false, 'all');
  cb.leg('B', true); cb.torso(); cb.leg('F', false);
  if (P.mid) P.mid(g);
  LOOK.head(g, J, P, C, t, a);
  if (L.B.w > 0) { g.save(); g.globalAlpha = L.B.w; drawArm(g, L.B, C, P, true, L.B.w >= 1 && L.B.flag === 'front' && P.k2 && P.k2.Bfull ? 'all' : 'fore'); g.restore(); }   // the far forearm + hand in front
  if (!Fback) drawArm(g, L.F, C, P, false, 'all');
};

// ---------- the ARM CHECK (per person per frame; the engine runs it on every shot): returns [[side, CODE, detail], ...] ----------
export function armCheck(P, a, clipY, s1 = 1) {
  const out = [], L = P._arm; if (!L) return out; const K = P.k2 || {};
  for (const sd of ['F', 'B']) { const q = L[sd];
    if (q.flex < (q.body > 0.5 ? -2.7 : -0.05) || q.flex > 3.0) out.push([sd, 'ELBOW', `drawn elbow ${(q.flex * 57.3).toFixed(0)} deg (${q.flex < 0 ? 'wrong way' : 'folded flat'})`]);   // a hand on the body may bow the elbow out (front view)
    if (q.uRel < -1.15 && q.uRel > -2.3 && !q.backOK) out.push([sd, 'SHOULDER', `upper arm ${(q.uRel * 57.3).toFixed(0)} deg behind the back`]);
    if (abs(q.dev) > 0.95) out.push([sd, 'WRIST', `wrist bent ${(q.dev * 57.3).toFixed(0)} deg`]);
    if (q.hidden && !q.hideOK) out.push([sd, 'HIDDEN', 'hand covered by the body (no pose flag)']);
    if (clipY != null && (a.y ?? 0) + q.Cc[1] * s1 > clipY && !q.hideOK && !String(a.hideBelow || '').includes(sd)) out.push([sd, 'HIDDEN', 'hand cut off below the clip line (no pose flag)']);
    if (q.flex < 0.06 && q.reach > 0.96 && !q.straightOK) out.push([sd, 'STICK', 'arm locked straight (no pose flag)']);
    if (dist(q.W, q.Cc) > HR + 1.5) out.push([sd, 'DETACHED', `hand ${dist(q.W, q.Cc).toFixed(1)} u off the wrist`]);
  }
  return out;
}
