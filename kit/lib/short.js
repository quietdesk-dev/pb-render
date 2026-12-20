// kit/lib/short.js (Shorts library, 2026-11-25): the building blocks of a HYBRID D Short spec, pulled out of kit/wide/v3d195.js (untouched)
// so a new Short = its timeline + picking sets, boards and transitions per line. A spec (kit/wide/v3l<id>.js) does:
//   import { S0 } from '../lib/short.js';  const X = await S0('s194-swallowed-gum', ['bed_kid_a', 'er_kid_a']);
//   X.w(1, 'forty')  X.L0(3)                    word / line times (letter estimates inside a line; throws if a word is missing = re-voice safe)
//   X.place(ang, 'head', who, act, o, headM)    a person on a plate point at REAL size (head ~ headM metres); by: 'hip' puts the hip on a 3D seat
//   X.KC(t0, keys)                              a keyed camera [[t, x, y, z], ...] (smootherstep, log-zoom), clamped inside the plate
//   X.headZ(p, px)                              the zoom that makes person p's head `px` wide on screen (the 300-470 px rule)
//   X.shot(ang, t0, t1, {people, cam, fore, label, so})   a plate scene;  X.board(fn, t0, t1, {o, cam, label, bg, tl0})   a full-screen board
//   X.portal({t0, t1, at, fn, open})            the push INTO the body (an iris that grows from a world point) / back out (open: false)
//   X.whip(t, {dx, dy, zoom}) / X.shake(t, amp, len) / X.roll(t0, t1, amt)   camera FX on the film picture (never on captions)
//   X.caps({em, yAt})                           burned-in captions + the caption-band MASKS for subject_motion --short-v2 (in sound.masks)
//   X.sf(t, name, gain)                         a code-made SFX at t;  X.done({music, beds})  -> the spec object for filmc
// Transitions in a word: frame 0 = action already happening; ONE continuous move in the intro; then ONE flowing transition per new place:
//   push into the body (portal) | match cut head-to-head (X.matchZ) | clock spin + match cut | whip-zoom into an object | frame in frame | pull-back reveal
//   | the twist (music stops at t, X.sf(t,'lowhit'), a push-in). See kit/lib/SHORT-TEMPLATE.md.
import { tl, wAt, P, SC, caps } from '../wide/v3lib.js';
import { PL, loadPlates, regPlate, layer as layer0, pt, ppm, quad, contact, glow, onQuad, clockHands, PW, PH } from '../wide/v3cplates.js';
import { ACTIONS, joints, CAST } from '../wide/people.js';
import { driveGrips } from './acts.js';
import { bedInject, BED } from './bed.js';
import { k4Words } from './k4life.js';
import './poses.js'; export { pose, POSES, POSE_LIST } from './poses.js';   // K2 12-19: the pose kit (ACTIONS.pose); the only way to pose people   // W2n 12-18: the in-bed body (shoulders, arms on the blanket, body bump) added by X.shot
// layer(name, L, o): the plate layer as a fore item, tagged with its layer name (bed.js inserts the bed body right after 'blanket' / 'mid')
const layer = (name, L, o) => Object.assign(layer0(name, L, o), { _layer: L });
const { sin, cos, max, min, PI, abs, exp, hypot, tan, floor } = Math;
export const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); }, lerp = (a, b, k) => a + (b - a) * k;
export { BED };
export { P, SC, PL, layer, pt, ppm, quad, contact, glow, onQuad, clockHands, regPlate, ACTIONS, joints, CAST, PW, PH };
export const INK = '#120e18';

export async function S0(stub, angles, opts = {}) {   // K4 12-20: opts { K4: true } = the K4 body kit (one facing, same skin, no sway, travel, the K4 bed) + the K4 BODY CHECK; { k4check: true } = the check only
  await loadPlates(angles); SC.n = 0; globalThis.K4CHECK = !!(opts.K4 || opts.k4check);
  const T = await tl(globalThis.V3_STUB || stub), X = { T, dur: T.dur, S: [], sfx: [], portals: [], whips: [], shakes: [], rolls: [], live: {}, K: {}, K4: !!opts.K4 };
  if (X.K4) k4Words(T);   // K4b: the gesture beats (X.caps adds its em words)
  X.L0 = (n) => T.lines[n - 1].t0; X.L1 = (n) => T.lines[n - 1].t1; X.w = (n, s, k) => wAt(T, n, s, k);
  // ---------- projection of a 3D set point into a plate (meta.cam) -> [x, y, px per metre] ----------
  X.proj = (ang, p) => { const c = PL[ang].meta.cam, P0 = c.pos, L = c.look, n = (v) => { const l = hypot(...v); return v.map((q) => q / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const f = n([L[0] - P0[0], L[1] - P0[1], L[2] - P0[2]]), r = n(cr(f, [0, 1, 0])), u = cr(r, f), v = [p[0] - P0[0], p[1] - P0[1], p[2] - P0[2]], z = dot(v, f), th = tan((c.fov || 40) * PI / 360);
    return [(dot(v, r) / (z * th * (PW / PH)) + 1) / 2 * PW, (1 - dot(v, u) / (z * th)) / 2 * PH, PH / 2 / (z * th)]; };
  // ---------- people at real size ----------
  // place(ang, key | [x,y,z] | [px,py,ppm], who, act0, o0, headM, f, {by: 'head' | 'hip'}): head on the point, or the HIP on it (a seat)
  X.place = (ang, key, who, act0, o0 = {}, headM = 0.25, f = 1, opt = {}) => { let hx, hy, pp;
    if (typeof key === 'string') { [hx, hy] = pt(ang, key); pp = ppm(ang, key); } else if (key.length === 3 && key[2] > 50) [hx, hy, pp] = key; else [hx, hy, pp] = X.proj(ang, key);
    const cs = (CAST[who] || CAST.you).s || 1, s = headM * pp / (62 * 2.4 * cs), sc = s * cs * 2.4, J = joints(ACTIONS[act0](o0._t0 || 0, o0)), anchor = opt.by === 'hip' ? J.H : J.Hd;
    const x = hx - anchor[0] * sc * f, y = hy - anchor[1] * sc, Hx = x + J.Hd[0] * sc * f, Hy = y + J.Hd[1] * sc, cx = x + lerp(J.S[0], J.H[0], 0.3) * sc * f, cy = y + lerp(J.S[1], J.H[1], 0.3) * sc;
    const hk = (CAST[who] || {}).look === 'real' ? (CAST[who].hk || 0.86) : 1;   // A2 real look: rh = the DRAWN head radius (draw caps / masks / tears with rh, not r)
    return { x, y, s, f, sc, r: 31 * sc, rh: 31 * sc * hk, hk, hx: Hx, hy: Hy, chest: [cx, cy], belly: [x + J.H[0] * sc * f, y + lerp(J.S[1], J.H[1], 0.78) * sc], who }; };
  // a world joint of a placed person at time t (for props drawn by the spec: a scope tube from his hands, a pile at his mouth)
  X.jointAt = (p, act, t, o = {}, name = 'CF') => { const J = joints(ACTIONS[act](t, o)); return [p.x + J[name][0] * p.sc * p.f, p.y + J[name][1] * p.sc]; };
  // ---------- cameras ----------
  const CAMS = []; const clampC = (c) => { const hw = 540 / c.z, hh = 960 / c.z; return { x: min(max(c.x, hw), PW - hw), y: min(max(c.y, hh), PH - hh), z: c.z }; };
  X.KC = (t0, keys, plate = true) => { const f0 = (tA) => { let i = 0; while (i + 1 < keys.length && tA >= keys[i + 1][0]) i++; const a = keys[i], b = keys[min(i + 1, keys.length - 1)]; if (a === b || tA <= a[0]) return { x: a[1], y: a[2], z: a[3] };
      const u = (b[4] || ss)((tA - a[0]) / (b[0] - a[0])); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) }; };
    const f = plate ? (tA) => clampC(f0(tA)) : f0; CAMS.push({ t0, f }); return (tl2) => f(t0 + tl2); };
  X.camNow = (t) => { let c = CAMS[0]; for (const q of CAMS) if (t >= q.t0 && (c.t0 > t || q.t0 >= c.t0)) c = q; return c.f(t); };   // the latest camera that has started (order-free)
  X.scr = (t, p) => { const c = X.camNow(t); return [(p[0] - c.x) * c.z + 540, (p[1] - c.y) * c.z + 960, c.z]; };
  X.headZ = (p, px = 380) => px / (2 * p.r);
  // ---------- U1 12-17: the 3D ray through the view's centre (same-view check) + ORBIT shots (a plate sequence that travels around the subject) ----------
  const ORB = [];
  X.rayOf = (ang, x, y, deg = 0) => { const m = PL[ang] && PL[ang].meta; if (!m || !m.cam) return null; const c = m.cam, o = m.orbit, rot = (p) => { if (!o || !deg) return p; const a = deg * PI / 180, dx = p[0] - o.pivot[0], dz = p[2] - o.pivot[2]; return [o.pivot[0] + dx * cos(a) + dz * sin(a), p[1], o.pivot[2] - dx * sin(a) + dz * cos(a)]; };
    const P0 = rot(c.pos), L = rot(c.look), nz = (v) => { const l = hypot(...v); return v.map((q) => q / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const f = nz([L[0] - P0[0], L[1] - P0[1], L[2] - P0[2]]), r = nz(cr(f, [0, 1, 0])), u = cr(r, f), th = tan((c.fov || 40) * PI / 360), sx = (x / PW * 2 - 1) * th * (PW / PH), sy = (1 - y / PH * 2) * th;
    const d = nz([f[0] + r[0] * sx + u[0] * sy, f[1] + r[1] * sx + u[1] * sy, f[2] + r[2] * sx + u[2] * sy]); return [...d.map((q) => +q.toFixed(4)), ...P0.map((q) => +q.toFixed(3))]; };
  // X.orbit(ang, t0, t1, o): an orbit plate (kit/lib/orbits.json, rendered by plates.yml -f orbits=<name>) travels from deg0 to deg1 over the shot (o.u = (u) => eased 0-1).
  //   Returns { so, yawAt }: put `so` in the X.shot options and `yawAt` on the person standing / sitting ON the pivot (X.place(ang, 'orbHead' | 'orbFeet' ...)):
  //   the pivot projects to the same plate pixel in every frame, so that person tracks the floor spot exactly; his face turns with the camera (yaw).
  X.orbit = (ang, t0, t1, o = {}) => { const ease = o.u || ss, uf = (tl) => ease(cl(tl / (t1 - t0))), m = PL[ang].meta.orbit; ORB.push({ ang, t0, t1, uf, m });
    const degAt = (tl) => lerp(m.deg[0], m.deg[1], uf(tl)), f = o.f ?? 1, y0 = o.yaw0 ?? 0.15, k = o.yawK ?? 0.9;
    return { so: { orb: uf }, degAt, yawAt: (tl) => cl((y0 - f * k * degAt(tl) / 45 + 1) / 2) * 2 - 1 }; };
  const orbDeg = (ang, t) => { for (const q of ORB) if (q.ang === ang && t >= q.t0 && t < q.t1) return lerp(q.m.deg[0], q.m.deg[1], q.uf(t - q.t0)); return 0; };
                       // head width on screen = 2 r z
  X.matchZ = (pA, zA, pB) => pA.r * zA / pB.r;                      // a match cut: the same head size after the cut
  // ---------- scenes ----------
  X.shot = (ang, t0, t1, o) => { X.S.push(bedInject(SC(ang, t0, t1, () => ({ people: o.people || [], so: { part: o.label, ...(o.so || {}) }, fore: o.fore || [], beats: [[t0, t1, o.cam, o.label || ang]] })))); };
  X.board = (fn, t0, t1, o = {}) => { const tl0 = o.tl0 ?? t0, cam = o.cam || X.KC(t0, [[t0, 540, 960, 1], [t1, 540, 960 + (o.drift ?? 30), o.push ?? 1.06]], false);
    X.S.push(SC('board', t0, t1, () => ({ so: { bg: o.bg || '#000', diagram: o.diagram !== false, part: o.label, draw: (g, tl2) => fn(g, tl2 + (t0 - tl0), o.o || {}) }, beats: [[t0, t1, cam, o.label || fn.name]] }))); };
  // a person spec for X.shot (wraps v3lib P): p = X.place(...), acts [[tAbs, act, o]], extra = {clipBelow, air, z, ...}
  X.who = (id, p, acts, extra = {}) => { if (X.K4) acts = acts.map(([t, act, o]) => [t, act, { ...(o || {}), k4: 1, _ta: t, _id: id + ':' + p.who, ...(extra.face != null && (o || {}).face == null ? { face: extra.face } : {}) }]);   // K4b: _ta / _id = scene time + seed for k4life.js   // K4: every act is built as a K4 pose (still clips, no jiggle, facing)
    return { ...P(id, p.who, p.x, acts, { y: p.y, s: p.s, f: p.f, z: extra.z, touch: extra.touch ?? true }), air: extra.air ?? true, autoChair: false, ...(extra.clipBelow != null ? { clipBelow: extra.clipBelow } : {}), ...(X.K4 ? { k4: 1 } : {}) }; };
  // ---------- an offscreen board picture (portals, frame in frame, a screen in the set) ----------
  const OC = new OffscreenCanvas(1080, 1920), og = OC.getContext('2d');
  X.pic = (fn, u, o = {}) => { og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, 1080, 1920); fn(og, u, o); return OC; };
  // ---------- portals: the push INTO the body ----------
  X.portal = (q) => X.portals.push(q);
  const drawPortals = (g, t, log) => { for (const q of X.portals) { if (t < q.t0 || t >= q.t1) continue; const u = (t - q.t0) / (q.t1 - q.t0), k = q.open !== false ? ss(u) : 1 - ss(u), [x, y] = q.at(t), r = 30 + 2300 * k * k;
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.clip(); g.drawImage(q.fn(t), 0, 0); g.restore(); const ra = cl(min(u, 1 - u) / 0.12); g.save(); g.globalAlpha = ra; g.lineWidth = 14; g.strokeStyle = INK; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.stroke();
    g.lineWidth = 5; g.strokeStyle = 'rgba(255,240,220,0.9)'; g.beginPath(); g.arc(x, y, r + 8, 0, 2 * PI); g.stroke(); g.restore(); log.zt = 1; } };
  // ---------- camera FX ----------
  X.whip = (t, o = {}) => X.whips.push({ t, n: o.n || 6, dx: o.dx || 0, dy: o.dy || 0, zoom: o.zoom || 0 });
  X.shake = (t, amp, len = 0.24) => X.shakes.push([t, amp, len]);
  X.roll = (t0, t1, amt, hold = 0) => X.rolls.push([t0, t1, amt, hold]);
  const fx = (t) => { const o = {}; for (const q of X.whips) { const d = abs(t - q.t); if (d < 0.14) { const a = 1 - d / 0.14; o.smear = { n: q.n, dx: q.dx * a, dy: q.dy * a, zoom: q.zoom * a }; } }
    let roll = 0; for (const [t0, t1, amt, hold] of X.rolls) if (t >= t0 && t < t1 + hold) roll += amt * ss((t - t0) / (t1 - t0)); o.roll = roll;
    let a = 0; for (const [t0, amp, len] of X.shakes) if (t >= t0 && t < t0 + len) a += amp * (1 - (t - t0) / len); o.shake = [a * sin(t * 97), a * cos(t * 83)]; return o; };
  // ---------- captions + masks ----------
  let CB = null, capY = () => 1400; const masks = [];
  X.caps = (o = {}) => { capY = o.yAt || capY; if (X.K4) k4Words(T, o.em || []);   // K4b: the stressed words drive the K4 gestures
    CB = caps(T, { col: '#3CF08A', px: 80, ...o, yAt: capY }); };
  const maskList = () => { const out = []; let cur = null; for (let t = 0; t < X.dur; t += 1 / 30) { const y = Math.round(capY(t)); if (!cur || cur[2] !== y - 115) { if (cur) cur[1] = +t.toFixed(2); cur = [+t.toFixed(2), 0, y - 115, y + 115]; out.push(cur); } } if (cur) cur[1] = +X.dur.toFixed(2); return out; };
  // ---------- sound ----------
  X.sf = (t, name, gain = -10) => X.sfx.push({ t: +max(0, t).toFixed(3), name, gain });
  // ---------- post: portals, extra overlays (X.over), captions last ----------
  X.over = [];
  // key props for tools/framing_check.py (2026-11-26): X.key(t0, t1, name, (t) => [x0, y0, x1, y1] in plate-world px) -> logged per frame as screen boxes (log.kp)
  X.keys = []; X.key = (t0, t1, name, box) => X.keys.push({ t0, t1, name, box });
  const logKeys = (t, log) => { if (!log) return; for (const k of X.keys) if (t >= k.t0 && t < k.t1) { const b = k.box(t), a = X.scr(t, [b[0], b[1]]), c = X.scr(t, [b[2], b[3]]); (log.kp || (log.kp = [])).push([a[0], a[1], c[0], c[1], k.name]); } };
  // ---------- TOPS (opt-in, from s203, builder 8 2026-11-26): drawings ON a face (caps, masks, a tube in the mouth, a tear) without tripping FACE-HIDDEN ----------
  // Mark the person `front: true` (X.front(X.who(...))) so it is drawn after the fore layers and skipped by the face check, hide the body with clipBelow, and register the
  // on-face drawings with X.tops(t0, t1, [fn(g, null, null, t) in plate-world px]): they are drawn in the post pass through the live camera, clipped OUT of any open portal disc.
  X.front = (who) => ({ ...who, front: true });
  const TOPS = []; X.tops = (t0, t1, fns) => { if (fns && fns.length) TOPS.push([t0, t1, fns]); };
  const drawTops = (g, t) => { for (const [t0, t1, fns] of TOPS) { if (t < t0 || t >= t1) continue; const c = X.camNow(t); g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920);
    for (const q of X.portals) if (t >= q.t0 && t < q.t1) { const u = (t - q.t0) / (q.t1 - q.t0), k = q.open !== false ? ss(u) : 1 - ss(u), [x, y] = q.at(t), r = 30 + 2300 * k * k + 20; g.moveTo(x + r, y); g.arc(x, y, r, 0, 2 * PI, true); }
    g.clip('evenodd'); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); for (const f of fns) f(g, null, null, t); g.restore(); } };
  X.done = (o = {}) => { const post = (g, t, log) => { if (log && log.cam && log.scene && log.scene !== 'board') log.cv = X.rayOf(log.scene, log.cam[0], log.cam[1], orbDeg(log.scene, t)); drawPortals(g, t, log); logKeys(t, log); if (TOPS.length) drawTops(g, t); for (const f of X.over) f(g, t, log); if (CB) CB(g, max(t, 0.2), log); };
    const SND = govern(X, o), mus = { t0: 0, t1: X.dur, ...(o.music || {}) }; if (mus.v !== 1) Object.assign(mus, { v: 2, gainRel: o.music && o.music.gainRel2 != null ? o.music.gainRel2 : -24, seed: [...T.folder || stub].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) });
    return { dur: X.dur, scenes: X.S, lines: [], fx, post, sound: { duration: X.dur, sfx: SND.keep, dropped: SND.drop, gov: SND.info, music: mus, beds: o.beds || [], masks: maskList() },
      exempt: X.S.filter((s) => s.set === 'board' || s.so.pov).flatMap((s) => s.beats.map((b) => b.n)) }; };   // so.pov (builder 10): a POV shot with drawn hands (carPovHands) holds > 3 s without a rig person (EMPTY FRAME / SUBJECT SIZE off for it)
  return X;
}

// ---------- U1 12-17 SOUND RULES (creator 12-17), applied to every spec in X.done (no spec has to remember them):
//   whooshes: at most 1 per 3 transitions (floor, min 1), only on the biggest moves (place change + whip-zoom > whip > cut), >= 1.5 s apart;
//   nothing in the "Here's why / Here's what happened" window (its first word - 0.25 s .. + 1.3 s); never stacked: an SFX within 0.12 s of a louder one is dropped.
//   o.keepSfx = [indexes] forces one through (logged). The result + every drop is written to sound.json (tools/sound_lint.py gates it).
export function govern(X, o = {}) { const T = X.T, sc = X.S.map((q) => q).sort((a, b) => a.t0 - b.t0), cuts = sc.slice(1).map((q, i) => ({ t: q.t0, place: (sc[i].set.replace(/_[a-z]+$/, '') !== q.set.replace(/_[a-z]+$/, '')) || q.set === 'board' || sc[i].set === 'board' }));
  const here = []; for (const L of T.lines) for (const w of L.words || []) if (/^here'?s$/i.test(String(w[0]).replace(/[^a-z']/gi, ''))) here.push(w[1]);
  const drop = [], keep = [], force = new Set(o.keepSfx || []), wz = (t) => X.whips.find((q) => abs(q.t - t) < 0.2);
  const ev = X.sfx.map((e, i) => ({ ...e, i }));
  for (const e of ev) if (!force.has(e.i) && here.some((h) => e.t >= h - 0.25 && e.t <= h + 1.3)) { drop.push({ ...e, why: 'heres-window' }); e.gone = 1; }
  const wh = ev.filter((e) => !e.gone && e.name === 'whoosh'), budget = max(1, floor(cuts.length / 3));
  const score = (e) => { const c = cuts.find((q) => abs(q.t - e.t) < 0.25), w = wz(e.t); return (c ? 2 : 0) + (c && c.place ? 2 : 0) + (w && w.zoom ? 2 : w ? 1 : 0) + e.gain / 100; };
  const kept = []; for (const e of [...wh].sort((a, b) => score(b) - score(a))) { if (force.has(e.i) || (kept.length < budget && kept.every((k) => abs(k.t - e.t) >= 1.5))) kept.push(e); else { drop.push({ ...e, why: 'whoosh-budget' }); e.gone = 1; } }
  const live = ev.filter((e) => !e.gone).sort((a, b) => b.gain - a.gain);
  for (const e of live) { if (force.has(e.i)) { keep.push(e); continue; } if (keep.some((k) => abs(k.t - e.t) < 0.12)) drop.push({ ...e, why: 'stacked' }); else keep.push(e); }
  keep.sort((a, b) => a.t - b.t);
  return { keep: keep.map(({ t, name, gain }) => ({ t, name, gain })), drop: drop.map(({ t, name, gain, why }) => ({ t, name, gain, why })), info: { transitions: cuts.length, whooshBudget: budget, whooshes: keep.filter((e) => e.name === 'whoosh').length, heres: here } }; }
// fitText(g, txt, x, y, w, h, o): text that FITS its container by construction (a sign, a timer, a badge, a board label): the font shrinks until the text
//   is inside the w x h box centred on x, y (current transform); the box is logged with the text so tools/clip_check.py can prove it. o.font (default
//   '900 {px}px "Arial Black", Arial'), o.px (start size, default h * 0.8), o.col, o.stroke [col, width], o.align ('center'|'left'), o.base ('middle').
export function fitText(g, txt, x, y, w, h, o = {}) { const s = String(txt), font = (px) => (o.font || '900 {px}px "Arial Black", Arial').replace('{px}', px.toFixed(1)); let px = o.px || h * 0.8;
  g.save(); g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle'; for (let i = 0; i < 30; i++) { g.font = font(px); const m = g.measureText(s), tw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; if (tw <= w * 0.92 && th <= h * 0.92) break; px *= 0.93; }
  const T = g.getTransform(), x0 = (o.align || 'center') === 'left' ? x : x - w / 2, P = [[x0, y - h / 2], [x0 + w, y - h / 2], [x0 + w, y + h / 2], [x0, y + h / 2]].map(([a, b]) => [T.a * a + T.c * b + T.e, T.b * a + T.d * b + T.f]);
  const box = [min(...P.map((q) => q[0])), min(...P.map((q) => q[1])), max(...P.map((q) => q[0])), max(...P.map((q) => q[1]))].map(Math.round);
  if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.stroke[1]; g.strokeStyle = o.stroke[0]; globalThis.__TXBOX = box; g.strokeText(s, x, y); }
  g.fillStyle = o.col || '#FFFFFF'; globalThis.__TXBOX = box; g.fillText(s, x, y); globalThis.__TXBOX = null; g.restore(); return px; }

// ---------- set-dressing helpers (2D, drawn in plate world px) ----------
export function clockFace(g, c, r) { contact(g, c[0] + r * 0.12, c[1] + r * 0.16, r * 1.25, r * 1.25, 0.5); g.save(); g.fillStyle = '#22262E'; g.beginPath(); g.arc(c[0], c[1], r * 1.1, 0, 7); g.fill(); const fg2 = g.createRadialGradient(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.1, c[0], c[1], r * 1.05); fg2.addColorStop(0, '#FFFFFF'); fg2.addColorStop(1, '#D6D2C6'); g.fillStyle = fg2;
  g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.arc(c[0], c[1], r * 1.1, 0, 7); g.stroke(); g.restore(); }
// the ER look around a head on the pillow (D): the IV drip beside it, the warm pool on the pillow vs a cool falloff, dust in the beam
export function erLook(g, p, t, o = {}) { const ix = p.hx + (o.ivSide ?? 1) * 1.55 * p.r, top = p.hy - 5.2 * p.r, bag = [ix - 0.42 * p.r, top + 0.25 * p.r, 0.84 * p.r, 1.15 * p.r];
  if (o.iv !== false) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(ix, top); g.lineTo(ix, p.hy + 3 * p.r); g.stroke(); g.strokeStyle = '#C9CED6'; g.lineWidth = 9; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(ix - 0.5 * p.r, top); g.lineTo(ix + 0.5 * p.r, top); g.stroke();
    g.fillStyle = 'rgba(214,238,250,0.85)'; g.beginPath(); g.roundRect(...bag, 0.2 * p.r); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(150,200,235,0.8)'; g.beginPath(); g.roundRect(bag[0] + 6, bag[1] + bag[3] * 0.35, bag[2] - 12, bag[3] * 0.6, 0.15 * p.r); g.fill();
    const dk = (t * 1.3) % 1; g.fillStyle = '#7FC4F0'; g.beginPath(); g.arc(ix, bag[1] + bag[3] + 0.08 * p.r + dk * 0.22 * p.r, 5, 0, 7); g.fill(); g.restore(); }
  g.save(); g.globalCompositeOperation = 'multiply'; const cg = g.createRadialGradient(p.hx, p.hy - p.r, p.r * 2, p.hx, p.hy - p.r, p.r * 9); cg.addColorStop(0, 'rgba(255,255,255,0)'); cg.addColorStop(1, o.cool || 'rgba(70,110,170,0.5)'); g.fillStyle = cg; g.fillRect(0, 0, PW, PH); g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; const wg = g.createRadialGradient(p.hx, p.hy, p.r * 0.5, p.hx, p.hy, p.r * 4.5); wg.addColorStop(0, 'rgba(255,214,160,0.9)'); wg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = wg; g.fillRect(0, 0, PW, PH); g.restore();
  glow(g, p.hx, p.hy - p.r * 0.4, p.r * 3.2, 'rgba(255,196,128,0.55)', 0.5); contact(g, p.hx + 6, p.hy + p.r * 0.75, p.r * 1.5, p.r * 0.55, 0.9);
  if (o.arms) { const r = p.r, col = o.arms; g.save(); g.lineCap = 'round';   // the patient's arms resting ON the blanket (sleeves + hands): not just a head on a pillow
    for (const [sx, ex, ey] of [[-0.9, -1.9, 2.6], [0.9, 1.6, 2.8]]) { const x0 = p.hx + sx * r, y0 = p.hy + 1.25 * r, x1 = p.hx + ex * r, y1 = p.hy + ey * r; g.strokeStyle = '#120e18'; g.lineWidth = 0.62 * r; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, y0 + 0.4 * r, x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = 0.48 * r; g.stroke();
      g.fillStyle = '#0E0E10'; g.beginPath(); g.ellipse(x1, y1 + 0.15 * r, 0.26 * r, 0.2 * r, 0, 0, 7); g.fill(); }
    g.restore(); }
  for (let i = 0; i < 7; i++) { const ph = (t * 0.04 + i * 0.143) % 1, x = p.hx - 500 + 900 * ((i * 0.41) % 1) + 30 * sin(t * 0.5 + i), y = p.hy - 900 * ph; g.fillStyle = `rgba(200,225,255,${0.45 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } }
// a surgical cap + mask over a placed person's head (s203 surgeons): the black head + eyes stay visible; follows the act's head (position, tilt, facing)
export function scrubs(g, p, act, o, t0, t, cap = '#5FC8E0', mask = '#CFEFF8') { const P = ACTIONS[act](t - t0, o), J = joints(P), sc = p.sc, f = p.f, R = 31;
  g.save(); g.translate(p.x + J.Hd[0] * sc * f, p.y + J.Hd[1] * sc); g.scale(f * sc, sc); g.rotate(P.lean + P.head); if (p.hk && p.hk !== 1) g.scale(p.hk, p.hk);   // A2: a real-look head is drawn at hk
  g.fillStyle = cap; g.beginPath(); g.ellipse(-2, -17, R * 1.1, R * 0.72, 0, Math.PI * 1.0, Math.PI * 2.0); g.closePath(); g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-2, -17, R * (0.45 + i * 0.22), Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  g.save(); g.beginPath(); g.arc(0, 0, R * 1.01, 0, 7); g.clip(); g.fillStyle = mask; g.beginPath(); g.roundRect(-3, 7, R * 1.25, 26, 6); g.fill(); g.strokeStyle = 'rgba(70,120,140,0.7)'; g.lineWidth = 1.3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(1, 12 + i * 6); g.lineTo(R, 12 + i * 6); g.stroke(); } g.restore();
  g.strokeStyle = mask; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-3, 11); g.lineTo(-R * 0.92, 2); g.moveTo(-3, 26); g.lineTo(-R * 0.8, 20); g.stroke(); g.restore(); }

// ---------- CAR helpers (builder 9, 2026-11-26; the car_* sets in sets.js) ----------
// carDriver(X, ang, who, f, o): the driver seated on dHip with both hands ON the rim (act 'drive', grips from the plate; profile angles car_s* get the rim squash 0.35)
// carRider(X, ang, who, f, act, o, hip): a seated passenger on pHip (any act with o.seated: calmWatch, bellyClutch, gag, headPound, ...)
// carBelt(X, ang, q, t0, top, low): the seatbelt as a 2D strap for a placed person q = {p, act, o} (act started at t0): a short stub from behind the near shoulder
//   (front views; the B-pillar anchor is BEHIND him) or the full pillar strap (profiles), across the chest to the buckle. Put it in `fore` BEFORE layer(ang, 'dash'|'console').
const carProf = (ang) => /^car_(s|ps)(_|$)/.test(ang);
export function carDriver(X, ang, who, f, o = {}) { const p = X.place(ang, 'dHip', who, 'drive', {}, 0.25, f, { by: 'hip' }), sq = carProf(ang) ? 0.35 : 1, [a, b] = sq < 1 || f === 1 ? ['gripL', 'gripR'] : ['gripR', 'gripL'];
  return { p, act: 'pose', o: { pose: 'drive', ...driveGrips(p, pt(ang, a), pt(ang, b), pt(ang, 'hub'), sq), ...o } }; }   // K2b 12-20: the pose kit's drive (same hands on the rim + joint limits)
export function carRider(X, ang, who, f, act = 'calmWatch', o = {}, hip = 'pHip') { const oo = { seated: 1, ...o }; return { p: X.place(ang, hip, who, act, oo, 0.25, f, { by: 'hip' }), act, o: oo }; }
export const carBelt = (X, ang, q, t0, top, low, w = 0.16) => (g, tl, v, t) => { const { p, act, o } = q, S = X.jointAt(p, act, t - t0, o, 'S'), H = X.jointAt(p, act, t - t0, o, 'H'), r = p.r, B = pt(ang, low);
  let A = pt(ang, top); const side = Math.sign(A[0] - S[0]) || 1, sh = [S[0] + side * 0.55 * r, S[1] - 0.05 * r], hip = [H[0] - side * 0.5 * r, H[1] - 0.1 * r];
  if (!carProf(ang)) A = sh;   // front views: the strap starts AT the shoulder (it goes back over it to the pillar behind him; a stub above it read as a pole)
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [col, lw] of [['#120e18', w * r * 1.35], ['#3A3F52', w * r]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(...A); g.lineTo(...sh); g.lineTo(...hip); g.lineTo(...B); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = w * r * 0.25; g.beginPath(); g.moveTo(...sh); g.lineTo(...hip); g.stroke(); g.restore(); };
// carSeat(X, q): the engine's SIT check wants a seat under a seated hip: the cushion IS in the plate (dHip / pHip), so register it per frame:
//   const seats = [carSeat(X, q1), carSeat(X, q2)]; regPlate(ang, () => seats.forEach((f) => f()));   (q = carDriver / carRider result)
export const carSeat = (X, q) => { const H = X.jointAt(q.p, q.act, 0, q.o, 'H'); return () => { if (globalThis.SEATS) globalThis.SEATS.push([H[0] - 0.8 * q.p.r, H[0] + 0.8 * q.p.r, H[1]]); }; };
// carPovHands(ang, o) (builder 10): the driver's OWN hands on the wheel in the POV plates car_v* (no rig person there): two hoodie sleeves from the frame bottom
// to fists on the rim at 11 + 1 o'clock (on an ellipse fitted through the plate points wheelTop + gripL + gripR). A FORE fn: put it AFTER layer(ang, 'dash').
// Mark the shot so: {pov: true} (X.done exempts it from EMPTY FRAME, so it can hold > 3 s). o: t0 (abs time the shot starts), sleeve (colour, YOU teal), skin (fist),
// shake (0-1 tremble), grip [[tAbs, 0-1]] (white-knuckle squeeze), jolt [tAbs] (a hard-brake lurch: hands shove forward + up), slide (rad along the rim, both hands, e.g. a swerve)
export const carPovHands = (ang, o = {}) => (g, tl, v, t) => { const T = t - (o.t0 || 0), top = pt(ang, 'wheelTop'), gl = pt(ang, 'gripL'), gr = pt(ang, 'gripR');
  const Rx = Math.abs(gr[0] - gl[0]) / 2 / Math.cos(PI / 6), Ry = 2 * (gl[1] - top[1]), cx = top[0], cy = top[1] + Ry, s = o.size || Rx * 0.5;
  const sh = (o.shake || 0) * s * 0.035, jl = (o.jolt || []).reduce((a, q) => { const u = t - q; return a + (u > 0 && u < 0.6 ? Math.sin(u / 0.6 * PI) * (1 - u / 0.6) : 0); }, 0);
  const sq = (o.grip || []).reduce((a, [q, k]) => (t >= q ? k : a), 0), sl = typeof o.slide === 'function' ? o.slide(t) : (o.slide || 0);
  for (const side of [-1, 1]) { const A = PI / 2 - side * (0.5 + 0.06 * Math.sin(T * 0.9)) + sl, P = [cx + Rx * Math.cos(A) + sh * Math.sin(T * 37 + side), cy - Ry * Math.sin(A) + sh * Math.cos(T * 41) - jl * s * 0.5];
    const E = [P[0] + side * s * 1.45, P[1] + s * 2.6], wv = s * 0.78;   // the sleeve comes up from below the frame, outside the fist
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    const dx = P[0] - E[0], dy = P[1] - E[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, W = [P[0] - dx / L * s * 0.42, P[1] - dy / L * s * 0.42];
    g.fillStyle = o.sleeve || '#17B3A6'; g.strokeStyle = '#0d0b12'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(E[0] + nx * wv * 0.62, E[1] + ny * wv * 0.62); g.lineTo(W[0] + nx * wv * 0.45, W[1] + ny * wv * 0.45);
    g.lineTo(W[0] - nx * wv * 0.45, W[1] - ny * wv * 0.45); g.lineTo(E[0] - nx * wv * 0.62, E[1] - ny * wv * 0.62); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(W[0], W[1], wv * 0.47, wv * 0.16, Math.atan2(ny, nx), 0, 2 * PI); g.fill();   // the cuff
    const fw = s * (0.62 + 0.04 * sq), fh = s * 0.5; let ta = Math.atan2(-Ry * Math.cos(A), -Rx * Math.sin(A)); if (ta > PI / 2) ta -= PI; if (ta < -PI / 2) ta += PI; g.translate(P[0], P[1]); g.rotate(ta);   // along the rim
    g.fillStyle = o.skin || '#16141c'; g.strokeStyle = sq > 0.5 ? '#ffffff' : '#3a3550'; g.lineWidth = s * 0.05; g.beginPath(); g.roundRect(-fw / 2, -fh / 2, fw, fh, fh * 0.45); g.fill(); g.stroke();
    g.strokeStyle = `rgba(255,255,255,${0.35 + 0.5 * sq})`; g.lineWidth = s * 0.035; for (let i = 1; i < 4; i++) { const x = -fw / 2 + i * fw / 4; g.beginPath(); g.moveTo(x, -fh * 0.42); g.lineTo(x, -fh * 0.08); g.stroke(); }   // finger gaps (whiter when squeezing)
    g.fillStyle = o.skin || '#16141c'; g.beginPath(); g.ellipse(-side * fw * 0.36, fh * 0.12, fw * 0.2, fh * 0.34, -side * 0.5, 0, 2 * PI); g.fill(); g.stroke();   // the thumb wrapped on the inner side
    g.restore(); } };

// ---------- CLINIC helpers (builder 11, 2026-11-26; the clinic_* sets in sets.js) ----------
// clinicScope(X, q, t0, o): a STETHOSCOPE around a placed person's neck, drawn in 2D (the 3D coil read as a black blob at phone size): two bright tubes hang from
//   the shoulders down the chest, the silver chestpiece on one end, the chrome ear tubes + black tips on the other. q = {p, act, o} (act started at t0).
//   Put it in `fore` (it never touches the face: clipped out of the head circle, so FACE-HIDDEN stays clean). o.col = tube colour (default a vivid blue).
export const clinicScope = (X, q, t0 = 0, so = {}) => (g, tl, v, t) => { const { p, act, o } = q, T = t - t0, S = X.jointAt(p, act, T, o, 'S'), H = X.jointAt(p, act, T, o, 'H'), D = X.jointAt(p, act, T, o, 'Hd'), r = p.r;
  const ax = [S[0] - H[0], S[1] - H[1]], L = Math.hypot(...ax) || 1, u = [ax[0] / L, ax[1] / L], n = [-u[1], u[0]], at = (a, b) => [S[0] + n[0] * a * r - u[0] * b * r + (so.dx || 0) * r * p.f, S[1] + n[1] * a * r - u[1] * b * r];
  const A0 = at(-0.34, -0.02), A1 = at(-0.3, 0.38), A2 = at(-0.18, 0.72), B0 = at(0.34, -0.02), B1 = at(0.32, 0.3), B2 = at(0.24, 0.5), col = so.col || '#2563E0', w = 0.075 * r;
  g.save(); g.beginPath(); g.rect(-1e4, -1e4, 2e4, 2e4); g.arc(D[0], D[1], r * 1.02, 0, 7, true); g.clip('evenodd'); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [c, lw] of [[INK, w * 1.7], [col, w]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(...A0); g.quadraticCurveTo(...A1, ...A2); g.moveTo(...B0); g.quadraticCurveTo(...B1, ...B2); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(...A0); g.quadraticCurveTo(...A1, ...A2); g.stroke();
  for (const s of [-1, 1]) { const E = [B2[0] + s * 0.09 * r, B2[1] + 0.2 * r]; g.strokeStyle = INK; g.lineWidth = w * 0.9; g.beginPath(); g.moveTo(...B2); g.lineTo(...E); g.stroke(); g.strokeStyle = '#D8DEE6'; g.lineWidth = w * 0.45; g.beginPath(); g.moveTo(...B2); g.lineTo(...E); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(E[0], E[1], 0.05 * r, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.arc(A2[0], A2[1] + 0.06 * r, 0.16 * r, 0, 7); g.fill(); g.fillStyle = '#C8D2DC'; g.beginPath(); g.arc(A2[0], A2[1] + 0.06 * r, 0.125 * r, 0, 7); g.fill();
  g.fillStyle = '#F4F8FC'; g.beginPath(); g.arc(A2[0] - 0.03 * r, A2[1] + 0.03 * r, 0.06 * r, 0, 7); g.fill(); g.restore(); };
// clinicSeat(X, q): the engine SIT check wants a seat under a seated hip (the exam table pad / the stool are in the plate): regPlate(ang, () => seats.forEach((f) => f()))
export const clinicSeat = (X, q) => carSeat(X, q);
// standOn(X, ang, key, who, act, o, f, headM): a STANDING person with the FEET ON a named floor point (the rig-scale street_* sets: `<key>Feet` + `<key>Head`):
//   placed by the head at <key>Head, then shifted so the back ankle (+ the sole) lands on <key>Feet (walk/run: the cycle's LOWEST ankle, b12). Returns p (use it like X.place).
//   Boss 11-26: feet show only in WIDES <= 1.5 s; street MEDIUMS are framed WAIST-UP (camera crop or the car layer in street_a).
export const standOn = (X, ang, key, who, act = 'calmWatch', o = {}, f = 1, headM = 0.25) => { const p = X.place(ang, key + 'Head', who, act, o, headM, f), a = /^(walk|run)$/.test(act) ? [0, p.y + 0.02 * p.r] : X.jointAt(p, act, 0, o, 'AB'), fl = pt(ang, key + 'Feet'), dy = fl[1] - a[1] - 0.12 * p.r;
  p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
