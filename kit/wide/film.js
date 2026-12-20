// kit/wide/film.js: the 16:9 LONG-VIDEO engine (a film on a voiced timeline), built on the wide kit (people.js rig, wsets sets).
// A film = scenes with ABSOLUTE times (t0..t1 on the audio) -> each scene: one set + its people (acts in scene-local time) + beats
// (one per shot; the camera of a beat is a function of time). Between beats in a scene the camera glides; between scenes a TRANSITION
// runs: 'zt' (zoom-through into an anchor of the old set), 'blink' (the white blink of the time-loop reset) or 'dissolve' (a soft
// cross-fade: match cuts, loop jumps). No hard cuts anywhere. Overlay (HUD + graphics) is screen space, drawn after the world.
// Checks per frame (log): hand + eyes (checkPose), SCALE (real size), MIDAIR (feet off the floor outside a jump), FACE (a graphic over a
// face; the runner fails it at more than 0.5 s), plus the frame-0 check. Mouths flap on the words of the person's own lines (spec.lines).
import { clamp, lerp, E } from '../engine.js';
import { drawPerson, poseAt, joints, checkPose, SC, PX, U_IN, SCALE, CAST, W2, armS, armE } from './people.js';
import { scaleVerdict } from '../sizes.js';
import { armCheck } from '../lib/k2body.js';
import { k4Check } from '../lib/k4body.js';   // K4 12-20: FACING / SKIN / SLIDE / LIE   // K2 12-19: the ARM CHECK (real-look people)
import { WSETS, FLOOR, IN as IN0 } from './wsets.js';
import { KEYS } from './p11sets.js';
let W = 1920, H = 1080;   // shorts v3 (2026-11-24): setFrame(1080, 1920) = 9:16 Shorts; 16:9 stays the default
export function setFrame(w, h) { W = w; H = h; }
const sm = (x) => E.inOut(clamp(x));
// acts where two bodies may touch (BODY-OVERLAP is skipped for a pair when either one does one of these, or has touch: true)
export const TOUCH = new Set(['hug', 'handshake', 'shake', 'tackle', 'carry', 'highFive', 'lift', 'grab', 'piggy']);
export const AIR = new Set(['run0', 'jog0', 'siu', 'cheer', 'sprint', 'run', 'jump', 'stumble', 'drive', 'lieBed', 'sitBed', 'sitUpBed', 'roll', 'kneel', 'crouchSet', 'sitTrack', 'jog', 'lean', 'standOnChair', 'lieBedPhone', 'crutches']);   // K3 12-20: + standOnChair (feet on a seat), lieBedPhone, crutches (swing-through)
export function makeFilm(spec) {
  const dur = spec.dur, scenes = spec.scenes.map((s, i) => ({ ...s, i }));
  scenes.forEach((sc, i) => { sc.t1 = sc.t1 ?? (scenes[i + 1] ? scenes[i + 1].t0 : dur); sc.beats = sc.beats.map((b, k) => ({ ...b, t1: b.t1 ?? (sc.beats[k + 1] ? sc.beats[k + 1].t0 : sc.t1) }));
    for (const a of sc.people) { a.y = a.y ?? FLOOR; a.seed = a.seed ?? (a.who || 'x').length * 7 + i; } });
  // R2 COVERAGE (motion study 2026-11-17, spec.coverage = { len, glide, shotGlide, pad }): a long shot is split into sub-beats of ~len s:
  // the shot's own camera -> the speaker's close-up -> a reaction close-up (the nearest listener) -> back. No CU while a graphic is up
  // (spec.busy [[t0, t1]]), on inserts / cards / maps / boards, in split screens, or when the beat / scene opts out (b.cov / so.noCov false).
  if (spec.coverage) coverage(spec, scenes);
  const sceneAt = (t) => { for (let k = scenes.length - 1; k >= 0; k--) if (t >= scenes[k].t0) return scenes[k]; return scenes[0]; };
  // a person's world points at scene time tl
  const upd = (a, tl) => { if (a.yAt) a.y = a.yAt(tl); if (a.sAt) a.s = a.sAt(tl); };   // people who walk in depth (across the lanes)
  const where = (a, tl) => { upd(a, tl); const P = poseAt(a, tl), J = joints(P), s = SC(a); const X = (q) => [P.x + q[0] * s * P.f, a.y + q[1] * s]; return { hip: X(J.H), head: X(J.Hd), feet: Math.max(X(J.AF)[1], X(J.AB)[1]), P, J, s, x: P.x }; };
  const byId = (sc, id) => sc.people.find((a) => a.id === id) || sc.people[0];
  const ctxOf = (sc) => ({ where: (id, tl) => where(byId(sc, id), tl), sc });
  function bounds(sc) { const B = WSETS[sc.set].bounds || [-500, 2420, FLOOR + 520, -900]; return B; }
  function clampCam(sc, c) { const [x0, x1, yb, yt] = bounds(sc), hw = W / 2 / c.z, hh = H / 2 / c.z; const zx = Math.max(c.z, W / (x1 - x0));
    return { x: clamp(c.x, x0 + W / 2 / zx, x1 - W / 2 / zx), y: clamp(c.y, (yt ?? -900) + hh, yb - hh), z: zx }; }
  function beatCam(sc, b, tl) { const u = clamp((tl + sc.t0 - b.t0) / Math.max(0.01, b.t1 - b.t0)); const c = { ...b.cam(tl, ctxOf(sc), u) };
    // R3 (motion study): a steady drift on every hold (screen px per second, alternating direction per beat), so nothing is still > 3 s
    if (spec.drift && b.drift !== false) { const dir = (b._k ?? 0) % 2 ? -1 : 1, dt = tl + sc.t0 - (b.t0 + b.t1) / 2; c.x += dir * spec.drift * dt / c.z; c.y += 0.25 * spec.drift * Math.sin(dt * 0.9 + (b._k ?? 0)) / c.z; }
    return clampCam(sc, c); }
  // STORY-SCREEN GUARD (boss, p12 v3): a set's story screens (WSETS[set].story: world boxes) are never cut by the frame edge.
  // Per beat (constant over the beat, so no jump): sample the beat's camera; if a story box is partly in frame, zoom out (>= 0.72x)
  // just enough to hold it whole; if that is not enough, shift the frame (<= 30% of its width/height).
  function gcam(sc, b, tl) { const c = beatCam(sc, b, tl), S = (WSETS[sc.set] || {}).story; if (!S || !S.length || sc.split) return c;
    const sf = sc.so && sc.so.storyFrom; if (sf != null && b.t1 <= sc.t0 + sf) return c;   // boss (p12 v3b): the screen only matters once its text is up
    if (!b._g) { let k = 1, dx = 0, dy = 0; const n = 12;
      for (let j = 0; j <= n; j++) { const q = beatCam(sc, b, b.t0 - sc.t0 + (b.t1 - b.t0) * j / n), hw = W / 2 / q.z, hh = H / 2 / q.z, m = 30 / q.z;
        for (const B of S) { const ix = Math.max(0, Math.min(B[2], q.x + hw) - Math.max(B[0], q.x - hw)), iy = Math.max(0, Math.min(B[3], q.y + hh) - Math.max(B[1], q.y - hh)), v = ix * iy / Math.max(1, (B[2] - B[0]) * (B[3] - B[1]));
          if (v <= 0.02 || v >= 0.999) continue; const needW = Math.max(q.x - B[0], B[2] - q.x) + m, needH = Math.max(q.y - B[1], B[3] - q.y) + m, kz = Math.min(hw / needW, hh / needH, 1);
          const sx = B[2] > q.x + hw ? B[2] - (q.x + hw) + m : B[0] < q.x - hw ? B[0] - (q.x - hw) - m : 0, sy = B[3] > q.y + hh ? B[3] - (q.y + hh) + m : B[1] < q.y - hh ? B[1] - (q.y - hh) - m : 0;
          if (Math.abs(sx) <= hw * 0.6 && Math.abs(sy) <= hh * 0.5) { if (Math.abs(sx) > Math.abs(dx)) dx = sx; if (Math.abs(sy) > Math.abs(dy)) dy = sy; } else if (kz >= 0.85) k = Math.min(k, kz); } }   // boss (p12 v3b): MOVE the camera first; zoom out only a little, as a last resort
      b._g = { k, dx, dy }; if (k !== 1 || dx || dy) (globalThis.GUARD = globalThis.GUARD || []).push([+b.t0.toFixed(2), +b.t1.toFixed(2), +k.toFixed(3), Math.round(dx), Math.round(dy)]); }
    const G = b._g; return G.k === 1 && !G.dx && !G.dy ? c : { x: c.x + G.dx, y: c.y + G.dy, z: c.z * G.k }; }
  function camAt(sc, t) {
    const tl = t - sc.t0; let i = sc.beats.findIndex((b) => t >= b.t0 && t < b.t1); if (i < 0) i = t < sc.t0 ? 0 : sc.beats.length - 1;
    const b = sc.beats[i], c = gcam(sc, b, tl), gl = Math.min(b.glide ?? spec.glide ?? 0.9, (b.t1 - b.t0) * 0.6);
    if (i > 0 && t - b.t0 < gl) { const p = sc.beats[i - 1], cp = gcam(sc, p, tl), u = sm((t - b.t0) / gl); return { x: lerp(cp.x, c.x, u), y: lerp(cp.y, c.y, u), z: Math.exp(lerp(Math.log(cp.z), Math.log(c.z), u)) }; }
    return c;
  }
  // the mouth of a speaker: open on the words of their own lines (absolute time t)
  // R1 (motion study 2026-11-17): with L.env (prep2d: the take's loudness per frame, 0-9) the mouth takes one of 4 shapes from the voice
  // (closed / small / open / wide) plus a round 'o' on o/u words; a loud syllable lifts the brows + nods the head (bu). Returns null when not speaking.
  function talkAt(spk, t) { if (!spk) return null; for (const L of spec.lines || []) { if (L.spk !== spk || t < L.t0 - 0.05 || t > L.t1 + 0.05) continue;
      let w = null; for (const q of L.words) if (t >= q[1] && t < q[2] - 0.03) { w = q; break; }
      if (L.env) { const f = Math.floor((t - L.t0) * 30), E = (i) => +(L.env[i] || 0), v = E(f); let lo = 9, hi = 0; for (let i = f - 5; i <= f + 5; i++) { const e = E(i); lo = Math.min(lo, e); hi = Math.max(hi, e); }
        const rel = hi > lo ? (v - lo) / (hi - lo) : v > 0 ? 1 : 0, lv = (v / 9) * (0.4 + 0.6 * rel), m = lv < 0.12 ? 0.001 : lv < 0.3 ? 0.2 : lv < 0.58 ? 0.45 : 0.72;
        const back = (E(f - 3) + E(f - 4) + E(f - 5)) / 3, bu = clamp((v - back - 2) / 5), vw = w ? (w[0].toLowerCase().match(/[aeiouy]/) || [''])[0] : '';
        return { m, o: m > 0.1 && m < 0.5 && (vw === 'o' || vw === 'u'), bu, L }; }
      if (w) { const k = (t - w[1]) / Math.max(0.08, w[2] - w[1]); return { m: 0.25 + 0.45 * Math.sin(Math.PI * clamp(k)) * (0.7 + 0.3 * Math.sin(t * 31)), o: false, bu: 0, L }; }
      return { m: 0.001, o: false, bu: 0, L }; } return null; }
  // the brows of a line (R1): spec.lex[id] > L.ex > from the text ('!' short = shocked, '!' = determined, '?' = curious)
  function lineEx(L) { if (!L) return null; const q = (spec.lex || {})[L.id] ?? L.ex; if (q) return q; const tx = L.text || ''; if (/!/.test(tx)) return tx.split(/\s+/).length <= 5 ? 'shocked' : 'determined'; if (/\?\s*$/.test(tx)) return 'curious'; return null; }
  // ---- LOGIC CHECK (creator 2026-11-18: "people facing the right way"; motion study L1-L6) ----
  // live = people present at tl; hipX = world hip x; optsAt = the opts of the act running at tl
  const liveAt = (sc, tl) => sc.people.filter((a) => !(a.from != null && tl < a.from) && !(a.until != null && tl > a.until));
  const hipX = (a, tl) => { const P = poseAt(a, tl), J = joints(P); return P.x + J.H[0] * SC(a) * P.f; };
  const optsAt = (a, tl) => { let i = 0; while (i + 1 < a.act.length && tl >= a.act[i + 1][0]) i++; return a.act[i][2] || {}; };
  const BACKS = new Set(['push', 'pulled', 'reachTo', 'backAway', 'stumble', 'tackle', 'carry', 'drive', 'lieBed', 'roll']);
  const seatedP = (P) => !!(P.seat || /^(sit|seat)/.test(P.act || ''));
  const faceOk = (f, from, to) => Math.abs(to - from) < 60 || Math.sign(to - from) === Math.sign(f);
  function logicCheck(sc, tl, t, on, log) {
    const out = (log.lg = log.lg || []), live = liveAt(sc, tl), so = sc.so || {}, idOf = (a) => a.id || a.who;
    const spkNow = on.filter((q) => q.m > 0 && !q.a.extra).map((q) => q.a);
    for (const q of on) { const a = q.a, o = optsAt(a, tl), P = poseAt(a, tl), hx = hipX(a, tl), f = P.f;
      // L-POP: the body's root jumps > 60 px in one frame (a teleport inside a scene)
      if (tl > 0.05) { const xp = poseAt(a, tl - 1 / 30).x; if (Math.abs(P.x - xp) > 60 && !a.popOk) out.push(['L-POP', idOf(a), `jumps ${Math.round(Math.abs(P.x - xp))} px in one frame`]); }
      // L-WALK (L4): moving > 40 px/s while facing the other way = a moonwalk; backing away must be meant (a.backAway / o.backAway / a push act)
      if (tl > 0.15 && !a.backAway && !o.backAway && !BACKS.has(P.act) && a.walkCheck !== false) { const v = (P.x - poseAt(a, tl - 0.1).x) / 0.1;
        if (Math.abs(v) > 40 && Math.sign(v) !== Math.sign(f)) out.push(['L-WALK', idOf(a), `moves ${v > 0 ? 'right' : 'left'} at ${Math.round(Math.abs(v))} px/s facing ${f > 0 ? 'right' : 'left'}`]); }
      // L-SPEAKER (L1 + L2): a speaker on screen faces the listener (a.faces: a world x, a fn of tl, or 'crowd'); default = the nearest named
      // person present within 1800 px (on screen or not: a close-up keeps the eyeline), else the extras within 2500 px; a.talkAway opts out
      if (q.m > 0 && !a.extra && !a.talkAway && !o.talkAway) { let tx = null, nm = '';
        const fc = o.faces ?? a.faces, others = live.filter((b) => b !== a).map((b) => ({ b, x: hipX(b, tl) }));
        if (typeof fc === 'number') { tx = fc; nm = 'x ' + fc; } else if (typeof fc === 'function') { tx = fc(tl); nm = 'its target'; }
        else if (fc === 'crowd') { const cr = others.filter((r) => Math.abs(r.x - hx) < 3000); if (cr.length) { tx = cr.reduce((s, r) => s + r.x, 0) / cr.length; nm = 'the crowd'; } }
        else { const nb = others.filter((r) => !r.b.extra && Math.abs(r.x - hx) > 40 && Math.abs(r.x - hx) < 1800).sort((u, w) => Math.abs(u.x - hx) - Math.abs(w.x - hx))[0];
          if (nb) { tx = nb.x; nm = idOf(nb.b); } else { const ex = others.filter((r) => r.b.extra && Math.abs(r.x - hx) < 2500); if (ex.length) { tx = ex.reduce((s, r) => s + r.x, 0) / ex.length; nm = 'the extras'; } } }
        if (tx != null && !faceOk(f, hx, tx)) out.push(['L-SPEAKER', idOf(a), `talks facing ${f > 0 ? 'right' : 'left'}, away from ${nm}`]); }
      // L-FOCUS (L3): a scene's audience (so.focus = world x or fn) faces it: seated people + a.watch; not while speaking, turned on purpose
      // (P.lookBack, a.watch false), or while turned to the person speaking now
      if (so.focus != null && a.watch !== false && (a.watch || seatedP(P)) && !(q.m > 0) && !(P.lookBack > 0.3)) { const fx = typeof so.focus === 'function' ? so.focus(tl) : so.focus;
        const toSpk = spkNow.some((s) => s !== a && faceOk(f, hx, hipX(s, tl)));
        if (!faceOk(f, hx, fx) && !toSpk) out.push(['L-FOCUS', idOf(a), `faces ${f > 0 ? 'right' : 'left'}, away from the scene's focus (x ${Math.round(fx)})`]); } } }
  // L-TELEPORT + L-ORDER (L5, L6), static: consecutive scenes on the SAME set joined by a dissolve (no zoom-through, no blink, B.so.jump unset):
  // a named person's x jump > 300 px = WARN (> 800 = FAIL), seated <-> standing = WARN; two named people swapping left/right = FAIL
  const LOGIC_STATIC = [];
  for (let i = 1; i < scenes.length; i++) { const A = scenes[i - 1], B = scenes[i]; if (A.set !== B.set || B.trans !== 'dissolve' || A.split || B.split || (B.so && B.so.jump)) continue;
    const ta = A.t1 - A.t0 - 0.02, tb = 0.02, ids = liveAt(A, ta).filter((a) => !a.extra).map((a) => a.id).filter((id) => id && liveAt(B, tb).some((b) => b.id === id && !b.extra));
    const xa = {}, xb = {}; for (const id of ids) { const a = A.people.find((p) => p.id === id), b = B.people.find((p) => p.id === id); xa[id] = hipX(a, ta); xb[id] = hipX(b, tb);
      const d = Math.abs(xa[id] - xb[id]), sa = seatedP(poseAt(a, ta)), sb = seatedP(poseAt(b, tb));
      if (d > 300) LOGIC_STATIC.push([d > 800 ? 'FAIL' : 'WARN', 'L-TELEPORT', id, +B.t0.toFixed(2), `${Math.round(d)} px between shots ${A.beats.at(-1).n} and ${B.beats[0].n}`]);
      if (sa !== sb) LOGIC_STATIC.push(['WARN', 'L-TELEPORT', id, +B.t0.toFixed(2), `${sa ? 'seated' : 'standing'} -> ${sb ? 'seated' : 'standing'} across the dissolve (shot ${B.beats[0].n})`]); }
    for (let j = 0; j < ids.length; j++) for (let k = j + 1; k < ids.length; k++) { const p = ids[j], r = ids[k], s0 = Math.sign(xa[p] - xa[r]), s1 = Math.sign(xb[p] - xb[r]);
      if (s0 && s1 && s0 !== s1 && Math.abs(xa[p] - xa[r]) > 60 && Math.abs(xb[p] - xb[r]) > 60) LOGIC_STATIC.push(['FAIL', 'L-ORDER', p + '/' + r, +B.t0.toFixed(2), `swap left/right across the dissolve (shot ${B.beats[0].n})`]); } }
  globalThis.LOGIC_STATIC = LOGIC_STATIC;
  function drawScene(g, sc, t, cam, log, half = 0) {
    const tl = Math.max(0, t - sc.t0); SCALE.on = !!log; SCALE.log.length = 0;
    const view = { x0: cam.x - W / 2 / cam.z, x1: cam.x + W / 2 / cam.z, y0: cam.y - H / 2 / cam.z, y1: cam.y + H / 2 / cam.z, z: cam.z };
    g.save(); g.translate(W / 2 + half, H / 2); g.scale(cam.z, cam.z); g.translate(-cam.x, -cam.y);
    if (log) globalThis.SEATS = [];   // SIT (boss, p12): furniture marks its seats here: [x0, x1, seat-top y] (world)
    KEYS.on = !!(log && log.bodies && !half); KEYS.log.length = 0; WSETS[sc.set].draw(g, tl, view, sc.so || {}, t); KEYS.on = false; if (log && log.bodies && !half) for (const k of KEYS.log) log.bodies.push([...k.slice(0, 5), 2, k[6]]);
    if (log) globalThis.CABIN = [];
    for (const it of sc.items || []) it(g, tl, view, t);
    const order = sc.people.map((a, k) => [a.z ?? a.y ?? 0, k]).sort((p, q) => p[0] - q[0]);
    const BX = [];   // per drawn person: screen body box + depth + facing + speaking (BODY-OVERLAP, TALK-FACE)
    const FP = [], TG = [], HD = [], SQ = [];   // boss (p12): per drawn person, the face + world joints (FACE-HIDDEN behind set pieces, CAR-CABIN)
    // a.front: drawn after the fore items (a customer in front of a counter)
    const pass = (front) => { for (const [, k] of order) { const a = sc.people[k]; if (!!a.front !== front) continue; if (a.from != null && tl < a.from) continue; if (a.until != null && tl > a.until) continue;
      upd(a, tl); const P = poseAt(a, tl), sx0 = (P.x - view.x0) * cam.z; if (sx0 < -900 || sx0 > W + 900) continue;
      const tk = talkAt(a.spk, t), m = tk ? Math.max(0.001, tk.m) : 0; if (tk) { P.mouth = Math.max(P.mouth || 0, tk.m); P.mouthO = tk.o && P.mouth < 0.5; P.browUp = Math.max(P.browUp || 0, tk.bu); P.head = (P.head || 0) - 0.05 * tk.bu;
        if (P.ex === 'neutral' || P.ex === 'calm') P.ex = a.talkEx || lineEx(tk.L) || P.ex; }
      const J = joints(P);
      // SIT by construction (boss, p12): seated with no chair of its own, no marked seat under the hips, not on the floor, not in a car -> the engine adds a chair
      if ((P.seat || /^(sit|seated)/.test(P.act || '')) && !P.chair && !/^lie|sitBed|sitTrack/.test(P.act || '') && a.clipBelow == null && a.autoChair !== false) { const s1 = SC(a), hx = P.x + J.H[0] * s1 * P.f, hy = a.y + J.H[1] * s1;
        const seated = Math.abs(hy - a.y) < 12 * IN0 || (globalThis.SEATS || []).some(([x0, x1, y]) => hx > x0 - 30 && hx < x1 + 30 && Math.abs(y - hy) < 16 * IN0); if (!seated) { P.back.push((g) => W2.chair(g, 4)); P.chair = 1; } }
      // a.clipBelow (world y): nothing drawn below it (the legs of someone sitting in a car stay inside the body)
      if (a.clipBelow != null) { g.save(); g.beginPath(); g.rect(-1e6, -1e6, 2e6, 1e6 + a.clipBelow); g.clip(); drawPerson(g, a, tl, { P }); g.restore(); } else drawPerson(g, a, tl, { P });
      // K2 12-19 ARM CHECK (every real-look person, every shot): wrong-way / flat elbow, shoulder behind the back, bent wrist, a hand hidden with no pose flag
      // (by the body or below clipBelow), a stick arm, a hand off the wrist; NOPOSE = a real-look person not posed through the pose kit (kit/lib/poses.js)
      if (log && (CAST[a.who] || {}).look === 'real' && a.check !== false) { const id = a.id || a.who; if (P._arm) for (const [sd, code, d] of armCheck(P, a, a.clipBelow, SC(a))) (log.arm = log.arm || []).push([`${id}:${sd}`, code, `${P.pose || P.act}: ${d}`]);
        if (!P.pose) (log.arm = log.arm || []).push([id, 'NOPOSE', `act "${P.act}" is not a pose-kit pose (use [t, 'pose', { pose: ... }])`]);
        if (!a.extra) for (const [sd, code, d] of k4Check(P, a, J, tl, SC(a), String(sc.t0), a.clipBelow)) (log.k4 = log.k4 || []).push([`${id}:${sd}`, code, d]);
        log.k4on = globalThis.K4CHECK ? 1 : 0;
        if (P.tiltBad) (log.arm = log.arm || []).push([id, 'TILT', `${P.pose}: o.tilt ${(P.tiltBad * 57.3).toFixed(0)} deg tips a STANDING body like a board (max 15): use the pose bendOver / stuckBent / tieShoe (K3)`]); }
      // U1 12-17 FACE ZONE (geometry, any look): each drawn person's head (drawn radius) + both arms as screen polylines, in draw order -> tools/face_intrude.py
      if (log && !a.extra && !half) { const s1 = SC(a), C1 = CAST[a.who] || {}, hk = C1.look === 'real' ? (C1.hk || 0.86) : 1, X1 = (q) => Math.round((P.x + q[0] * s1 * P.f - cam.x) * cam.z + W / 2), Y1 = (q) => Math.round((a.y + q[1] * s1 - cam.y) * cam.z + H / 2), seq = (log.fz = log.fz || []).length;
        const HdD = P._k4 ? P._k4.Hd : J.Hd; log.fz.push([a.id || a.who, seq, X1(HdD), Y1(HdD), Math.round(31 * s1 * cam.z * hk), a.front ? 1 : 0]);
        for (const sd of ['B', 'F']) { const q2 = P._arm && P._arm[sd], q4 = P._k4 && P._k4.arms[sd], pts = q4 ? [q4.S, q4.E, q4.W, q4.Cc] : [armS(J, P, C1, sd), armE(J, P, C1, sd), J['W' + sd], q2 ? q2.Cc : J['C' + sd]]; (log.ar = log.ar || []).push([a.id || a.who, seq, sd === 'B' && (q4 ? q4.front : q2 && q2.w >= 0.5) ? 'BF' : sd, ...pts.flatMap((q) => [X1(q), Y1(q)]), +(5.3 * (C1.wide || 1) * s1 * cam.z).toFixed(1), +(6.5 * (C1.handK || 1.25) * s1 * cam.z).toFixed(1), P.hold && P.hold[sd] ? 1 : 0]); } }
      if (a.marks) for (const [m0, m1, kind] of a.marks) if (tl >= m0 && tl <= m1) drawMark(g, kind, tl - m0, m1 - tl, P, J, SC(a), a.y);
      { const s1 = SC(a), Hq = P._k4 ? P._k4.Hd : J.Hd; HD.push({ id: a.id || a.who, x: (P.x + Hq[0] * s1 * P.f - cam.x) * cam.z + W / 2 + half, y: (a.y + J.Hd[1] * s1 - cam.y) * cam.z + H / 2, r: 31 * s1 * cam.z }); }
      if (a.tag) { const q = typeof a.tag === 'function' ? a.tag(tl, t) : a.tag; if (q) { const [txt, col, to] = Array.isArray(q) ? q : [q, '#FFFFFF'], sc = SC(a), hx = P.x + J.Hd[0] * sc * P.f, hy = a.y + J.Hd[1] * sc - 58 * sc, px = Math.max(18, 30 * sc);   // p06: the number that floats over each head (it belongs to the head: it moves with it)
        TG.push({ txt, col, hx, hy, px, m, id: a.id || a.who, to }); } }
      if (log && a.check !== false && !a.extra) { const C0 = CAST[a.who] || {}, hx = (C0.top || '#888888').replace('#', ''), lum = (0.2126 * parseInt(hx.slice(0, 2), 16) + 0.7152 * parseInt(hx.slice(2, 4), 16) + 0.0722 * parseInt(hx.slice(4, 6), 16)) / 255; if (!C0.real && !C0.look && lum < 0.16) log.fails.push(`${a.who}:${'look'}: SILHOUETTE black head on a near-black top (${C0.top})`); }   // boss + creator: never flat silhouettes
      if (log && a.check !== false) { const F = checkPose(a, tl, P, J); if (F.length) log.fails.push(...F.map((q) => `${a.who}:${P.act}: ${q}`)); log.acts.push(`${a.who}:${P.act}`);
        const s = SC(a), sx = (q) => (P.x + q[0] * s * P.f - cam.x) * cam.z + W / 2 + half, sy = (q) => (a.y + q[1] * s - cam.y) * cam.z + H / 2;
        const foot = Math.max(J.AF[1], J.AB[1]); if (!AIR.has(P.act) && !P.seat && !P._bl && !a.air && foot < -9) log.fails.push(`${a.who}:${P.act}: MIDAIR feet ${(-foot).toFixed(0)} u above the floor`);
        if (!a.extra) log.heads.push([sx(J.Hd), sy(J.Hd), 31 * s * cam.z, a.id || a.who]);
        if ((P.seat || /^(sit|seated)/.test(P.act || '')) && !P.chair && !/^lie/.test(P.act || '')) SQ.push({ id: a.id || a.who, hipX: P.x + J.H[0] * s * P.f, hip: a.y + J.H[1] * s, floorY: a.y });
        if (!a.extra) FP.push({ id: a.id || a.who, front, cab: a.clipBelow != null, x: sx(J.Hd), y: sy(J.Hd), r: 31 * s * cam.z, rw: 31 * s, wj: Object.values(J).filter((q) => Array.isArray(q) && q.length === 2).map((q) => [P.x + q[0] * s * P.f, a.y + q[1] * s]), hd: [P.x + J.Hd[0] * s * P.f, a.y + J.Hd[1] * s], hip: a.y + J.H[1] * s, seat: !!(P.seat || a.clipBelow != null || /seat|sit/.test(P.act || '')) });
        { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of Object.values(J)) if (Array.isArray(q) && q.length === 2) { const X = sx(q), Y = sy(q); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
          const r = 31 * s * cam.z; BX.push({ a, b: [x0 - r * 0.6, Math.min(y0, sy(J.Hd) - r), x1 + r * 0.6, y1 + 4], f: P.f, hx: sx(J.H), act: P.act, m }); if (log.bodies) log.bodies.push([Math.round(x0 - r * 0.6), Math.round(Math.min(y0, sy(J.Hd) - r)), Math.round(x1 + r * 0.6), Math.round(y1 + 4), a.id || a.who, a.extra ? 1 : 0]); } } } };
    pass(false);
    // FACE-HIDDEN (boss, p12): snapshot each face before the fore items (counters, ledges, car bodies), compare after: a face mostly painted over = hidden
    const snap = (q) => { const w = Math.max(4, Math.round(q.r * (q.cab ? 1.8 : 1.2))), h = Math.max(4, Math.round(q.r * (q.cab ? 1.8 : 0.9))), x = Math.round(q.x - w / 2), y = Math.round(q.y - h * (q.cab ? 0.5 : 0.45)); if (![x, y, w, h].every(Number.isFinite)) { if (log) log.fails.push(`${q.id}: NaN head position (a broken act / pose)`); return null; } if (x < 0 || y < 0 || x + w > W || y + h > H) return null; return [x, y, w, h, g.getImageData(x, y, w, h).data]; };
    const FS = log && (sc.fore || []).length && !half ? FP.filter((q) => !q.front).map((q) => [q, snap(q)]) : [];
    for (const it of sc.fore || []) it(g, tl, view, t);
    if (log) { for (const [q, sn] of FS) { if (!sn) continue; const [x, y, w, h, d0] = sn, d1 = g.getImageData(x, y, w, h).data; let ch = 0; for (let i = 0; i < d0.length; i += 4) if (Math.abs(d0[i] - d1[i]) + Math.abs(d0[i + 1] - d1[i + 1]) + Math.abs(d0[i + 2] - d1[i + 2]) > 60) ch++; if (ch / (d0.length / 4) > (q.cab ? 0.3 : 0.55)) (log.fh = log.fh || []).push(q.id); }
      // CAR-CABIN (boss, p12): anyone sitting in a vehicle (hip off the road, head over the car) keeps head + body inside the cabin, below the roof
      for (const [x0, roof, x1, base, cx0, cx1] of globalThis.CABIN || []) for (const q of FP) { if (q.front || !q.seat || q.hd[0] < x0 || q.hd[0] > x1 || q.hip > base - 8 * IN0 || q.hip < roof - 20 * IN0) continue;
        const out = q.hd[1] - q.rw < roof + 2 || q.hd[0] < cx0 || q.hd[0] > cx1 || q.wj.some((j) => j[1] < roof || j[0] < cx0 - 6 * IN0 || j[0] > cx1 + 6 * IN0); if (out) (log.cab = log.cab || []).push(q.id); }
      // SIT (boss, p12): anyone seated without the action's own chair must sit on something: a marked seat, a vehicle cabin, or the floor itself
      for (const q of SQ) { const ok = Math.abs(q.hip - q.floorY) < 12 * IN0 || (globalThis.SEATS || []).some(([x0, x1, y]) => q.hipX > x0 - 30 && q.hipX < x1 + 30 && Math.abs(y - q.hip) < 16 * IN0) || (globalThis.CABIN || []).some(([x0, roof, x1, base]) => q.hipX > x0 && q.hipX < x1 && q.hip > roof && q.hip < base); if (!ok) (log.sit = log.sit || []).push(q.id); }
      globalThis.CABIN = null; }
    pass(true);
    // head tags (p06 boss bounce x2): one fixed small size on screen, inside the frame, never touching another tag or another face;
    // the speaker's tag wins, then the tag already showing, then the nearest; a losing tag fades out (0.2 s), never pops
    if (TG.length) { const TS = (globalThis.TAGS = globalThis.TAGS || { t: -9, a: {} }), dt = t - TS.t, jump = dt < 0 || dt > 0.5, PXS = 30, done = [];
      const key = (q) => sc.t0 + ':' + q.id, scr = (q) => [(q.hx - cam.x) * cam.z + W / 2 + half, (q.hy - cam.y) * cam.z + H / 2];
      g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `900 ${PXS}px "Arial Black", Arial`;
      for (const q of TG) { q.w = g.measureText(q.txt).width + PXS * 0.3; q.pri = (q.m > 0 ? 4 : 0) + ((TS.a[key(q)] || 0) > 0.5 ? 2 : 0); }
      // boss (p06): a label sits ABOVE its own head, never on a face
      for (const q of TG.sort((u, v) => v.pri - u.pri || v.px - u.px)) { let [X, Y] = scr(q); const own = HD.find((f) => f.id === q.id); if (own) Y = Math.min(Y, own.y - own.r * 1.05 - PXS * 0.75); X = Math.max(q.w / 2 + 24, Math.min(W - q.w / 2 - 24, X)); Y = Math.max(96, Math.min(H - 40, Y));
        const bx = [X - q.w / 2, Y - PXS * 0.65, X + q.w / 2, Y + PXS * 0.65], off = (X - W / 2 - half) / cam.z + cam.x, onY = (Y - H / 2) / cam.z + cam.y;
        const free = !done.some((b) => bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1]) && !HD.some((f) => f.id !== q.id && bx[0] < f.x + f.r && bx[2] > f.x - f.r && bx[1] < f.y + f.r && bx[3] > f.y - f.r);
        const k = key(q), a0 = jump ? (free ? 1 : 0) : (TS.a[k] ?? 0), a1 = free ? Math.min(1, a0 + (jump ? 1 : dt * 5)) : Math.max(0, a0 - (jump ? 1 : dt * 5)); TS.a[k] = a1;
        if (free) done.push(bx); if (a1 <= 0.01) continue;
        const z = 1 / cam.z; g.globalAlpha = a1; g.font = `900 ${PXS * z}px "Arial Black", Arial`;
        // p18: a WORD PILL (q.to.pill): a dark rounded pill behind the word; q.to.sy (0-1) squashes it for the card flip
        if (q.to && q.to.pill) { const sy = q.to.sy ?? 1, pw = q.w * z + 26 * z, ph = PXS * 1.5 * z; g.save(); g.translate(off, onY); g.scale(1, Math.max(0.02, sy)); g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); g.fillStyle = q.to.bg || 'rgba(14,18,38,0.9)'; g.fill(); g.fillStyle = q.col || '#FFFFFF'; g.fillText(q.txt, 0, 2 * z); g.restore(); }
        else { g.lineWidth = PXS * 0.22 * z; g.strokeStyle = '#0E1222'; g.strokeText(q.txt, off, onY); g.fillStyle = q.col || '#FFFFFF'; g.fillText(q.txt, off, onY); }
        if (log && free) (log.tagb = log.tagb || []).push(bx.map(Math.round)); }
      g.restore(); TS.t = t; }
    if (log) {   // BODY-OVERLAP: two people at the same depth whose body boxes overlap > 10% (of the smaller box), unless they hug/shake/tackle
      const on = BX.filter((q) => q.b[2] > 0 && q.b[0] < W && q.b[3] > 0 && q.b[1] < H), Ar = (b) => Math.max(1, (b[2] - b[0]) * (b[3] - b[1]));
      for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) { const A = on[i], B = on[j], dy = Math.abs(A.a.y - B.a.y); if (dy > 120) continue;   // boss (p10): two people a step apart in depth still merge into one shape
        if (A.a.touch || B.a.touch || TOUCH.has(A.act) || TOUCH.has(B.act)) continue;
        const ov = Math.max(0, Math.min(A.b[2], B.b[2]) - Math.max(A.b[0], B.b[0])) * Math.max(0, Math.min(A.b[3], B.b[3]) - Math.max(A.b[1], B.b[1])) / Math.min(Ar(A.b), Ar(B.b));
        if (ov > (dy <= 14 ? 0.10 : dy <= 45 ? 0.35 : 0.6)) log.fails.push(`BODY-OVERLAP ${A.a.id || A.a.who}+${B.a.id || B.a.who} ${Math.round(ov * 100)}% of the body boxes`); }
      // TALK-FACE: whoever is speaking turns their body to the nearest person on screen (a two-shot: bodies turned to each other)
      for (const A of on) { if (!(A.m > 0) || A.a.talkAway || A.a.extra) continue; let best = null, bd = 1e9; for (const B of on) { if (B === A || B.a.extra) continue; const d = Math.abs(B.hx - A.hx); if (d < bd) { bd = d; best = B; } }
        if (best && bd > 40 && bd < 1100 && Math.sign(best.hx - A.hx) !== Math.sign(A.f)) log.fails.push(`TALK-FACE ${A.a.id || A.a.who} talks with the body turned away from ${best.a.id || best.a.who}`); }
      // LOGIC (2026-11-18, research/motion-study L1-L4): L-WALK, L-SPEAKER, L-FOCUS, L-POP -> log.lg; film.mjs fails a run > 0.5 s (L-POP: any frame)
      if (!half) logicCheck(sc, tl, t, on, log); }
    g.restore(); if (log && !half) scaleCheck(sc, tl, cam, log); SCALE.on = false;
  }
  function depthS(vis, y) { const D = [...new Map(vis.map((p) => [Math.round(p.a.y), p.a.s || 1])).entries()].sort((q, r) => q[0] - r[0]); if (!D.length) return 1; if (D.length === 1) return D[0][1];
    if (y <= D[0][0]) return D[0][1]; if (y >= D[D.length - 1][0]) return D[D.length - 1][1]; let k = 0; while (y > D[k + 1][0]) k++; const u = (y - D[k][0]) / (D[k + 1][0] - D[k][0]); return D[k][1] + (D[k + 1][1] - D[k][1]) * u; }
  function scaleCheck(sc, tl, cam, log) {
    const vis = sc.people.filter((a) => !a.extra && !(a.from != null && tl < a.from) && !(a.until != null && tl > a.until)).map((a) => { const w = where(a, tl);
      return { a, x: (w.hip[0] - cam.x) * cam.z + W / 2, y: (w.hip[1] - cam.y) * cam.z + H / 2, pin: (a.s || 1) * PX * U_IN * cam.z }; });
    log.scale = log.scale || [];
    for (const it of SCALE.log) {
      if (it.far) { if (!(it.base <= (WSETS[sc.set].floor ?? FLOOR) - 100)) log.fails.push(`SCALE ${it.name}: marked far but drawn at the people's depth`); continue; }
      if (it.x < -300 || it.x > W + 300 || it.y < -600 || it.y > H + 600) continue;
      let pin = (it.s0 || 1) * PX * U_IN * cam.z, best = 1e9;
      if (it.s0) { /* a piece drawn at a stated depth scale */ }
      else if (it.base != null && vis.length) pin = depthS(vis, it.base) * PX * U_IN * cam.z;
      else for (const p of vis) { const d = Math.hypot(p.x - it.x, (p.y - it.y) * 0.5); if (d < best) { best = d; pin = p.pin; } }
      const v = scaleVerdict(it.name, it.px / pin); log.scale.push([it.name, +(v.off * 100).toFixed(1)]);
      if (!v.ok) log.fails.push(`SCALE ${it.name} ${v.drawn.toFixed(1)} in vs real ${v.real} in (${v.off > 0 ? '+' : ''}${(v.off * 100).toFixed(0)}%)`); }
  }
  function drawSc(g, sc, t, log) {   // one scene at t: plain, or SPLIT (two halves: this scene + sc.split, each at its own time)
    if (!sc.split) { drawScene(g, sc, t, camAt(sc, t), log); if (sc.filter) postFilter(g, sc.filter); return; }
    const S2 = sc.split; for (const [k, S, hx] of [[0, sc, -W / 4], [1, S2, W / 4]]) { g.save(); g.beginPath(); g.rect(k * W / 2, 0, W / 2, H); g.clip(); const c = camAt(S, t); drawScene(g, S, t, c, k ? null : log, hx); g.restore(); }
    g.fillStyle = '#FFFFFF'; g.fillRect(W / 2 - 5, 0, 10, H);
  }
  // a dissolve blends the other scene through its own offscreen canvas (boss, p07: a set's own globalAlpha must never override the fade)
  let BUF2 = null; function mixIn(g, scB, tB, a) { if (a <= 0.001) return; if (!BUF2) BUF2 = new OffscreenCanvas(W, H); const b = BUF2.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.globalAlpha = 1; b.filter = 'none'; b.fillStyle = '#000'; b.fillRect(0, 0, W, H); drawSc(b, scB, tB, null);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.filter = 'none'; g.drawImage(BUF2, 0, 0); g.restore(); }
  let BUF = null;   // a scene filter (b&w film, a duller loop) runs ONCE on the finished frame (per draw call it is far too slow)
  function postFilter(g, f) { if (!BUF) BUF = new OffscreenCanvas(W, H); const b = BUF.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.filter = 'none'; b.clearRect(0, 0, W, H); b.drawImage(g.canvas, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = f; g.drawImage(BUF, 0, 0); g.restore(); g.filter = 'none'; }
  function frame(g, t, log) {
    const sc = sceneAt(t), nx = scenes[sc.i + 1], tz = (A, B) => { const r = B.trans || 'zt'; return r === 'zt' && (A.split || B.split) ? 'dissolve' : r; }, tr = nx ? tz(sc, nx) : null;   // p10: in/out of a split screen = a dissolve (a zoom-through popped the halves)
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'none';
    const tOut = sc.t1 - t, tIn = t - sc.t0, pv = scenes[sc.i - 1], trIn = pv ? tz(pv, sc) : sc.trans || 'zt';
    const ZO = 0.8, ZI = 0.3, BO = 0.5, BI = 0.7, DS = 0.6;
    if (nx && tr === 'zt' && tOut < ZO) {   // dive into the old set's anchor; the new set opens in a growing circle
      const As = WSETS[sc.set].anchors || {}, A0 = As[sc.via || Object.keys(As)[0]], c = camAt(sc, t), c0 = camAt(sc, sc.t1 - ZO), u = sm(1 - tOut / ZO), z = c.z * Math.exp(u * 1.7);
      // boss (p14/p16 v1): a set anchor far off-screen made the dive a whip pan across the whole set (15 HARD CUTS); dive into the middle of the current view then
      let A = typeof A0 === 'function' ? A0(sc, t, c) : A0; if (!A || Math.abs((A[0] - c0.x) * c0.z) > W * 0.42 || Math.abs((A[1] - c0.y) * c0.z) > H * 0.42) A = [c.x, c.y - 120 / c.z, 120 / c.z];
      const cam = { x: lerp(c.x, A[0], u * 0.92), y: lerp(c.y, A[1], u * 0.92), z }; drawScene(g, sc, t, cam, log); if (sc.filter && !sc.split) postFilter(g, sc.filter);
      const ax = clamp((A[0] - cam.x) * z + W / 2, 240, W - 240), ay = clamp((A[1] - cam.y) * z + H / 2, 160, H - 160),   // p09: an off-screen anchor would pop the new scene in all at once
         rEnd = Math.max(Math.hypot(ax, ay), Math.hypot(W - ax, ay), Math.hypot(ax, H - ay), Math.hypot(W - ax, H - ay)) + 30, r = Math.max(A[2] * z * Math.max(0, (u - 0.3) / 0.7), rEnd * Math.sqrt(Math.max(0, (u - 0.12) / 0.88)));   // boss (p16 v1, 75.6 s): the AREA grows evenly (r ~ sqrt), so a light set opening into a dark one never flips most of the frame in one or two frames   // reaches the farthest corner by the end (no last-frame jump)   // the circle always covers the whole frame by the end (no corner jump)
      if (r > 2) { g.save(); g.beginPath(); g.arc(ax, ay, r, 0, 2 * Math.PI); g.clip(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); drawSc(g, nx, nx.t0, null); g.restore(); g.save(); g.beginPath(); g.arc(ax, ay, r, 0, 2 * Math.PI); g.lineWidth = 10; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.stroke(); g.restore(); }
      log.zt = 1;
    } else if (nx && tr === 'dissolve' && tOut < DS / 2) { drawSc(g, sc, t, log); mixIn(g, nx, nx.t0, sm(0.5 - tOut / DS)); log.zt = 1; }
    else if (pv && trIn === 'dissolve' && tIn < DS / 2) { drawSc(g, sc, t, log); mixIn(g, pv, pv.t1 - 0.001, sm(0.5 - tIn / DS)); log.zt = 1; }
    else { drawSc(g, sc, t, log); }
    g.filter = 'none';
    if (nx && tr === 'blink' && tOut < BO) { g.fillStyle = `rgba(255,255,255,${Math.pow(1 - tOut / BO, 1.6).toFixed(3)})`; g.fillRect(0, 0, W, H); log.zt = 1; }
    if (pv && trIn === 'blink' && tIn < BI) { g.fillStyle = `rgba(255,255,255,${Math.pow(1 - tIn / BI, 1.6).toFixed(3)})`; g.fillRect(0, 0, W, H); log.zt = 1; }
    if (pv && trIn === 'zt' && tIn < ZI) log.zt = 1;
    if (spec.overlay) spec.overlay(g, t, log, { sc, cam: camAt(sc, t) });
    const b = sc.beats.find((q) => t >= q.t0 && t < q.t1) || sc.beats[sc.beats.length - 1]; log.beat = b.label || ''; log.scene = sc.set; log.shot = b.n; { const c = camAt(sc, t); log.cam = [Math.round(c.x), Math.round(c.y), +c.z.toFixed(3)]; }   // U1 12-17: the view's 2D camera (same-view check)
    // DIAGRAM SHARE (creator 2026-11-18): a full-screen animated diagram scene says so with so.diagram (film.mjs: 15-20% target, FAIL < 10%)
    log.dg = sc.so && sc.so.diagram ? 1 : 0;
  }
  const beats = scenes.flatMap((s) => s.beats.map((b) => ({ label: b.label, n: b.n, t0: b.t0, t1: b.t1, set: s.set })));
  return { dur, frame, beats, scenes, camAt, sceneAt };
}
// R4 EMOTION MARKS (motion study 2026-11-17): a person's marks [[t0, t1, kind]] (scene time) drawn at the head, in head space (they move with it).
// kinds: sweat (a drop slides down the back of the head), shock (lines burst over the head), tears (streams under the eyes), blush (pink cheeks),
// speed (lines behind the body), anger (the red vein cross), q (a question mark), bang (an exclamation mark). Pop in 0.15 s, fade out 0.15 s.
export function drawMark(g, kind, d, left, P, J, s, ay) {
  const k = Math.min(1, d / 0.15, left / 0.15), pop = k < 1 ? 0.6 + 0.4 * k : 1 + 0.06 * Math.sin(d * 9), hx = P.x + J.Hd[0] * s * P.f, hy = ay + J.Hd[1] * s, ha = P.lean + (P.head || 0);
  g.save(); g.globalAlpha *= Math.max(0, k); g.translate(hx, hy); g.scale(s * P.f, s); g.rotate(ha); g.lineCap = 'round'; g.lineJoin = 'round';
  const drop = (x, y, r, c) => { g.beginPath(); g.moveTo(x, y - r * 1.9); g.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); g.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.9); g.fillStyle = c; g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#FFFFFF'; g.stroke(); };
  if (kind === 'sweat') { const y = -18 + Math.min(14, d * 10); drop(-27, y, 6 * pop, '#7FD3FF'); if (d > 0.4) drop(-33, -2 + Math.min(10, (d - 0.4) * 9), 4 * pop, '#7FD3FF'); }
  else if (kind === 'shock') { for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.42, r0 = 40 + 3 * Math.sin(d * 14 + i), r1 = r0 + 13 * pop; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.lineWidth = 3.4; g.strokeStyle = '#FFFFFF'; g.stroke(); g.lineWidth = 1.6; g.strokeStyle = '#16161A'; g.stroke(); } }
  else if (kind === 'tears') { for (const x of [3, 19]) { const L = Math.min(22, 6 + d * 16), wob = Math.sin(d * 6 + x) * 1.2; g.beginPath(); g.moveTo(x - 2, 6); g.quadraticCurveTo(x - 3 + wob, 6 + L / 2, x - 1.5, 6 + L); g.lineTo(x + 1.5, 6 + L); g.quadraticCurveTo(x + 3 + wob, 6 + L / 2, x + 2, 6); g.closePath(); g.fillStyle = '#8FD8FF'; g.fill(); } }
  else if (kind === 'blush') { for (const x of [2, 21]) { g.beginPath(); g.ellipse(x, 10, 6 * pop, 3.2 * pop, 0, 0, 2 * Math.PI); g.fillStyle = 'rgba(255,120,150,0.85)'; g.fill(); } for (const x of [-1, 3, 18, 22]) { g.beginPath(); g.moveTo(x, 8); g.lineTo(x + 2, 12); g.lineWidth = 1; g.strokeStyle = '#FFFFFF'; g.stroke(); } }
  else if (kind === 'speed') { g.rotate(-ha); for (let i = 0; i < 5; i++) { const y = 10 + i * 30, x0 = -60 - ((d * 400 + i * 37) % 60), L = 50 + (i % 2) * 30; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 - L * pop, y); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.stroke(); } }
  else if (kind === 'anger') { g.translate(-20, -24); g.scale(pop, pop); g.lineWidth = 3.4; g.strokeStyle = '#FF3B3B'; for (const [a, b] of [[[-7, -2], [-2, -2]], [[2, -2], [7, -2]], [[-2, -7], [-2, -2]], [[2, -7], [2, -2]], [[-7, 2], [-2, 2]], [[2, 2], [7, 2]], [[-2, 2], [-2, 7]], [[2, 2], [2, 7]]]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  else if (kind === 'q' || kind === 'bang') { g.rotate(-ha); g.translate(26, -48); g.scale(pop * P.f, pop); g.font = '900 30px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.strokeStyle = '#16161A'; g.strokeText(kind === 'q' ? '?' : '!', 0, 0); g.fillStyle = kind === 'q' ? '#FFD21F' : '#FF5B4B'; g.fillText(kind === 'q' ? '?' : '!', 0, 0); }
  g.restore(); }
// R2 COVERAGE (see makeFilm). Speaker = a person whose spk speaks in the sub-beat; narration -> the scene's hero (id 'you') or its first person.
// Pattern per long shot: own camera, main CU, reaction CU (nearest other person), ... and the scene's last sub-beat is the shot's own camera (zt anchors).
function coverage(spec, scenes) {
  const C = spec.coverage, len = C.len || 2.7, busy = spec.busy || [], LN = spec.lines || [];
  const isBusy = (t0, t1) => busy.some(([a, b]) => a < t1 + 0.3 && b > t0 - 0.3), SKIP = /INSERT|CUTAWAY|SCREEN|TITLE|CARD|MAP|BOARD|OVERHEAD|POV|SPLIT|PHONE|AERIAL|DRONE|CRANE|BLACK/i;
  const vis = (a, tl) => !(a.from != null && tl < a.from + 0.2) && !(a.until != null && tl > a.until - 0.2);
  const lineAt = (t0, t1) => { let best = null, bo = 0; for (const L of LN) { const o = Math.min(t1, L.t1) - Math.max(t0, L.t0); if (o > bo) { bo = o; best = L; } } return best; };
  const cu = (id) => CAM.fit([id], { pad: C.pad || 1.2, waist: true, smooth: 0.8, zmax: C.zmax || 3.4, push: 1.06, clear: true });
  let K = 0;
  for (const sc of scenes) { if (sc.split || (sc.so && sc.so.noCov)) { sc.beats.forEach((b) => { b._k = K++; b.glide = b.glide ?? C.shotGlide; }); continue; }
    const ppl = sc.people.filter((a) => !a.extra && a.cov !== false), out = [];
    sc.beats.forEach((b, bi) => { const ty = b.type || (String(b.label).match(/^\d+ (\w+)/) || [])[1] || '', d = b.t1 - b.t0, n = Math.floor(d / len + 0.25), last = bi === sc.beats.length - 1;
      b.glide = b.glide ?? C.shotGlide; if (!ppl.length || b.cov === false || n < 2 || SKIP.test(ty)) { b._k = K++; out.push(b); return; }
      const L = d / n; let prevWho = null;
      for (let k = 0; k < n; k++) { const t0 = b.t0 + k * L, t1 = k === n - 1 ? b.t1 : b.t0 + (k + 1) * L, a0 = t0 - sc.t0, a1 = t1 - sc.t0, here = ppl.filter((a) => vis(a, a0) && vis(a, a1) && vis(a, (a0 + a1) / 2));
        let who = null; if (k > 0 && !(last && k === n - 1) && here.length && !isBusy(t0, t1)) {
          const Lm = lineAt(t0, t1), spk = Lm && here.find((a) => a.spk && a.spk === Lm.spk), hero = here.find((a) => a.id === 'you') || here[0];
          const main = spk || hero, others = here.filter((a) => a !== main), near = others.sort((p, q) => Math.abs((p.x ?? 0) - (main.x ?? 0)) - Math.abs((q.x ?? 0) - (main.x ?? 0)))[0];
          who = k % 3 === 1 ? main.id : k % 3 === 2 ? (near ? near.id : null) : (prevWho === main.id && near ? near.id : null);
          if (who === prevWho) who = null; }
        prevWho = who; out.push({ ...b, t0, t1, cam: who ? cu(who) : b.cam, glide: k ? C.glide ?? 0.3 : b.glide, sub: k, cu: who, _k: K++ }); } });
    sc.beats = out; } }
// camera helpers for beats (b.cam = (tl, ctx, u) => {x, y, z})
export const CAM = {
  // a fixed move from c0 to c1 over the beat (smooth), e.g. a crane or a push
  move: (c0, c1) => (tl, X, u) => { const k = sm(u); return { x: lerp(c0.x, c1.x, k), y: lerp(c0.y, c1.y, k), z: Math.exp(lerp(Math.log(c0.z), Math.log(c1.z), k)) }; },
  // frame people (ids) from head to feet with a margin; push over the beat; dx/dy shift the frame (2.0 r headroom: a push-in never cuts the head, FACE-CUT)
  // o.smooth (s): average the frame over a window around tl, so a pose snap (a turn, a sit) glides instead of jumping (p15 515 s); the sample at tl runs last
  fit: (ids, o = {}) => { const one = CAM.fit1(ids, o); if (!o.smooth) return one; return (tl, X, u) => { let sx = 0, sy = 0, sz = 0; const ks = [-3, -2, -1, 1, 2, 3, 0]; for (const k of ks) { const c = one(tl + k * o.smooth / 6, X, u); sx += c.x; sy += c.y; sz += Math.log(c.z); } return { x: sx / 7, y: sy / 7, z: Math.exp(sz / 7) }; }; },
  fit1: (ids, o = {}) => (tl, X, u) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const id of ids) { const w = X.where(id, Math.max(0, tl - (o.lag ?? 0.15))); const r = 40 * w.s; x0 = Math.min(x0, w.head[0] - r * 1.6, w.hip[0] - r * 1.6); x1 = Math.max(x1, w.head[0] + r * 1.6, w.hip[0] + r * 1.6); y0 = Math.min(y0, w.head[1] - r * 2.0); y1 = Math.max(y1, o.waist ? w.hip[1] + r : w.feet + 10); }
    const pad = o.pad ?? 1.35, z0 = Math.min(o.zmax ?? 2.6, W / ((x1 - x0) * pad + 1), H / ((y1 - y0) * pad + 1)), z = z0 * lerp(1, o.push ?? 1.08, sm(u));
    let cx = (x0 + x1) / 2 + (o.dx || 0) + (o.drift ?? 30) * (u - 0.5) / z, cy = (y0 + y1) / 2 + (o.dy || 0), zz = z;
    // o.clear (motion study, p05): a close framing never slices ANOTHER person's head at the frame edge (FACE-CUT). CONTINUOUS (a switch = a hard
    // cut, p05 v1 348.7 / 589.0): the frame widens to hold the head, weighted by how far the head intrudes (0 -> 0.6 r), how near it is
    // (fades out past 1.8 half-widths) and how visible the person is (0.5 s fade at from / until)
    if (o.clear && X.sc) { const tq = Math.max(0, tl - (o.lag ?? 0.15)), cl0 = (v) => Math.max(0, Math.min(1, v)), ss = (v) => { const k = cl0(v); return k * k * (3 - 2 * k); };
      for (const a of X.sc.people) { if (a.extra || ids.includes(a.id)) continue; const vis = (a.from != null ? cl0((tq - a.from) / 0.5) : 1) * (a.until != null ? cl0((a.until - tq) / 0.5) : 1); if (vis <= 0) continue;
        const w = X.where(a.id, tq), r = 31 * w.s * 1.35, hx = w.head[0], hw = W / 2 / zz; if (Math.abs(w.head[1] - cy) > H / 2 / zz + r) continue;
        const p = hx < cx ? (hx + r) - (cx - hw) : (cx + hw) - (hx - r); if (p <= 0) continue; const need = Math.abs(hx - cx) + r * 1.1; if (need <= hw) continue;
        const wt = vis * ss(p / (0.6 * r)) * ss((1.8 * hw - need) / (0.4 * hw)); if (wt <= 0) continue; zz = Math.exp(Math.log(zz) + wt * (Math.log(zz * hw / need) - Math.log(zz))); } }
    return { x: cx, y: cy, z: zz }; },
  // follow one person with a lead (runners); y from their hips, fixed zoom with a slow push
  follow: (id, o = {}) => (tl, X, u) => { const w = X.where(id, Math.max(0, tl - (o.lag ?? 0.08))); const z = (o.z || 1) * lerp(1, o.push ?? 1.05, sm(u)); return { x: w.hip[0] + (o.lead ?? 200), y: o.y ?? (w.hip[1] - (o.up ?? 40) * w.s), z }; },
  // two runners: frame both (x span) + lead
  pair: (a, b, o = {}) => (tl, X, u) => { const A = X.where(a, tl), B = X.where(b, tl), x0 = Math.min(A.hip[0], B.hip[0]) - 300 * A.s, x1 = Math.max(A.hip[0], B.hip[0]) + 300 * A.s; const z = Math.min(o.zmax ?? 1.2, W / (x1 - x0)); return { x: (x0 + x1) / 2 + (o.lead ?? 0), y: o.y ?? Math.min(A.hip[1], B.hip[1]) - 60, z }; },
};
