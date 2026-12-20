// kit/lib/bed.js (W2n 12-18, boss ruling "bed shots"): the IN-BED BODY for real-look people lying in a bed plate.
// Before: a bed shot = the act bedHead (+ lieAwake / sleepHead / any act built on it) with clipBelow at the chin -> only a head on a white pillow
// (a floating head on a phone, s225 s236 s241 s243). Now, by construction, with NO spec edit: X.shot (short.js) calls bedInject(scene), which adds
// one fore item right after the plate's blanket / mid layer (before rails, glows, fades) for every person who is
//   front: true + clipBelow within 1.6 r under the head + a bedHead pose (P.seatless) + the real look + the head on the plate's lie point
//   (lieHead on bed_*, head on er_* / er2_*; the tent, clinic exam table and OR are left alone).
// It draws: a soft dent shadow on the pillow under the head, the neck, the shoulders + top of the shirt (CAST top colour, hood for hoodies),
// the sheet fold across the chest, the body bump under the blanket (torso -> hips -> legs, SHADING ONLY so it takes the plate's own
// blanket colour, fading out toward the feet) along the bed axis (plate points lieHead -> lieChest / head -> chest), and both arms from the shoulders lying ON the blanket
// (forearms folded over the belly, small plain hands). The head (front pass) lands on top, on its neck. Neck + shoulders + arms follow the head; the fold and
// the bump stay on the bed. Breathing: P.breath (0..1, a spec can freeze it) or a slow sine.
// BED.on = false turns it off for every spec (kill switch); a spec can opt out per person with `noBed: true` on the person spec.
import { PL } from '../wide/v3cplates.js';
import { CAST, poseAt, joints, SC as PSC } from '../wide/people.js';   // K4 12-20: + the K4 bed at the end of this file
import { shade } from '../engine.js';
const { sin, cos, PI, hypot, atan2, max, min } = Math;
export const BED = { on: true };   // W2n 12-18: ON for every spec (verified on v3l236 + v3l225 stills); false = the old head-only look
const INK = '#120e18';
const LIE = (ang) => (/^bed_/.test(ang) ? [['lieHead', 'lieChest']] : /^er2?_/.test(ang) ? [['head', 'chest']] : []);
const LONG = new Set(['hoodie', 'sweater', 'jacket', 'coat', 'shirt']);
const nz = (v) => { const l = hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
const perp = (a) => [a[1], -a[0]];   // a = down (0,1) -> n = right (1,0)
const lerp2 = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];

// the person's head (world px) + rig radius at scene time tl
const headAt = (a, tl) => { const P = poseAt(a, tl), J = joints(P), s = PSC(a); return { P, h: [P.x + J.Hd[0] * s * P.f, a.y + J.Hd[1] * s], r: 31 * s }; };

export function bedInject(sc) {
  if (!BED.on || !sc || !PL[sc.set]) return sc;
  const pairs = LIE(sc.set), pts = PL[sc.set].meta.points || {};
  k4Bed(sc, pts, PL[sc.set].meta); k4Couch(sc, pts, PL[sc.set].meta);   // K4b: lying on a couch (lieCouch)   // K4 12-20: mark everyone at a lie point (the LIE check) + the K4 bed (blanket + pillow) for K4 people
  for (const a of sc.people || []) { if (a._k4bed) continue;
    if (!a.front || a.clipBelow == null || a.noBed || a.extra) continue;
    const C = CAST[a.who] || {}; if (C.look !== 'real') continue;
    let t0 = 0; if (a.from != null) t0 = a.from;
    let H; try { H = headAt(a, t0); } catch (e) { continue; }
    if (!H.P.seatless || a.clipBelow - H.h[1] > 1.6 * H.r) continue;
    const pr = pairs.find(([h, c]) => pts[h] && pts[c] && hypot(pts[h][0] - H.h[0], pts[h][1] - H.h[1]) < 1.5 * H.r); if (!pr) continue;
    const hp = pts[pr[0]], cp = pts[pr[1]], d2 = nz([cp[0] - hp[0], cp[1] - hp[1]]), k = hypot(cp[0] - hp[0], cp[1] - hp[1]) / 0.37;   // px per metre along the bed axis (head -> chest ~ 0.37 m)
    if (d2[1] < -0.35) continue;   // the body would run UP behind the head (a camera at the head end): leave the shot as it was
    const item = bedBody(a, C, H, d2, k);
    let at = -1; (sc.fore || []).forEach((f, i) => { if (f && (f._layer === 'blanket' || f._layer === 'mid' || f._layer === 'sheet')) at = i; });
    sc.fore = [...(sc.fore || [])]; sc.fore.splice(at + 1, 0, item);
  }
  return sc;
}

function bedBody(a, C, H0, d2, kpm) {
  const r = H0.r, dn = [0, 1], a1 = nz(add(dn, d2, 0.25)), a2 = d2, n1 = perp(a1), n2 = perp(a2), nd = perp(d2);   // the chest + arms sit upright under the upright head (a1 ~ down); the bump under the blanket lies ALONG the bed axis (a2 = d2)
  const m = max(3.5 * r, min(10 * r, kpm));   // px per metre along the bed (foreshortened)
  const sk = C.skin || '#D9A178', top = C.top || '#5E6A8A', long = LONG.has(C.kind), lw = 0.042 * r;
  // the blanket part (fixed on the bed, from the rest head H0)
  const N0 = add(H0.h, dn, 0.95 * r), Sc0 = add(N0, a1, 0.25 * r), F0 = add(Sc0, a1, 0.85 * r);
  const T1 = add(F0, a2, max(1.1 * r, 0.2 * m)), Hp = add(T1, a2, max(1.0 * r, 0.22 * m)), Kn = add(Hp, a2, 0.38 * m), Ft = add(Hp, a2, 0.75 * m);
  const spine = [[F0, 1.32], [T1, 1.34], [Hp, 1.2], [Kn, 0.82], [Ft, 0.66]];
  const edges = (rise) => { const L = [], R = [];
    spine.forEach(([p, w], i) => { const q0 = spine[max(0, i - 1)][0], q1 = spine[min(spine.length - 1, i + 1)][0], n = perp(nz([q1[0] - q0[0], q1[1] - q0[1]])), ww = (w + (i < 3 ? 0.05 * rise : 0)) * r; L.push(add(p, n, -ww)); R.push(add(p, n, ww)); });
    return [L, R]; };
  const path = (g, L, R) => { g.beginPath(); g.moveTo(...L[0]); for (let i = 1; i < L.length; i++) { const m = [(L[i - 1][0] + L[i][0]) / 2, (L[i - 1][1] + L[i][1]) / 2]; g.quadraticCurveTo(L[i - 1][0], L[i - 1][1], m[0], m[1]); } g.lineTo(...L.at(-1));
    const e = add(Ft, d2, 0.5 * r); g.quadraticCurveTo(e[0] - nd[0] * 0.2 * r, e[1] - nd[1] * 0.2 * r, R.at(-1)[0], R.at(-1)[1]);
    for (let i = R.length - 2; i >= 0; i--) { const m = [(R[i + 1][0] + R[i][0]) / 2, (R[i + 1][1] + R[i][1]) / 2]; g.quadraticCurveTo(R[i + 1][0], R[i + 1][1], m[0], m[1]); } g.lineTo(...R[0]); g.closePath(); };
  const band = (g, c, n, w0, w1) => { const G = g.createLinearGradient(c[0] - n[0] * w1, c[1] - n[1] * w1, c[0] + n[0] * w1, c[1] + n[1] * w1);
    G.addColorStop(0, 'rgba(28,18,56,0.30)'); G.addColorStop(0.22, 'rgba(28,18,56,0.06)'); G.addColorStop(0.42, 'rgba(255,255,255,0.20)'); G.addColorStop(0.58, 'rgba(255,255,255,0.04)'); G.addColorStop(0.85, 'rgba(28,18,56,0.10)'); G.addColorStop(1, 'rgba(28,18,56,0.30)'); return G; };
  return (g, tl, view, t) => {
    if (a.from != null && tl < a.from) return; if (a.until != null && tl > a.until) return;
    let H; try { H = headAt(a, tl); } catch (e) { return; }
    const P = H.P, br = P.breath != null ? P.breath : 0.5 + 0.5 * sin(tl * 2 * PI / 3.4), lift = [0, -0.07 * r * br];
    const N = add(H.h, dn, 0.95 * r), Sc = add(N, a1, 0.25 * r);
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
    // 1 the pillow dent: a soft shadow under + behind the head
    { const G = g.createRadialGradient(H.h[0] + 0.1 * r, H.h[1] + 0.35 * r, 0.2 * r, H.h[0] + 0.1 * r, H.h[1] + 0.35 * r, 1.5 * r); G.addColorStop(0, 'rgba(40,28,70,0.34)'); G.addColorStop(1, 'rgba(40,28,70,0)');
      g.fillStyle = G; g.beginPath(); g.ellipse(H.h[0] + 0.1 * r, H.h[1] + 0.35 * r, 1.5 * r, 1.0 * r, 0, 0, 2 * PI); g.fill(); }
    // 2 the body bump under the blanket (shading only: the plate's blanket colour shows through): a dark rim inside the edge, a lit ridge, an outline,
    //   all fading out toward the feet (a 2D bump can't know where the 3D mattress ends, so the legs only hint)
    { const [L, R] = edges(br), fade = (rgb, a0, a1) => { const G = g.createLinearGradient(...F0, ...Ft); G.addColorStop(0, `rgba(${rgb},${a0})`); G.addColorStop(0.3, `rgba(${rgb},${a1})`); G.addColorStop(0.7, `rgba(${rgb},0)`); return G; };
      g.save(); path(g, L, R); g.clip();
      path(g, L, R); g.strokeStyle = fade('30,20,60', 0.36, 0.26); g.lineWidth = 0.75 * r; g.stroke();
      g.beginPath(); g.moveTo(...spine[0][0]); for (let i = 1; i < spine.length; i++) g.lineTo(...spine[i][0]); g.strokeStyle = fade('255,255,255', 0.34, 0.22); g.lineWidth = 0.95 * r; g.stroke();
      g.restore(); path(g, L, R); g.strokeStyle = fade('18,12,30', 0.72, 0.5); g.lineWidth = lw * 1.4; g.stroke(); }
    // 3 the hood roll (hoodies) behind the neck, then the neck
    if (C.kind === 'hoodie') { g.fillStyle = shade(top, -0.14); g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.ellipse(...add(N, a1, -0.08 * r), 0.95 * r, 0.42 * r, atan2(n1[1], n1[0]), 0, 2 * PI); g.fill(); g.stroke(); }
    { const n0 = add(H.h, dn, 0.45 * r), n9 = add(N, a1, 0.15 * r); g.strokeStyle = INK; g.lineWidth = 0.62 * r + 2 * lw; g.beginPath(); g.moveTo(...n0); g.lineTo(...n9); g.stroke(); g.strokeStyle = shade(sk, -0.12); g.lineWidth = 0.62 * r; g.stroke();
      g.strokeStyle = shade(sk, -0.24); g.lineWidth = 0.3 * r; g.beginPath(); g.moveTo(...add(n0, dn, 0.25 * r)); g.lineTo(...n9); g.stroke(); }
    // 4 shoulders + the top of the shirt (down to just under the fold)
    { const L = add(Sc, n1, -1.22 * r), R = add(Sc, n1, 1.22 * r), PL1 = add(N, n1, -0.36 * r), PR1 = add(N, n1, 0.36 * r), cl = add(add(Sc, n1, -1.08 * r), a1, -0.32 * r), cr = add(add(Sc, n1, 1.08 * r), a1, -0.32 * r);
      const Lb = add(L, a1, 1.3 * r), Rb = add(R, a1, 1.3 * r);
      g.beginPath(); g.moveTo(...PL1); g.quadraticCurveTo(...cl, ...L); g.lineTo(...Lb); g.lineTo(...Rb); g.lineTo(...R); g.quadraticCurveTo(...cr, ...PR1); g.closePath();
      g.fillStyle = top; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
      const G = g.createLinearGradient(...L, ...R); G.addColorStop(0, 'rgba(20,10,30,0.22)'); G.addColorStop(0.4, 'rgba(20,10,30,0)'); G.addColorStop(0.75, 'rgba(255,255,255,0)'); G.addColorStop(1, 'rgba(255,255,255,0.14)'); g.fillStyle = G; g.fill();
      const dip = add(N, a1, 0.3 * r); g.beginPath(); g.moveTo(...PL1); g.quadraticCurveTo(dip[0], dip[1] + 0.1 * r, ...PR1); g.strokeStyle = shade(top, -0.32); g.lineWidth = 0.08 * r; g.stroke(); }
    // 5 the sheet fold across the chest (a pale band with a soft wave)
    { const F = add(F0, lift), A = add(F, n1, -1.6 * r), B = add(F, n1, 1.6 * r), th = 0.42 * r, up = add([0, 0], a1, -0.12 * r), dw = add([0, 0], a1, th - 0.12 * r);
      g.beginPath(); g.moveTo(...add(A, up)); for (let i = 1; i <= 6; i++) { const u = i / 6, p = add(add(A, n1, 3.2 * r * u), up), q = add(add(A, n1, 3.2 * r * (u - 1 / 12)), up); g.quadraticCurveTo(q[0] - a1[0] * 0.07 * r, q[1] - a1[1] * 0.07 * r, p[0], p[1]); }
      g.quadraticCurveTo(...add(add(B, n1, 0.18 * r), a1, 0.1 * r), ...add(B, dw)); g.lineTo(...add(A, dw)); g.quadraticCurveTo(...add(add(A, n1, -0.18 * r), a1, 0.1 * r), ...add(A, up)); g.closePath();
      g.fillStyle = '#EEF0F6'; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
      g.strokeStyle = 'rgba(70,80,120,0.28)'; g.lineWidth = 0.06 * r; g.beginPath(); g.moveTo(...add(add(A, n1, 0.3 * r), a1, 0.1 * r)); g.lineTo(...add(add(B, n1, -0.3 * r), a1, 0.1 * r)); g.stroke(); }
    // 6 both arms from the shoulders, lying ON the blanket: the upper arm along the side, the forearm folded in over the belly, small flat hands
    { const arms = [-1, 1].map((sd) => { const S = add(add(Sc, n1, sd * 1.0 * r), a1, 0.15 * r), E = add(add(add(Sc0, n1, sd * 1.2 * r), a1, 1.05 * r), lift), W = add(add(add(E, a1, 0.3 * r), n1, -sd * 0.78 * r), lift, 0.6), u = nz([W[0] - E[0], W[1] - E[1]]); return { sd, S, E, W, u }; });   // upper arm down the side, forearm across the blanket toward the middle
      // K3 12-20 (pose lieBedPhone, P.bedPhone = { drop, arm }): the hands hold a phone up over the chest (the elbows on the blanket); arm 1 -> 0 eases back to the arms above
      const BP = P.bedPhone, PB = { w: 0.42, h: 0.62, held: 1.42, face: 0.18 }, Cp = BP ? add(H.h, dn, (PB.held + (PB.face - PB.held) * (BP.drop || 0)) * r) : null;   // = PHONE_BED in poses3.js (the drop must not pop)
      if (BP) for (const q of arms) { const k = BP.arm ?? 1, Ep = add(add(add(Sc0, n1, q.sd * 1.18 * r), a1, 1.0 * r), lift), Cq = add(H.h, dn, PB.held * r), Wp = add(add(Cq, n1, q.sd * 0.27 * r), dn, 0.3 * r);
        q.E = lerp2(q.E, Ep, k); q.W = lerp2(q.W, Wp, k); q.u = nz([q.W[0] - q.E[0], q.W[1] - q.E[1]]); }
      const UA = 0.4 * r, FA = 0.36 * r;
      for (const q of arms) { g.strokeStyle = INK; g.lineWidth = UA + 2 * lw; g.beginPath(); g.moveTo(...q.S); g.lineTo(...q.E); g.stroke(); g.lineWidth = FA + 2 * lw; g.beginPath(); g.moveTo(...q.E); g.lineTo(...q.W); g.stroke(); }
      for (const q of arms) { const sl = [lerp2(q.S, q.E, 0.5)];
        g.strokeStyle = long ? top : sk; g.lineWidth = UA; g.beginPath(); g.moveTo(...q.S); g.lineTo(...q.E); g.stroke(); g.lineWidth = FA; g.beginPath(); g.moveTo(...q.E); g.lineTo(...q.W); g.stroke();
        if (!long) { g.strokeStyle = INK; g.lineWidth = 0.52 * r + 2 * lw; g.beginPath(); g.moveTo(...q.S); g.lineTo(...sl[0]); g.stroke(); g.strokeStyle = top; g.lineWidth = 0.52 * r; g.stroke(); }
        g.strokeStyle = 'rgba(20,10,30,0.16)'; g.lineWidth = 0.12 * r; g.beginPath(); g.moveTo(...add(q.S, n1, q.sd * 0.13 * r)); g.lineTo(...add(q.E, n1, q.sd * 0.13 * r)); g.stroke();
        if (long) { const c = q.W; g.fillStyle = shade(top, -0.18); g.beginPath(); g.ellipse(c[0], c[1], 0.23 * r, 0.13 * r, atan2(q.u[1], q.u[0]) + PI / 2, 0, 2 * PI); g.fill(); } }
      if (BP && (BP.drop || 0) < 1) { const w = PB.w * r, h = PB.h * r; g.save(); g.translate(...Cp); g.rotate(0.25 * (BP.drop || 0)); g.beginPath(); g.roundRect(-w / 2 - 0.02 * r, -h / 2 - 0.02 * r, w + 0.04 * r, h + 0.04 * r, w * 0.2); g.fillStyle = INK; g.fill();   // the phone's back (the screen faces him)
        g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * 0.18); g.fillStyle = '#2A3040'; g.fill(); g.lineWidth = 0.6 * r / 31; g.strokeStyle = '#6A7488'; g.stroke(); g.beginPath(); g.roundRect(-w / 2 + w * 0.12, -h / 2 + h * 0.08, w * 0.32, h * 0.22, w * 0.08); g.fillStyle = '#151820'; g.fill();
        g.beginPath(); g.arc(-w / 2 + w * 0.28, -h / 2 + h * 0.19, w * 0.07, 0, 2 * PI); g.fillStyle = '#5A6680'; g.fill(); g.restore(); }
      // a flat hand, palm down: wider than the wrist, three finger gaps at the tip, the thumb toward the head
      for (const q of arms) { g.save(); g.translate(...q.W); g.rotate(atan2(q.u[1], q.u[0])); const th = (a1[0] * q.u[1] - a1[1] * q.u[0]) >= 0 ? 1 : -1;   // the thumb points up the body (toward the head)
        g.fillStyle = sk; g.strokeStyle = shade(sk, -0.42); g.lineWidth = lw;
        g.beginPath(); g.ellipse(0.1 * r, th * 0.2 * r, 0.13 * r, 0.075 * r, th * 0.5, 0, 2 * PI); g.fill(); g.stroke();
        g.beginPath(); g.roundRect(-0.04 * r, -0.2 * r, 0.44 * r, 0.4 * r, 0.17 * r); g.fill(); g.stroke();
        g.strokeStyle = shade(sk, -0.3); g.lineWidth = 0.025 * r; for (const y of [-0.08, 0.04]) { g.beginPath(); g.moveTo(0.26 * r, y * r + 0.02 * r); g.lineTo(0.39 * r, y * r + 0.02 * r); g.stroke(); }
        g.restore(); } }
    g.restore();
  };
}

// ---------- K4 12-20 (creator: "it just looks like a copy and pasting of him in his bed... it doesn't look like he's even in the bed") ----------
// Every real-look person whose head is at a plate's lie point (head / lieHead on bed_*, er_*, er2_*) is marked a.lieSpot (the K4 LIE check).
// A K4 person there gets the K4 BED, drawn as one fore item right after the plate's blanket / mid layer, the person drawn after it (front):
//   LYING (lieBed, lieBedPhone, any seatless pose): a pillow under the head, the shoulders + top of the shirt, an opaque quilt OVER the body from the
//   chest down the bed axis (a sheet fold at the top, the body shape under it), both arms lying ON the quilt (same skin as the face). The spec keeps clipBelow at the chin.
//   SITTING UP (any seated pose there): a pillow behind the back, the quilt over the legs from the waist down the bed axis; clipBelow = the waist (set here).
export const K4BED = { quilt: '#8FB3E0', sheet: '#F4F1EA', pillow: '#FBFAF6' };
// K4b 12-20 (creator: "a pillow floating behind a sitting hero, no bed reads"): only the plate's real IN-BED spot counts (bed_*: lieHead, the pillow;
// er*: head). bed_*'s 'head' is the bed-EDGE sit spot (normal sit, no quilt). SITTING UP in bed needs the bed to read: the lie point inside the
// plate with room (K4SIT: x 12-88% of the width, y above 85%): bed_teen_b / bed_kid_b (+ dark) and the ER beds. Elsewhere a sit-up pose there = a normal sit.
export const K4SIT = (meta, h) => !!h && h[0] >= 0.12 * (meta.w || 1620) && h[0] <= 0.88 * (meta.w || 1620) && h[1] > 0 && h[1] <= 0.85 * (meta.h || 2880);
function k4Bed(sc, pts, meta = {}) {
  if (!/^(bed_|er2?_)/.test(sc.set)) return;
  const keys = (/^bed_/.test(sc.set) ? [['lieHead', 'lieChest']] : [['head', 'chest']]).filter(([h, c]) => pts[h] && pts[c]), axis = keys[0];
  for (const a of sc.people || []) {
    const C = CAST[a.who] || {}; if (C.look !== 'real' || a.extra || a.noBed) continue;
    let H; try { H = headAt(a, a.from ?? 0); } catch (e) { continue; }
    const pr = keys.find(([h]) => hypot(pts[h][0] - H.h[0], pts[h][1] - H.h[1]) < 2.0 * H.r); if (!pr) continue;   // 2 r: sitting up puts the head ~1.7 r above the lie point
    if (!lyingAt(H.P) && !K4SIT(meta, pts[pr[0]])) continue;   // K4b: sitting up where the bed can't read = a normal sit (no pillow / quilt, not a lie spot)
    a.lieSpot = sc.set + ':' + pr[0]; if (!a.k4) continue;
    const ax = pr[0] === 'head' && axis ? axis : pr, d2 = nz([pts[ax[1]][0] - pts[ax[0]][0], pts[ax[1]][1] - pts[ax[0]][1]]), P = H.P, lying = !!P.seatless || /^lie/.test(P.pose || ''), side = Math.abs(d2[0]) > 0.5;
    if (!lying) { a.clipBelow = (() => { const J = joints(P), s = PSC(a); return a.y + J.H[1] * s - 0.12 * H.r; })(); a.hideBelow = 'FB';   // sitting up: the hands rest under the quilt
      if (side) { a.f = d2[0] > 0 ? 1 : -1; a.k4face = 1.0; a.act = (a.act || []).map((A) => [A[0], A[1], { ...(A[2] || {}), f: a.f }]); } }   /* K4b: the facing goes into every act (poseAt reads o.f first), so he faces down the bed, where the quilt goes */                                                                           // legs along the bed: he faces down the bed, side on
    a.front = true; a._k4bed = lying ? 'lie' : 'sit';
    const item = k4BedItem(a, C, d2, lying, side);
    let at = -1; (sc.fore || []).forEach((f, i) => { if (f && (f._layer === 'blanket' || f._layer === 'mid' || f._layer === 'sheet')) at = i; });
    sc.fore = [...(sc.fore || [])]; sc.fore.splice(at + 1, 0, item);
  }
}
const lyingAt = (P) => !!P.seatless || /^lie/.test(P.pose || '');
// K4b 12-20 LYING ON A COUCH (pose lieCouch): the head on a cushion on the LEFT armrest, the body along the seat (from the plate's couchHip / couchHip2
// seat points: the armrest sits ~0.7 seat-gap left of couchHip, the head ~0.34 of the sitting hip-to-head height above the seat). null = no couch or
// the armrest is off the plate (use sitCouch). Place: const c = couchLie(PL, 'living_a'); X.place('living_a', c.head, 'hero', 'pose', { pose: 'lieCouch' }, 0.25, 1)
// + clipBelow: p.hy + 0.95 * p.r, front: true (like lieBed). o.quilt: 0 = no blanket (the clothes are drawn), default a blanket. The table layer stays in front.
export function couchLie(PLx, ang) { const m = PLx[ang] && PLx[ang].meta, p = m && m.points; if (!p || !p.couchHip || !p.couchHip2 || !p.couchHead) return null;
  const d = p.couchHip2[0] - p.couchHip[0], hh = p.couchHip[1] - p.couchHead[1], x = p.couchHip[0] - 0.7 * d, y = p.couchHip[1] - 0.34 * hh, dy = (p.couchHip2[1] - p.couchHip[1]) / (d || 1), n = Math.hypot(1, dy);
  if (!(d > 0) || x < 0.06 * (m.w || 1620) || x > 0.94 * (m.w || 1620)) return null; return { head: [x, y, (m.ppm || {}).couchHip], dir: [1 / n, dy / n] }; }   // head = [px, py, px per metre] for X.place
function k4Couch(sc, pts, meta) {
  for (const a of sc.people || []) { const C = CAST[a.who] || {}; if (C.look !== 'real' || a.extra || !a.k4 || a._k4bed) continue;
    let H; try { H = headAt(a, a.from ?? 0); } catch (e) { continue; } if (H.P.pose !== 'lieCouch') continue;
    const o = ((a.act || [])[0] || [])[2] || {}, cl = couchLie(PL, sc.set), d2 = o.dir || (cl ? cl.dir : [1, 0]);
    a.front = true; a._k4bed = 'lie'; if (a.clipBelow == null) a.clipBelow = H.h[1] + 0.95 * H.r;
    const item = k4BedItem(a, C, d2, true, true, { quilt: o.quilt ?? 1, couch: 1 }); sc.fore = [item, ...(sc.fore || [])]; }   // first: the plate's table layer + the spec's fore items stay in front
}
function k4BedItem(a, C, d2, lying, side, opt = {}) {
  const sk = C.skin || '#D9A178', top = C.top || '#5E6A8A', Q = K4BED, nd = perp(d2), up0 = nd[1] < 0 ? nd : [-nd[0], -nd[1]];
  const ellA = (g, c, ax, rA, rB, col, ol, lw) => { g.save(); g.translate(c[0], c[1]); g.rotate(atan2(ax[1], ax[0])); g.beginPath(); g.ellipse(0, 0, rA, rB, 0, 0, 2 * PI); g.fillStyle = col; g.fill(); if (ol) { g.lineWidth = lw; g.strokeStyle = ol; g.stroke(); } g.restore(); };
  const smooth = (g, pts, col, ol, lw) => { g.beginPath(); const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let s0 = m(pts[pts.length - 1], pts[0]); g.moveTo(...s0); for (let i = 0; i < pts.length; i++) { const n = m(pts[i], pts[(i + 1) % pts.length]); g.quadraticCurveTo(pts[i][0], pts[i][1], n[0], n[1]); } g.closePath(); g.fillStyle = col; g.fill(); if (ol) { g.lineWidth = lw; g.strokeStyle = ol; g.stroke(); } };
  const capL = (g, A, B, w, col, ol) => { g.save(); g.lineCap = 'round'; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineWidth = w + 2.2; g.strokeStyle = ol; g.stroke(); g.lineWidth = w; g.strokeStyle = col; g.stroke(); g.restore(); };
  // a quilt lying along the bed: base = where it starts on the mattress line, prof = [[along, height], ...] (in r), drape = how far it hangs down
  const quilt = (g, base, dir, up, prof, r, drape) => { const P = (x, h) => [base[0] + dir[0] * x * r + up[0] * h * r, base[1] + dir[1] * x * r + up[1] * h * r];
    const topE = prof.map(([x, h]) => P(x, h)), last = prof[prof.length - 1][0], first = prof[0][0];
    smooth(g, [...topE, P(last + 0.15, 0.1), P(last + 0.05, -drape), P(first, -drape)], Q.quilt, shade(Q.quilt, -0.38), 0.05 * r);
    g.save(); g.globalAlpha = 0.16; smooth(g, prof.filter((_, i) => i > 0 && i < prof.length - 1).map(([x, h]) => P(x, h * 0.72)).concat([P(last - 0.3, 0.15), P(first + 0.4, 0.15)]), '#FFFFFF'); g.restore();   // the body shape under it
    for (const f of [0.35, 0.65]) { const x = first + (last - first) * f; g.beginPath(); g.moveTo(...P(x, 0.05)); g.lineTo(...P(x + 0.25, -drape * 0.8)); g.lineWidth = 0.035 * r; g.strokeStyle = shade(Q.quilt, -0.2); g.stroke(); }   // folds where it drapes
    smooth(g, [P(first, prof[0][1] + 0.04), P(first + 0.38, prof[0][1] * 0.98), P(first + 0.38, -drape), P(first, -drape)], Q.sheet, shade(Q.sheet, -0.3), 0.04 * r); };   // the folded-over sheet at the top
  const hand = (g, c, dir, r) => { ellA(g, c, dir, 0.24 * r, 0.17 * r, sk, shade(sk, -0.4), 0.035 * r); for (const f of [-0.08, 0, 0.08]) { const p0 = [c[0] + dir[0] * 0.12 * r + dir[1] * f * r, c[1] + dir[1] * 0.12 * r - dir[0] * f * r]; g.beginPath(); g.moveTo(...p0); g.lineTo(p0[0] + dir[0] * 0.1 * r, p0[1] + dir[1] * 0.1 * r); g.lineWidth = 0.022 * r; g.strokeStyle = shade(sk, -0.35); g.stroke(); } };
  const it = (g, tl) => {
    const H = headAt(a, tl), hd = H.h, r = H.r, s = PSC(a), lw = 0.045 * r;
    if (lying && side) {   // seen from the side of the bed: head on the pillow, the body along the bed under the quilt, the near hand + forearm resting on the belly
      const dir = d2, up = up0, P = (x, h) => [hd[0] + dir[0] * x * r + up[0] * h * r, hd[1] + dir[1] * x * r + up[1] * h * r];
      const pil = opt.couch ? '#F2C94C' : Q.pillow; ellA(g, P(-0.15, -0.62), dir, 1.15 * r, 0.42 * r, pil, shade(pil, -0.3), lw); ellA(g, P(0.05, -0.32), dir, 0.7 * r, 0.16 * r, 'rgba(60,70,90,0.12)');   // K4b: on a couch = a cushion
      capL(g, P(0.55, -0.25), P(0.95, -0.3), 0.5 * r, shade(sk, -0.05), shade(sk, -0.4));                                      // the neck
      smooth(g, [P(0.75, 0.15), P(1.25, 0.25), P(1.6, 0.2), P(1.6, -0.95), P(0.8, -0.95), P(0.68, -0.4)], top, shade(top, -0.38), lw);   // shoulders + the top of the shirt
      const L = (150 * s) / r;   // chest -> toes, in r
      if (opt.quilt === 0) {   // K4b: no blanket (lieCouch quilt: 0): the clothes lying along the seat: the torso, the hips, both legs (the far one a little higher), the shoes
        const pants = C.pants || '#2F3A5A', shoe = C.shoe || '#F4F4EE', xh = 0.42 * L + 1.35, Lg = (x, h) => P(x, h - 0.9);
        smooth(g, [Lg(1.3, 0.05), Lg(1.3, 1.05), Lg(xh - 0.3, 1.0), Lg(xh, 0.9), Lg(xh, 0.05)], top, shade(top, -0.38), lw);
        for (const [hk, col] of [[0.62, shade(pants, -0.1)], [0.36, pants]]) { const Hp = Lg(xh - 0.25, hk), K = Lg(xh + 0.3 * L, hk + 0.08), A2 = Lg(0.98 * L + 1.35, hk - 0.05); capL(g, Hp, K, 0.62 * r, col, shade(pants, -0.4)); capL(g, K, A2, 0.5 * r, col, shade(pants, -0.4));
          ellA(g, add(A2, dir, 0.28 * r), dir, 0.36 * r, 0.2 * r, shoe, shade(shoe, -0.4), lw); ellA(g, add(add(A2, dir, 0.3 * r), up, 0.22 * r), up, 0.3 * r, 0.16 * r, shoe, shade(shoe, -0.4), lw); }
        smooth(g, [Lg(xh - 0.45, 0.05), Lg(xh - 0.45, 1.0), Lg(xh + 0.15, 0.95), Lg(xh + 0.15, 0.05)], pants, shade(pants, -0.4), lw);
      } else { const q0 = Q.quilt; if (opt.couch) Q.quilt = '#8E7CC3'; try { quilt(g, P(1.35, -0.9), dir, up, [[0, 1.0], [0.3 * L, 0.95], [0.48 * L, 0.88], [0.62 * L, 0.62], [0.74 * L, 0.72], [0.9 * L, 0.5], [1.0 * L, 0.78], [1.04 * L, 0.6]], r, 0.32); } finally { Q.quilt = q0; } }   // a couch = a violet throw
      const S = P(0.95, -0.35), E = P(1.95, -0.55), Hc = P(2.55, 0.18), W = [Hc[0] - dir[0] * 0.22 * r + up[0] * 0.05 * r, Hc[1] - dir[1] * 0.22 * r + up[1] * 0.05 * r];
      hand(g, P(2.85, 0.22), dir, r);   // the far hand peeks past the near one
      capL(g, S, E, 0.42 * r, top, shade(top, -0.38)); capL(g, E, W, 0.34 * r, top, shade(top, -0.38)); hand(g, Hc, dir, r);
    } else if (lying) {   // seen from the foot end: shoulders across, the quilt toward the camera, both forearms folded on the belly
      const N = add(hd, [0, 1], 0.95 * r), sh = add(N, d2, 0.25 * r), L = Math.min(4 * r, 150 * s * 0.45), P = (x, h) => [sh[0] + d2[0] * x + nd[0] * h, sh[1] + d2[1] * x + nd[1] * h];
      ellA(g, add(hd, d2, -0.12 * r), nd, 1.5 * r, 0.75 * r, Q.pillow, shade(Q.pillow, -0.3), lw);
      smooth(g, [P(-0.4 * r, -1.2 * r), P(-0.4 * r, 1.2 * r), P(0.9 * r, 1.3 * r), P(0.9 * r, -1.3 * r)], top, shade(top, -0.38), lw);
      smooth(g, [P(0.5 * r, -1.75 * r), P(0.5 * r, 1.75 * r), P(0.5 * r + 0.5 * L, 1.85 * r), P(0.5 * r + L, 1.6 * r), P(0.5 * r + 1.08 * L, 0), P(0.5 * r + L, -1.6 * r), P(0.5 * r + 0.5 * L, -1.85 * r)], Q.quilt, shade(Q.quilt, -0.38), lw);
      smooth(g, [P(0.5 * r, -1.78 * r), P(0.5 * r, 1.78 * r), P(0.9 * r, 1.76 * r), P(0.9 * r, -1.76 * r)], Q.sheet, shade(Q.sheet, -0.3), lw);
      for (const k of [-1, 1]) { const S = P(0.1 * r, k * 1.1 * r), E = P(1.3 * r, k * 1.3 * r), Hc = P(1.75 * r, k * 0.35 * r); capL(g, S, E, 0.4 * r, top, shade(top, -0.38)); capL(g, E, Hc, 0.33 * r, top, shade(top, -0.38)); hand(g, Hc, nd.map((v) => -k * v), r); }
    } else if (side) {   // sitting up, side on: a pillow behind the back, the quilt over the legs down the bed
      const J = joints(H.P), hip = [H.P.x + J.H[0] * s * H.P.f, a.y + J.H[1] * s], dir = d2, up = [0, -1], P = (x, h) => [hip[0] + dir[0] * x * r + up[0] * h * r, hip[1] + dir[1] * x * r + up[1] * h * r];
      ellA(g, P(-0.8, 1.0), [dir[0] * 0.94 + 0.34 * Math.sign(dir[0] || 1) * 0, -0.34], 0.5 * r, 0.95 * r, Q.pillow, shade(Q.pillow, -0.3), lw);
      const L = (100 * s * 0.88) / r;
      quilt(g, P(-0.95, -0.35), dir, up, [[0, 0.62], [0.12 * L, 0.66], [0.3 * L, 0.72], [0.6 * L, 0.95], [0.85 * L, 0.62], [1.0 * L, 0.78], [1.06 * L, 0.3]], r, 0.32);
    } else {   // sitting up, seen from the foot end: the pillow behind the shoulders, the quilt over the lap toward the camera
      const J = joints(H.P), hip = [H.P.x + J.H[0] * s * H.P.f, a.y + J.H[1] * s], L = Math.min(2.6 * r, 100 * s * 0.4), P = (x, h) => [hip[0] + d2[0] * x + nd[0] * h, hip[1] + d2[1] * x + nd[1] * h - 0.15 * r];
      ellA(g, [hip[0], hip[1] - 1.75 * r], [1, 0], 1.3 * r, 0.7 * r, Q.pillow, shade(Q.pillow, -0.3), lw);
      smooth(g, [P(0, -1.6 * r), P(0, 1.6 * r), P(0.55 * L, 1.9 * r), P(L, 1.75 * r), P(1.08 * L, 0), P(L, -1.75 * r), P(0.55 * L, -1.9 * r)], Q.quilt, shade(Q.quilt, -0.38), lw);
      for (const k of [-0.6, 0.6]) ellA(g, P(0.55 * L, k * r), d2, 0.22 * L, 0.55 * r, 'rgba(255,255,255,0.17)');   // the knees under it
      smooth(g, [P(0, -1.62 * r), P(0, 1.62 * r), P(0.3 * r, 1.66 * r), P(0.3 * r, -1.66 * r)], Q.sheet, shade(Q.sheet, -0.3), lw);
    }
  };
  it._layer = 'k4bed'; return it;
}
