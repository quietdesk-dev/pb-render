// kit/wide/people.js: the flat 2D Powerbound cast for LONG videos (16:9), side-on, house style (round black head disc, big white
// eyes, black gloves with a light edge). A joint-angle rig: actions give angles (mocap clips baked by bake2d.mjs) or targets
// (two-bone IK with the elbow/knee on the natural side). Held props sit IN the hand (the palm behind, the fingers in front = a wrap)
// and every frame logs the hand checks: GRIP (hand on the grip point), TARGET (prop at its target), ELBOW/KNEE/WRIST limits, FLOP.
// Units: u (about 1 cm of the 3D rig); 1 u = PX * s screen px. Angles: 0 = pointing down, + = toward the facing side.
import { clamp, lerp, E, noise, circ, ell, line, rr, poly, shade } from '../engine.js';
import { SIZE, ADULT_IN } from '../sizes.js';
const { sin, cos, PI, hypot, atan2, abs, min, max } = Math;
export const PX = 2.4;
// REAL SIZE: an adult stands 235.5 u (floor to the top of the head) = 5 ft 9 in, so 1 inch = U_IN u (8.2 px at zoom 1, s = 1)
export const STAND_U = 235.5, U_IN = STAND_U / ADULT_IN;
let CL = null; export const LEN = { torso: 74, neck: 34, ua: 36.7, fa: 36.2, th: 50.3, sh: 50.1 };
export async function loadClips(url = '/kit/wide/clips2d.json') {
  if (CL) return CL; const j = await (await fetch(url, { cache: 'no-store' })).json(); CL = j.clips; Object.assign(LEN, j.len);
  for (const c of Object.values(CL)) {   // light 1-2-1 smoothing of every angle (removes single-frame projection pops)
    const F = c.f, n = F.length, S = F.map((q) => q.slice());
    for (let i = 0; i < n; i++) { const a = F[c.loop ? (i - 1 + n) % n : max(0, i - 1)], b = F[i], d = F[c.loop ? (i + 1) % n : min(n - 1, i + 1)];
      for (let k = 2; k < 12; k++) S[i][k] = b[k] + (wrap(a[k] - b[k]) + wrap(d[k] - b[k])) / 4; }
    for (const q of S) { q[2] = -q[2]; q[3] = -q[3]; }   // the bake stored the torso lean + head tilt with the sign flipped
    c.f = S;
  }
  calibrate(); return CL;
}
export const wrap = (a) => atan2(sin(a), cos(a));
const alerp = (a, b, u) => a + wrap(b - a) * u;
const V = (a, l = 1) => [sin(a) * l, cos(a) * l];
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const dirTo = (p, q) => atan2(q[0] - p[0], q[1] - p[1]);
const dist = (p, q) => hypot(q[0] - p[0], q[1] - p[1]);
const sm = (x) => E.inOut(clamp(x));
const seg = (t, a, b) => sm((t - a) / (b - a));

// ---------- the cast (characters/*.md, house style) ----------
export const CAST = {
  you: { top: '#17B3A6', kind: 'hoodie', pants: '#2F4C82', shoe: '#F4F4EE', sole: '#BFC7D2', s: 1 },
  jax: { top: '#C9252F', sleeve: '#F1E6CF', kind: 'varsity', pants: '#3A5A8C', shoe: '#7A4A26', sole: '#3B2A1C', s: 1.08, wide: 1.15 },
  theo: { top: '#9AA0A8', kind: 'apron', apron: '#D23A30', pants: '#3D4250', shoe: '#2E2E33', sole: '#55565E', hair: 'cap', hat: '#2C3E66', s: 1, slim: 0.92 },
  maya: { top: '#F2A0B8', kind: 'sweater', pants: '#8FB0DA', shoe: '#F6F6F2', sole: '#C9CED6', hair: 'wavy', hairCol: '#2A1A14', s: 0.95 },
  rosie: { top: '#F7C626', kind: 'raincoat', pants: '#F7C626', shoe: '#3A7FD6', sole: '#2A5DA6', s: 0.72, boots: 1 },
  grandpa: { top: '#EDE3C8', kind: 'shirt', sleeveShort: 1, pants: '#B9946A', shoe: '#6B4A2E', sole: '#3A2A1E', hair: 'bucket', hat: '#2E8B3E', hat2: '#F2C230', s: 0.94, stoop: 0.06, tash: 1 },
  priya: { top: '#5C6C8A', kind: 'vest', vest: '#2F7FD8', pants: '#34405A', shoe: '#F2F2F2', sole: '#C3CAD3', hair: 'bun', hairCol: '#1A1210', s: 0.95 },
  host: { top: '#D8262E', kind: 'blazer', inner: '#1E1E22', pants: '#24262E', shoe: '#F4F4F4', sole: '#C3C9D0', s: 1 },
  shaw: { top: '#2F5A3E', kind: 'coat', inner: '#8D939B', pants: '#30343C', shoe: '#2A2A2E', sole: '#4A4A50', hair: 'bob', hairCol: '#2B1D16', s: 0.97 },
};
// LOOK (A2, 12-16): opt-in hooks for the 'real cartoon' people (kit/lib/real.js sets them; a cast entry with look: 'real' uses them). Unset = the old look.
export const LOOK = { head: null, torso: null, neck: null, body: null, body4: null };   // K2 12-19: + body (kit/lib/k2body.js: tapered arms, real hands, per-frame arm layering)   // K1 12-18: + neck (drawn BEFORE the torso, so the shirt's neckline sits over its base)
// ---------- real people: a short 'person' spec -> a cast entry = a flat cartoon caricature in our style (drawn by code; no photos, no logos) ----------
// person({ skin, hair: 'crop'|'swept', hairCol, beard: 'full'|'stubble'|'tash'|null, beardCol, ht (height in inches; 69 = 5 ft 9 in), build: 'slim'|'wide',
//          top: 'jersey' (or any CAST kind), col, stripes: [c1, c2], sleeve, trim, num, numCol, shorts, socks, shoe, sole, headband })
// The black-head look stays for generic / made-up people; a video about a real person uses person() so viewers know who it is.
export function person(d) {
  const top = d.top || 'jersey';
  return { real: 1, skin: d.skin, hair: d.hair || 'crop', hairCol: d.hairCol || '#151012', beard: d.beard || null, beardCol: d.beardCol || d.hairCol || '#151012', brow: d.brow || d.hairCol || '#151012',
    kind: top, top: d.col || '#FFFFFF', stripes: d.stripes || null, sleeve: d.sleeve || (d.stripes ? d.stripes[0] : undefined), trim: d.trim || '#FFFFFF', num: d.num, numCol: d.numCol || '#FFFFFF',
    sleeveShort: d.sleeveShort ?? top === 'jersey', pants: d.shorts || d.pants || '#22242C', shorts: !!d.shorts, socks: d.socks || null, shoe: d.shoe || '#F4F4EE', sole: d.sole || '#C3C9D0',
    headband: d.headband || null, s: d.ht ? d.ht / ADULT_IN : (d.h || 1), wide: d.build === 'wide' ? 1.12 : 1, slim: d.build === 'slim' ? 0.93 : 1 };
}
// the two test caricatures: IShowSpeed (dark-brown skin, short crop + line-up, thin moustache, slim, red #7 kit = his Ronaldo fandom),
// Messi (light skin, brown swept-back hair, full brown beard, short build, sky-blue/white stripes #10, black shorts)
CAST.speed = person({ skin: '#6E4631', hair: 'crop', hairCol: '#121010', beard: 'tash', ht: SIZE.speed[0], build: 'slim', col: '#D11F2D', trim: '#1E8A43', num: 7, numCol: '#F6E7A6', shorts: '#1E8A43', socks: '#D11F2D', shoe: '#F4F4EE', sole: '#1E1E22' });
CAST.messi = person({ skin: '#EDB892', hair: 'swept', hairCol: '#6A4327', beard: 'full', beardCol: '#5C3A22', ht: SIZE.messi[0], col: '#FFFFFF', stripes: ['#86C5EE', '#FFFFFF'], trim: '#1E2A4A', num: 10, numCol: '#1E2A4A', shorts: '#1C1C22', socks: '#FFFFFF', shoe: '#F2C230', sole: '#1E1E22' });

// ---------- mocap sampling ----------
export function sampleClip(name, t) {
  const c = CL && CL[name]; if (!c) return null;
  let u = t * 30; const n = c.n; if (c.loop) u = ((u % n) + n) % n; else u = clamp(u, 0, n - 1);
  const i = Math.floor(u), f = u - i, j = c.loop ? (i + 1) % n : min(n - 1, i + 1), A = c.f[i], B = c.f[j];
  const q = A.map((a, k) => (k >= 2 && k < 12 ? alerp(a, B[k], f) : lerp(a, B[k], f)));
  return { rx: q[0], ry: q[1], lean: q[2], head: q[3], aF: [q[4], q[5], 0], aB: [q[6], q[7], 0], lF: [q[8], q[9], q[12]], lB: [q[10], q[11], q[13]], dur: c.dur, speed: c.speed };
}
// K4 12-20 (creator: "why do they always sway back and forth?"): while a K4 pose is being built (K4S.cur set by ACTIONS.pose in poses.js), the
// still clips (idle, idle2, talk1, sitIdle, sitTalk) are sampled at ONE frame + a slow breath (no hip / lean sway). Locomotion clips play as before.
export const K4S = { cur: null, still: new Set(['idle', 'idle2', 'talk1', 'sitIdle', 'sitTalk']) };
const breathe = (p, t) => { const b = sin(t * 2 * PI / 3.8); p.lean += 0.006 * b; p.head -= 0.008 * b; return p; };
// K4 FOOT LOCK: the root travels exactly as far as the planted (lowest) foot pushes back, so a K4 walk / run never skates (the old dx = clip speed
// moved the body ~1.5x faster than the feet: the planted foot slid ~60 u a step). Table per clip, one loop, built once.
const FL = {};
export function footLockDx(clip, tau) { const c = CL && CL[clip]; if (!c) return 0; let T = FL[clip];
  if (!T) { const n = 240, dt = c.dur / n, R = [0]; let acc = 0; for (let i = 0; i < n; i++) { const A = joints(base0(i * dt, clip)), B = joints(base0((i + 1) * dt, clip)), sd = A.AF[1] >= A.AB[1] ? 'F' : 'B'; acc += max(0, A['A' + sd][0] - B['A' + sd][0]); R.push(acc); } T = FL[clip] = { R, n, dur: c.dur }; }
  const k = Math.floor(tau / T.dur), u = (tau - k * T.dur) / T.dur * T.n, i = Math.min(T.n - 1, Math.floor(u)), f = u - i; return k * T.R[T.n] + lerp(T.R[i], T.R[i + 1], f); }
const base = (t, clip = 'idle') => { if (K4S.cur && K4S.still.has(clip)) { const q = base0(0.4, clip); return breathe(q, t); } return base0(t, clip); };
export const baseK4 = (t, clip = 'idle') => base(t, clip);   // K4b 12-20: acts.js builds its acts on this while a K4 pose is built (holdUp's idle2 swayed)
const base0 = (t, clip = 'idle') => { const p = sampleClip(clip, t) || { rx: 0, ry: -98, lean: 0, head: 0, aF: [0.05, 0.35, 0], aB: [-0.05, 0.3, 0], lF: [0.05, -0.05, 0], lB: [-0.05, -0.08, 0] };
  return { ...p, hF: 'open', hB: 'open', ex: 'neutral', look: 0, mouth: 0, hold: {}, back: [], front: [], grips: [], targets: [], dx: 0 }; };

// ---------- IK ----------
export const shoulderOf = (P) => [P.rx + sin(P.lean) * LEN.torso, P.ry - cos(P.lean) * LEN.torso];
export const headOf = (P) => { const S = shoulderOf(P), a = P.lean + P.head; return [S[0] + sin(a) * LEN.neck, S[1] - cos(a) * LEN.neck]; };
export const mouthOf = (P) => { const H = headOf(P), a = P.lean + P.head; return [H[0] + cos(a) * 15 - sin(a) * 15, H[1] + sin(a) * 15 + cos(a) * 15]; };
function twoBone(S, T, a, b, side) {   // side +1: the joint bends so the second bone turns forward (elbow); -1: backward (knee)
  let d = dist(S, T); const dm = (a + b) * 0.998; const ang = dirTo(S, T); if (d > dm) d = dm; if (d < 1e-3) d = 1e-3;
  const c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), off = Math.acos(c);
  const u = side > 0 ? ang - off : ang + off, E1 = add(S, V(u, a)), T2 = add(S, V(ang, d)); return [u, dirTo(E1, T2), dist(S, T) > dm + 0.5];
}
const HR = 6.5;   // wrist -> hand centre
// put the hand CENTRE at C with hand direction h (wrist->knuckles): returns [u, f, w]; leans the body in when out of reach (auto-fix)
export function reach(P, side, C, h, soft = true) {
  let hh = h;
  for (let k = 0; k < 8; k++) {
    const S = shoulderOf(P), Wr = add(C, V(hh, -HR)), [u, f, far] = twoBone(S, Wr, LEN.ua, LEN.fa, 1), w = wrap(hh - f);
    if (soft && abs(w) > 0.96) { hh = f + clamp(w, -0.9, 0.9); continue; }   // auto-fix: no bent-back wrist
    if (!far || k === 7) { P['a' + side] = [u, f, wrap(hh - f)]; return P['a' + side]; }
    P.lean += Wr[0] > S[0] ? 0.06 : -0.06;   // auto-fix: out of reach -> lean in
  }
}
// elbow flexion of an arm (rad) and its excess over the natural range
const flex = (a) => wrap(a[1] - a[0]);
export function legTo(P, side, F) { const H = [P.rx, P.ry], [t, s] = twoBone(H, F, LEN.th, LEN.sh, -1); P['l' + side] = [t, s, 0]; }
// prop pose: grip point at hand centre; returns world point of a prop-local point
const HELD = {}; export const PK = 1.8;   // props are designed at PK x their units; calibrate() then sizes every one to its REAL size (sizes.js)
let PKc = PK; const castS = (a) => ((CAST[a.who] || CAST.you).s || 1);   // PK for the person being posed / drawn: real size does not shrink with a kid
export const setPropScale = (a) => { PKc = PK / castS(a); };
export const propK = (a) => PK / castS(a);
export const propPt = (C, a, q) => [C[0] + q[0] * cos(a) + q[1] * sin(a), C[1] - q[0] * sin(a) + q[1] * cos(a)];
// hold prop `name` in hand `side` so that its use point lands on target M with the prop's down-axis at angle a. Wrist-limit auto-fix:
// the prop angle is pulled back until the wrist is natural, then the grip is re-solved (the use point stays on the target).
const gripC = (H, M, aa) => { const U = [H.use[0] * PKc, H.use[1] * PKc]; return [M[0] - (U[0] * cos(aa) + U[1] * sin(aa)), M[1] - (-U[0] * sin(aa) + U[1] * cos(aa))]; };
function bestAngle(P, side, H, a, Cof, eMax = 2.45) {   // try prop angles near the wish: cost = elbow over 140 deg + wrist over 50 deg + distance from the wish
  let best = null; const lean0 = P.lean;
  for (let k = -10; k <= 10; k++) { const aa = a + k * 0.09; P.lean = lean0; const C = Cof(aa), A = reach(P, side, C, aa - H.rot, false); const e = flex(A), w = wrap(A[2]);
    const cost = max(0, e - eMax) * 6 + max(0, -e) * 6 + max(0, abs(w) - 0.87) * 4 + abs(k) * 0.02 + abs(P.lean - lean0) * 0.5; if (!best || cost < best.c) best = { c: cost, aa, lean: P.lean }; }
  P.lean = best.lean; reach(P, side, Cof(best.aa), best.aa - H.rot, false); return best.aa;
}
export function useAt(P, side, name, M, a, on = true, use = null, eMax = 2.45) {
  const H = use ? { ...HELD[name], use } : HELD[name], aa = bestAngle(P, side, H, a, (x) => gripC(H, M, x), eMax);
  P.hold[side] = { name, a: aa }; P['h' + side] = 'grip'; if (on) P.targets.push({ side, name, at: M, use: H.use });
  return aa;
}
export function holdAt(P, side, name, C, a) { const H = HELD[name], aa = bestAngle(P, side, H, a, () => C); P.hold[side] = { name, a: aa }; P['h' + side] = 'grip'; return aa; }
// plant both feet on the floor (x in u, lift = how far a foot is off the floor)
const plant = (P, xF, xB, lF = 0, lB = 0) => { legTo(P, 'F', [xF, -lF]); legTo(P, 'B', [xB, -lB]); };

// ---------- held props, side-on, in u (origin = the grip point; +y = the prop's down axis) ----------
const RIM = 'rgba(255,255,255,0.55)';
HELD.bottle = { rot: -PI / 2, use: [0, -15], band: 8.5, draw(g) { rr(g, -4, -8, 8, 21, 3); g.fillStyle = 'rgba(150,215,255,0.92)'; g.fill(); rr(g, -2.2, -14, 4.4, 7, 1.5); g.fillStyle = 'rgba(150,215,255,0.92)'; g.fill(); rr(g, -2.6, -16.5, 5.2, 3.4, 1); g.fillStyle = '#2A7BE4'; g.fill(); rr(g, -4, -1, 8, 6, 0); g.fillStyle = '#2A7BE4'; g.fill(); line(g, [[-2.2, -6], [-2.2, 11]], 'rgba(255,255,255,0.75)', 1.1); } };
HELD.can = { rot: -PI / 2, use: [-2.6, -7.5], band: 7.5, draw(g) { rr(g, -3.6, -7, 7.2, 14, 1.4); g.fillStyle = '#E8473B'; g.fill(); rr(g, -3.6, -7.6, 7.2, 1.6, 0.8); g.fillStyle = '#C9CED6'; g.fill(); rr(g, -3.6, 6, 7.2, 1.4, 0.7); g.fillStyle = '#C9CED6'; g.fill(); poly(g, [[0.6, -4], [-1.8, 0.6], [0, 0.6], [-0.8, 4], [1.8, -0.8], [0, -0.8]], '#FFE14D'); } };
HELD.cup = { rot: -PI / 2, use: [-4.4, -6.5], band: 7, draw(g) { g.beginPath(); g.arc(5.6, 0, 3.2, 0, 2 * PI); g.lineWidth = 1.6; g.strokeStyle = '#F4F1EA'; g.stroke(); poly(g, [[-4.6, -6], [4.6, -6], [3.8, 6], [-3.8, 6]], '#F4F1EA'); rr(g, -4.6, -1.5, 9.2, 3.5, 0); g.fillStyle = '#3BA0E6'; g.fill(); ell(g, 0, -6, 4.6, 0.9, 0, '#5A3A26'); } };
// a bite mark: keep x > x0 with a scalloped edge (n tooth arcs cut INTO the food)
function biteClip(g, x0, h, n) { g.beginPath(); g.moveTo(x0, -h); g.lineTo(40, -h); g.lineTo(40, h); g.lineTo(x0, h); const st = 2 * h / n; for (let i = 0; i < n; i++) g.arc(x0, h - st * (i + 0.5), st / 2, PI / 2, -PI / 2, true); g.closePath(); g.clip(); }
HELD.sandwich = { rot: -PI / 2, use: [-6.8, 0], useOf: (o) => [-6.4 + 3.4 * (o.bite || 0), 0], band: 6, draw(g, o = {}) { const b = o.bite || 0; g.save(); if (b) biteClip(g, -7 + 3.4 * b, 6, 3);
  rr(g, -7, -4.5, 14, 3.2, 1.6); g.fillStyle = '#E3A65A'; g.fill(); rr(g, -7.4, -1.6, 14.8, 1.4, 0.7); g.fillStyle = '#5DBB46'; g.fill(); rr(g, -7, -0.4, 14, 1.6, 0.6); g.fillStyle = '#D9443A'; g.fill(); rr(g, -7, 1.2, 14, 1.2, 0.5); g.fillStyle = '#F4D04A'; g.fill(); rr(g, -7, 2.4, 14, 2.6, 1.2); g.fillStyle = '#E3A65A'; g.fill(); g.restore(); } };
HELD.apple = { rot: -PI / 2, r: 4.6, use: [-4.6, 0], useOf: (o) => [-4.2 + 2.3 * (o.bite || 0), 0], band: 6.5, draw(g, o = {}) { const b = o.bite || 0; g.save(); if (b) biteClip(g, -4.6 + 2.3 * b, 5, 2);
  circ(g, 0, 0, 4.6, '#E23B3B'); if (b) { g.save(); g.beginPath(); g.rect(-6, -6, 12, 12); g.clip(); circ(g, -4.6 + 2.3 * b - 0.4, 0, 2.2, '#FFF3D6'); g.restore(); } g.restore(); line(g, [[0, -4.4], [0.6, -6.6]], '#6B3E22', 0.9); ell(g, 2, -6.4, 1.6, 0.8, -0.5, '#5EBB46'); ell(g, 1.6, -1.6, 1, 1.6, 0.3, 'rgba(255,255,255,0.5)'); } };
HELD.phone = { rot: -PI / 2, use: [-1.6, -5], band: 4.2, draw(g) { rr(g, -1.6, -13, 3.2, 17, 1.2); g.fillStyle = '#1B1F2A'; g.fill(); line(g, [[-1.8, -12], [-1.8, 3]], '#8FE0FF', 2.2); g.save(); g.globalAlpha = 0.35; ell(g, -4, -5, 3, 8, 0, '#9FE6FF'); g.restore(); } };
function drawBB(g, o = {}) { g.save(); g.rotate(o.spin || 0); circ(g, 0, 0, 6.2, '#EF7A2E'); g.strokeStyle = '#3A1E10'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-6.2, 0); g.lineTo(6.2, 0); g.moveTo(0, -6.2); g.lineTo(0, 6.2); g.stroke(); g.beginPath(); g.arc(-8.5, 0, 6.2, -0.75, 0.75); g.stroke(); g.beginPath(); g.arc(8.5, 0, 6.2, PI - 0.75, PI + 0.75); g.stroke(); g.restore(); }
HELD.ball = { rot: -PI / 2, use: [0, 0], band: 0, r: 6.2, draw(g, o = {}) { g.save(); g.rotate(o.spin || 0); circ(g, 0, 0, 6.2, '#F7F4EC'); g.lineWidth = 0.6; g.strokeStyle = '#B9B2A2'; g.stroke();
  g.lineWidth = 1.1; g.strokeStyle = '#D23A30'; g.beginPath(); g.arc(-8.6, 0, 6.2, -0.62, 0.62); g.stroke(); g.beginPath(); g.arc(8.6, 0, 6.2, PI - 0.62, PI + 0.62); g.stroke(); g.restore(); } };
HELD.trophy = { rot: PI, use: [0, -14], band: 6, draw(g) { rr(g, -6, 5, 12, 4, 1); g.fillStyle = '#6B4A2E'; g.fill(); rr(g, -1.6, -3, 3.2, 8, 1); g.fillStyle = '#E8B730'; g.fill(); g.beginPath(); g.moveTo(-7, -17); g.lineTo(7, -17); g.quadraticCurveTo(6.4, -4, 0, -3); g.quadraticCurveTo(-6.4, -4, -7, -17); g.fillStyle = '#F6C93A'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#E8B730'; g.beginPath(); g.arc(-7.4, -12.5, 3, PI * 0.5, PI * 1.5); g.stroke(); g.beginPath(); g.arc(7.4, -12.5, 3, -PI * 0.5, PI * 0.5); g.stroke(); ell(g, -2.6, -12, 1.2, 3, 0, 'rgba(255,255,255,0.6)'); } };
HELD.basketball = { rot: -PI / 2, use: [0, 0], band: 0, r: 6.2, draw: drawBB };
HELD.medball = { rot: -PI / 2, use: [0, 0], band: 0, r: 8, draw(g, o = {}) { g.save(); g.rotate(o.spin || 0); circ(g, 0, 0, 8, '#3A3F4A'); g.lineWidth = 1.4; g.strokeStyle = '#E23B3B'; g.beginPath(); g.arc(0, 0, 7.3, -0.6, 0.6); g.stroke(); g.beginPath(); g.arc(0, 0, 7.3, PI - 0.6, PI + 0.6); g.stroke(); line(g, [[-5.6, 0], [5.6, 0]], '#23272F', 1.6); ell(g, -2.6, -3.6, 2, 1.2, -0.5, 'rgba(255,255,255,0.35)'); g.restore(); } };
HELD.frisbee = { rot: -PI / 2, use: [0, 0], band: 0, r: 2.4, draw(g, o = {}) { ell(g, 0, 0, 9, 2.4, 0, '#E8473B'); ell(g, 0, -0.7, 6.2, 1.1, 0, '#FF8A7A'); const c = cos(o.spin || 0); line(g, [[-6 * c, 0.6], [6 * c, 0.6]], 'rgba(255,255,255,0.75)', 0.8); } };
HELD.rock = { rot: -PI / 2, use: [0, 0], band: 0, r: 3.4, draw(g, o = {}) { g.save(); g.rotate(o.spin || 0); poly(g, [[-4, -1.5], [-2, -3.6], [2.4, -3.4], [4.4, -0.6], [3, 2.6], [-1.6, 3], [-4.2, 1.4]], '#8D939B'); ell(g, -1, -1.6, 1.6, 0.8, 0, 'rgba(255,255,255,0.35)'); g.restore(); } };
HELD.soccer = { rot: -PI / 2, use: [0, 0], band: 0, r: 6, draw(g, o = {}) { g.save(); g.rotate(o.spin || 0); circ(g, 0, 0, 6, '#FAFAFA'); g.save(); g.beginPath(); g.arc(0, 0, 6, 0, 2 * PI); g.clip();
  poly(g, [[0, -2.1], [2, -0.65], [1.25, 1.7], [-1.25, 1.7], [-2, -0.65]], '#1E1E22'); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 - PI / 2; circ(g, cos(a) * 5.6, sin(a) * 5.6, 1.6, '#1E1E22'); } g.restore(); g.lineWidth = 0.6; g.strokeStyle = '#3A3A40'; g.beginPath(); g.arc(0, 0, 6, 0, 2 * PI); g.stroke(); g.restore(); } };
export { HELD };

// ---------- REAL SIZE (sizes.js): each prop's drawn size is measured once in pixels, then the prop is scaled to its real size ----------
// SCALE.log collects every real-size thing drawn in a frame (screen px of its main dimension); wide.js compares it with the people near it.
export const SCALE = { on: false, log: [] };
export function scaleMark(g, name, px, o = {}) { if (!SCALE.on) return; const m = g.getTransform(), s = hypot(m.a, m.b); SCALE.log.push({ name, px: px * s, x: m.e, y: m.f, ...o }); }
export const NAT = {};
function calibrate() {
  if (typeof OffscreenCanvas === 'undefined') return; const N = 1000, S = 20, c = new OffscreenCanvas(N, N), g = c.getContext('2d', { willReadFrequently: true });
  for (const [nm, H] of Object.entries(HELD)) { if (H._k) continue; const Rw = SIZE[nm]; if (!Rw) throw new Error('sizes.js has no real size for the prop ' + nm);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, N, N); g.setTransform(S, 0, 0, S, N / 2, N / 2); H.draw(g, {});
    const d = g.getImageData(0, 0, N, N).data; let x0 = N, x1 = -1, y0 = N, y1 = -1;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (d[(y * N + x) * 4 + 3] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const wx = (x1 - x0 + 1) / S, wy = (y1 - y0 + 1) / S, nat = Rw[1] === 'w' ? wx : Rw[1] === 'd' ? max(wx, wy) : wy, k = Rw[0] * U_IN / (nat * PK);
    NAT[nm] = { nat, wx, wy, k }; const d0 = H.draw, u0 = H.useOf;
    H.draw = (gg, o = {}) => { gg.save(); gg.scale(k, k); d0(gg, o); gg.restore(); scaleMark(gg, nm, nat * k); };
    H.use = H.use.map((v) => v * k); if (u0) H.useOf = (o) => u0(o).map((v) => v * k); H.band = (H.band || 0) * k; H.r = (H.r ?? wy / 2) * k; H.small = max(wx, wy) * k * PK < 22; H._k = k; }   // small = under ~6.4 in: the hand shows it (thin fingers)
}
// furniture the actions use, in u at s = 1 (sizes.js inches x U_IN)
const IU = (name) => SIZE[name][0] * U_IN;
export const SEAT_U = IU('chairSeat'), TABLE_U = IU('table'), DOOR_H = IU('door'), DOOR_W = IU('doorW'), KNOB_U = IU('doorKnob');
const SEAT_CLIP = 73;   // the baked sit clips put the seat at 73 u (21 in); a real seat is 18 in, so the hip comes down and the feet stay planted
function lowerSeat(P) { const q = clamp((P.ry + 97) / 15), d = (SEAT_CLIP - SEAT_U) * q; if (d < 0.01) return; const J = joints(P); P.ry += d; legTo(P, 'F', J.AF); legTo(P, 'B', J.AB); }

// ---------- side-on furniture / world pieces (drawn by the actions, in u, ground y = 0) ----------
export const W2 = {
  chair(g, x, col = '#C9773A') { const c = col, sy = -SEAT_U, bk = -IU('chairBack'); rr(g, x - 20, sy, 40, 7, 2.5); g.fillStyle = c; g.fill(); rr(g, x - 22, bk, 6, sy - bk + 7, 2.5); g.fillStyle = shade(c, -0.12); g.fill(); line(g, [[x - 17, sy + 7], [x - 19, 0]], shade(c, -0.25), 3.6); line(g, [[x + 16, sy + 7], [x + 18, 0]], shade(c, -0.25), 3.6); line(g, [[x - 17, sy * 0.45], [x + 16, sy * 0.45]], shade(c, -0.3), 2.4);
    g.save(); g.translate(x, 0); scaleMark(g, 'chairSeat', SEAT_U); scaleMark(g, 'chairBack', -bk); g.restore(); },
  table(g, x, w = 60, h = TABLE_U, col = '#E7B46E') { g.save(); g.translate(x, 0); scaleMark(g, 'table', h); g.restore(); rr(g, x - w / 2, -h, w, 5, 1.5); g.fillStyle = col; g.fill(); rr(g, x - w / 2 + 2, -h + 5, w - 4, 4, 1); g.fillStyle = shade(col, -0.15); g.fill(); for (const s of [-1, 1]) line(g, [[x + s * (w / 2 - 6), -h + 6], [x + s * (w / 2 - 6), 0]], shade(col, -0.3), 3.4); },
  crate(g, x, w = 46, h = 42, nm = 'stepCrate') { g.save(); g.translate(x, 0); scaleMark(g, nm === 'crate' ? 'crate' : 'stepCrateH', h); scaleMark(g, nm === 'crate' ? 'crateW' : 'stepCrate', w); g.restore(); rr(g, x - w / 2, -h, w, h, 2); g.fillStyle = '#C98B4A'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#8E5A2A'; g.strokeRect(x - w / 2 + 2, -h + 2, w - 4, h - 4); line(g, [[x - w / 2 + 3, -h + 3], [x + w / 2 - 3, -3]], '#8E5A2A', 2.2); line(g, [[x - w / 2 + 3, -3], [x + w / 2 - 3, -h + 3]], '#8E5A2A', 2.2); },
  box(g, x, y, w = 40, h = 32) { g.save(); g.translate(x, y); scaleMark(g, 'boxSmall', w); scaleMark(g, 'boxSmallH', h); g.restore(); rr(g, x - w / 2, y - h / 2, w, h, 1.5); g.fillStyle = '#D9A566'; g.fill(); rr(g, x - w / 2, y - h / 2, w, 4, 1); g.fillStyle = '#C48F52'; g.fill(); rr(g, x - 3, y - h / 2, 6, h, 0); g.fillStyle = 'rgba(240,226,190,0.8)'; g.fill(); line(g, [[x - w / 2 + 3, y + 3], [x - w / 2 + 9, y + 3]], '#8E5A2A', 1); },
  door(g, x, open, col = '#B5653A') {   // a real 6 ft 8 in x 36 in door in the back wall: knob side at x (the person's side), hinge at x + DOOR_W; open 0..1 swings it toward us
    const DH = DOOR_H, DW = DOOR_W; rr(g, x - 6, -DH - 6, DW + 12, DH + 6, 2); g.fillStyle = '#FFF6E2'; g.fill(); rr(g, x, -DH, DW, DH, 0); g.fillStyle = lg2(g); g.fill();
    const k = cos(open * 1.5), wv = DW * k, sk = open * 12, hx = x + DW; poly(g, [[hx, -DH], [hx - wv, -DH + sk], [hx - wv, -sk * 0.4], [hx, 0]], col);
    g.globalAlpha = 0.22; rr(g, hx - wv * 0.86, -DH * 0.92 + sk * 0.6, wv * 0.72, DH * 0.36, 3); g.fillStyle = '#000'; g.fill(); rr(g, hx - wv * 0.86, -DH * 0.46 + sk * 0.3, wv * 0.72, DH * 0.38, 3); g.fill(); g.globalAlpha = 1;
    const kn = doorKnob(x, open); circ(g, kn[0], kn[1], 3, '#E7C24A'); g.save(); g.translate(x, 0); scaleMark(g, 'door', DH); scaleMark(g, 'doorW', DW); scaleMark(g, 'doorKnob', -kn[1]); g.restore(); return kn;
  },
};

// ---------- the action library (t = seconds into the action, o = options, d = duration) ----------
const restArm = (P, side, t, k = 0) => { P['a' + side] = [0.06 + 0.04 * sin(t * 1.3 + k), 0.32 + 0.05 * sin(t * 1.3 + k + 0.5), 0.1]; };
export const ACTIONS = {
  stand: (t) => { const P = base(t, 'idle'); return P; },
  talk: (t) => { const P = base(t, 'talk1'); return P; },
  // ---- 1-3: drink / eat / hold ----
  drink: (t, o) => { const P = base(t, 'idle'); const nm = o.prop || 'bottle', up = seg(t, 0.15, 0.75) * (1 - seg(t, 2.2, 2.8)), tip = seg(t, 0.7, 1.4) * (1 - seg(t, 2.0, 2.4));
    P.head = -0.08 - 0.3 * tip; P.lean = P.lean - 0.04 * tip; P.ex = up > 0.6 ? 'calm' : 'neutral'; P.mouth = up > 0.8 ? 0.35 : 0;
    const M0 = mouthOf(P), S = shoulderOf(P), rest = [S[0] + 30, S[1] + 52], M = [lerp(rest[0], M0[0], up), lerp(rest[1], M0[1], up)];
    const aUp = nm === 'cup' ? 0.75 : 1.0, aTip = nm === 'cup' ? 1.45 : 2.2 + 0.08 * sin(t * 2.2);
    useAt(P, 'F', nm, M, lerp(0.15, aUp, up) + (aTip - aUp) * tip, up > 0.98);
    restArm(P, 'B', t); return P; },
  // EAT, never like a drink: the food comes up to MOUTH HEIGHT IN FRONT, the head leans FORWARD + down to it, the mouth opens, closes on
  // it (a bite mark appears, the food gets smaller), the head comes back level and the jaw chews. No head tilt back, ever.
  eat: (t, o) => { const P = base(t, 'idle'); const nm = o.prop || 'sandwich', N = o.bites ?? 2, GAP = o.gap ?? 1.2, T1 = 0.85;
    const up = seg(t, 0.05, 0.6), bt = Array.from({ length: N }, (_, k) => T1 + k * GAP), last = bt[N - 1], down = seg(t, last + 0.75, last + 1.3);
    let near = 0, open = 0, bite = 0, chew = 0;
    for (const b of bt) { near = max(near, seg(t, b - 0.38, b) * (1 - seg(t, b + 0.05, b + 0.38))); open = max(open, seg(t, b - 0.36, b - 0.14) * (1 - seg(t, b - 0.07, b))); if (t >= b) bite++; }
    if (bite) { const b = bt[bite - 1], nx = bt[bite] ?? 99; chew = seg(t, b + 0.12, b + 0.3) * (1 - seg(t, nx - 0.42, nx - 0.3)); }
    P.head = 0.06 * up + 0.36 * near; P.lean += 0.03 * up + 0.09 * near; P.ex = bite ? 'happy' : 'neutral'; P.mouth = 0.75 * open; P.chew = chew; P.chewT = t;
    const lift = up * (1 - down), M0 = mouthOf(P), S = shoulderOf(P), rest = [S[0] + 24, S[1] + 40], ready = [M0[0] + 19, M0[1] + 8];
    const tgt = [lerp(ready[0], M0[0] + 1, near), lerp(ready[1], M0[1], near)], M = [lerp(rest[0], tgt[0], lift), lerp(rest[1], tgt[1], lift)];
    const H = HELD[nm], use = H.useOf ? H.useOf({ bite }) : H.use;
    useAt(P, 'F', nm, M, -0.05 * lift, near > 0.97, use, 2.62);   // eating bends the elbow more than drinking: the food stays level if (near > 0.97) P.targets[P.targets.length - 1].tol = 4.5;
    P.hold.F.o = { bite }; restArm(P, 'B', t, 1); return P; },
  hold: (t, o) => { const P = base(t, 'talk1'); const nm = o.prop || 'cup'; const S = shoulderOf(P); holdAt(P, 'F', nm, [S[0] + 24, S[1] + 34 + 2 * sin(t * 1.7)], (nm === 'trophy' ? -1.5 : 0) + 0.05 * sin(t * 1.3)); P.hold.F.o = { bite: o.bite || 0 }; P.grips.push({ side: 'F', name: nm }); return P; },
  holdUp: (t, o) => { const P = base(t, 'idle2'); const nm = o.prop || 'trophy', up = seg(t, 0.2, 1.05); const S = shoulderOf(P); P.ex = up > 0.5 ? 'grin' : 'happy'; P.mouth = up > 0.5 ? 0.55 : 0.1; P.head = -0.12 * up;
    const C = [lerp(S[0] + 24, S[0] + 17, up), lerp(S[1] + 34, S[1] - 72 + 3 * sin(t * 5) * up, up)]; holdAt(P, 'F', nm, C, lerp(-1.5, 0, up) + 0.05 * sin(t * 3) * up);
    restArm(P, 'B', t); const k2 = seg(t, 0.4, 1.25), r0 = P.aB; P.aB = [lerp(r0[0], 2.35 + 0.06 * sin(t * 5), k2), lerp(r0[1], 2.95 + 0.06 * sin(t * 5), k2), 0]; P.hB = k2 > 0.5 ? 'fist' : 'open'; return P; },
  // ---- 4-6: point / wave / cheer ----
  point: (t, o) => { const P = base(t, 'idle'); const up = seg(t, 0.1, 0.5); const S = shoulderOf(P); P.lean += 0.05 * up; P.head = -0.05 * up; P.ex = 'determined';
    const ov = 3 * max(0, sin(clamp((t - 0.45) / 0.25) * PI)); const tgt = [S[0] + lerp(16, 70 + ov, up), S[1] + lerp(36, -8, up)]; reach(P, 'F', tgt, lerp(0.4, PI / 2 + 0.08, up)); P.hF = up > 0.4 ? 'point' : 'open'; restArm(P, 'B', t); return P; },
  wave: (t, o) => { const P = base(t, 'idle2'); const up = seg(t, 0.1, 0.5) * (1 - seg(t, 2.5, 2.9)); const S = shoulderOf(P); P.ex = 'happy'; P.mouth = 0.3;
    const wag = sin(t * 2 * PI * 1.8) * 0.6 * seg(t, 0.4, 0.6); const E1 = add(S, V(lerp(0.1, 1.95, up), LEN.ua)); const fa = lerp(0.4, PI - 0.15 + wag, up);
    P.aF = [lerp(0.1, 1.95, up), fa, -0.1]; P.hF = up > 0.5 ? 'wave' : 'open'; restArm(P, 'B', t); P.lookCam = up; return P; },
  cheer: (t, o) => { const P = base(t, 'idle'); const hop = max(0, sin(clamp((t - 0.2) / 0.45) * PI)) + 0.6 * max(0, sin(clamp((t - 1.3) / 0.4) * PI)); const up = seg(t, 0.05, 0.3);
    P.ry = -97 - hop * 14; P.rx = 0; plant(P, 8, -8, hop * 12, hop * 10); P.ex = 'grin'; P.mouth = 0.8; P.head = -0.15;
    const S = shoulderOf(P), pump = sin(t * 2 * PI * 1.6) * 0.18; P.aF = [lerp(0.1, 2.3 + pump, up), lerp(0.3, 2.45 + pump, up), 0]; P.aB = [lerp(-0.1, 2.95 - pump, up), lerp(0.3, 3.05 - pump, up), 0]; P.hF = P.hB = 'fist'; return P; },
  // ---- 7-8: walk / run (Mixamo, foot-locked: the root moves at the clip's speed) ----
  walk: (t, o) => { const P = base(t * (o.rate || 1), 'walk'); P.dx = K4S.cur ? footLockDx('walk', t * (o.rate || 1)) : t * (CL.walk.speed * 100) * (o.rate || 1); P._slip = P.dx - footLockDx('walk', t * (o.rate || 1)); P.ex = o.ex || 'neutral'; P.hF = P.hB = 'open'; return P; },
  run: (t, o) => { const P = base(K4S.cur ? t * (o.rate || 1) : t, 'run');   /* K4 12-20: the cadence follows o.rate (rate 0.1 ran at full cadence = running in place) */ P.dx = K4S.cur ? footLockDx('run', t * (o.rate || 1)) : t * (CL.run.speed * 100) * (o.rate || 1); P._slip = P.dx - footLockDx('run', K4S.cur ? t * (o.rate || 1) : t); P.ex = o.ex || 'determined'; P.hF = P.hB = 'fist'; P.mouth = 0.2; return P; },
  // ---- 9-11: sit down / seated / stand up (the real 18 in seat is at u -SEAT_U; the hip sits 9 u above it) ----
  sitDown: (t, o) => { const c = CL.standToSit, P = base(min(t, c.dur - 0.01), 'standToSit'); P.dx = -53.3; lowerSeat(P); if (o.furn !== false) { P.back.push((g) => W2.chair(g, 4, o.col)); P.chair = 1; } if (t > c.dur - 0.2) P.seat = { y: -SEAT_U }; P.ex = 'calm'; return P; },
  seated: (t, o) => { const P = base(t, o.talk ? 'sitTalk' : 'sitIdle'); if (!CL.sitTalk) Object.assign(P, base(t, 'sitIdle')); lowerSeat(P); if (o.furn !== false) { P.back.push((g) => W2.chair(g, 4, o.col)); P.chair = 1; } P.seat = { y: -SEAT_U }; P.ex = 'calm'; P.mouth = o.talk ? 0.25 * max(0, sin(t * 11)) : 0; return P; },
  standUp: (t, o) => { const c = CL.sitToStand, P = base(min(t, c.dur - 0.01), 'sitToStand'); P.dx = 57.7; lowerSeat(P); if (o.furn !== false) { P.back.push((g) => W2.chair(g, 4 - 57.7, o.col)); P.chair = 1; } if (t < 0.15) P.seat = { y: -SEAT_U }; return P; },
  // ---- 12: fall (a backward slip onto the seat, then the back; hand-keyed, contact with the floor) ----
  fall: (t, o) => { const P = base(0, 'idle2'); const a = seg(t, 0.0, 0.35), b = seg(t, 0.3, 0.62), c = seg(t, 0.6, 0.85), bo = max(0, sin(clamp((t - 0.62) / 0.25) * PI)) * (1 - c * 0.7);
    P.ex = t < 0.3 ? 'shocked' : t < 1.3 ? 'pain' : 'dizzy'; P.mouth = t < 1.3 ? 0.6 : 0.2;
    const hipY = lerp(-98, lerp(-60, -12, b), a) - bo * 6, hipX = lerp(0, -10, a) - 8 * b; P.rx = hipX; P.ry = hipY - 1.2 * sin(t * 2.4) * c; P.lean = lerp(0, lerp(-0.5, -1.5, c), a) - 0.1 * bo; P.head = lerp(0, 0.4, c) + 0.08 * sin(t * 3) * c;
    legTo(P, 'F', [hipX + lerp(10, 66, a) + 14 * b, lerp(0, -4 - 30 * (1 - c), b)]); legTo(P, 'B', [hipX + lerp(-6, 44, a) + 26 * b, lerp(0, -3, b)]);
    const S = shoulderOf(P); P.aF = [lerp(0.2, 2.5, a), lerp(0.4, 2.9, a) + 0.3 * sin(t * 9) * (1 - c), 0]; { const k3 = seg(t, 0.55, 1.1); P.aF = [lerp(P.aF[0], -1.35, k3), lerp(P.aF[1], -1.45, k3), 0.2 * k3]; } P.aB = [lerp(-0.1, -2.2, a) + 0.5 * c, lerp(0.3, -1.6, a) + 0.4 * c, 0];
    { const k2 = seg(t, 0.5, 1.15); P.aB = [lerp(P.aB[0], -1.5, k2), lerp(P.aB[1], -1.36, k2), 0.2 * k2]; P.hB = 'open'; }
    P.floor = 1; return P; },
  // ---- 13: grab (an apple off a table: the hand reaches it, wraps it, lifts it) ----
  grab: (t, o) => { const P = base(t, 'idle2'); const tx = o.tableX ?? 34, th = o.tableH ?? TABLE_U, Ap = [tx - 8, -th - HELD.apple.r * PKc], rch = seg(t, 0.15, 0.85) * (1 - seg(t, 1.25, 1.95)), got = t >= 1.05;
    if (o.furn !== false) P.back.push((g) => W2.table(g, tx, 60, th)); P.lean += 0.3 * rch; P.head = 0.25 * rch; P.ex = 'determined'; P.ry = -98 + 10 * rch; P.rx = 0; plant(P, 6, -8);
    const S = shoulderOf(P), rest = [S[0] + 14, S[1] + 62];
    const C = got ? [lerp(Ap[0], S[0] + 22, seg(t, 1.25, 1.95)), lerp(Ap[1], S[1] + 34, seg(t, 1.25, 1.95))] : [lerp(rest[0], Ap[0], rch), lerp(rest[1], Ap[1] - 6 * (1 - seg(t, 0.85, 1.0)), rch)];
    reach(P, 'F', C, lerp(0.3, 1.0, rch)); if (got) { P.hold.F = { name: 'apple', a: P.aF[1] + P.aF[2] - PI / 2 }; P.hF = 'grip'; } else { P.hF = rch > 0.6 ? 'open' : 'open'; P.front.push((g) => { g.save(); g.translate(Ap[0], Ap[1]); g.scale(PKc, PKc); HELD.apple.draw(g); g.restore(); }); }
    if (t >= 1.05 && t < 1.25) P.grips.push({ side: 'F', name: 'apple', at: Ap }); if (got && t > 2) P.ex = 'happy';
    restArm(P, 'B', t); return P; },
  // ---- 14-15: throw / catch (a ball) ----
  throw: (t, o) => THROWS[throwType(o)](t, o),   // type by prop + mood (o.type forces one): see THROWS below
  catch: (t, o) => { const P = base(t, 'idle2'); const ct = o.at ?? 1.1, rdy = seg(t, 0.0, 0.45), pull = seg(t, ct, ct + 0.45);
    P.ex = t < ct ? 'determined' : 'happy'; P.mouth = t > ct ? 0.35 : 0; P.lean = 0.08 * rdy - 0.1 * max(0, sin(clamp((t - ct) / 0.3) * PI)); P.head = 0.05;
    const S = shoulderOf(P), Cc = [S[0] + lerp(42, 18, pull), S[1] + lerp(16, 38, pull)];
    reach(P, 'F', [Cc[0] - 2, Cc[1] - 9.5], lerp(0.3, PI / 2 + 0.6, rdy)); reach(P, 'B', [Cc[0] - 3, Cc[1] + 9.5], lerp(0.3, PI / 2 - 0.4, rdy)); P.hF = P.hB = 'open';
    if (t < ct) { const fly = (ct - t), bx = Cc[0] + 300 * fly, by = Cc[1] - 120 * fly + 0.5 * 420 * fly * fly * 0 + 140 * fly * fly; P.front.push((g) => { g.save(); g.translate(bx, by); g.scale(PKc, PKc); HELD.ball.draw(g, { spin: -t * 10 }); g.restore(); }); }
    else { P.ballAt = Cc; P.front.push((g) => { g.save(); g.translate(Cc[0], Cc[1]); g.scale(PKc, PKc); HELD.ball.draw(g, {}); g.restore(); }); P.targets.push({ side: 'F', name: 'ball', at: Cc, p: Cc, tol: 3 }); }
    return P; },
  // ---- 16: phone (look at it, the other thumb types) ----
  phone: (t, o) => { const P = base(t, 'idle'); const up = seg(t, 0.1, 0.6); P.head = lerp(0, 0.42, up); P.lean += 0.04 * up; P.ex = up > 0.5 ? 'focus' : 'neutral';
    const S = shoulderOf(P), C = [S[0] + lerp(16, 32, up), S[1] + lerp(60, 34, up)]; holdAt(P, 'F', 'phone', C, lerp(0.2, 0.75, up));
    const tap = up > 0.9 ? max(0, sin(t * 2 * PI * 3.2)) : 0, sc = propPt(C, P.hold.F.a, [-1.6 * PKc, (-7 + 3 * sin(t * 2.3)) * PKc]);
    reach(P, 'B', [sc[0] - 2.5 - 2 * tap, sc[1] - 2], lerp(0.3, PI / 2 + 0.2, up)); P.hB = up > 0.5 ? 'point' : 'open'; P.glow = up; P.phoneC = sc; return P; },
  // ---- 17: open a door (grip the knob, pull it open, the hand rides the knob) ----
  openDoor: (t, o) => { const P = base(t, 'idle2'); const dx = (o.doorX ?? 8) - 16, rch = seg(t, 0.1, 0.6), op = seg(t, 0.8, 2.0) * 0.55, rel = seg(t, 2.1, 2.5);
    let knob = null; P.back.push((g) => { knob = W2.door(g, dx, op); }); const Kn = doorKnob(dx, op); P.ex = t > 2 ? 'happy' : 'neutral';
    const st = 0.9 * (Kn[0] - dx - 9); P.dx = 16; P.rx = -16 + st; P.ry = -97; plant(P, -10 + st, -26 + st); const S = shoulderOf(P), rest = [S[0] + 14, S[1] + 62]; P.lean += 0.05 * rch; const C = rel > 0 ? [lerp(Kn[0], rest[0], rel), lerp(Kn[1], rest[1], rel)] : [lerp(rest[0], Kn[0], rch), lerp(rest[1], Kn[1], rch)];
    reach(P, 'F', C, lerp(0.3, PI / 2 + 0.15, rch * (1 - rel))); P.hF = rch > 0.95 && rel < 0.05 ? 'knob' : 'open'; if (rch > 0.98 && rel < 0.02) P.grips.push({ side: 'F', name: 'knob', at: Kn });
    restArm(P, 'B', t); P.look = op > 0.3 ? 1 : 0; return P; },
  // ---- 18: push a heavy crate (lean in, both palms on its face, slow walk) ----
  push: (t, o) => { const P = base(t * 0.55, 'walk'); const go = seg(t, 0.5, 1.0); P.dx = max(0, t - 0.5) * CL.walk.speed * 100 * 0.42 * go; P.lean = 0.5; P.head = -0.35; P.ex = 'determined'; P.mouth = 0.15;
    const S = shoulderOf(P), cx = (o.crateX ?? 112), face = cx - 36; P.back.push((g) => W2.crate(g, cx, 72, 123, 'crate'));
    const rch = seg(t, 0.0, 0.45); P.lean = lerp(0.1, 0.5, rch); P.head = -0.35 * rch;
    for (const [sd, y] of [['F', -112], ['B', -96]]) { const Sh = shoulderOf(P), rest = [Sh[0] + 12, Sh[1] + 62]; reach(P, sd, [lerp(rest[0], face - 4, rch), lerp(rest[1], y, rch)], PI / 2 - 0.1); P['h' + sd] = rch > 0.6 ? 'palm' : 'open'; if (rch > 0.98) P.grips.push({ side: sd, name: 'crate', at: [face - 4, y], tol: 4 }); }
    return P; },
  // ---- 19: lift a box (squat, grip both sides, stand with it at the chest) ----
  liftBox: (t, o) => { const P = base(0.5, 'idle2'); const dn = seg(t, 0.1, 0.7) * (1 - seg(t, 1.05, 1.8)), got = t > 0.95, bx = o.boxX ?? 34;
    P.ry = -98 + 52 * dn; P.rx = -10 * dn; P.lean = 0.62 * dn - (got ? 0.06 : 0) * (1 - dn); P.back.push((g) => W2.crate(g, bx, 40, 26)); P.head = -0.15 * dn; P.ex = got && dn > 0.4 ? 'pain' : got ? 'proud' : 'neutral'; P.mouth = got && dn > 0.3 ? 0.3 : 0;
    legTo(P, 'F', [10, 0]); legTo(P, 'B', [-6, 0]);
    const S = shoulderOf(P), bh = -26 - 16, boxC = got ? [lerp(bx, S[0] + 24, 1 - dn), lerp(bh, S[1] + 46, 1 - dn)] : [bx, bh];
    for (const [sd, s] of [['F', 1], ['B', -1]]) { const G = [boxC[0] - 17, boxC[1] + s * 4]; const rest = [S[0] + 10, S[1] + 62], k = clamp(dn / 0.8);
      reach(P, sd, got || dn > 0.8 ? G : [lerp(rest[0], G[0], k), lerp(rest[1], G[1], k)], PI / 2 + 0.2); P['h' + sd] = 'palm'; if (got) P.grips.push({ side: sd, name: 'box', at: G, tol: 6 }); }
    P.mid = (g) => W2.box(g, boxC[0], boxC[1]); return P; },
  // ---- 20: shocked ----
  shocked: (t, o) => { const P = base(t, 'idle2'); const j = seg(t, 0.0, 0.18), hop = max(0, sin(clamp(t / 0.35) * PI)); P.rx -= 10 * j; P.ry -= 10 * hop; P.lean = -0.18 * j; P.head = -0.12 * j; P.ex = 'shocked'; P.mouth = 0.9 * j;
    const S = shoulderOf(P), tr = (k) => noise(t * 22, k) * 1.2 * seg(t, 0.4, 0.6);
    reach(P, 'F', [S[0] + 26 + tr(1), S[1] - 6 + tr(2)], PI - 0.35); reach(P, 'B', [S[0] + 18 + tr(3), S[1] - 2 + tr(4)], PI - 0.15); P.hF = P.hB = 'spread';
    legTo(P, 'F', [P.rx + 14, -6 * hop]); legTo(P, 'B', [P.rx - 10, -4 * hop]); return P; },
  // ---- 22: soccer kick: steps in, the far foot plants beside the ball, the near leg swings back, strikes it, follows through ----
  kick: (t, o) => { const P = base(t, 'idle2'), D = 60, app = seg(t, 0, 0.75), pl = seg(t, 0.12, 0.6), u = clamp((t - 0.72) / 0.43), tc = KICK_TC;
    P.dx = D; P.rx = lerp(-D, -12, app) + 6 * seg(t, 0.75, 1.25) + 6 * seg(t, 1.25, 1.9); P.ry = -97 - 3 * abs(sin(app * 2 * PI)) - 3 * seg(t, 0.55, 0.8) * (1 - seg(t, 1.3, 1.8));
    P.lean = 0.1 * app * (1 - seg(t, 0.75, 0.95)) - 0.14 * seg(t, 0.75, 0.95) * (1 - seg(t, 1.2, 1.7)); P.head = 0.22 * seg(t, 0.3, 0.7) * (1 - seg(t, 1.0, 1.4)); P.ex = t > tc + 0.1 ? 'grin' : 'determined'; P.mouth = t > tc && t < 1.6 ? 0.3 : 0;
    legTo(P, 'B', [lerp(-D - 12, 12, pl), -16 * sin(pl * PI)]);
    legTo(P, 'F', [-D + 8, 0]); const a0 = P.lF.slice(), k1 = seg(t, 0.45, 0.72);
    let th = lerp(a0[0], -0.45, k1), sh = lerp(a0[1], -1.9, k1);
    if (t > 0.72) { th = -0.45 + 1.9 * sm(u); sh = th - 1.45 + 1.38 * seg(u, 0.05, 0.55) - 0.08 * seg(u, 0.55, 1); }
    const k4 = seg(t, 1.12, 1.6); if (k4 > 0) { legTo(P, 'F', [20, 0]); th = lerp(th, P.lF[0], k4); sh = lerp(sh, P.lF[1], k4); }
    P.lF = [th, sh, 0];
    const k = seg(t, 0.5, tc) * (1 - seg(t, 1.2, 1.7)), sw = 0.35 * sin(app * 2 * PI) * (1 - pl);
    P.aF = [lerp(0.1 - sw, -0.75, k), lerp(0.4 - sw, -0.4, k), 0]; P.aB = [lerp(-0.05 + sw, 1.5, k), lerp(0.3 + sw, 1.9, k), 0]; P.hF = P.hB = 'open';
    if (o._probe) return P;
    const B = kickBall(o), nm = o.prop || 'soccer';
    if (t < tc) P.back.push((g) => { g.save(); g.translate(B[0], B[1]); g.scale(PKc, PKc); HELD[nm].draw(g, {}); g.restore(); });
    else P.ballAt = flight(P, nm, B, o.v || [520, -170], o.g || 420, t - tc, { spin: 14, bounce: 0.4, net: o.net });
    return P; },
  // ---- 23-24: signature celebrations: the jump-turn-land 'siu' (Speed copies Ronaldo's) and two fingers to the sky (Messi) ----
  siu: (t, o) => { const P = base(t, 'idle2'), cr = seg(t, 0.05, 0.32) * (1 - seg(t, 0.3, 0.4)), air = clamp((t - 0.36) / 0.5), hop = t > 0.36 && t < 0.86 ? sin(air * PI) : 0, land = seg(t, 0.86, 1.0) * (1 - 0.5 * seg(t, 1.9, 2.4)), ra = seg(t, 0.32, 0.6), fl = seg(t, 0.78, 1.1);
    P.turn = PI * seg(t, 0.4, 0.82); P.ry = -98 + 10 * cr - 38 * hop + 13 * land; P.lean = -0.1 * hop - 0.12 * land; P.head = -0.2 * land - 0.1 * hop;
    plant(P, lerp(8, 24, land), lerp(-8, -24, land), 30 * hop, 28 * hop);
    P.aF = [lerp(lerp(0.05 - 0.6 * cr, 2.6, ra), 0.85, fl), lerp(lerp(0.3 - 0.5 * cr, 2.8, ra), 0.78, fl), 0]; P.aB = [lerp(lerp(-0.05 - 0.6 * cr, 2.7, ra), -0.85, fl), lerp(lerp(0.25 - 0.5 * cr, 2.9, ra), -0.7, fl), 0];
    P.hF = P.hB = fl > 0.5 ? 'spread' : 'fist'; P.ex = 'proud'; P.mouth = land > 0.3 ? 0.85 : 0.2; return P; },
  skyPoint: (t, o) => { const P = base(t, 'idle'), up = seg(t, 0.15, 0.7), bob = 0.05 * sin(t * 4.5) * up;
    P.head = -0.42 * up; P.lean -= 0.06 * up; P.lookUp = up; P.ex = up > 0.5 ? 'calm' : 'happy'; P.mouth = 0;
    P.aF = [lerp(0.06, 2.6 + bob, up), lerp(0.35, 2.78 + bob, up), 0]; P.aB = [lerp(-0.05, 2.75 - bob, up), lerp(0.3, 2.9 - bob, up), 0]; P.hF = P.hB = up > 0.55 ? 'point' : 'open'; return P; },
  // ---- a two-hand hold (a basketball / a heavy ball at the chest or belly), the start pose of the two-hand throws ----
  hold2: (t, o) => { const P = base(t, 'talk1'); const S = shoulderOf(P), at = o.at || [22, 52]; twoHold(P, [S[0] + at[0], S[1] + at[1] + 1.5 * sin(t * 1.7)], o.prop || 'basketball', o.hF ?? 2.0, o.hB ?? 2.2); return P; },
};
const handPos = (P, side) => { const S = shoulderOf(P), a = P['a' + side], E1 = add(S, V(a[0], LEN.ua)), Wr = add(E1, V(a[1], LEN.fa)); return add(Wr, V(a[1] + a[2], HR)); };
// ---------- throws: six types, picked by the prop and the mood (o.type forces one) ----------
const THROW_BY = { ball: 'overhand', baseball: 'overhand', apple: 'underhand', keys: 'underhand', basketball: 'chest', medball: 'overhead', frisbee: 'side', rock: 'side' };
export const THROW_TYPES = ['overhand', 'underhand', 'chest', 'overhead', 'side', 'hurl'];
export const throwType = (o = {}) => o.type || (o.mood === 'angry' ? 'hurl' : THROW_BY[o.prop || 'ball'] || 'overhand');
const throwPoseAt = (type, t, o) => THROWS[type](t, { ...o, _probe: 1 });
const TWO = { F: [-0.55, 0.45], B: [-0.6, -0.3] };   // two-hand grip points on a ball (x R): both on its back half, the near one low, the far one high
function twoHold(P, Cb, nm, hF = 2.0, hB = 2.2) { const R = (HELD[nm].r || 6.2) * PKc, at = (k) => [Cb[0] + TWO[k][0] * R, Cb[1] + TWO[k][1] * R];
  reach(P, 'F', at('F'), hF); reach(P, 'B', at('B'), hB); P.hF = P.hB = 'palm'; P.ballC = Cb;
  P.mid = (g) => { g.save(); g.translate(Cb[0], Cb[1]); g.scale(PKc, PKc); HELD[nm].draw(g, {}); g.restore(); };
  P.grips.push({ side: 'F', name: nm, at: at('F'), tol: 4, ik: 1, h: hF }, { side: 'B', name: nm, at: at('B'), tol: 4, ik: 1, h: hB }); }
// a thrown / kicked object: from R with velocity v (u/s) and gravity G; it lands on the floor (one bounce, then rolls); drawn at the held size
function flight(P, name, R, v, G, tt, o = {}) {
  const H = HELD[name], r = (H.r || 6.2) * PKc, yf = -r; let x = R[0] + v[0] * tt, y = R[1] + v[1] * tt + 0.5 * G * tt * tt, spin = (o.spin ?? 10) * tt;
  if (y > yf && G > 0) { const a = 0.5 * G, b = v[1], c = R[1] - yf, tl = (-b + Math.sqrt(max(0, b * b - 4 * a * c))) / (2 * a), d = tt - tl, vy = abs(v[1] + G * tl) * (o.bounce ?? 0.35), vx = v[0] * (o.keep ?? 0.6), k = o.roll ?? 1.2, ro = (1 - Math.exp(-k * d)) / k;
    x = R[0] + v[0] * tl + vx * ro; y = yf - max(0, vy * d - 0.5 * G * d * d); spin = (o.spin ?? 10) * tl + (vx / r) * ro; }
  if (o.net != null && v[0] > 0) { const tn = (o.net - r - R[0]) / v[0], yn = R[1] + v[1] * tn + 0.5 * G * tn * tn;   // into the goal: the back net catches it, it drops
    if (tt > tn && yn < yf) { const d = tt - tn; x = o.net - r - 10 * sin(min(1, d * 3) * PI / 2) * Math.exp(-d * 2); y = min(yf, yn + 0.5 * G * d * d); spin = (o.spin ?? 10) * (tn + 0.4 * min(d, 1)); } }
  P.front.push((g) => { g.save(); g.translate(x, y); g.scale(PKc, PKc); H.draw(g, { spin }); g.restore(); });
  return [x, y];
}
const THROWS = {
  overhand: (t, o) => { const P = base(t, 'idle2'); const wind = seg(t, 0.1, 0.75), whip = seg(t, 0.75, 1.0), fol = seg(t, 1.0, 1.4), rel = 0.93;
    P.lean = lerp(lerp(0, -0.22, wind), 0.28, whip) - 0.1 * fol; P.head = -0.1 * wind; P.ex = 'determined'; P.mouth = whip > 0 && whip < 1 ? 0.4 : 0;
    P.rx = 12 * whip; P.ry = -95 + 3 * wind; plant(P, lerp(10, 34, wind), lerp(-8, -30, wind));
    const uA = lerp(lerp(0.2, -1.9, wind), 2.2, whip) + lerp(0, -1.75, fol), fA = lerp(lerp(0.4, -0.6, wind), 2.8, whip) + lerp(0, -2.2, fol);
    P.aF = [uA, max(fA, uA + 0.05), 0]; P.aB = [lerp(0.1, 1.5, wind) - 1.2 * whip, lerp(0.4, 1.7, wind) - 1.0 * whip, 0]; P.hB = 'open';
    const Hc = handPos(P, 'F');
    if (o._probe) return P;
    if (t < rel) { P.hold.F = { name: o.prop || 'ball', a: P.aF[1] + PI / 2, o: {} }; P.hF = 'grip'; }
    else { P.hF = 'open'; flight(P, o.prop || 'ball', handPos(throwPoseAt('overhand', rel - 1e-3, o), 'F'), o.v || [300, -60], o.g || 420, t - rel, { spin: 12 }); }
    return P; },
  underhand: (t, o) => { const P = base(t, 'idle2'), nm = o.prop || 'apple', bk = seg(t, 0.15, 0.62), sw = seg(t, 0.62, 0.95), fol = seg(t, 0.95, 1.3), ret = seg(t, 1.6, 2.2), rel = 0.9;
    P.ex = 'happy'; P.mouth = 0.15; P.lean = 0.07 * bk * (1 - sw) + 0.08 * sw * (1 - ret); P.head = 0.04 - 0.08 * sw * (1 - ret); P.ry = -98 + 4 * bk * (1 - sw);
    plant(P, lerp(8, 22, sw), -10);
    let uA = lerp(lerp(0.12, -0.85, bk), 1.45, sw) + 0.45 * fol, fA = lerp(lerp(0.4, -0.7, bk), 1.7, sw) + 0.5 * fol; uA = lerp(uA, 0.1, ret); fA = lerp(fA, 0.4, ret);
    P.aF = [uA, max(fA, uA + 0.05), 0]; restArm(P, 'B', t); { const k = bk * (1 - sw); P.aB = [P.aB[0] + 0.6 * k, P.aB[1] + 0.5 * k, 0.1]; }
    if (o._probe) return P;
    if (t < rel) { P.hold.F = { name: nm, a: 0, o: {} }; P.hF = 'grip'; }
    else { P.hF = ret > 0.5 ? 'open' : 'palm'; flight(P, nm, handPos(throwPoseAt('underhand', rel - 1e-3, o), 'F'), o.v || [170, -250], o.g || 420, t - rel, { spin: 6 }); }
    return P; },
  chest: (t, o) => { const P = base(t, 'idle2'), nm = o.prop || 'basketball', ld = seg(t, 0.1, 0.5), ps = seg(t, 0.5, 0.8), ret = seg(t, 1.4, 2.0), rel = 0.78;
    P.ex = 'determined'; P.mouth = ps > 0.2 && t < 1.1 ? 0.35 : 0; P.lean = lerp(-0.05 * ld, 0.2, ps) * (1 - ret); P.head = 0.05; P.ry = -98 + 5 * ld * (1 - ps);
    plant(P, lerp(8, 30, ps), lerp(-10, -14, ps));
    const S = shoulderOf(P), Cb = [S[0] + lerp(lerp(24, 18, ld), 60, ps), S[1] + lerp(lerp(36, 32, ld), 26, ps)];
    if (t < rel || o._probe) { twoHold(P, Cb, nm, 2.0, 2.2); return P; }
    const R = (HELD[nm].r || 6.2) * PKc, rF = [S[0] + 12, S[1] + 62], rB = [S[0] + 8, S[1] + 62], aF = [Cb[0] + TWO.F[0] * R, Cb[1] + TWO.F[1] * R], aB = [Cb[0] + TWO.B[0] * R, Cb[1] + TWO.B[1] * R];
    reach(P, 'F', [lerp(aF[0], rF[0], ret), lerp(aF[1], rF[1], ret)], lerp(2.0, 0.3, ret)); reach(P, 'B', [lerp(aB[0], rB[0], ret), lerp(aB[1], rB[1], ret)], lerp(2.2, 0.3, ret)); P.hF = P.hB = ret > 0.3 ? 'open' : 'spread';
    flight(P, nm, throwPoseAt('chest', rel - 1e-3, o).ballC, o.v || [430, -45], o.g || 260, t - rel, { spin: 8 });
    return P; },
  overhead: (t, o) => { const P = base(t, 'idle2'), nm = o.prop || 'medball', lf = seg(t, 0.1, 0.85), wh = seg(t, 0.95, 1.22), fo = seg(t, 1.22, 1.6), ret = seg(t, 1.8, 2.4), rel = 1.18, shk = seg(t, 0.8, 0.95) * (1 - wh);
    P.ex = wh > 0.05 ? 'determined' : lf > 0.3 ? 'pain' : 'determined'; P.mouth = wh > 0.1 && t < 1.5 ? 0.6 : 0.12 * lf;
    P.lean = lerp(lerp(0.02, -0.26, lf), 0.34, wh) * (1 - ret) + 0.04 * ret; P.head = lerp(lerp(0, -0.14, lf), 0.12, wh) * (1 - ret); P.ry = -97 + 4 * lf * (1 - wh) + 2 * wh * (1 - ret);
    plant(P, lerp(8, 30, wh), lerp(-12, -16, wh));
    const S = shoulderOf(P), x0 = lerp(lerp(22, -6, lf) + 34 * sin(lf * PI), 34, wh), y0 = lerp(lerp(52, -67, lf), -40, wh) + 1.4 * sin(t * 47) * shk, Cb = [S[0] + x0, S[1] + y0];
    if (t < rel || o._probe) { twoHold(P, Cb, nm, lerp(2.0, 2.7, lf), lerp(2.2, 2.9, lf)); return P; }
    const R = (HELD[nm].r || 6.2) * PKc, Cr = throwPoseAt('overhead', rel - 1e-3, o).ballC, rest = { F: [S[0] + 12, S[1] + 62], B: [S[0] + 8, S[1] + 62] };
    for (const sd of ['F', 'B']) { const h0 = [Cr[0] + TWO[sd][0] * R, Cr[1] + TWO[sd][1] * R], h1 = [S[0] + 46, S[1] + (sd === 'F' ? 8 : 2)], hm = [lerp(h0[0], h1[0], fo), lerp(h0[1], h1[1], fo)], r = rest[sd];
      reach(P, sd, [lerp(hm[0], r[0], ret), lerp(hm[1], r[1], ret)], lerp(sd === 'F' ? 2.7 : 2.9, 1.2, fo) * (1 - ret) + 0.3 * ret); }
    P.hF = P.hB = ret > 0.3 ? 'open' : 'spread';
    flight(P, nm, Cr, o.v || [230, -150], o.g || 560, t - rel, { spin: 5, bounce: 0.15, keep: 0.4, roll: 2.4 });
    return P; },
  side: (t, o) => { const P = base(t, 'idle2'), nm = o.prop || 'frisbee', wd = seg(t, 0.12, 0.68), sw = seg(t, 0.68, 0.98), fol = seg(t, 0.98, 1.32), ret = seg(t, 1.6, 2.2), rel = 0.9;
    P.ex = 'determined'; P.lean = lerp(lerp(0.02, -0.1, wd), 0.2, sw) * (1 - ret); P.head = 0.05 * wd; P.ry = -98 + 5 * wd * (1 - ret);
    plant(P, lerp(10, 30, sw), lerp(-8, -12, sw));
    const S = shoulderOf(P), px = lerp(lerp(22, -46, wd), 64, sw), py = lerp(lerp(40, 46, wd), 32, sw), qx = lerp(px, 40, fol), qy = lerp(py, 48, fol), C = [S[0] + lerp(qx, 12, ret), S[1] + lerp(qy, 62, ret)];
    reach(P, 'F', C, lerp(lerp(1.4, -1.2, wd), 1.7, sw) * (1 - ret) + 0.3 * ret);
    restArm(P, 'B', t); { const k = wd * (1 - sw); P.aB = [P.aB[0] + 1.2 * k, P.aB[1] + 1.3 * k, 0]; }
    if (o._probe) return P;
    if (t < rel) { P.hold.F = { name: nm, a: 0.12 * sin(t * 3), o: {} }; P.hF = 'grip'; }
    else { P.hF = 'open'; flight(P, nm, handPos(throwPoseAt('side', rel - 1e-3, o), 'F'), o.v || [440, -70], o.g || 60, t - rel, { spin: 30 }); }
    return P; },
  hurl: (t, o) => { const P = base(t, 'idle2'), nm = o.prop || 'phone', wind = seg(t, 0.1, 0.8), hold = seg(t, 0.8, 1.0), whip = seg(t, 1.1, 1.4), fol = seg(t, 1.4, 1.82), ret = seg(t, 2.0, 2.6), rel = 1.33, tr = hold * (1 - seg(t, 1.0, 1.1));
    P.ex = 'angry'; P.mouth = whip > 0.05 && t < 1.9 ? 0.85 : 0.25 * wind; P.lean = (lerp(lerp(0, -0.36, wind), 0.48, whip) - 0.14 * fol) * (1 - ret) + 0.03 * ret; P.head = lerp(lerp(0, -0.18, wind), 0.18, whip) * (1 - ret);
    P.ry = -96 + 4 * wind * (1 - whip); plant(P, lerp(lerp(lerp(10, 16, wind), 44, whip), 12, ret), lerp(lerp(-8, -34, wind), -10, ret), 8 * sin(ret * PI), 0);
    const sh = 0.05 * sin(t * 55) * tr;
    let uA = lerp(lerp(0.2, -2.35, wind) + sh, 2.3, whip) + lerp(0, -1.8, fol), fA = lerp(lerp(0.4, -1.25, wind) + sh, 2.9, whip) + lerp(0, -2.3, fol);
    uA = lerp(uA, 0.1, ret); fA = lerp(fA, 0.4, ret); P.aF = [uA, max(fA, uA + 0.05), 0];
    P.aB = [lerp(lerp(0.1, 1.6, wind) - 1.5 * whip, 0.0, ret), lerp(lerp(0.4, 1.9, wind) - 1.4 * whip, 0.3, ret), 0]; P.hB = 'fist';
    if (o._probe) return P;
    if (t < rel) { P.hold.F = { name: nm, a: P.aF[1] + PI / 2, o: {} }; P.hF = 'grip'; }
    else { P.hF = 'open'; flight(P, nm, handPos(throwPoseAt('hurl', rel - 1e-3, o), 'F'), o.v || [560, -90], o.g || 420, t - rel, { spin: 18 }); }
    return P; },
};
const KICK_TC = 0.72 + 0.43 * 0.45;   // the moment the foot meets the ball
// where the kick's ball lies (actor-local u, before the kick): just in front of the toe at the contact moment
export function kickBall(o = {}, a = null) { if (a) setPropScale(a); const P = ACTIONS.kick(KICK_TC, { ...o, _probe: 1 }), J = joints(P), R = (HELD[o.prop || 'soccer'].r || 6.2) * PKc; return [J.AF[0] + 15 + R * 0.85, -R]; }
function doorKnob(dx, op) { const k = cos(op * 1.5); return [dx + DOOR_W - (DOOR_W - 9) * k, -KNOB_U + op * 4]; }
const lg2 = (g) => { const G = g.createLinearGradient(0, -DOOR_H, 0, 0); G.addColorStop(0, '#FFE9A8'); G.addColorStop(1, '#FFF7DC'); return G; };
export const SC = (a) => (a.s || 1) * ((CAST[a.who] || CAST.you).s || 1) * PX;
export const LIB = ['drink', 'eat', 'hold', 'hold2', 'holdUp', 'point', 'wave', 'cheer', 'walk', 'run', 'sitDown', 'seated', 'standUp', 'fall', 'grab', 'throw', 'catch', 'phone', 'openDoor', 'push', 'liftBox', 'shocked', 'kick', 'siu', 'skyPoint'];   // throw = THROW_TYPES

// ---------- actor timeline -> pose (blends 0.3 s between actions, accumulates walk distance) ----------
export function poseAt(a, t) {
  setPropScale(a);
  const acts = a.act; let i = 0; while (i + 1 < acts.length && t >= acts[i + 1][0]) i++;
  const xs = []; let x = a.x || 0; for (let k = 0; k <= i; k++) { const A = acts[k]; if (A[2] && A[2].x != null) x = A[2].x; xs.push(x); if (k < i) { const P1 = ACTIONS[A[1]](acts[k + 1][0] - A[0], A[2] || {}); x += (P1.dx || 0) * (A[2]?.f ?? a.f ?? 1) * SC(a); } }
  const cur = acts[i], o0 = cur[2] || {}, o = a.mAt ? { ...o0, _m: a.mAt(t) } : o0, tt = t - cur[0], P = ACTIONS[cur[1]](tt, o); P.act = cur[1] === 'pose' ? o.pose || 'pose' : cur[1]; P.x = a.xAt ? a.xAt(t) : xs[i] + (P.dx || 0) * (o.f ?? a.f ?? 1) * SC(a); P.f = o.f ?? a.f ?? 1;   // K2 12-19: a pose-kit pose keeps its own name as P.act (sitChair, lieBed, fall ...) for the engine's sit / lie / air checks
  const bl = o.blend ?? 0.3;
  if (i > 0 && tt < bl) { const pr = acts[i - 1], Q = ACTIONS[pr[1]](cur[0] - pr[0] + tt, a.mAt ? { ...(pr[2] || {}), _m: o._m } : pr[2] || {}), u = sm(tt / bl), fq = pr[2]?.f ?? a.f ?? 1;
    if (fq === P.f && !a.xAt) Q.rx += (xs[i - 1] + (Q.dx || 0) * fq * SC(a) - P.x) / (SC(a) * P.f);
    P._bl = 1; for (const k of ['rx', 'ry']) P[k] = lerp(Q[k], P[k], u); for (const k of ['lean', 'head']) P[k] = alerp(Q[k], P[k], u); if (Q.rot || P.rot) P.rot = lerp(Q.rot || 0, P.rot || 0, u);   // p09: a lying / diving body turns back up smoothly (no one-frame pop)
    for (const k of ['aF', 'aB', 'lF', 'lB']) P[k] = P[k].map((v, j) => lerp(Q[k][j] || 0, v, u));
    for (const G of P.grips) if (G.ik) reach(P, G.side, G.at, G.h);
    { const J = joints(P), low = max(J.AF[1], J.AB[1]); if (low > 0) P.ry -= low; } }   // a blend never pushes a foot through the floor   // hands that hold something stay on it while the body blends   // raw lerp: a shortest-arc blend flips side when an arm is near straight up
  return P;
}
// joints in u (actor-local, facing +x)
export function joints(P) {
  const H = [P.rx, P.ry], S = shoulderOf(P), Hd = headOf(P), J = { H, S, Hd };
  for (const s of ['F', 'B']) { const a = P['a' + s], E1 = add(S, V(a[0], LEN.ua)), Wr = add(E1, V(a[1], LEN.fa)); J['E' + s] = E1; J['W' + s] = Wr; J['C' + s] = add(Wr, V(a[1] + a[2], HR)); J['h' + s] = a[1] + a[2];
    const l = P['l' + s], K1 = add(H, V(l[0], LEN.th)), A1 = add(K1, V(l[1], LEN.sh)); J['K' + s] = K1; J['A' + s] = A1; }
  return J;
}

// ---------- hand checks (per frame) ----------
export const LIM = { elbow: [-0.1, 2.7], knee: [-2.75, 0.1], wrist: 1.31, grip: 3, target: 4, flop: 0.6 };
export function checkPose(a, t, P, J) {
  const F = [];
  for (const s of ['F', 'B']) { const e = wrap(P['a' + s][1] - P['a' + s][0]); if (e < LIM.elbow[0] || e > LIM.elbow[1]) F.push(`ELBOW ${s} ${(e * 57.3).toFixed(0)}deg`);
    const k = wrap(P['l' + s][1] - P['l' + s][0]); if (k < LIM.knee[0] || k > LIM.knee[1]) F.push(`KNEE ${s} ${(k * 57.3).toFixed(0)}deg`);
    const w = wrap(P['a' + s][2]); if (abs(w) > LIM.wrist) F.push(`WRIST ${s} ${(w * 57.3).toFixed(0)}deg`); }
  for (const G of P.grips) { const d = dist(J['C' + G.side], G.at || J['C' + G.side]); if (d > (G.tol || LIM.grip)) F.push(`GRIP ${G.side} off the ${G.name} by ${d.toFixed(1)} u`); }
  for (const T of P.targets) { let p = T.p; if (!p) { const h = P.hold[T.side]; if (!h) continue; p = propPt(J['C' + T.side], h.a, (T.use || HELD[T.name].use).map((v) => v * PKc)); } const d = dist(p, T.at); if (d > (T.tol || LIM.target)) F.push(`TARGET ${T.name} off by ${d.toFixed(1)} u`); }
  if (P.seat) { const d = P.ry + 9 - P.seat.y; if (abs(d) > 4 && P.act !== 'sitDown' && P.act !== 'standUp') F.push(`SEAT hip ${d.toFixed(1)} u off the seat`); }
  if (P._eyes) { const [e1, e2] = P._eyes, d = e2 ? max(...e1.map((v, i) => abs(v - e2[i]))) : 99; if (d > 0.01) F.push(`EYES unequal off by ${d.toFixed(2)}`); }   // both eyes the same size, every head, every pose
  for (const s of ['F', 'B']) { const q = J['A' + s], y = P.rot ? P.ry + (q[0] - P.rx) * Math.sin(P.rot) + (q[1] - P.ry) * Math.cos(P.rot) : q[1]; if (y > 3) F.push(`FLOOR ${s} foot ${y.toFixed(1)} u under the floor`); }   // P.rot: the foot where it is DRAWN (the body turns about the hip)
  // FLOP: a limb angle that snaps (2nd difference over 3 frames > LIM.flop rad) = not a smooth motion
  const dt = 1 / 30, P1 = poseAt(a, t - dt), P2 = poseAt(a, t - 2 * dt);
  if (t >= 2 * dt && P1.act === P.act && P2.act === P.act) for (const k of ['aF', 'aB', 'lF', 'lB']) for (let j = 0; j < 2; j++) { const d2 = wrap(P[k][j] - P1[k][j]) - wrap(P1[k][j] - P2[k][j]); if (abs(d2) > LIM.flop) F.push(`FLOP ${k}${j} snaps ${(d2 * 57.3).toFixed(0)}deg`); }
  return F;
}

// ---------- drawing ----------
const EX = { neutral: [1, 0, 0], calm: [0.9, 0, 0.3], happy: [0.85, 0.1, 0.8], grin: [0.95, 0.25, 1], shocked: [1.3, 0.45, -0.2], determined: [0.82, -0.3, 0.1], focus: [0.75, -0.1, 0], pain: [0.35, 0.35, -0.6], dizzy: [0.7, 0.1, -0.2], proud: [0.85, 0.05, 0.6], scared: [1.25, 0.4, -0.6], angry: [0.78, -0.55, -0.55], sad: [0.72, 0.25, -0.55], flat: [0.55, 0, -0.1], tired: [0.5, 0.15, -0.3], curious: [1.08, 0.3, 0.15], worried: [1.05, 0.38, -0.35], sly: [0.62, -0.25, 0.55], asleep: [0.04, 0, 0.1] };   // asleep (s201, builder 8): eyes shut
// U1 12-17 (creator: arms come from the shoulder at the SIDE of the body): the real look draws each upper arm from the torso's side edge
// (near arm = front edge, far arm = back edge), not from the one centre shoulder joint. Draw-only: the IK, elbows, hands, grips and targets are unchanged.
export function armS(J, P, C, sd) { if (C.look !== 'real') return J.S; const wd = C.wide || 1, sl = C.slim || 1, x = sd === 'F' ? 11 * wd * sl - 1 : -12 * wd * sl + 2, y = -63, c = cos(P.lean), s = sin(P.lean);
  return [J.H[0] + x * c - y * s, J.H[1] + x * s + y * c]; }
// K1 12-18 (creator: arms bend oddly, hands float): the real look draws the upper arm from the torso's SIDE (armS), so the rig elbow (solved from the
// centre shoulder J.S) made bones of the wrong length and upper arms that crossed the chest. armE re-solves the DRAWN elbow from armS to the SAME wrist with the
// true forearm length (the hand, the held prop, GRIP / TARGET / FACE ZONE stay exactly where the pose put them); the elbow hangs down and a little out.
// Old black-head look: J.E unchanged. ARMFIX.on = false: the old draw.
export const ARMFIX = { on: true };
// K2 12-19 (creator: elbows bend the wrong way, stick arms, hands covered by the body): the drawn elbow gets HUMAN JOINT LIMITS by construction:
// (1) the wrist stays near straight (k2body.js turns the drawn hand to the forearm, |wrist| <= 0.6 rad), (2) the upper arm is never a stub (< 0.62 of its length:
// the elbow is pushed out along its own line), (3) the elbow only folds the natural way (a wrong-side elbow is mirrored across the shoulder-wrist line; the mirror is
// the identity on that line, so it never pops). Every step is continuous in the wrist. K2.on = false (or a person with k2: false) = the K1 elbow.
export const K2 = { on: true, wrist: 0.6, stub: 0.62 };
const mirrorOn = (S, W, E) => { const dx = W[0] - S[0], dy = W[1] - S[1], n2 = dx * dx + dy * dy || 1e-6, k = ((E[0] - S[0]) * dx + (E[1] - S[1]) * dy) / n2, F = [S[0] + dx * k, S[1] + dy * k]; return [2 * F[0] - E[0], 2 * F[1] - E[1]]; };
// (4) the natural side: a side-view rule (the forearm turns toward the facing side) for a hand AWAY from the body (reaching, at the face, swinging back);
// a hand ON the body (chest, belly, hip) keeps the K1 front-view elbow (out at the body side, never across the chest). The two blend by where the hand is (no pop).
export const bodyK = (Cc, J, P, C) => { const wd = C.wide || 1, sl = C.slim || 1, bx = 12 * wd * sl, fx = 11 * wd * sl, c = cos(P.lean), s = sin(P.lean), dx = Cc[0] - J.H[0], dy = Cc[1] - J.H[1], hx = dx * c + dy * s, hy = -dx * s + dy * c;
  return sm((hx + bx + 4) / 6) * sm((fx + 10 - hx) / 6) * sm((hy + 84) / 6) * sm((8 - hy) / 6); };
export function k2Elbow(S, W, E, h, body = 0) { const a = LEN.ua, b = LEN.fa;
  { const es = dist(S, E) || 1e-3, m = a * K2.stub; if (es < m) E = [S[0] + (E[0] - S[0]) * m / es, S[1] + (E[1] - S[1]) * m / es]; }   // no stub: push the elbow out along its own line (continuous)
  { const th = PI - Math.abs(wrap(dirTo(E, W) - dirTo(S, E))), k = sm((0.8 - th) / 0.6); if (k > 0) { const [u] = twoBone(S, W, a, b, 1), En = add(S, V(u, a)); E = [lerp(E[0], En[0], k), lerp(E[1], En[1], k)]; } }   // (3) never folded flat (inner angle < 0.2-0.5 rad): ease to the natural two-bone elbow (the inner angle has no +-180 wrap)
  if (wrap(dirTo(E, W) - dirTo(S, E)) < 0) { const Em = mirrorOn(S, W, E), m = 1 - body; E = [lerp(E[0], Em[0], m), lerp(E[1], Em[1], m)]; }   // (4) the natural side
  return E; }
export function armE(J, P, C, sd) { const E = armE1(J, P, C, sd); if (C.look !== 'real' || !ARMFIX.on || !K2.on || P.k2off) return E; return k2Low(J, P, C, sd, k2Elbow(armS(J, P, C, sd), J['W' + sd], E, J['h' + sd], P.k2 && P.k2.side && String(P.k2.side).includes(sd) ? 0 : bodyK(J['C' + sd], J, P, C))); }   // K2b: P.k2.side = a swinging arm (walk / run / wave / fall) always bends the side-view way (no front-view flip mid-swing)
// K2b 12-20 (boss: at the chin / mouth the elbow poked out sideways and the forearm crossed the face): P.k2.low = 'F' | 'B' | 'FB' picks the LOWER elbow
// (the hand comes up from below, the elbow hangs near the body), blended by P.k2.lowK (0..1, default 1) so a pose can ease into it
function k2Low(J, P, C, sd, E) { const K = P.k2 || {}; if (!K.low || !String(K.low).includes(sd)) return E; const S = armS(J, P, C, sd), W = J['W' + sd], k = K.lowK ?? 1, Es = [1, -1].map((sg) => { const [u] = twoBone(S, W, LEN.ua, LEN.fa, sg); return add(S, V(u, LEN.ua)); }), sc = (q) => q[1] + 0.6 * (q[0] - S[0]), L = sc(Es[0]) >= sc(Es[1]) ? Es[0] : Es[1];   /* lower, and never behind when the heights are close */ return [lerp(E[0], L[0], k), lerp(E[1], L[1], k)]; }
function armE1(J, P, C, sd) { const E0 = J['E' + sd]; if (C.look !== 'real' || !ARMFIX.on) return E0;
  const S = armS(J, P, C, sd), W = J['W' + sd], a = LEN.ua, b = LEN.fa, d = hypot(W[0] - S[0], W[1] - S[1]) || 1e-3, ux = (W[0] - S[0]) / d, uy = (W[1] - S[1]) / d;
  const St = [S[0] + ux * d * a / (a + b), S[1] + uy * d * a / (a + b)], kS = sm((d - 0.76 * (a + b)) / (0.23 * (a + b)));   // near / past full reach: ease into a straight arm
  if (kS >= 1) return St;
  // the comfortable elbow point Q: a little below the shoulder, slightly out from the body (torso frame: out = +-x, down = +y). The forearm keeps its true
  // length; the elbow is the point of the forearm circle around the wrist nearest Q, so the UPPER arm can look shorter (it points toward the camera),
  // as in a front view. Every step is continuous in the wrist (no side flips, no pops).
  const c = cos(P.lean), s = sin(P.lean), o = sd === 'F' ? 1 : -1, qx = 0.35 * o * c - s, qy = 0.35 * o * s + c, qn = hypot(qx, qy), K = 28, Q = [S[0] + qx / qn * K, S[1] + qy / qn * K];
  const vx = Q[0] - W[0], vy = Q[1] - W[1], vn = hypot(vx, vy) || 1e-3, fl = min(b, vn); let E = [W[0] + vx / vn * fl, W[1] + vy / vn * fl];   // K1b: never past Q (a hand on the belly keeps the elbow at the waist side, not up at the shoulder)   // a hand right at Q (by the armpit): the forearm points at the camera (shorter), never a spin
  const es = hypot(E[0] - S[0], E[1] - S[1]); if (es > a) E = [S[0] + (E[0] - S[0]) * a / es, S[1] + (E[1] - S[1]) * a / es];   // past the upper arm's reach: pull it in along its own line (the forearm then points at / away from the camera)
  return kS > 0 ? [lerp(E[0], St[0], kS), lerp(E[1], St[1], kS)] : E; }
export function drawPerson(g, a, t, opt = {}) {
  setPropScale(a);
  const P = opt.P || poseAt(a, t), J = joints(P), C = CAST[a.who] || CAST.you, s = SC(a), f = P.f;
  g.save(); g.translate(P.x, a.y ?? 0); { const ct = cos(P.turn || 0); g.scale(f * s * (abs(ct) < 0.05 ? 0.05 * (ct < 0 ? -1 : 1) : ct), s); }   // turn: a mid-air spin (siu) squashes x through 0 and lands mirrored
  for (const fn of P.back) fn(g);
  if (P.rot) { g.translate(P.rx, P.ry); g.rotate(P.rot); g.translate(-P.rx, -P.ry); }
  g.save(); g.globalAlpha = 0.16; ell(g, P.rx * 0.6, 1, 34, 4.5, 0, '#000'); g.restore();
  const wd = C.wide || 1, sl = C.slim || 1;
  const leg = (sd, dark) => { const col = dark ? shade(C.pants, -0.18) : C.pants, H = J.H, K1 = J['K' + sd], A1 = J['A' + sd]; if (C.shorts) { const sk = dark ? shade(C.skin, -0.15) : C.skin, mid = H.map((v, i) => lerp(v, K1[i], 0.62)), so = K1.map((v, i) => lerp(v, A1[i], 0.4)); line(g, [mid, K1, A1], sk, 10.5 * sl); if (C.socks) line(g, [so, A1], dark ? shade(C.socks, -0.15) : C.socks, 11.5 * sl); line(g, [H, mid], col, 15 * wd * sl); } else line(g, [H, K1, A1], col, 12.5 * wd * sl); if (C.boots) line(g, [K1.map((v, i) => lerp(v, A1[i], 0.55)), A1], dark ? shade(C.shoe, -0.2) : C.shoe, 12);
    const toe = P['l' + sd][2] || 0, sa = clamp(-toe * 0.9, -0.7, 0.9); g.save(); g.translate(A1[0], A1[1]); g.rotate(sa); const sc = dark ? shade(C.shoe, -0.15) : C.shoe; rr(g, -8, -6, 25, 9.5, 4.7); g.fillStyle = sc; g.fill(); rr(g, -8, 1.5, 25, 3, 1.5); g.fillStyle = C.sole; g.fill(); g.restore(); };
  const sleeveCol = (dark) => { const c = C.sleeve || C.top; return dark ? shade(c, -0.2) : c; };
  const arm = (sd, dark) => { const S = armS(J, P, C, sd), E1 = armE(J, P, C, sd), Wr = J['W' + sd], col = sleeveCol(dark);
    if (C.sleeveShort) { line(g, [S, E1.map((v, i) => lerp(S[i], v, 0.55))], col, 11); line(g, [E1.map((v, i) => lerp(S[i], v, 0.5)), E1, Wr], C.skin ? shade(C.skin, dark ? -0.15 : 0) : dark ? '#141414' : '#1E1E1E', C.skin ? 8.5 : 7.5); if (C.real) line(g, [E1.map((v, i) => lerp(S[i], v, 0.5)), E1.map((v, i) => lerp(S[i], v, 0.58))], C.trim, 11.6, 'butt'); }
    else { line(g, [S, E1, Wr], col, 10.5 * wd); const d = [Wr[0] - E1[0], Wr[1] - E1[1]], n = hypot(d[0], d[1]) || 1; line(g, [[Wr[0] - d[0] / n * 3.5, Wr[1] - d[1] / n * 3.5], [Wr[0] - d[0] / n * 1, Wr[1] - d[1] / n * 1]], shade(col, -0.22), 10.5 * wd, 'butt'); }
    drawHand(g, J, P, sd, t, dark, C); };
  // order: far arm, far leg, torso, near leg, head, near arm (+ held props wrapped by the hands)
  P.k2off = a.k2 === false || !K2.on;
  if (C.look === 'real' && a.k4 && LOOK.body4 && !P.k2off) { LOOK.body4(g, J, P, C, t, a); for (const fn of P.front) fn(g); g.restore(); return { P, J }; }   // K4 12-20: one facing for feet, hips, chest + head (kit/lib/k4body.js)
  if (C.look === 'real' && LOOK.body && !P.k2off) { LOOK.body(g, J, P, C, t, a, { leg, torso: () => drawTorso(g, J, P, C) }); for (const fn of P.front) fn(g); g.restore(); return { P, J }; }   // K2: the real-look body (kit/lib/k2body.js)
  if (C.look === 'real' && LOOK.neck) LOOK.neck(g, J, P, C, t, a);   // K1: the neck under everything, the shirt over its base
  arm('B', true); leg('B', true); drawTorso(g, J, P, C); leg('F', false);
  if (P.mid) P.mid(g);
  (C.look === 'real' && LOOK.head ? LOOK.head : C.real ? drawFace : drawHead)(g, J, P, C, t, a);
  arm('F', false);
  for (const fn of P.front) fn(g);
  g.restore();
  return { P, J };
}
function drawHand(g, J, P, sd, t, dark, C = {}) {
  const Cc = J['C' + sd], h = J['h' + sd], kind = P['h' + sd] || 'open', hold = P.hold[sd], glove = C.glove ? shade(C.glove, dark ? -0.15 : 0) : C.skin ? shade(C.skin, dark ? -0.15 : 0) : dark ? '#111' : '#1C1C1C';
  const hv = V(h), pv = [hv[1], -hv[0]];   // hand axis + the palm normal (toward the thumb side in side view)
  const at = (u, v) => [Cc[0] + hv[0] * u + pv[0] * v, Cc[1] + hv[1] * u + pv[1] * v];
  g.save(); g.lineJoin = 'round';
  const HK = C.handK || 1.25; g.translate(Cc[0], Cc[1]); g.scale(HK, HK); g.translate(-Cc[0], -Cc[1]);   // gloves 1.25x (read at phone size); the prop keeps its own size
  const edge = () => { g.lineWidth = 0.9; g.strokeStyle = C.skin ? shade(C.skin, -0.32) : RIM; g.stroke(); };
  if (hold) {   // the wrap: palm behind the prop, prop, fingers + thumb in front
    const H = HELD[hold.name], sm = H.small; if (sm) { ell(g, ...at(-2.6, -1.2), 3.4, 3.0, (PI / 2 - h), glove); edge(); } else { ell(g, ...at(-1.5, -1.5), 5.2, 4.4, (PI / 2 - h), glove); edge(); }   // a real-size apple / can / phone: a smaller palm so the prop shows
    g.save(); g.translate(Cc[0], Cc[1]); g.rotate(-hold.a); g.scale(PKc / HK, PKc / HK); H.draw(g, hold.o || {}); g.restore();
    if (H.band) { const bw = sm ? 3 : 5, bd = H.band * PKc / HK * (sm ? 0.8 : 1); g.save(); g.translate(Cc[0], Cc[1]); g.rotate(-hold.a); rr(g, -bd / 2 - 1.4, -bw / 2, bd + 2.8, bw, 2.8); g.fillStyle = glove; g.fill(); edge(); for (let i = 1; i < 4; i++) line(g, [[-bd / 2 + i * (bd / 4), -bw / 2 + 0.4], [-bd / 2 + i * (bd / 4), -bw / 2 + 2.4]], 'rgba(255,255,255,0.3)', 0.7); g.restore(); }
    if (hold.name === 'ball') { ell(g, ...at(1.5, 2.8), 3.6, 2.2, (PI / 2 - h), glove); edge(); }
    else { const th = at(-0.8, sm ? -2.8 : -3.6); ell(g, th[0], th[1], sm ? 1.4 : 1.9, sm ? 2.3 : 3.1, (PI / 2 - h) + 0.5, glove); edge(); }
  } else if (kind === 'fist') { circ(g, Cc[0], Cc[1], 5, glove); edge(); const th = at(0.5, -3.3); ell(g, th[0], th[1], 1.8, 3, (PI / 2 - h) + 0.9, glove); edge(); }
  else if (kind === 'point') { circ(g, ...at(-0.8, 0), 4.6, glove); edge(); line(g, [at(1, 1.5), at(9.5, 1.5)], glove, 2.6); const th = at(1.2, -3.2); ell(g, th[0], th[1], 1.7, 2.8, (PI / 2 - h) + 0.8, glove); edge(); }
  else if (kind === 'knob') { ell(g, ...at(0, 0), 5.4, 4.6, (PI / 2 - h), glove); edge(); circ(g, ...at(2.2, 3.4), 2.4, '#E7C24A'); line(g, [at(-2, 3.8), at(4, 3.8)], glove, 3); }
  else if (kind === 'wave' || kind === 'spread') { ell(g, ...at(0, 0), 5.2, 4.6, (PI / 2 - h), glove); edge(); for (let i = -2; i <= 1; i++) { line(g, [at(3, i * 1.9), at(8.4 - abs(i + 0.5) * 0.9, i * 2.6)], glove, 2.2); } line(g, [at(0, -3.2), at(3.2, -6.6)], glove, 2.3); }
  else if (kind === 'palm') { ell(g, ...at(0.8, 0), 6, 4.2, (PI / 2 - h), glove); edge(); line(g, [at(-0.5, -3.2), at(2.5, -5.4)], glove, 2.2); }
  else { ell(g, ...at(0.6, 0), 5.6, 4.2, (PI / 2 - h), glove); edge(); const th = at(-0.6, -3.4); ell(g, th[0], th[1], 1.7, 2.9, (PI / 2 - h) + 0.6, glove); edge(); }
  g.restore();
}
function drawTorso(g, J, P, C) {
  const wd = C.wide || 1, sl = C.slim || 1;
  g.save(); g.translate(J.H[0], J.H[1]); g.rotate(P.lean);
  const T = new Path2D(); const bx = 12 * wd * sl, fx = 11 * wd * sl;
  T.moveTo(-bx, 4); if (C.look === 'real' && LOOK.neck) { T.quadraticCurveTo(-bx - 2, -40, -bx + 0.5, -62); T.quadraticCurveTo(-bx + 1, -72.5, -9, -73.5); T.lineTo(9, -73.5); T.quadraticCurveTo(fx + 3.5, -72.5, fx + 3.5, -60); T.quadraticCurveTo(fx + 3.6, -48, fx + 3, -40); }   // K1: a real shoulder line (flat top, rounded corners) the neck rises out of
  else { T.quadraticCurveTo(-bx - 2, -40, -bx + 1, -66); T.quadraticCurveTo(-4, -80, 7, -74); T.quadraticCurveTo(fx + 4, -64, fx + 3, -40); } T.quadraticCurveTo(fx + 2, -10, fx, 4); T.quadraticCurveTo(0, 8, -bx, 4); T.closePath();
  g.fillStyle = C.top; g.fill(T); g.save(); g.clip(T);
  g.fillStyle = shade(C.top, -0.14); g.fillRect(-bx - 4, -90, 7, 100);   // the back in shade
  const k = C.kind;
  if (k === 'hoodie') { g.fillStyle = shade(C.top, -0.22); g.fillRect(-30, -4, 60, 10); rr(g, 0, -34, fx + 3, 16, 4); g.fillStyle = shade(C.top, -0.1); g.fill(); line(g, [[6, -70], [7, -52]], '#F2F5F5', 1.4); circ(g, 7, -51, 1.3, '#F2F5F5'); ell(g, -8, -73, 9, 5, -0.3, shade(C.top, -0.25)); }
  if (k === 'varsity') { g.fillStyle = shade(C.top, -0.3); g.fillRect(-30, -2, 60, 8); line(g, [[fx - 1, -70], [fx + 1, 2]], '#F1E6CF', 1.6); for (let i = 0; i < 4; i++) circ(g, fx - 1.5, -58 + i * 14, 1, '#F1E6CF'); ell(g, 2, -76, 10, 4, 0, '#1E1E22'); poly(g, [[-5, -50], [4, -50], [4, -36], [-5, -36]], '#F1E6CF'); }
  if (k === 'apron') { poly(g, [[-2, -64], [fx + 4, -64], [fx + 4, 6], [-2, 6]], C.apron); line(g, [[-2, -64], [-8, -76]], C.apron, 1.6); line(g, [[-bx - 2, -26], [fx, -26]], shade(C.apron, -0.2), 1.6); }
  if (k === 'sweater') { g.fillStyle = shade(C.top, -0.12); g.fillRect(-30, -2, 60, 8); for (let i = 0; i < 6; i++) line(g, [[-bx + 3 + i * 4, -1], [-bx + 3 + i * 4, 6]], shade(C.top, -0.2), 0.8); }
  if (k === 'raincoat') { g.fillStyle = shade(C.top, -0.1); g.fillRect(-30, -4, 60, 12); for (let i = 0; i < 4; i++) rr(g, fx - 3, -60 + i * 14, 3, 5, 1); g.fillStyle = '#2F7FD8'; g.fill(); ell(g, -9, -72, 9, 6, -0.3, shade(C.top, -0.2)); }
  if (k === 'shirt') { line(g, [[fx - 1, -70], [fx, 4]], shade(C.top, -0.12), 1); for (let i = 0; i < 4; i++) circ(g, fx - 2, -60 + i * 15, 0.9, shade(C.top, -0.3)); poly(g, [[1, -76], [10, -70], [5, -66]], shade(C.top, -0.1)); }
  if (k === 'vest') { poly(g, [[-bx - 2, -70], [fx + 4, -70], [fx + 4, -4], [-bx - 2, -4]], C.vest); g.fillStyle = shade(C.top, 0.1); rr(g, 2, -50, 7, 9, 1); g.fill(); line(g, [[4, -72], [6, -50]], '#E8E8E8', 0.8); }
  if (k === 'blazer') { poly(g, [[3, -74], [fx + 4, -70], [fx + 4, -20], [6, -30]], C.inner); line(g, [[3, -74], [7, -32]], shade(C.top, -0.25), 1.4); circ(g, fx - 1, -26, 1.2, '#1E1E22'); }
  if (k === 'jersey') { if (C.stripes) { for (let i = 0; i < 9; i++) { g.fillStyle = C.stripes[i % 2]; g.fillRect(-bx - 4 + i * 6, -92, 6, 104); } g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-bx - 4, -90, 7, 100); }
    rr(g, -4, -79, 14, 5, 2.5); g.fillStyle = C.trim; g.fill(); g.fillStyle = shade(C.stripes ? C.stripes[0] : C.top, -0.14); g.fillRect(-30, -1, 60, 7);
    if (C.num != null) { g.save(); g.font = '900 15px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 2.6; g.strokeStyle = C.trim; g.strokeText(String(C.num), 1.5, -42); g.fillStyle = C.numCol; g.fillText(String(C.num), 1.5, -42); g.restore(); } }
  if (C.panel) { g.fillStyle = C.panel; g.fillRect(-bx - 4, -70, 9, 80); g.fillRect(fx - 3, -66, 8, 76); }
  if (C.bib) { rr(g, -3, -58, 15, 13, 1.5); g.fillStyle = '#FAFAF6'; g.fill(); g.lineWidth = 0.6; g.strokeStyle = '#9AA0A8'; g.stroke(); g.save(); g.font = `900 ${C.bib.length > 3 ? 4.6 : 5.6}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#16161A'; g.fillText(C.bib, 4.5, -51.2); g.restore(); circ(g, -1.5, -56, 0.7, '#C9CED6'); circ(g, 10.5, -56, 0.7, '#C9CED6'); }
  if (k === 'coat') { poly(g, [[3, -74], [fx + 4, -70], [fx + 4, -40], [6, -48]], C.inner); g.fillStyle = shade(C.top, -0.08); g.fillRect(-30, -2, 60, 10); line(g, [[fx - 2, -40], [fx, 6]], shade(C.top, -0.3), 1.2); }
  if (C.look === 'real' && LOOK.torso) LOOK.torso(g, C, P, bx, fx);
  g.restore(); g.lineWidth = 0.8; g.strokeStyle = 'rgba(0,0,0,0.12)'; g.stroke(T); g.restore();
}
function drawHead(g, J, P, C, t, a) {
  const Hd = J.Hd, R = 31, ha = P.lean + P.head;
  // neck
  line(g, [J.S, [lerp(J.S[0], Hd[0], 0.55), lerp(J.S[1], Hd[1], 0.55)]], '#141414', 9);
  g.save(); g.translate(Hd[0], Hd[1]); if (P.lookBack) { const c = cos(PI * P.lookBack); g.scale(abs(c) < 0.06 ? 0.06 * (c < 0 ? -1 : 1) : c, 1); } g.rotate(ha);
  if (C.hair === 'wavy') { blob2(g, [[-26, -16], [-30, 12], [-26, 32], [-12, 40], [-2, 20], [6, -26], [-12, -34]], C.hairCol); }
  if (C.hair === 'bob') { blob2(g, [[-28, -14], [-31, 14], [-20, 30], [-6, 24], [4, -28], [-14, -33]], C.hairCol); }
  circ(g, 0, 0, R, '#0E0E0F'); g.lineWidth = 1.3; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.stroke();
  if (C.hair === 'bun') circ(g, -24, -20, 9, C.hairCol);
  const ex = EX[P.ex] || EX.neutral;
  eyes2(g, P, t, a, { xs: [3, 19], y: -4, rx: 7.2, ry: 10.5, pr: 3.9, po: 3.2, pupil: '#0E0E0F', brow: '#FFFFFF', bw: 5, bt: 1.8 });
  // mouth (white line / open dark-red)
  const mo = P.mouth || 0, sm2 = ex[2];
  if (mo > 0.12 && P.mouthO) { ell(g, 14, 16, 3.4, 2.6 + 6 * mo, 0, '#5A1A22'); g.lineWidth = 1.2; g.strokeStyle = '#FFFFFF'; g.stroke(); }
  else if (mo > 0.12) { ell(g, 14, 16, 5 + 2 * sm2, 2 + 6 * mo, 0, '#5A1A22'); g.lineWidth = 1.2; g.strokeStyle = '#FFFFFF'; g.stroke(); }
  else { const cw = P.chew || 0, jw = cw * (0.5 + 0.5 * sin((P.chewT ?? t) * 2 * PI * 2.4)), my = 15 + 2.4 * jw; g.beginPath(); g.moveTo(8, my - sm2 * 0.5); g.quadraticCurveTo(14, my + sm2 * 4 - 1.5 * jw, 20, my - sm2 * 2); g.lineWidth = 1.8; g.strokeStyle = '#FFFFFF'; g.lineCap = 'round'; g.stroke();
    if (cw > 0.05) { g.beginPath(); g.arc(23, 10 + jw, 4 + 1.6 * jw, -0.5, 1.2); g.lineWidth = 1.5; g.strokeStyle = `rgba(255,255,255,${(0.85 * min(1, cw * 2)).toFixed(2)})`; g.stroke(); } }
  if (C.tash) { g.beginPath(); g.ellipse(15, 11, 7, 2.6, 0, PI, 2 * PI); g.fillStyle = '#E8E8E8'; g.fill(); }
  if (C.hair === 'cap') { g.beginPath(); g.arc(0, -4, R + 1, PI * 1.08, PI * 1.98); g.closePath(); g.fillStyle = C.hat; g.fill(); rr(g, -R - 14, -14, 18, 5, 2.5); g.fillStyle = shade(C.hat, -0.2); g.fill(); line(g, [[-2, -R - 3], [-2, -R + 1]], shade(C.hat, -0.3), 2); }
  if (C.hair === 'sunhat') { g.beginPath(); g.arc(0, -8, R + 1, PI * 1.08, PI * 1.92); g.closePath(); g.fillStyle = C.hat; g.fill(); rr(g, -R - 16, -14, 2 * R + 32, 6, 3); g.fillStyle = shade(C.hat, -0.12); g.fill(); line(g, [[-R + 4, -18], [R - 4, -18]], C.hat2 || '#C0504A', 3); }
  if (C.hair === 'crown') { g.beginPath(); g.moveTo(-R + 3, -R + 10); g.lineTo(-R + 1, -R - 10); g.lineTo(-R / 2, -R + 1); g.lineTo(0, -R - 14); g.lineTo(R / 2, -R + 1); g.lineTo(R - 1, -R - 10); g.lineTo(R - 3, -R + 10); g.closePath(); g.fillStyle = C.hat; g.fill(); g.lineWidth = 1.2; g.strokeStyle = shade(C.hat, -0.3); g.stroke(); }
  if (C.hair === 'bucket') { g.beginPath(); g.arc(0, -10, R + 1.5, PI * 1.1, PI * 1.9); g.closePath(); g.fillStyle = C.hat; g.fill(); rr(g, -R - 6, -21, 2 * R + 12, 5, 2.5); g.fillStyle = C.hat2; g.fill(); line(g, [[-R + 6, -24], [R - 6, -24]], C.hat2, 2); }
  g.restore();
}
// both eyes ALWAYS the same size (creator note 2026-11-14: no near/far size trick); every drawn eye goes into P._eyes for the EYES check
function eyes2(g, P, t, a, o) {
  const ex = EX[P.ex] || EX.neutral, eo = ex[0] * blinkAt(t, a.seed || 1), lk = P.lookCam ? -0.5 * P.lookCam : 0, py = ((P.head > 0.3 ? 3 : 0) + 1 - 3.5 * (P.lookUp || 0)) * (o.ry / 10.5);
  const ry = max(0.8, o.ry * eo), pr = P.ex === 'shocked' || P.ex === 'scared' ? o.pr * 0.67 : o.pr; P._eyes = [];
  for (const x of o.xs) { ell(g, x, o.y, o.rx, ry, 0, '#FFFFFF'); if (o.line) { g.lineWidth = 0.9; g.strokeStyle = o.line; g.stroke(); }
    if (ry > o.ry * 0.21) circ(g, x + o.po * (1 + lk), o.y + py, pr, o.pupil); P._eyes.push([o.rx, ry, pr]); }
  const bA = ex[1], bY = o.y - o.ry * 1.15 - 12 * (ex[0] - 1) * (o.ry / 10.5) - 5 * (P.browUp || 0) * (o.ry / 10.5);
  o.xs.forEach((x, i) => { const sg = i ? -1 : 1; line(g, [[x - o.bw, bY + bA * 4 * sg], [x + o.bw, bY - bA * 4 * sg]], o.brow, o.bt); });
}
// a REAL person (person() spec): a flat caricature in our style: their skin tone, hair + hairline, beard, a nose, the same-size eyes
function drawFace(g, J, P, C, t, a) {
  const Hd = J.Hd, R = 30, ha = P.lean + P.head, sk = C.skin, dk = shade(sk, -0.3), hc = C.hairCol, ex = EX[P.ex] || EX.neutral;
  line(g, [J.S, [lerp(J.S[0], Hd[0], 0.6), lerp(J.S[1], Hd[1], 0.6)]], shade(sk, -0.1), 11);
  g.save(); g.translate(Hd[0], Hd[1]); if (P.lookBack) { const c = cos(PI * P.lookBack); g.scale(abs(c) < 0.06 ? 0.06 * (c < 0 ? -1 : 1) : c, 1); } g.rotate(ha);
  if (C.hair === 'swept') blob2(g, [[-31, -8], [-32, 16], [-25, 29], [-15, 22], [-10, -10], [-18, -30]], hc);
  circ(g, 0, 0, R, sk); g.lineWidth = 1.4; g.strokeStyle = dk; g.stroke();
  ell(g, 29, 3, 3.4, 4.4, 0, sk); g.beginPath(); g.arc(29, 3, 4, -0.9, 1.6); g.lineWidth = 1.2; g.strokeStyle = dk; g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, 2 * PI); g.clip();
  if (C.beard === 'full' || C.beard === 'stubble') { g.globalAlpha = C.beard === 'stubble' ? 0.35 : 1; blob2(g, [[-7, 2], [-6, 22], [4, 33], [20, 34], [32, 20], [30, 9], [22, 12], [14, 12], [6, 8]], C.beardCol); g.globalAlpha = 1; }
  g.restore();
  ell(g, -5, 4, 4.4, 6.2, 0, shade(sk, -0.06)); g.lineWidth = 1.1; g.strokeStyle = dk; g.stroke(); g.beginPath(); g.arc(-5, 4, 2.4, -1.2, 1.4); g.stroke();
  if (C.hair === 'crop') { g.beginPath(); g.moveTo(-R - 2, 4); g.arc(0, -2, R + 4, PI, PI * 1.79); g.quadraticCurveTo(12, -23, 2, -18); g.lineTo(1, -5); g.lineTo(-2, -5); g.lineTo(-8, -9); g.closePath(); g.fillStyle = hc; g.fill(); line(g, [[20, -21], [3, -18]], shade(hc, 0.25), 0.9); }
  if (C.hair === 'swept') { g.beginPath(); g.moveTo(-R - 2, 2); g.arc(0, -2, R + 3.5, PI, PI * 1.82); g.quadraticCurveTo(14, -24, 1, -18); g.lineTo(-1, -6); g.lineTo(-8, -8); g.closePath(); g.fillStyle = hc; g.fill();
    for (const [x0, y0, x1, y1] of [[21, -23, -4, -29], [14, -17, -12, -23], [7, -27, -18, -24]]) line(g, [[x0, y0], [x1, y1]], shade(hc, 0.2), 1.3); }
  if (C.headband) { g.save(); g.beginPath(); g.arc(0, 0, R + 0.5, 0, 2 * PI); g.clip(); rr(g, -R - 2, -21, 2 * R + 4, 6, 1); g.fillStyle = C.headband; g.fill(); g.restore(); }
  eyes2(g, P, t, a, { xs: [7, 20], y: -3, rx: 4.8, ry: 6.2, pr: 2.6, po: 1.6, pupil: '#24160E', line: shade(sk, -0.4), brow: C.brow, bw: 4.4, bt: 2.6 });
  const mo = P.mouth || 0, sm2 = ex[2], cw = P.chew || 0, jw = cw * (0.5 + 0.5 * sin((P.chewT ?? t) * 2 * PI * 2.4)), lip = C.beard === 'full' ? '#F2B9A9' : shade(sk, -0.45);
  if (mo > 0.12 && P.mouthO) ell(g, 17, 18, 3.2, 2.4 + 5.5 * mo, 0, '#5A1A22');
  else if (mo > 0.12) { ell(g, 17, 18, 4.5 + 2 * sm2, 1.8 + 5.5 * mo, 0, '#5A1A22'); line(g, [[13.5, 16.4 - 1.6 * mo], [20.5, 16.4 - 1.6 * mo]], '#FFFFFF', 1.6); }
  else { const my = 18 + 2 * jw; g.beginPath(); g.moveTo(11, my - sm2 * 0.5); g.quadraticCurveTo(17, my + sm2 * 3.5 - 1.2 * jw, 23, my - sm2 * 1.8); g.lineWidth = 1.8; g.strokeStyle = lip; g.lineCap = 'round'; g.stroke(); }
  if (C.beard === 'full') ell(g, 19, 13, 7.5, 2.4, -0.05, C.beardCol);
  if (C.beard === 'tash') { line(g, [[11, 13.5], [17, 12.5], [24, 13.7]], C.beardCol, 2); circ(g, 17, 25, 2.2, C.beardCol); }
  if (cw > 0.05) { g.beginPath(); g.arc(24, 11 + jw, 4 + 1.5 * jw, -0.4, 1.2); g.lineWidth = 1.3; g.strokeStyle = dk; g.stroke(); }
  g.restore();
}
function blob2(g, P, col) { g.beginPath(); const n = P.length; for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (i === 0) g.moveTo(m[0], m[1]); else g.quadraticCurveTo(p[0], p[1], m[0], m[1]); } const p = P[0], q = P[1]; g.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); g.fillStyle = col; g.fill(); }
function blinkAt(t, seed) { const per = 3.5, u = t + seed * 0.77, k = Math.floor(u / per), j = (Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453) % 1, ph = u - k * per - (abs(j) * 1.5 - 0.75) - 1.0; return ph >= 0 && ph < 0.12 ? abs(ph - 0.06) / 0.06 : 1; }   // motion study R1: a blink every ~2-5 s (seeded jitter per person)
export { EX, blinkAt, blob2 };   // for kit/lib/real.js
