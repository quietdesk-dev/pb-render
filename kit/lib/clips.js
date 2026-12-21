// kit/lib/clips.js (K9 2026-12-21): pre-rendered 3D PEOPLE CLIPS (transparent PNG frame sequences, kit/lib/cliplib.py) laid over our 2D plates.
// Opt-in: only a spec that imports this file uses it; film.js / short.js / people.js are untouched, so every old spec renders the same.
// Read kit/lib/CLIPS-README.md. In a spec:
//   import { useClips } from '../lib/clips.js';
//   const C = await useClips(X, ['k9s_hero_stand', 'k9s_hero_turn']);        // after S0: loads index + every frame of the listed clips (served at /cliplib/)
//   const hero = C.person(ang, { id: 'hero', at: [x, y] | 'plateKey' | [x, y, ppm], h: 0, acts: [[tAbs, clipId, o], ...], blend: 0.3, k: 1, flip: false })
//   (acts o / person o: clipBelow = world y, nothing of the clip drawn below it)
//   X.shot(ang, t0, t1, { cam, people: [], fore: C.fore([hero], [layer(ang, 'blanket')]) });   // people first, then the plate occluders drawn OVER them
// The gates see clip people like rig people: heads [x, y, r, id], bodies [box, id, 0], fz (face zone), FACE-HIDDEN, and a held prop as a near-arm hand (ar).
import { PL, pt, ppm as ppm0, contact } from '../wide/v3cplates.js';
const { max, min, hypot, floor, round, abs } = Math;
const ss = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
const BASE = globalThis.CLIPLIB_BASE || '/cliplib/';
const META = {}, IMG = {};
let PEND = [], SNAP = [], OFF = null, HOOKED = new WeakSet();

async function loadClip(id) {
  if (META[id]) return META[id];
  const r = await fetch(`${BASE}${id}/clip.json?v=${Date.now()}`); if (!r.ok) throw new Error(`clip library: no clip ${id} (${BASE}${id}/clip.json ${r.status})`);
  const m = await r.json(); META[id] = m;
  IMG[id] = await Promise.all(m.frames.map((fr) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error(`clip library: frame missing ${id}/${fr.f}`)); im.src = `${BASE}${id}/${fr.f}`; })));
  for (const im of IMG[id]) if (im.decode) await im.decode();
  return m;
}

// the frame of act q at absolute time t: o.hold = s frozen on the first frame, o.speed, o.trim [f0, f1], o.loop (else the last frame holds)
function frameOf(q, t) {
  const m = META[q[1]], o = q[2] || {}, [f0, f1] = o.trim || [0, m.n - 1], len = f1 - f0 + 1, u = max(0, (t - q[0] - (o.hold || 0)) * (o.speed ?? 1));
  let k = floor(u * m.fps + 1e-6); k = (o.loop ?? m.loop) ? ((k % len) + len) % len : min(k, len - 1); return f0 + k;
}

export async function useClips(X, ids) {
  for (const id of ids) await loadClip(id);
  const C = {};
  // a ground point on a plate -> [x, y, ppm]: the camera ray through (x, y) meets the plane y = h metres (0 = the floor; a mattress ~0.5)
  C.floorAt = (ang, x, y, h = 0) => { const r = X.rayOf(ang, x, y); if (!r) throw new Error(`clips: plate ${ang} has no meta.cam`); const [dx, dy, dz, ox, oy, oz] = r;
    if (dy >= -1e-4 && h <= oy) throw new Error(`clips: (${x}, ${y}) on ${ang} is above the horizon (no floor there)`); const s = (h - oy) / dy; return X.proj(ang, [ox + dx * s, oy + dy * s, oz + dz * s]); };
  const atOf = (ang, at, h) => (typeof at === 'string' ? [...pt(ang, at), ppm0(ang, at)] : at.length === 3 && at[2] > 50 ? at : C.floorAt(ang, at[0], at[1], h || 0));

  // a placed clip person. o: { id, at, h, acts: [[tAbs, clipId, {speed, hold, trim, loop, flip, prop, clipBelow}]], blend (s, cross-fade between acts),
  //   k (size x, 1 = real size from the plate depth), flip, shadow (default: feet clips), prop: {hand: 'R'|'L', draw(g) in clip px around the hand, from, to} }
  C.person = (ang, o) => {
    const [bx, by, pp] = atOf(ang, o.at, o.h), acts = o.acts.slice().sort((a, b) => a[0] - b[0]), blend = o.blend ?? 0.3, id = o.id || 'clip';
    for (const q of acts) if (!META[q[1]]) throw new Error(`clips: ${q[1]} not loaded (list it in useClips)`);
    const S = (q) => (o.k ?? 1) * pp / META[q[1]].pxPerM, F = (q) => ((o.flip ? -1 : 1) * ((q[2] || {}).flip ? -1 : 1));
    // ONE transform clip px -> world px for draw AND logs: the clip origin lands on the placement point, flipped about it
    const tf = (q) => { const m = META[q[1]], s = S(q), f = F(q), [ox, oy] = m.origin; return { s, f, m, ox, oy, P: (x, y) => [bx + (x - ox) * s * f, by + (y - oy) * s] }; };
    const actsAt = (t) => { let i = 0; while (i + 1 < acts.length && t >= acts[i + 1][0]) i++; const cur = acts[i], prev = i > 0 && blend > 0 && t < cur[0] + blend ? acts[i - 1] : null;
      return prev ? [[prev, 1 - ss((t - cur[0]) / blend)], [cur, ss((t - cur[0]) / blend)]] : [[cur, 1]]; };
    const drawOne = (g, q, t, alpha) => { const T = tf(q), k = frameOf(q, t), fr = T.m.frames[k], im = IMG[q[1]][k], a = q[2] || {}, cb = a.clipBelow ?? o.clipBelow;
      g.save(); g.globalAlpha *= alpha; if (cb != null) { g.beginPath(); g.rect(-1e6, -1e6, 2e6, 1e6 + cb); g.clip(); }   // clipBelow = world y (as the rig's): nothing below it (legs under a blanket)
      g.translate(bx, by); g.scale(T.s * T.f, T.s); g.translate(-T.ox, -T.oy);
      g.drawImage(im, 0, 0);
      const pr = a.prop || o.prop, hd = pr && fr.hands && fr.hands[pr.hand || 'R'];
      if (hd && (pr.from == null || t >= pr.from) && (pr.to == null || t < pr.to)) { g.save(); g.translate(hd[0], hd[1]); if (T.f < 0) g.scale(-1, 1); if (pr.rot) g.rotate(pr.rot); pr.draw(g, t); g.restore(); }
      g.restore(); return { T, fr, pr: hd ? hd : null }; };
    const P = {
      id, ang, at: [bx, by, pp],
      // world head / box at t (the dominant act), for cameras and checks
      headAt: (t) => { const q = actsAt(t).at(-1)[0], T = tf(q), h = T.m.frames[frameOf(q, t)].head, [x, y] = T.P(h[0], h[1]); return [x, y, h[2] * T.s]; },
      boxAt: (t) => { const q = actsAt(t).at(-1)[0], T = tf(q), b = T.m.frames[frameOf(q, t)].box, a = T.P(b[0], b[1]), c = T.P(b[2], b[3]); return [min(a[0], c[0]), a[1], max(a[0], c[0]), c[1]]; },
      draw: (g, tl, view, t) => {
        const L = actsAt(t), q = L.at(-1)[0], T = tf(q), fr = T.m.frames[frameOf(q, t)];
        // contact shadow under this frame's ground point (feet clips; o.shadow overrides)
        if (o.shadow ?? T.m.kind === 'feet') { const [x, y] = T.P(fr.base[0], fr.base[1]), w = (fr.box[2] - fr.box[0]) * T.s; contact(g, x, y, w * 0.62, w * 0.13, o.shadowA ?? 0.55); }
        let held = null;
        if (L.length === 1) held = drawOne(g, q, t, 1).pr;
        else {   // cross-fade: A at 1-u, then B at u with 'lighter' in a screen buffer = a true dissolve (never see-through in the middle)
          const cv = g.canvas, M = g.getTransform(); if (!OFF || OFF.width !== cv.width || OFF.height !== cv.height) OFF = new OffscreenCanvas(cv.width, cv.height);
          const og = OFF.getContext('2d'); og.setTransform(1, 0, 0, 1, 0, 0); og.globalCompositeOperation = 'source-over'; og.globalAlpha = 1; og.clearRect(0, 0, OFF.width, OFF.height); og.setTransform(M);
          drawOne(og, L[0][0], t, L[0][1]); og.globalCompositeOperation = 'lighter'; held = drawOne(og, L[1][0], t, L[1][1]).pr; og.globalCompositeOperation = 'source-over';
          g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(OFF, 0, 0); g.restore(); }
        // logs (screen px through the live transform = exactly what was drawn)
        const M = g.getTransform(), sk = hypot(M.a, M.b), S2 = (w) => [M.a * w[0] + M.c * w[1] + M.e, M.b * w[0] + M.d * w[1] + M.f];
        const h = fr.head, hw = T.P(h[0], h[1]), hs = S2(hw), r = h[2] * T.s * sk, b0 = S2(T.P(fr.box[0], fr.box[1])), b1 = S2(T.P(fr.box[2], fr.box[3]));
        const e = { id, head: [hs[0], hs[1], r], box: [min(b0[0], b1[0]), min(b0[1], b1[1]), max(b0[0], b1[0]), max(b0[1], b1[1])] };
        const pr = (q[2] || {}).prop || o.prop; if (held && pr) { const hp = S2(T.P(held[0], held[1])); e.hand = [hp[0], hp[1], (pr.r ?? 40) * T.s * sk]; }
        PEND.push(e);
        // FACE-HIDDEN: snapshot the face now; C.fore's last item compares after the occluders
        const w = max(4, round(r * 1.2)), hh = max(4, round(r * 0.9)), x = round(hs[0] - w / 2), y = round(hs[1] - hh * 0.45), cv = g.canvas;
        if (x >= 0 && y >= 0 && x + w <= cv.width && y + hh <= cv.height) SNAP.push([id, x, y, w, hh, g.getImageData(x, y, w, hh).data]);
      } };
    P.p = (t = acts[0][0]) => { const [hx, hy, r] = P.headAt(t); return { hx, hy, r, x: bx, y: by, who: id }; };   // a rig-like p for X.headZ / camera helpers
    return P;
  };
  // the fore list: clip people (in order: back to front), then the occluders (plate layers / any fore fn) drawn OVER them, then the face-hidden compare
  C.fore = (people, over = []) => [...people.map((p) => p.draw), ...over, (g) => { const fh = []; for (const [id, x, y, w, h, d0] of SNAP) { const d1 = g.getImageData(x, y, w, h).data; let ch = 0;
      for (let i = 0; i < d0.length; i += 4) if (abs(d0[i] - d1[i]) + abs(d0[i + 1] - d1[i + 1]) + abs(d0[i + 2] - d1[i + 2]) > 60) ch++; if (ch / (d0.length / 4) > 0.55) fh.push(id); } SNAP = []; globalThis.__CLIP_FH = (globalThis.__CLIP_FH || []).concat(fh); }];
  // the gate logger (post pass, once per X): drains what the clip people drew this frame into the engine log
  if (!HOOKED.has(X)) { HOOKED.add(X); X.over.unshift((g, t, log) => { const E = PEND; PEND = []; SNAP = []; const fh = globalThis.__CLIP_FH || []; globalThis.__CLIP_FH = [];
    if (!log) return; for (const e of E) { const [x, y, r] = e.head, seq = (log.fz = log.fz || []).length;
      log.heads.push([x, y, r, e.id]); log.bodies.push([round(e.box[0]), round(e.box[1]), round(e.box[2]), round(e.box[3]), e.id, 0]); log.fz.push([e.id, seq, round(x), round(y), round(r), 0]);
      if (e.hand) { const [hx, hy, hr] = e.hand; (log.ar = log.ar || []).push([e.id, seq, 'F', ...[0, 0, 0, 0].flatMap(() => [round(hx), round(hy)]), +(hr * 0.5).toFixed(1), +hr.toFixed(1), 1]); } }
    if (fh.length) log.fh.push(...fh); }); }
  C.meta = (id) => META[id];
  return C;
}
