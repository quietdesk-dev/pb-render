// kit/lib/k4life.js (K4b 12-20): LIFE for K4 people, the natural way (no back-and-forth sway).
// Why: K4 removed the mocap sway; the Short went from 20.7% to 6.9% "active" seconds and the creator hates static Shorts.
// What it adds to every K4 pose (A.pose in poses.js calls k4life after the pose is built; o.life: 0 turns it off for one act):
//   1. WEIGHT SHIFTS: every 2-3.2 s (irregular, per person) the hips move onto the other leg in 0.55 s and HOLD there (never a sine).
//      Drawn by k4body.js as a side shift (P.k4w hips / P.k4ws shoulders / P.k4wn head); the ankles stay planted (FOOT SLIDE is untouched).
//      Seated: the shoulders shift instead (a lean onto one hip).
//   2. HEAD: a small look-aside (P.k4yaw <= 0.22) every 2.6-4 s, held; a small nod on stressed words when no hand is free.
//   3. TALKING GESTURES on the voice's stressed words (K4L.beats, from the timeline in short.js S0): a FREE hand (FREE table) lifts the
//      forearm, palm open, and settles back. Alternates hands when both are free.
//   4. PROP LIFT: a hand holding a prop lifts it a little while the line names it (prop 'box326b' -> 'box', 'boxes'; o.names overrides).
//   5. Blinks (people.js blinkAt) and breathing (people.js K4 base) were already there.
// Time: o._ta (the act's start, scene time, injected by X.who) + the act-local t. Seed: o._id.
import { joints, shoulderOf, reach } from '../wide/people.js';
import { clamp, lerp } from '../engine.js';
const { sin, abs, max, min, floor } = Math;
const ss = (x) => { const u = clamp(x); return u * u * u * (u * (u * 6 - 15) + 10); };
const bump = (t, t0, up, hold, dn) => ss((t - t0) / up) * (1 - ss((t - t0 - up - hold) / dn));
const rnd = (k, s) => { const v = sin(k * 12.9898 + s * 78.233) * 43758.5453; return v - floor(v); };
export const K4L = { beats: [], words: [], on: true, shift: 19, shiftSeat: 12, yaw: 0.3, shiftDur: 0.7 };   // K4b round 2: sized so the creator SEES it (round 1 at 11 u / 0.22 barely moved the motion gate)
// called by S0 for a K4 spec: every word [w, t0, t1] + the stressed-word onsets (content words, long words, the caption em words), >= 0.75 s apart
const STOP = new Set('the a an and or but so to of in on at by for from with as is are was were be been it its it\'s he she they his her their him them this that these those then than there here just only very too not no yes do does did has have had will would can could should one two'.split(' '));
export function k4Words(T, em = []) {
  const W = T.lines.flatMap((L) => L.words.map(([w, a, b]) => [String(w).toLowerCase().replace(/[^a-z0-9']/g, ''), +a, +b])), E = new Set(em.map((e) => String(e).toLowerCase()));
  K4L.words = W; const st = W.filter(([w, a, b]) => w && !STOP.has(w) && (E.has(w) || w.length >= 5 || b - a >= 0.32)).map(([, a]) => a).sort((x, y) => x - y), out = [];
  for (const t of st) if (!out.length || t - out[out.length - 1] >= 0.75) out.push(t); K4L.beats = out; return out;
}
// which hands a pose leaves FREE for a talking gesture ('' = none); poses not listed get no gesture (nod instead)
const FREE = { stand: 'FB', holdCup: 'B', holdUp: 'B', point: 'B', carryBag: 'B', docTool: 'B', phoneCall: 'B', sitChair: 'F', sitCouch: 'F', armSling: 'B', crutches: '', talk: '' };
const LIFT = /^(holdUp|holdCup|phone|docTool)$/;   // poses whose held prop lifts when the line names it
// poses that get no life at all (they move by themselves, lie, bend or travel)
const NOLIFE = /^(walk|run|lie|fall|getUp|sitDown|standUp|bendOver|stuckBent|tieShoe|kneelLift|openDoor|hug|docSqueeze|patBack|standOnChair|cheer|shocked|carryBags|drive)/;
export function k4life(P, t, o, name, limitArm) {
  if (!K4L.on || o.life === 0 || NOLIFE.test(name) || P.seatless || P.floor || P.rot) return P;
  let T = (o._ta ?? 0) + t; const s = String(o._id || 'x').split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 97 + 1, seated = !!P.seat, amp = o.lifeK ?? 1;
  // events e_1 < e_2 < ... (irregular gaps); the value eases from v_{k-1} to v_k over `dur` after e_k and HOLDS until e_{k+1}
  const sched = (first, gap, jit, pick, dur, salt) => { let k = 0, tk = -1e9, vp = 0, vc = 0, e = first; while (e <= T && k < 600) { k++; vp = vc; vc = pick(k); tk = e; e += gap + jit * rnd(k + salt, s); } return lerp(vp, vc, ss((T - tk) / dur)); };
  // 1. weight shift: onto one leg, hold, onto the other (sometimes back to the middle)
  // (one MOVE = the weight shift, then the head follows 0.35 s later: ~1.3 s of connected motion, then a still hold of 1-2 s)
  const first = 0.3 + 0.8 * rnd(1, s), pickW = (k) => (rnd(k, s) < 0.15 ? 0 : (k % 2 ? 1 : -1) * (0.7 + 0.3 * rnd(k + 50, s)));
  { const w = sched(first, 2.0, 0.9, pickW, K4L.shiftDur, 9) * amp;
    if (seated) { P.k4w = 0; P.k4ws = w * K4L.shiftSeat; P.k4wn = w * K4L.shiftSeat * 1.1; }
    else { P.k4w = w * K4L.shift; P.k4ws = w * K4L.shift * 0.6; P.k4wn = w * K4L.shift * 0.55; } }
  // 2. head: a held look-aside, on its own clock
  { const T0 = T; T = T0 - 0.35; P.k4yaw = sched(first, 2.0, 0.9, (k) => [0, 1, 0, -0.8][(k + s) % 4] * K4L.yaw * (0.7 + 0.3 * rnd(k + 20, s)), 0.45, 9) * amp; T = T0; }   // the same clock as the shifts (salt 9), 0.35 s behind
  // 3. gestures on stressed words (the free hand), else a small nod
  const free = (o.free ?? FREE[name] ?? '').split('').filter((sd) => !(P.hold && P.hold[sd]));
  let bi = -1, kb = 0; K4L.beats.forEach((b, i) => { const k = bump(T, b - 0.12, 0.24, 0.38, 0.42); if (k > kb) { kb = k; bi = i; } });
  if (kb > 0.001) {
    const sd = free.length ? free[bi % free.length] : null, va = 0.55 + 0.45 * rnd(bi, s);   // each beat a different height: back-to-back beats keep the hand moving
    if (sd) { const J = joints(P), S = shoulderOf(P), C0 = J['C' + sd], h0 = J['h' + sd], G = seated ? [S[0] + 20, S[1] + 36] : [S[0] + 18, S[1] + 38], k = kb * va * amp;   // forearm forward-up at the SIDE (k4body puts it out by P.k4g)
      (P.k4g = P.k4g || {})[sd] = k;
      reach(P, sd, [lerp(C0[0], G[0], k), lerp(C0[1], G[1], k)], lerp(h0, 1.25, k)); if (limitArm) limitArm(P, sd); P['h' + sd] = k > 0.35 ? 'palm' : P['h' + sd]; }
    P.head -= 0.06 * kb * va * amp; }
  // 4. prop lift while the line names the prop
  if (LIFT.test(name)) for (const sd of ['F', 'B']) { const H = P.hold && P.hold[sd]; if (!H) continue; const nm = (o.names || [String(H.name || o.prop || '').toLowerCase().replace(/\d+[a-z]?$/, '')]).filter(Boolean);
    let kl = 0; for (const [w, a] of K4L.words) if (nm.some((n) => n.length >= 3 && w.startsWith(n))) kl = max(kl, bump(T, a - 0.15, 0.25, 0.5, 0.35));
    if (kl > 0.001) { const J = joints(P), C0 = J['C' + sd], h0 = J['h' + sd]; reach(P, sd, [C0[0] + 2 * kl * amp, C0[1] - 9 * kl * amp], h0); if (limitArm) limitArm(P, sd, { hold: 1 }); } }
  return P;
}
