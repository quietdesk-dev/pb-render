// kit/plates/k16lib.js (12-23, room maker): shared pieces for the K16 room sets (setsK16a/b/c.js). Same toon + ink + three-kit pipeline as every other plate.
// RIG SCALE like living / street / spa: the room is written in REAL metres and wrapped in a group scaled S = 0.5. Cameras + points below are ALSO written in real metres
// (mk() scales them), meta.json holds the FINAL metres. Clip people: k about 0.62 (= about 1.85 m in room metres). All box/cyl y = the BOTTOM of the thing.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const S = 0.5;
export const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
// ---------- textures ----------
export const noiseTex = (K, base, amt = 0.05, rep = [2, 2], seed = 3) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(seed);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${amt * r()})` : `rgba(255,255,255,${amt * r()})`; g.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); } }, rep);
export const checkTex = (K, a, b, n = 8, rep = [4, 4]) => K.canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * w / n, j * h / n, w / n, h / n); } }, rep);
export const tileTex = (K, base, line, n = 8, rep = [3, 3], lw = 4) => K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(5);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(255,255,255,${0.08 * r()})`; g.fillRect(i * w / n, j * h / n, w / n, h / n); } g.strokeStyle = line; g.lineWidth = lw; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); } }, rep);
// long boards; vert = the boards run along v (away from the camera on a floor)
export const boardTex = (K, base, seam, n = 8, rep = [2, 2], vert = true) => K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(13); if (!vert) { g.translate(w, 0); g.rotate(Math.PI / 2); }
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,230,180' : '90,30,10'},${0.05 + 0.1 * r()})`; g.fillRect(i * w / n, 0, w / n, h); }
  for (let i = 0; i < 80; i++) { g.strokeStyle = `rgba(90,40,10,${0.05 + 0.09 * r()})`; g.lineWidth = 1 + 2 * r(); const a = r() * w; g.beginPath(); g.moveTo(a, 0); g.bezierCurveTo(a + 8 * (r() - 0.5), h * 0.3, a + 10 * (r() - 0.5), h * 0.7, a, h); g.stroke(); }
  g.strokeStyle = seam; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); const y = r() * h; g.beginPath(); g.moveTo(i * w / n, y); g.lineTo((i + 1) * w / n, y); g.stroke(); } }, rep);
export const signTex = (K, lines, bg, fg, w = 1024, h = 256, px = 120, edge = null) => K.canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (edge) { g.strokeStyle = edge; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18); }
  g.fillStyle = fg; g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; [].concat(lines).forEach((t, i, L) => g.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * px * 1.1 + 4)); });
export const skyTex = (K, o = {}) => K.canvasTex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); (o.sky || ['#3A9AF5', '#9CD8FA', '#E8F6FA']).forEach((c, i, a) => gr.addColorStop(i / (a.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 5; i++) { const x = (i * 137 + 60) % w, y = 60 + (i * 67) % 190; g.beginPath(); g.ellipse(x, y, 62, 18, 0, 0, 7); g.ellipse(x + 30, y - 14, 36, 20, 0, 0, 7); g.ellipse(x - 22, y - 9, 28, 15, 0, 0, 7); g.fill(); }
  if (o.trees !== 0) { const r = rng(11); for (let i = 0; i < 16; i++) { g.fillStyle = ['#2E9A4A', '#3FB24A', '#1F7E40'][i % 3]; g.beginPath(); g.arc(r() * w, h - 26 - r() * 30, 34 + r() * 30, 0, 7); g.fill(); } g.fillStyle = '#5CC24A'; g.fillRect(0, h - 34, w, 34); } });
// ---------- the builder ----------
export function kit(K, layers = []) {
  const { THREE } = K, root = new THREE.Group(); root.scale.setScalar(S); let cur = root; const MC = new Map();
  const m = (c, o) => { if (typeof c !== 'string') return c; const k = c + JSON.stringify(o || 0); let q = MC.get(k); if (!q) MC.set(k, q = K.mat(c, o)); return q; };
  const add = (o, noShadow) => { if (noShadow) o.castShadow = false; cur.add(o); return o; };
  const H = { K, THREE, root, m, add,
    tex: (t, o = {}) => K.mat('#ffffff', { map: t, ...o }),
    glow: (c, I = 1.4, o = {}) => m(c, { emissive: c, emissiveIntensity: I, ...o }),
    flat: (t, k = 1) => new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k) }),   // unlit picture (windows, screens)
    noise: (c, rep = [3, 2], amt = 0.05, seed = 7) => K.mat('#ffffff', { map: noiseTex(K, c, amt, rep, seed) }),
    box: (w, h, d, c, x = 0, y = 0, z = 0, ry = 0) => { const q = K.box(w, h, d, m(c), x, y + h / 2, z); q.rotation.y = ry; return add(q); },
    rb: (w, h, d, r, c, x = 0, y = 0, z = 0, ry = 0) => { const q = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m(c)); q.position.set(x, y + h / 2, z); q.rotation.y = ry; q.castShadow = q.receiveShadow = true; return add(q); },
    cyl: (rt, rb, h, c, x = 0, y = 0, z = 0, seg = 20) => add(K.cyl(rt, rb, h, m(c), x, y + h / 2, z, seg)),
    disc: (r, d, c, x, y, z, side = 'z', seg = 36) => { const q = K.cyl(r, r, d, m(c), x, y, z, seg); if (side === 'z') q.rotation.x = Math.PI / 2; else q.rotation.z = Math.PI / 2; return add(q); },   // a round thing ON a wall (centre)
    ball: (r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = K.sphere(r, m(c), x, y, z); q.scale.set(sx, sy, sz); return add(q); },
    cone: (r, h, c, x, y, z, seg = 12) => add(K.cone(r, h, m(c), x, y + h / 2, z, seg)),
    pl: (w, h, mt, x, y, z, ry = 0) => { const q = K.plane(w, h, m(mt), x, y, z); q.rotation.y = ry; return add(q); },   // centre
    bar: (a, b, r, c, seg = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), q = K.cyl(r, r, A.distanceTo(B), m(c), 0, 0, 0, seg); q.position.copy(A).add(B).multiplyScalar(0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return add(q); },
    ring: (r, t, c, x, y, z, rx = 0, ry = 0, arc = Math.PI * 2) => { const q = new THREE.Mesh(new THREE.TorusGeometry(r, t, 10, 40, arc), m(c)); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.castShadow = true; return add(q); },
    at: (x, y, z, ry, fn, sc = 1) => { const g = new THREE.Group(), p = cur; g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(sc); p.add(g); cur = g; fn(g); cur = p; return g; },
    layer: (name, fn) => { const g = new THREE.Group(), p = cur; if (layers.includes(name)) g.userData.layer = name; p.add(g); cur = g; fn(); cur = p; return g; },
  };
  // ---------- room shell: floor (a texture), back wall z = zb, side walls x = +-w/2, ceiling h (no shadow from any of it, so the key light reaches in) ----------
  H.shell = (o) => { const { w = 7, zb = -5, zf = 5, h = 3.2 } = o, d = zf - zb, zc = (zf + zb) / 2, wl = o.wall ? H.noise(o.wall, [3, 2], o.amt) : null, sd = o.side ? H.noise(o.side, [4, 2], o.amt, 9) : wl, lw = o.low ? (typeof o.low === 'string' ? H.noise(o.low, [4, 1], 0.05, 8) : o.low) : null, lh = o.lowH ?? 1.0, tr = o.trim || '#FFF4DC';
    const f = K.ground(w, d, '#ffffff'); f.material = H.tex(o.floor); f.position.z = zc; add(f);
    const ns = (q) => { q.castShadow = false; return q; };
    if (o.back !== 0) ns(H.box(w, h, 0.12, wl, 0, 0, zb - 0.06)); for (const s of [-1, 1]) if (!(o.open || '').includes(s < 0 ? 'l' : 'r')) ns(H.box(0.12, h, d, sd, s * (w / 2 + 0.06), 0, zc));
    if (o.ceil !== 0) ns(H.box(w + 0.2, 0.1, d, m(o.ceil || '#F4E8D0'), 0, h, zc));
    if (lw) { ns(H.box(w, lh, 0.04, lw, 0, 0, zb + 0.02)); ns(H.box(w, 0.09, 0.08, tr, 0, lh, zb + 0.04)); for (const s of [-1, 1]) if (!(o.open || '').includes(s < 0 ? 'l' : 'r')) { ns(H.box(0.04, lh, d, lw, s * (w / 2 - 0.02), 0, zc)); ns(H.box(0.08, 0.09, d, tr, s * (w / 2 - 0.04), lh, zc)); } }
    ns(H.box(w, 0.14, 0.08, o.base || tr, 0, 0, zb + 0.05)); for (const s of [-1, 1]) if (!(o.open || '').includes(s < 0 ? 'l' : 'r')) ns(H.box(0.08, 0.14, d, o.base || tr, s * (w / 2 - 0.05), 0, zc)); };
  H.win = (x, y, z, w, h, o = {}) => H.at(x, y, z, o.ry || 0, () => { H.pl(w, h, H.flat(o.tex || skyTex(K, o), o.k ?? 1), 0, 0, 0.01); const f = o.frame || '#FFF6E4'; H.box(w + 0.16, 0.09, 0.12, f, 0, h / 2, 0.04); H.box(w + 0.24, 0.09, 0.22, f, 0, -h / 2 - 0.09, 0.08); for (const s of [-1, 1]) H.box(0.09, h + 0.1, 0.12, f, s * (w / 2 + 0.04), -h / 2 - 0.05, 0.04);
    for (let i = 1; i < (o.cols ?? 2); i++) H.box(0.06, h, 0.07, f, -w / 2 + i * w / (o.cols ?? 2), -h / 2, 0.03); if (o.bar) H.box(w, 0.06, 0.07, f, 0, 0, 0.03); });
  H.sign = (txt, w, h, bg, fg, x, y, z, o = {}) => { const cw = 1024, ch = Math.round(1024 * h / w), L = [].concat(txt), px = o.px || Math.min(ch * 0.62 / L.length, cw * 1.12 / Math.max(...L.map((t) => t.length))), t = signTex(K, L, bg, fg, cw, ch, px, o.edge); H.at(x, y, z, o.ry || 0, () => { H.box(w + 0.06, h + 0.06, o.d ?? 0.05, o.frame || '#1C1620', 0, -h / 2 - 0.03, -(o.d ?? 0.05) / 2); H.pl(w, h, o.glow ? H.tex(t, { emissive: new THREE.Color('#ffffff'), emissiveMap: t, emissiveIntensity: o.glow }) : H.tex(t), 0, 0, 0.012); }); };
  H.clock = (x, y, z, r = 0.2, ry = 0) => H.at(x, y, z, ry, () => { H.disc(r * 1.14, 0.05, '#22262E', 0, 0, 0.02); H.disc(r, 0.06, '#FBF8EE', 0, 0, 0.03); });
  H.panel = (w, d, x, y, z, I = 2.2, c = '#FFF6E0') => { H.box(w + 0.1, 0.05, d + 0.1, '#E8DCC4', x, y - 0.05, z).castShadow = false; H.box(w, 0.03, d, H.glow(c, I), x, y - 0.075, z).castShadow = false; };   // a ceiling light
  H.pendant = (x, y, z, c, top = 3.2, r = 0.22) => { H.cyl(0.012, 0.012, top - y - 0.2, '#2A2430', x, y + 0.2, z, 6); const q = H.cyl(0.06, r, 0.22, c, x, y, z, 24); q.castShadow = false; H.ball(0.09, H.glow('#FFE2A0', 2.6), x, y + 0.02, z).castShadow = false; };
  H.plant = (x, z, s = 1, pot = '#E8503A', y = 0) => H.at(x, y, z, 0, () => { H.cyl(0.2, 0.15, 0.36, pot, 0, 0, 0); H.cyl(0.22, 0.22, 0.05, pot, 0, 0.33, 0); H.ball(0.3, '#2E9A4A', 0, 0.72, 0); H.ball(0.22, '#3FB85A', -0.17, 0.95, 0.05); H.ball(0.2, '#228A40', 0.18, 0.9, -0.03); }, s);
  H.door = (x, z, c, o = {}) => H.at(x, 0, z, o.ry || 0, () => { const w = o.w || 0.95, h = o.h || 2.15; H.box(w + 0.18, h + 0.1, 0.1, o.frame || '#FFF4DC', 0, 0, 0.02); H.box(w, h, 0.08, c, 0, 0, 0.05); if (o.glass) { H.box(w * 0.5, h * 0.32, 0.02, '#1E2A3A', 0, h * 0.55, 0.09); H.box(w * 0.44, h * 0.29, 0.02, H.glow(o.glass, 0.7), 0, h * 0.565, 0.1); } else for (const y of [0.12, 0.54]) H.box(w * 0.7, h * 0.36, 0.02, o.panel || c, 0, h * y, 0.095);
    if (o.bar) H.box(w * 0.8, 0.07, 0.07, '#D8DEE8', 0, 0.98, 0.12); else H.ball(0.045, '#F2C230', w * 0.38, 1.0, 0.13); });
  H.light = (kind, col, I, pos, o = {}) => { let L; const p = pos.map((v) => v * S), a = (o.at || [0, 0, 0]).map((v) => v * S);
    if (kind === 'spot') { L = new THREE.SpotLight(new THREE.Color(col), I, o.dist ?? 9, o.angle ?? 0.7, o.pen ?? 0.7, 2); L.target.position.set(...a); } else if (kind === 'point') L = new THREE.PointLight(new THREE.Color(col), I, o.dist ?? 6, 2); else { L = new THREE.DirectionalLight(new THREE.Color(col), I); L.target.position.set(...a); }
    L.position.set(...p); if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0006; L.shadow.normalBias = 0.02; } const g = new THREE.Group(); g.add(L); if (L.target) g.add(L.target); H.lights.push(g); };
  H.lights = []; return H; }
export const stageIn = (o = {}) => ({ mood: 'interiorWarm', fov: 40, fog: [9, 24], fogColor: '#4a3a7a', ambient: 1.15, ambientSky: '#f0e4ff', keyColor: '#fff0d8', keyIntensity: 1.35, keyPos: [2.4, 8, 6], shadowSize: 6, bloom: 0.25, bloomThreshold: 0.9, dof: 0.008, sat: 1.3, con: 1.06, shadowTint: '#2a2a7a', highTint: '#ffe0b8', ...o });
export const stageOut = (o = {}) => ({ mood: 'golden', fov: 46, fog: [40, 160], fogColor: '#9AD0F8', sky: ['#1A6AE8', '#5AB4F8', '#D8F0FC'], ambient: 1.1, ambientSky: '#d8e8ff', keyColor: '#fff0d0', keyIntensity: 1.7, keyPos: [4, 9, 6], shadowSize: 8, bloom: 0.2, bloomThreshold: 0.92, dof: 0.007, sat: 1.35, con: 1.06, shadowTint: '#2a3a8a', highTint: '#ffe0a8', ...o });
// one angle: build(H, o) fills the room; cam + pts + quads in REAL metres
export const mk = (build, def) => (K) => { const H = kit(K, def.layers || []); build(H, def.o || {}); const sc = (a) => a.map((v) => v * S), P = {}, Q = {}; for (const [k, p] of Object.entries(def.pts || {})) P[k] = sc(p); for (const [k, q] of Object.entries(def.quads || {})) Q[k] = q.map(sc);
  const pos = sc(def.pos), look = sc(def.look), foc = def.focus ? sc(def.focus) : look; return { stage: def.stage || stageIn(), layers: def.layers || [], add: [H.root, ...H.lights], cam: { pos, look, fov: def.fov }, focus: Math.hypot(pos[0] - foc[0], pos[1] - foc[1], pos[2] - foc[2]), exposure: def.exposure ?? 0.92, points: P, quads: Q, notes: def.notes || '' }; };
// a standing place (feet / chest / head) and a seat (hip / head) as named points
export const stand = (n, x, z, y = 0) => ({ [n + 'Feet']: [x, y, z], [n + 'Chest']: [x, y + 1.15, z], [n + 'Head']: [x, y + 1.62, z] });
export const seat = (n, x, y, z) => ({ [n + 'Hip']: [x, y, z], [n + 'Head']: [x, y + 0.9, z] });
