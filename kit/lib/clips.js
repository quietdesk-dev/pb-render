// kit/lib/clips.js (K9 2026-12-21, K9b root motion): pre-rendered 3D PEOPLE CLIPS (transparent PNG frame sequences, kit/lib/cliplib.py) laid over our 2D plates.
// Opt-in: only a spec that imports this file uses it; film.js / short.js / people.js are untouched, so every old spec renders the same.
// Read kit/lib/CLIPS-README.md. In a spec:
//   import { useClips } from '../lib/clips.js';
//   const C = await useClips(X, ['k9s_hero_stand', 'k9s_walk']);        // after S0: loads the listed clips' data (served at /cliplib/); frames decode when needed
//   const hero = C.person(ang, { id: 'hero', at: [x, y] | 'plateKey' | [x, y, ppm], h: 0, acts: [[tAbs, clipId, o], ...], blend: 0.3, k: 1, flip: false | true | 'auto',
//                               path: [[tAbs, x, y], ...] })        // path = the ground point travels (plate px); walks play by DISTANCE (feet planted)
//   X.shot(ang, t0, t1, { cam, people: [], fore: C.fore([hero], [layer(ang, 'blanket')]) });   // people first, then the plate occluders drawn OVER them
// Travel: (a) the clip's baked root (clip.json frames[].root, metres) moves the ground point on the plate floor, or (b) a spec path; with a path and a clip
// that has mps (stride speed), the frame = distance walked / mps * fps, so planted feet stay put at any path speed. A number speed = time-driven (may skate).
// The gates see clip people like rig people: heads, bodies, fz, FACE-HIDDEN, a held prop as a near-arm hand (ar), and CLIP FOOT SLIDE (log.cs).
import { pt, ppm as ppm0, contact, PW } from '../wide/v3cplates.js';
const { max, min, hypot, floor, round, abs } = Math;
const ss = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
const BASE = globalThis.CLIPLIB_BASE || '/cliplib/';
const META = {}, SLIDE_M = 0.035;   // a planted foot moving more than 3.5 cm between two clip frames = sliding
let PEND = [], SNAP = [], OFF = null; const HOOKED = new WeakSet();
const v3 = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], len: (a) => hypot(a[0], a[1], a[2]),
  nz: (a) => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };

// K14 (12-22): frames are decoded ON DEMAND, never all at startup (a dozen clips x 48 frames x ~5 MB crashed the cloud browser).
// How a render stays deterministic: filmc.html draws a picture; every clip frame (or region map) it lacked is noted in MISS and left out; the loop (CLIP_RENDER) waits for exactly those
// and draws the same picture again until nothing is missing. So the picture that is saved never depends on timing. Frames just ahead (AHEAD) are fetched early, so most pictures draw once.
// KEEP = how many decoded frames stay (oldest use dropped first). Old specs need no change.
const KEEP = globalThis.CLIP_KEEP || 44, AHEAD = 2; let TICK = 0, MISS = new Map(), LOOP = false; const REG_ON = new Set(); globalThis.CLIP_MAXLIVE = 0;
const fetchImg = async (url) => { const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error(`clip library: frame missing ${url}`)); im.src = url; }); if (im.decode) await im.decode(); return im; };
async function readRegion(url, w, h) { const im = await fetchImg(url); if (im.naturalWidth !== w || im.naturalHeight !== h) throw new Error('region map size ' + url);
  const c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h); for (let p = 0; p < o.length; p++) o[p] = d[p * 4]; return o; }
const LIVE = new Map();   // 'f:id:k' | 'r:id:k' -> { v, use, pr }
function want(kind, id, k) { const key = `${kind}:${id}:${k}`; let e = LIVE.get(key); if (e) { e.use = ++TICK; return e; }
  const m = META[id]; e = { v: null, use: ++TICK, pr: null }; LIVE.set(key, e); e.pr = (kind === 'f' ? fetchImg(`${BASE}${id}/${m.frames[k].f}`) : readRegion(`${BASE}${id}/r${String(k).padStart(4, '0')}.png`, m.w, m.h)).then((v) => { e.v = v; });
  e.pr.catch(() => {}); return e; }
function get(kind, id, k) { const m = META[id]; if (!m) throw new Error(`clips: ${id} not loaded (list it in useClips)`); const e = want(kind, id, k); if (e.v == null && !LOOP) throw new Error('clips: this page does not wait for clip frames (filmc.html: window.renderAt = CLIP_RENDER(window.renderAt))'); if (e.v == null) MISS.set(`${kind}:${id}:${k}`, e); return e.v; }
globalThis.__CLIP_WAIT = () => MISS.size > 0;   // hold.js: is this pass going to be drawn again (a frame is not here yet)?
globalThis.__CLIP_REGION = (id, k) => get('r', id, k);   // hybridbody13.js reads it here (it also runs in plain node, without this file)
export const frameOf = (id, k) => get('f', id, k);     // the decoded frame, or null = not here yet (this picture is drawn again)
export const regionOf = (id, k) => get('r', id, k);    // its region map (one byte per pixel), or null
const ahead = (id, k) => { const m = META[id]; for (let i = 1; i <= AHEAD; i++) { const q = k + i < m.n ? k + i : m.loop ? (k + i) % m.n : -1; if (q >= 0) { want('f', id, q); if (REG_ON.has(id)) want('r', id, q); } } };
export const needRegions = (id) => { if (!META[id].region) throw new Error(id + ' has no region maps'); REG_ON.add(id); };
const trim = () => { let live = [...LIVE].filter(([, e]) => e.v != null); globalThis.CLIP_MAXLIVE = max(globalThis.CLIP_MAXLIVE, live.length); if (live.length <= KEEP) return; live.sort((a, b) => a[1].use - b[1].use); for (const [key, e] of live.slice(0, live.length - KEEP)) { if (e.v instanceof HTMLImageElement) e.v.src = ''; LIVE.delete(key); } };
// filmc.html: window.renderAt = CLIP_RENDER(window.renderAt)
globalThis.CLIP_RENDER = (draw) => (LOOP = true, async (t) => { for (let n = 0; ; n++) { MISS = new Map(); PEND = []; SNAP = []; globalThis.__CLIP_FH = []; globalThis.__HOLD = []; globalThis.__HY_MOUTH = {}; const log = draw(t), miss = [...MISS.values()]; if (!miss.length) { trim(); return log; } if (n > 12) throw new Error('clips: frames still missing after 12 tries at ' + t); await Promise.all(miss.map((e) => e.pr)); } });

async function loadClip(id) {
  if (META[id]) return META[id];
  const r = await fetch(`${BASE}${id}/clip.json?v=${Date.now()}`); if (!r.ok) throw new Error(`clip library: no clip ${id} (${BASE}${id}/clip.json ${r.status})`);
  const m = await r.json(); META[id] = m; if (!m.region) return m; REG_ON.add(id);
  return m;
}

export async function useClips(X, ids) {
  for (const id of ids) await loadClip(id);
  const C = { frameOf, regionOf };
  // a plate pixel on the plane y = h metres (0 = the floor; a mattress ~0.5) -> the 3D point; floorAt -> [x, y, ppm] on the plate
  C.floor3 = (ang, x, y, h = 0) => { const r = X.rayOf(ang, x, y); if (!r) throw new Error(`clips: plate ${ang} has no meta.cam`); const [dx, dy, dz, ox, oy, oz] = r;
    if (dy >= -1e-4 && h <= oy) throw new Error(`clips: (${x}, ${y}) on ${ang} is above the horizon (no floor there)`); const s = (h - oy) / dy; return [ox + dx * s, oy + dy * s, oz + dz * s]; };
  C.floorAt = (ang, x, y, h = 0) => X.proj(ang, C.floor3(ang, x, y, h));
  const axes = (ang) => { const r = X.rayOf(ang, 810, 1440), P0 = r.slice(3), c = X.rayOf(ang, 811, 1440), f = [r[0], 0, r[2]], R = v3.nz(v3.sub(c.slice(0, 3), r.slice(0, 3)));   // screen-right + toward-camera on the floor
    return { R: v3.nz([R[0], 0, R[2]]), Tw: v3.mul(v3.nz(f), -1), P0 }; };
  const atOf = (ang, at, h) => (typeof at === 'string' ? [...pt(ang, at), ppm0(ang, at)] : at.length === 3 && at[2] > 50 ? at : C.floorAt(ang, at[0], at[1], h || 0));

  // a placed clip person. o: { id, at, h, acts: [[tAbs, clipId, {speed: n | 'match', hold, trim, loop, flip, root, prop, clipBelow}]], blend (s, cross-fade between acts),
  //   k (size x, 1 = real size from the plate depth), flip (true | 'auto' = face the way the path goes), path [[tAbs, x, y], ...], shadow, clipBelow (world y),
  //   prop: {hand: 'R'|'L', draw(g, t) in clip px around the hand, r, from, to} }
  C.person = (ang, o) => {
    const locked = !o.at && !o.path;   // PLATE-LOCKED: a clip rendered through this plate's own camera (clip.json plate = ang) is drawn 1:1 on the plate, no at / path
    if (locked) for (const q of o.acts) if (META[q[1]] && META[q[1]].plate !== ang) throw new Error(`clips: ${q[1]} is not rendered through plate ${ang}: give it an at or a path`);
    const h0 = o.h || 0, [bx, by, pp] = locked ? [0, 0, 1] : atOf(ang, o.path ? [o.path[0][1], o.path[0][2]] : o.at, h0), acts = o.acts.slice().sort((a, b) => a[0] - b[0]), blend = o.blend ?? 0.3, id = o.id || 'clip';
    for (const q of acts) if (!META[q[1]]) throw new Error(`clips: ${q[1]} not loaded (list it in useClips)`);
    const AX = locked ? null : axes(ang); let base3 = null; const B3 = () => base3 || (base3 = C.floor3(ang, bx, by, h0));
    // the path in 3D (floor plane h): position by time / by distance
    const PA = o.path ? o.path.map(([t, x, y]) => ({ t, p: C.floor3(ang, x, y, h0) })) : null; if (PA) { PA[0].d = 0; for (let i = 1; i < PA.length; i++) PA[i].d = PA[i - 1].d + v3.len(v3.sub(PA[i].p, PA[i - 1].p)); }
    const seg = (key, v) => { let i = 0; while (i + 2 < PA.length && v >= PA[i + 1][key]) i++; const a = PA[i], b = PA[i + 1] || a, u = b[key] > a[key] ? max(0, min(1, (v - a[key]) / (b[key] - a[key]))) : 0; return { i, p: v3.add(a.p, v3.mul(v3.sub(b.p, a.p), u)), d: a.d + (b.d - a.d) * u }; };
    const posT = (t) => seg('t', t), posD = (d) => seg('d', d);
    const dirX = (t) => { const { i } = posT(t), a = PA[i], b = PA[i + 1] || a, A = X.proj(ang, a.p), Bq = X.proj(ang, b.p); return Bq[0] - A[0]; };
    const isDist = (q) => { const s = (q[2] || {}).speed; return !!PA && (s === 'match' || (s == null && !!META[q[1]].mps)); };
    // the clip frame counter g of act q at time t (unwrapped), its frame index k, and the ground point [x, y, ppm] for frame g
    const gOf = (q, t) => { const m = META[q[1]], a = q[2] || {};
      if (isDist(q)) return max(0, floor((posT(t).d - posT(q[0] + (a.hold || 0)).d) / m.mps * m.fps + 1e-6));
      return max(0, floor(max(0, t - q[0] - (a.hold || 0)) * (a.speed ?? 1) * m.fps + 1e-6)); };
    const kOf = (q, g) => { const m = META[q[1]], a = q[2] || {}, [f0, f1] = a.trim || [0, m.n - 1], len = f1 - f0 + 1; return (a.loop ?? m.loop) ? f0 + (((g % len) + len) % len) : f0 + min(g, len - 1); };
    const flipOf = (q, t) => { const a = q[2] || {}, m = META[q[1]]; let f = (a.flip ? -1 : 1);
      if (o.flip === 'auto' && PA) f *= (dirX(t) >= 0 ? 1 : -1) * (m.facing === 'left' ? -1 : 1); else if (o.flip) f *= -1; return f; };
    const groundOf = (q, g, f) => { const m = META[q[1]], a = q[2] || {};
      if (PA) { if (isDist(q)) return X.proj(ang, posD(posT(q[0] + (a.hold || 0)).d + g * m.mps / m.fps).p); return X.proj(ang, posT(q[0] + (a.hold || 0) + g / (m.fps * (a.speed ?? 1))).p); }
      const fr = m.frames[kOf(q, g)]; if (!fr.root || a.root === false) return [bx, by, pp];
      const [f0, f1] = a.trim || [0, m.n - 1], len = f1 - f0 + 1, loop = a.loop ?? m.loop, R0 = m.frames[f0].root || [0, 0], R1 = m.frames[f1].root || R0, Rp = m.frames[max(f0, f1 - 1)].root || R1;
      const cyc = loop ? floor(g / len) : 0, step = [R1[0] - R0[0] + (R1[0] - Rp[0]), R1[1] - R0[1] + (R1[1] - Rp[1])], dx = fr.root[0] - R0[0] + cyc * step[0], dz = fr.root[1] - R0[1] + cyc * step[1];
      return X.proj(ang, v3.add(v3.add(B3(), v3.mul(AX.R, dx * f)), v3.mul(AX.Tw, dz))); };
    // ONE transform clip px -> world px for draw AND logs: this frame's origin (fr.org or the clip origin) lands on the ground point, flipped about it
    const info = (q, g, t) => { const m = META[q[1]], k = kOf(q, g), fr = m.frames[k];
      if (locked) { const s = PW / m.full[0], [cx, cy] = m.crop; return { m, k, fr, T: { s, f: 1, m, ox: -cx, oy: -cy, gx: 0, gy: 0, pp: m.pxPerM * s, P: (x, y) => [(x + cx) * s, (y + cy) * s] } }; }
      const f = flipOf(q, t), [gx, gy, gp] = groundOf(q, g, f), s = (o.k ?? 1) * gp / m.pxPerM, [ox, oy] = fr.org || m.origin;
      return { m, k, fr, T: { s, f, m, ox, oy, gx, gy, pp: gp, P: (x, y) => [gx + (x - ox) * s * f, gy + (y - oy) * s] } }; };
    const actsAt = (t) => { let i = 0; while (i + 1 < acts.length && t >= acts[i + 1][0]) i++; const cur = acts[i], prev = i > 0 && blend > 0 && t < cur[0] + blend ? acts[i - 1] : null;
      return prev ? [[prev, 1 - ss((t - cur[0]) / blend)], [cur, ss((t - cur[0]) / blend)]] : [[cur, 1]]; };
    const at = (q, t) => info(q, gOf(q, t), t);
    const drawOne = (g, q, t, alpha) => { const { T, fr, k } = at(q, t), im = frameOf(q[1], k), a = q[2] || {}, cb = a.clipBelow ?? o.clipBelow; ahead(q[1], k);
      g.save(); g.globalAlpha *= alpha; if (cb != null) { g.beginPath(); g.rect(-1e6, -1e6, 2e6, 1e6 + cb); g.clip(); }   // clipBelow = world y (as the rig's): nothing below it (legs under a blanket)
      g.translate(T.gx, T.gy); g.scale(T.s * T.f, T.s); g.translate(-T.ox, -T.oy);
      if (im) g.drawImage(im, 0, 0);
      const pr = a.prop || o.prop, hd = pr && fr.hands && fr.hands[pr.hand || 'R'];
      if (hd && (pr.from == null || t >= pr.from) && (pr.to == null || t < pr.to)) { g.save(); g.translate(hd[0], hd[1]); if (T.f < 0) g.scale(-1, 1); if (pr.rot) g.rotate(pr.rot); pr.draw(g, t); g.restore(); }
      g.restore(); return { T, fr, pr: hd ? hd : null }; };
    const P = {
      id, ang, at: [bx, by, pp],
      // world head / box / ground at t (the dominant act), for cameras and checks
      headAt: (t) => { const { T, fr } = at(actsAt(t).at(-1)[0], t), h = fr.head, [x, y] = T.P(h[0], h[1]); return [x, y, h[2] * T.s]; },
      boxAt: (t) => { const { T, fr } = at(actsAt(t).at(-1)[0], t), b = fr.box, a = T.P(b[0], b[1]), c = T.P(b[2], b[3]); return [min(a[0], c[0]), a[1], max(a[0], c[0]), c[1]]; },
      groundAt: (t) => { const { T } = at(actsAt(t).at(-1)[0], t); return [T.gx, T.gy, T.pp]; },
      draw: (g, tl, view, t) => {
        const L = actsAt(t), q = L.at(-1)[0], { T, fr } = at(q, t);
        // contact shadow under this frame's ground point (feet clips; o.shadow overrides)
        if (o.shadow ?? T.m.kind === 'feet') { const [x, y] = T.P(fr.base[0], fr.base[1]), w = min(fr.box[2] - fr.box[0], 0.6 * T.m.pxPerM) * T.s; contact(g, x, y, w * 0.62, w * 0.13, o.shadowA ?? 0.55); }
        let held = null;
        if (L.length === 1) held = drawOne(g, q, t, 1).pr;
        else {   // cross-fade: A at 1-u, then B at u with 'lighter' in a screen buffer = a true dissolve (never see-through in the middle)
          const cv = g.canvas, M = g.getTransform(); if (!OFF || OFF.width !== cv.width || OFF.height !== cv.height) OFF = new OffscreenCanvas(cv.width, cv.height);
          const og = OFF.getContext('2d'); og.setTransform(1, 0, 0, 1, 0, 0); og.globalCompositeOperation = 'source-over'; og.globalAlpha = 1; og.clearRect(0, 0, OFF.width, OFF.height); og.setTransform(M);
          drawOne(og, L[0][0], t, L[0][1]); og.globalCompositeOperation = 'lighter'; held = drawOne(og, L[1][0], t, L[1][1]).pr; og.globalCompositeOperation = 'source-over';
          g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(OFF, 0, 0); g.restore(); }
        // logs (screen px through the live transform = exactly what was drawn)
        const M = g.getTransform(), sk = hypot(M.a, M.b), S2 = (w) => [M.a * w[0] + M.c * w[1] + M.e, M.b * w[0] + M.d * w[1] + M.f];
        const h = fr.head, hs = S2(T.P(h[0], h[1])), r = h[2] * T.s * sk, b0 = S2(T.P(fr.box[0], fr.box[1])), b1 = S2(T.P(fr.box[2], fr.box[3]));
        const e = { id, clip: q[1], head: [hs[0], hs[1], r], box: [min(b0[0], b1[0]), min(b0[1], b1[1]), max(b0[0], b1[0]), max(b0[1], b1[1])], slide: [] };
        const pr = (q[2] || {}).prop || o.prop; if (held && pr) { const hp = S2(T.P(held[0], held[1])); e.hand = [hp[0], hp[1], (pr.r ?? 40) * T.s * sk]; }
        // CLIP FOOT SLIDE: a foot planted in this clip frame AND the one before must land on the same floor spot (world metres)
        if (L.length === 1 && fr.feet) { const gN = gOf(q, t); if (gN >= 1) { const A = info(q, gN - 1, t);
          for (const sd of Object.keys(fr.feet)) { const fb = fr.feet[sd], fa = A.fr.feet && A.fr.feet[sd]; if (!fa || !fa[2] || !fb[2]) continue;
            const wa = A.T.P(fa[0], fa[1]), wb = T.P(fb[0], fb[1]), dm = hypot(wb[0] - wa[0], wb[1] - wa[1]) / T.pp; if (dm > SLIDE_M) e.slide.push([id, sd, +dm.toFixed(3)]); } } }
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
  if (!HOOKED.has(X)) { HOOKED.add(X); X.over.unshift((g, t, log) => { const E = PEND; PEND = []; SNAP = []; const fh = globalThis.__CLIP_FH || [], ho = globalThis.__HOLD || []; globalThis.__CLIP_FH = []; globalThis.__HOLD = [];
    if (!log) return; if (E.length) { log.cp = 1; log.cl = E.map((e) => [e.id, e.clip]); } if (ho.length) log.hold = ho;   // cl / hold: for tools/hold_check.py
    for (const e of E) { const [x, y, r] = e.head, seq = (log.fz = log.fz || []).length;
      log.heads.push([x, y, r, e.id]); log.bodies.push([round(e.box[0]), round(e.box[1]), round(e.box[2]), round(e.box[3]), e.id, 0]); log.fz.push([e.id, seq, round(x), round(y), round(r), 0]);
      if (e.hand) { const [hx, hy, hr] = e.hand; (log.ar = log.ar || []).push([e.id, seq, 'F', ...[0, 0, 0, 0].flatMap(() => [round(hx), round(hy)]), +(hr * 0.5).toFixed(1), +hr.toFixed(1), 1]); }
      for (const s of e.slide) (log.cs = log.cs || []).push(s); }
    if (fh.length) log.fh.push(...fh); }); }
  C.meta = (id) => META[id];
  return C;
}
