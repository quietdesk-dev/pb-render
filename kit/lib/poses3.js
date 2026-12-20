// kit/lib/poses3.js (K3 12-20): nine more poses for the K2 pose kit + fall { stay: 1 }. ADDITIVE: poses.js calls k3(...) once at its end; no existing pose changes.
//   kneelLift, carryBags, armSling, standOnChair, crutches, handsThroat, patBack, lieBedPhone, docSqueeze (one line each in POSE_LIST, poses.js).
// Same tools as K2 (passed in by poses.js): the joint-limited solver (putAt / armTo / limitArm), rest hands, P.k2 layer flags, sitify (seated: 1).
// Props drawn by a pose (crutches, the sling, the desk chair, the box, the phone) read the DRAWN arm (P._arm, set by k2body.js) or the solved joints.
import { ACTIONS, HELD, LEN, shoulderOf, headOf, holdAt, joints, legTo, W2, SEAT_U, PK, wrap } from '../wide/people.js';
import { addProp } from './acts.js';
import { clamp, lerp } from '../engine.js';
const { sin, cos, PI, max, min, abs, hypot, floor } = Math, A = ACTIONS;
const INK = '#120e18';
const fillPath = (g, pts, col) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = col; g.fill(); };
// ---------- props ----------
// two or three shopping bags on ONE grip (a fan: a paper bag, a white plastic bag, a blue one), 11 in tall like shopBag
const bagBody = (g, dx, rot, col, dk, plastic) => { g.save(); g.translate(dx, 0); g.rotate(rot); g.lineWidth = 1.0; g.strokeStyle = plastic ? dk : '#7A5534'; g.beginPath(); g.moveTo(-2.4, 3); g.quadraticCurveTo(-2.4, -2.2, 0, -2.2); g.quadraticCurveTo(2.4, -2.2, 2.4, 3); g.stroke();
  if (plastic) { g.beginPath(); g.moveTo(-4.4, 3); g.quadraticCurveTo(-6.2, 12, -5, 18); g.lineTo(5, 18); g.quadraticCurveTo(6.2, 12, 4.4, 3); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 0.5; g.strokeStyle = dk; g.stroke(); g.globalAlpha = 0.25; fillPath(g, [[1.5, 5], [4.6, 5], [5.2, 17.5], [2, 17.5]], dk); g.globalAlpha = 1; }
  else { fillPath(g, [[-4.6, 3], [4.6, 3], [5.1, 18], [-5.1, 18]], col); fillPath(g, [[-4.6, 3], [4.6, 3], [4.7, 5], [-4.7, 5]], dk); g.globalAlpha = 0.18; fillPath(g, [[1.8, 5], [4.9, 5], [5.1, 18], [2.1, 18]], '#000'); g.globalAlpha = 1; }
  g.restore(); };
addProp('bags2', 11, 'h', { rot: 0, use: [0, 9], draw(g) { bagBody(g, -2.6, 0.1, '#F2F4F6', '#9AA4B0', 1); bagBody(g, 2.4, -0.06, '#C99A62', '#B3854F', 0); } });
addProp('bags3', 11, 'h', { rot: 0, use: [0, 9], draw(g) { bagBody(g, -3.6, 0.16, '#F2F4F6', '#9AA4B0', 1); bagBody(g, 3.4, -0.12, '#5FA8E8', '#2F6FB0', 1); bagBody(g, 0, 0.02, '#C99A62', '#B3854F', 0); } });
// a crutch from the armpit pad P0 to the rubber tip P1 (u), the hand grip at k along it (aluminium + grey grip + pad, like boards278 crutchLine)
function crutch(g, P0, P1, k = 0.42, col = '#B9C2CC') { const L = hypot(P1[0] - P0[0], P1[1] - P0[1]) || 1, ux = (P1[0] - P0[0]) / L, uy = (P1[1] - P0[1]) / L, nx = -uy, ny = ux, w = 3.2; g.save(); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = w + 1.8; g.beginPath(); g.moveTo(...P0); g.lineTo(...P1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(P0[0] - nx * 0.8, P0[1] - ny * 0.8); g.lineTo(P1[0] - nx * 0.8, P1[1] - ny * 0.8); g.stroke();
  const G = [P0[0] + (P1[0] - P0[0]) * k, P0[1] + (P1[1] - P0[1]) * k]; g.strokeStyle = INK; g.lineWidth = 5.4; g.beginPath(); g.moveTo(G[0] - nx * 4, G[1] - ny * 4); g.lineTo(G[0] + nx * 4, G[1] + ny * 4); g.stroke(); g.strokeStyle = '#2E2E36'; g.lineWidth = 3.6; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6.4; g.beginPath(); g.moveTo(P0[0] - nx * 6, P0[1] - ny * 6); g.lineTo(P0[0] + nx * 6, P0[1] + ny * 6); g.stroke(); g.strokeStyle = '#3A3F4A'; g.lineWidth = 4.6; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5.6; g.beginPath(); g.moveTo(P1[0] - ux * 4, P1[1] - uy * 4); g.lineTo(P1[0], P1[1]); g.stroke(); g.strokeStyle = '#2B2B30'; g.lineWidth = 4; g.stroke(); g.restore(); return G; }
// a rolling desk chair, seat top at y = -h, centred at x (u); roll = the base's x shift (the wheels turn)
function deskChair(g, x, h, roll = 0, col = '#3A4256') { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; const sx = x + roll, dk = '#24272F';
  for (const [dx, dy] of [[-21, 0], [-9, 0.5], [9, 0.5], [21, 0]]) { g.strokeStyle = INK; g.lineWidth = 4.6; g.beginPath(); g.moveTo(sx, -13); g.lineTo(sx + dx, -6 + dy); g.stroke(); g.strokeStyle = dk; g.lineWidth = 3.2; g.stroke(); }
  for (const dx of [-21, 21, -9, 9]) { g.beginPath(); g.arc(sx + dx, -3.6, 3.6, 0, 2 * PI); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(sx + dx, -3.6, 2.5, 0, 2 * PI); g.fillStyle = '#4A4E58'; g.fill(); g.beginPath(); g.moveTo(sx + dx, -3.6); g.lineTo(sx + dx + 2.2 * cos(roll * 0.6), -3.6 + 2.2 * sin(roll * 0.6)); g.lineWidth = 0.8; g.strokeStyle = '#8A8E98'; g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 5.4; g.beginPath(); g.moveTo(sx, -13); g.lineTo(sx, -h + 4); g.stroke(); g.strokeStyle = '#8A919C'; g.lineWidth = 3.6; g.stroke();
  g.beginPath(); g.roundRect(sx - 25, -h - 1, 7, -46, 3.5); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(sx - 24, -h - 2, 5, -44, 2.6); g.fillStyle = col; g.fill();
  g.beginPath(); g.roundRect(sx - 23, -h, 46, 7.5, 3.2); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(sx - 22, -h + 0.6, 44, 6, 2.6); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(sx - 20, -h + 1, 40, 1.4);
  g.restore(); }
const box = (g, C, w = 34, h = 26) => { g.save(); g.beginPath(); g.roundRect(C[0] - w / 2 - 0.8, C[1] - h / 2 - 0.8, w + 1.6, h + 1.6, 2); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(C[0] - w / 2, C[1] - h / 2, w, h, 1.5); g.fillStyle = '#D9A566'; g.fill();
  g.fillStyle = '#C48F52'; g.fillRect(C[0] - w / 2, C[1] - h / 2, w, 4); g.fillStyle = '#E9C98E'; g.fillRect(C[0] - 3, C[1] - h / 2, 6, h); g.restore(); };
// the back of a phone (u, centre C, a = turn): dark case, light rim, camera dots
const phoneBack = (g, C, w, h, a = 0) => { g.save(); g.translate(...C); g.rotate(a); g.beginPath(); g.roundRect(-w / 2 - 0.7, -h / 2 - 0.7, w + 1.4, h + 1.4, w * 0.2); g.fillStyle = INK; g.fill(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * 0.18); g.fillStyle = '#2A3040'; g.fill();
  g.lineWidth = 0.6; g.strokeStyle = '#6A7488'; g.stroke(); g.beginPath(); g.roundRect(-w / 2 + w * 0.12, -h / 2 + h * 0.08, w * 0.32, h * 0.22, w * 0.08); g.fillStyle = '#151820'; g.fill(); g.beginPath(); g.arc(-w / 2 + w * 0.28, -h / 2 + h * 0.19, w * 0.07, 0, 2 * PI); g.fillStyle = '#5A6680'; g.fill(); g.restore(); };
export const PHONE_BED = { w: 0.42, h: 0.62, held: 1.42, face: 0.18 };   // in head radii (bed.js draws the held phone with the same numbers, so the drop never pops)

export function k3({ POSES, POSE_LIST, STANDING, restQ, rest, armTo, putAt, limitArm, torsoPt, fin, sitify, at0, ss, bump, straightLegs }) {
  // ---------- fall { stay: 1 }: the lying body ends centred on the spot where the person stood (the K2 fall ends with the head ~120 u behind its start) ----------
  const fall0 = POSES.fall, STAY = 36;   // u: the centre of the lying body (head .. toes) sits 36 u behind the start spot without it (measured 12-20)
  POSES.fall = (t, o) => { const P = fall0(t, o); if (o.stay) { const k = ss(t / 0.85) * (o.stay === true || o.stay === 1 ? 1 : +o.stay); P.rx += STAY * k; } return P; };
  POSE_LIST.fall += ' (o.stay: 1 = the lying body ends centred on the standing spot, no camera slide needed)';
  for (const n of ['carryBags', 'armSling', 'handsThroat', 'patBack']) STANDING.add(n);

  // K3b 12-20 (boss: s280 tipped a STANDING body with o.tilt = a falling board, a doll): tilt > 0.26 rad (15 deg) on a standing, not seated pose flags P.tiltBad;
  //   the engine's ARM CHECK reports it as TILT (FAIL). Bending = the pose bendOver / stuckBent / tieShoe. No change to how any pose looks.
  const TILT_MAX = 0.26; for (const n of [...STANDING, 'walk', 'run']) { const f0 = POSES[n]; if (!f0) continue; POSES[n] = (t, o) => { const P = f0(t, o); if (o.tilt && abs(o.tilt) > TILT_MAX && !o.seated) P.tiltBad = o.tilt; return P; }; }
  // armTo2: like armTo, but the shoulder angle blends along the SHORT arc (armTo's branch cut at -1.6 rad swings an arm that ends pointing back along a bent body over the head)
  const armTo2 = (P, sd, from, to, k, o = {}) => { const sol = (q) => { const Q = { ...P, aF: P.aF.slice(), aB: P.aB.slice() }, [C, h] = typeof q === 'function' ? q(P) : q; putAt(Q, sd, C, h, o); return Q['a' + sd]; };
    const A0 = k < 1 ? sol(from) : null, A1 = k > 0 ? sol(to) : null; if (!A0) { P['a' + sd] = A1; return; } if (!A1) { P['a' + sd] = A0; return; }
    const u = A0[0] + wrap(A1[0] - A0[0]) * k, e = wrap(A0[1] - A0[0]) + (wrap(A1[1] - A1[0]) - wrap(A0[1] - A0[0])) * k; P['a' + sd] = [u, u + e, lerp(A0[2], A1[2], k)]; limitArm(P, sd, o); };
  Object.assign(POSES, {
    // --- kneel on one knee and lift (a partner's legs, or a box with prop: 'box') ---
    kneelLift: (t, o) => { const P = A.stand(t), t0 = at0(o, 0.5), k = ss((t - t0) / 0.8), br = 1.2 * sin(t * 1.6), to = o.to ?? 40;
      P.rx = -6; P.ry = -54 + 0.6 * br - 4 * k; P.lean = lerp(0.42, 0.12, k) + 0.01 * br; P.head = lerp(0.14, -0.02, k); P.ex = o.ex || (k > 0.2 && k < 0.95 ? 'determined' : 'focus'); P.mouth = 0.15 * bump(t, t0, 0.2, 0.4, 0.3);
      P.lB = [0.12, -PI / 2 - 0.16, 0.6]; legTo(P, 'F', [P.rx + 36, 0]);   // the far knee on the floor (shin back, on the toes), the near foot planted ahead
      const G = [P.rx + to + 4 * k, lerp(-20, -96, k)]; P.liftAt = G;   // where the hands hold (actor-local u): the partner's calves / the box bottom
      putAt(P, 'F', [G[0] - 3, G[1]], PI / 2 + 0.15); putAt(P, 'B', [G[0] + 5, G[1] + 2], PI / 2 + 0.2); P.hF = P.hB = 'palm';
      if (o.prop === 'box') { const C = [G[0] + 3, G[1] - 14]; P.mid = (g) => box(g, C); }
      return fin(P, 'kneelLift', o, { B: 'front', straight: 'FB' }); },
    // --- bend at the HIPS (legs planted, knees soft, the torso folds forward, the head goes down, the hands reach the shoes / the floor at o.to) ---
    bendOver: (t, o) => { const P = A.stand(t); straightLegs(P); const J0 = joints(P), fF = J0.AF.slice(), fB = J0.AB.slice(), k = ss((t - at0(o, 0.1)) / 0.7), br = sin(t * 1.4), to = o.to || [34, -10];
      P.rx -= 16 * k; P.ry += 26 * k; P.lean = lerp(P.lean, 1.45 + 0.02 * br, k); P.head -= 0.45 * k; P.ex = o.ex || 'focus'; legTo(P, 'F', fF); legTo(P, 'B', fB);   // hips back, knees bend a little, the feet stay put
      armTo2(P, 'F', restQ('F', t), [[to[0] - 6, to[1] - 2], PI / 2 - 0.2], k); armTo2(P, 'B', restQ('B', t, 1.7), [[to[0] - 3, to[1] - 17], PI / 2 - 0.1], k);
      P.hF = P.hB = k > 0.6 ? 'palm' : 'open'; return fin(P, 'bendOver', o, { B: k > 0.4 ? 'front' : 'auto', backOK: 'FB' }); },
    // --- STUCK bent at about 90 deg (the back locked): one hand on the lower back, the other hangs; o.walk = shuffles forward bent (o.rate, default 0.55) ---
    stuckBent: (t, o) => { const P = o.walk ? A.walk(t, { ...o, rate: o.rate ?? 0.55 }) : A.stand(t); if (!o.walk) straightLegs(P); const J0 = joints(P), fF = J0.AF.slice(), fB = J0.AB.slice(), k = ss((t - at0(o, 0)) / 0.5), sh = 0.6 * sin(t * 13) * k;
      P.rx -= 12 * k; P.ry += 8 * k; P.lean = lerp(P.lean, 1.38 + 0.015 * sh, k); P.head += 0.05 * k; P.ex = o.ex || 'pain'; P.mouth = 0.2; legTo(P, 'F', fF); legTo(P, 'B', fB);
      armTo2(P, 'B', restQ('B', t, 1.7), (Q) => [torsoPt(Q, -15, -24), -PI / 2 + 0.3], k, { backOK: 1 }); P.hB = 'palm';
      armTo2(P, 'F', restQ('F', t), (Q) => { const S = shoulderOf(Q); return [[S[0] + 8, S[1] + 60 + sh], 0.12]; }, k); P.hF = 'open';
      return fin(P, 'stuckBent', o, { backOK: 'B', straight: 'F', side: o.walk ? 'F' : '' }); },
    // --- one knee down, both hands at the shoe of the near foot (tying; P.shoeAt = the laces) ---
    tieShoe: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0)) / 0.5), br = sin(t * 1.6), lp = k * ss((t - at0(o, 0) - 0.5) / 0.3);
      P.rx = -6; P.ry = -52 + 0.5 * br; P.lean = lerp(0.3, 1.05 + 0.02 * br, k); P.head = -0.05 * k; P.ex = o.ex || 'focus';
      P.lB = [0.12, -PI / 2 - 0.16, 0.6]; legTo(P, 'F', [P.rx + 30, 0]); const J = joints(P), L = [J.AF[0] + 6, J.AF[1] - 9]; P.shoeAt = L;
      const lx = 2.2 * cos(t * 2 * PI * 1.4) * lp, ly = 1.6 * sin(t * 2 * PI * 1.4) * lp;   // the loop-and-pull of tying
      armTo2(P, 'F', restQ('F', t), [[L[0] - 5 + lx, L[1] - 4 + ly], PI / 2 + 0.15], k); armTo2(P, 'B', restQ('B', t, 1.7), [[L[0] - 4 - lx, L[1] - 15 + ly], PI / 2 + 0.3], k);
      P.hF = P.hB = lp > 0.5 ? 'grip' : 'palm'; return fin(P, 'tieShoe', o, { B: 'front' }); },
    // --- bags in both hands (o.n = 1 | 2 | 3 bags a hand, default 2), arms down and strained; o.walk = walking ---
    carryBags: (t, o) => { const P = A.walk(o.walk ? t : 0.4, o.walk ? o : {}); if (!o.walk) { const Q = A.stand(t); Object.assign(P, { rx: Q.rx, ry: Q.ry, lean: Q.lean, head: Q.head, lF: Q.lF, lB: Q.lB, dx: 0 }); }
      const n = o.n ?? 2, nm = n >= 3 ? 'bags3' : n === 2 ? 'bags2' : 'shopBag', tr = 0.5 * sin(t * 17) + 0.4 * sin(t * 11.3);   // a small strain tremble
      P.lean -= 0.06; P.ry += 1.5; P.head += 0.06; P.ex = o.ex || 'pain'; P.mouth = 0.12;
      const hF = torsoPt(P, 22, -1 + tr), hB = torsoPt(P, -23, -1 - tr); holdAt(P, 'F', nm, hF, 0.06 * sin(t * 2.3)); limitArm(P, 'F', { hold: 1 }); holdAt(P, 'B', nm, hB, -0.05 * sin(t * 2.1 + 1)); limitArm(P, 'B', { hold: 1 });
      return fin(P, 'carryBags', { ...o, knees: o.walk ? 'soft' : o.knees }, { straight: 'FB' }); },
    // --- one arm in a sling across the chest (o.arm = 'F' near, default | 'B' far), the other free (rest; o.talk = open-palm beats) ---
    armSling: (t, o) => { const P = o.talk ? A.talk(t) : A.stand(t), sd = o.arm === 'B' ? 'B' : 'F', fr = sd === 'F' ? 'B' : 'F';
      putAt(P, sd, torsoPt(P, sd === 'F' ? -3 : 7, -40), sd === 'F' ? -PI / 2 + 0.12 : -PI / 2 + 0.25); P['h' + sd] = 'open';
      if (o.talk) { const per = o.per ?? 1.7, bs = o.beats || Array.from({ length: 12 }, (_, i) => 0.2 + i * per); let kk = 0; bs.forEach((b) => { kk = max(kk, bump(t, b, 0.22, 0.45, 0.35)); });
        armTo(P, fr, restQ(fr, t, 1.7), fr === 'F' ? [34, 34, 1.35] : [28, 40, 1.25], kk); P['h' + fr] = kk > 0.35 ? 'palm' : 'open'; } else rest(P, fr, t, 1.7);
      P.ex = o.ex || (P.ex === 'neutral' ? 'calm' : P.ex);
      P.front.push((g) => { const L = P._arm && P._arm[sd]; if (!L) return; const E = L.E, W = L.W, u = [W[0] - E[0], W[1] - E[1]], n0 = hypot(...u) || 1, ux = u[0] / n0, uy = u[1] / n0;   // the DRAWN forearm (k2body)
        const nn = uy * 1 - 0 < 0 ? [uy, -ux] : [-uy, ux], nv = nn[1] >= 0 ? nn : [-nn[0], -nn[1]];   // the normal that points DOWN (the pouch hangs under the forearm)
        const at = (p, k, m) => [p[0] + nv[0] * k + ux * m, p[1] + nv[1] * k + uy * m], E0 = at(E, 0, -5), W1 = at(W, 0, 3), neck = torsoPt(P, -4, -76), sh = torsoPt(P, 9, -72), dep = 10;
        g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
        g.strokeStyle = INK; g.lineWidth = 5.2; g.beginPath(); g.moveTo(...at(W1, -3, 0)); g.lineTo(...neck); g.lineTo(...sh); g.lineTo(...at(E0, -3, 0)); g.stroke(); g.strokeStyle = '#DDE6F0'; g.lineWidth = 3.6; g.stroke();   // the strap: from the wrist end round the neck to the elbow end
        const a = at(E0, -4.5, 0), b = at(W1, -4.5, 0), c = at(W1, 5.5, -1), d = at(E0, 6.5, 0), m = at([(E0[0] + W1[0]) / 2, (E0[1] + W1[1]) / 2], 6.5 + dep, 0);
        g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.quadraticCurveTo(...m, ...d); g.closePath(); g.fillStyle = '#E9EFF6'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = INK; g.stroke();   // the pouch round the forearm (the hand pokes out of the wrist end)
        g.strokeStyle = 'rgba(90,110,140,0.45)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(...at(E0, 3, 2)); g.quadraticCurveTo(...at([(E0[0] + W1[0]) / 2, (E0[1] + W1[1]) / 2], 7, 0), ...at(W1, 2, -2)); g.stroke(); g.restore(); });
      if (o.seated) sitify(P, t, o); return fin(P, 'armSling', o, sd === 'B' ? { B: 'front', Bfull: 1 } : {}); },
    // --- standing on a chair, arms out for balance (o.chair 'desk' rolling, default | 'kitchen' | false = the plate's own seat at o.h u); o.reach = the near hand reaches up ---
    standOnChair: (t, o) => { const P = A.stand(t); straightLegs(P); const ch = o.chair ?? 'desk', h = o.h ?? (ch === 'desk' ? 66 : SEAT_U), roll = ch === 'desk' ? (o.roll ?? 1) * (3.5 * sin(t * 1.7) + 1.5 * sin(t * 3.1)) : 0, wob = sin(t * 2.3) + 0.5 * sin(t * 3.7 + 1);
      P.ry -= h; P.rx += roll; P.lean += 0.04 * wob; P.head -= 0.03 * wob; P.ex = o.ex || 'scared'; P.mouth = 0.15;
      const k = ss((t - at0(o, 0)) / 0.3), kr = o.reach ? ss((t - (o.reachAt ?? at0(o, 0))) / 0.45) : 0;
      armTo(P, 'B', restQ('B', t, 1.7), [-36, 24 - 3 * wob, -PI / 2 - 0.55], k, { backOK: 1 }); P.hB = 'spread';
      const Q1 = [44, 8 + 4 * wob, PI / 2 + 0.35]; if (kr > 0) armTo(P, 'F', Q1, [48, -44, PI - 0.8], kr); else armTo(P, 'F', restQ('F', t), Q1, k);
      P.hF = kr > 0.5 ? 'palm' : 'spread';
      if (ch === 'desk') P.back.push((g) => deskChair(g, 4, h, roll, o.col)); else if (ch === 'kitchen') P.back.push((g) => W2.chair(g, 4, o.col)); P.chair = ch ? 1 : 0; P.onSeat = h;
      return fin(P, 'standOnChair', o, { backOK: 'B', straight: kr > 0.5 ? 'FB' : 'B' }); },
    // --- crutches under both arms, hands on the grips; o.walk = swing-through steps (o.rate), o.hurt = 'F' (default) | 'B' the foot held up ---
    crutches: (t, o) => { const P = A.stand(t); straightLegs(P); const hurt = o.hurt === 'B' ? 'B' : 'F', good = hurt === 'F' ? 'B' : 'F', T = 1.05 / (o.rate || 1), D = 34;
      let bx = 0, sw = 0, lift = 0, fsw = 0;
      if (o.walk) { const u = (t / T) % 1, n = floor(t / T); sw = ss(u / 0.4); bx = D * n + D * ss((u - 0.4) / 0.6); lift = sin(PI * clamp(u / 0.4)); fsw = sin(PI * clamp((u - 0.42) / 0.5)); P.dx = bx; P.lean += 0.06 * fsw;
        P._tipOff = D * n + D * sw - bx; } else P._tipOff = 0;
      P.lean += 0.07; P.ry += 1; P.ex = o.ex || 'determined';
      legTo(P, hurt, [P.rx - 8, -24]); P['l' + hurt][2] = 0.4;   // the hurt foot held up behind, knee bent
      if (o.walk) { const u = (t / T) % 1; legTo(P, good, [P.rx + 4 + D * (ss((u - 0.42) / 0.5) - ss((u - 0.4) / 0.6)), -6 * fsw]); }   // the good foot stays planted in the world, then swings through with the body
      const Lc = 162, GR = o.grip ?? 0.37, tip = { F: [P.rx + 30 + P._tipOff, -5 * lift], B: [P.rx + 12 + P._tipOff, -5 * lift] }, padN = { F: torsoPt(P, 13, -60), B: torsoPt(P, -11, -60) }, cr = {};
      for (const sd of ['F', 'B']) { const T1 = tip[sd], q = padN[sd], d = hypot(q[0] - T1[0], q[1] - T1[1]) || 1, P0 = [T1[0] + (q[0] - T1[0]) * Lc / d, T1[1] + (q[1] - T1[1]) * Lc / d], G = [P0[0] + (T1[0] - P0[0]) * GR, P0[1] + (T1[1] - P0[1]) * GR];
        cr[sd] = [P0, T1]; putAt(P, sd, G, PI / 2 - 0.25); P['h' + sd] = 'grip'; }
      P.back.push((g) => crutch(g, ...cr.B, GR, '#A9B2BC')); const mid0 = P.mid; P.mid = (g) => { if (mid0) mid0(g); crutch(g, ...cr.F, GR); }; P.crutchTips = [cr.F[1], cr.B[1]];
      return fin(P, 'crutches', o, { hideOK: 'B' }); },
    // --- both hands at the throat (choking): the elbows low, a shake, mouth open ---
    handsThroat: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0.1)) / 0.25), sh = (q) => 1.3 * sin(t * 19 + q) * k;
      P.lean += 0.1 * k; P.head -= 0.12 * k; P.ex = o.ex || (k > 0.4 ? 'scared' : 'neutral'); P.mouth = 0.55 * k; P.mouthO = 1;
      armTo(P, 'F', restQ('F', t), (Q) => { const Hd = headOf(Q), a = Q.lean + Q.head; const X = o.tx ?? 8, Y = o.ty ?? 30; return [[Hd[0] + X * cos(a) - Y * sin(a) + sh(1), Hd[1] + X * sin(a) + Y * cos(a) + sh(2)], o.th ?? -PI / 2 - 0.05]; }, k);
      armTo(P, 'B', restQ('B', t, 1.7), (Q) => { const Hd = headOf(Q), a = Q.lean + Q.head; const X = o.bx ?? 18, Y = o.by ?? 37; return [[Hd[0] + X * cos(a) - Y * sin(a) + 0.6 * sh(3), Hd[1] + X * sin(a) + Y * cos(a) + 0.6 * sh(4)], o.bh ?? -PI / 2 - 0.05]; }, k);
      P.hF = P.hB = k > 0.5 ? (o.hand || 'spread') : 'open'; if (o.seated) sitify(P, t, o);
      return fin(P, 'handsThroat', o, { B: k > 0.3 ? 'front' : 'auto', low: o.low ?? '', lowK: k }); },
    // --- pats a partner's back: the partner stands IN FRONT facing the same way (their back to you), hip o.to u ahead (default 64); o.dy = pat height (u, + = lower) ---
    patBack: (t, o) => { const P = A.stand(t), k = ss((t - at0(o, 0.1)) / 0.4), r = o.rate ?? 2.2, pat = k * 0.5 * (1 - cos(2 * PI * r * max(0, t - at0(o, 0.1) - 0.4))), to = o.to ?? 64;
      P.lean += 0.07 * k; P.head += 0.08 * k; P.ex = o.ex || 'worried';
      armTo(P, 'F', restQ('F', t), (Q) => [[to - 15 - 4 * pat, -142 + (o.dy ?? 0)], PI - 0.3], k); P.hF = k > 0.4 ? 'palm' : 'open'; rest(P, 'B', t, 1.7);
      return fin(P, 'patBack', o, { low: 'F', lowK: k }); },
    // --- lying in bed holding a phone up over the chest (bedHead + clipBelow at the chin; bed.js draws the arms + the phone); o.drop = s: it falls onto the face ---
    lieBedPhone: (t, o) => { const P = A.bedHead(t, { ex: 'focus', lookAt: [[0, 0]], ...o }), td = o.drop, dk = td == null ? 0 : ss((t - td) / 0.22), hit = td == null ? 0 : max(0, 1 - (t - td - 0.22) / 0.9) * (t > td + 0.22 ? 1 : 0);
      P.lookUp = 0.35 * (1 - dk); P.head += 0.03 * (1 - dk); if (dk > 0) { P.ex = o.dropEx || (t > td + 0.22 ? 'pain' : 'shocked'); P.mouth = 0.5 * dk; P.mouthO = 1; P.head += 0.12 * hit * sin((t - td) * 30); }
      P.bedPhone = { drop: dk, arm: 1 - ss((t - (td ?? 1e9) - 0.12) / 0.5) };
      if (dk > 0) P.front.push((g) => { const Hd = headOf(P), r = 31, y = lerp(PHONE_BED.held, PHONE_BED.face, dk) * r; phoneBack(g, [Hd[0] + 0.5 * dk, Hd[1] + y], PHONE_BED.w * r, PHONE_BED.h * r, 0.25 * dk); });
      return fin(P, 'lieBedPhone', o, { F: 'hide', B: 'hide' }); },
    // --- the doctor bends over and squeezes a calf at o.to (actor-local u, default [46, -72]: a patient sitting on the exam table end) with both hands ---
    docSqueeze: (t, o) => { const P = A.stand(t); straightLegs(P); const J0 = joints(P), fF = J0.AF.slice(), fB = J0.AB.slice(), to = o.to || [64, -66], k = ss((t - at0(o, 0.1)) / 0.5), sq = k * max(0, sin(2 * PI * (o.rate ?? 0.9) * max(0, t - at0(o, 0.1) - 0.5))) ** 2;
      P.rx -= 8 * k; P.ry += (o.dip ?? 22) * k; P.lean += (o.bend ?? 0.55) * k; P.head += 0.12 * k; P.ex = o.ex || 'focus'; legTo(P, 'F', fF); legTo(P, 'B', fB);   // hips back + knees bent, the feet stay planted
      armTo2(P, 'F', restQ('F', t), (Q) => [[to[0] - 5 + 1.2 * sq, to[1] + 2], PI / 2 + 0.3], k); armTo2(P, 'B', restQ('B', t, 1.7), (Q) => [[to[0] - 9 - 1.2 * sq, to[1] - 3], PI / 2 + 0.55], k);
      P.hF = P.hB = k > 0.6 ? (sq > 0.3 ? 'grip' : 'palm') : 'open'; P.squeeze = sq;
      return fin(P, 'docSqueeze', o, { B: k > 0.4 ? 'front' : 'auto', straight: 'B' }); },
  });
  Object.assign(POSE_LIST, {
    bendOver: 'bends at the HIPS, legs planted, the head down, the hands to the shoes / the floor (o.to = actor-local u, default [34, -10]); never use tilt for this',
    stuckBent: 'stuck bent at ~90 deg, one hand on the lower back, the other hangs (o.walk = shuffles forward bent, o.rate)',
    tieShoe: 'one knee down, both hands at the near shoe, tying (P.shoeAt = the laces)',
    kneelLift: 'kneels on one knee and lifts with both hands (a partner\'s legs; prop: \'box\' draws a box) from the floor to chest height at o.at (o.to = how far ahead, u; P.liftAt = the hands)',
    carryBags: 'bags in BOTH hands, arms down and strained (o.n = 1 | 2 | 3 bags a hand, o.walk = walking)',
    armSling: 'one arm in a sling across the chest, the other free (o.arm = F | B, o.talk = gestures with the free hand, seated: 1 OK)',
    standOnChair: 'standing on a chair, arms out for balance (o.chair = desk (rolling, wobbles) | kitchen | false + o.h; o.reach = the near hand reaches up at o.reachAt)',
    crutches: 'crutches under both arms, hands on the grips, the hurt foot up (o.walk = swing-through steps, o.hurt = F | B, o.rate)',
    handsThroat: 'both hands at the throat, choking (shaking, mouth open; seated: 1 OK)',
    patBack: 'pats the back of a partner standing IN FRONT, facing the same way, hip o.to u ahead (34); list the partner first so the hand draws on top',
    lieBedPhone: 'in bed holding a phone up over the chest (like lieBed: bedHead + clipBelow at the chin; bed.js draws arms + phone); o.drop = s: the phone falls on the face',
    docSqueeze: 'the doctor bends over and squeezes a calf with both hands at o.to (actor-local u, default [46, -72] = a patient sitting on the table end)',
  });
}
