// kit/plates/sets200.js (s200 "How You Invented the Hot Tub", HYBRID D, 2026-11-25): ONE lakeside backyard world at dusk/night, several cameras.
// Same three-kit + toon + ink pipeline as kit/lib/sets.js (helpers below are COPIES: the lib keeps them private). 1 unit = 1 m, y up.
// userData.layer 'mid' / 'fg' = cut-out layers drawn OVER the people (the rest = the back plate).
//   lake200_a  : her waist-deep in the freezing lake (people clipped at the waterline by the spec), far shore + sunset behind
//   yard200_a  : the barrel tub on a stone fire pit (fire UNDER it), YOU standing behind the tub (tub = mid hides his legs), a hose over the rim
//   yard200_b  : closer, the tub with the SIDE STOVE BOX + chimney (no fire under it); her IN the tub (front staves = mid)
//   yard200_c  : the pump on a crate (mid hides YOU's legs), pipes to the tub, the night sky (2D moon by the spec)
//   door200_a  : from inside the house: the open back door frames the porch (mid), the yard + tub glow + lake behind
// Every 2D overlay anchor is exported as a point (projected into meta.json); the spec also projects any 3D point with X.proj.
const grp = (THREE, layer, ...objs) => { const g = new THREE.Group(); objs.flat().forEach((o) => g.add(o)); if (layer) g.userData.layer = layer; return g; };
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const noiseTex = (K, base, amt = 0.05, rep = [2, 2], seed = 3) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(seed);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${amt * r()})` : `rgba(255,255,255,${amt * r()})`; g.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); } }, rep);
const woodTex = (K, base = '#9a6a42', rep = [1, 1]) => K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(9);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(60,30,10,${0.08 + 0.12 * r()})`; g.lineWidth = 1 + 3 * r(); const y = r() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 10 * (r() - 0.5), w * 0.6, y + 14 * (r() - 0.5), w, y + 8 * (r() - 0.5)); g.stroke(); } }, rep);
// barrel staves: vertical boards with grain + two dark steel hoops (wraps around the cylinder)
const staveTex = (K, base = '#B07A48') => K.canvasTex(1024, 256, (g, w, h) => { const r = rng(17), n = 28; for (let i = 0; i < n; i++) { const x = i * w / n, sh = 0.85 + 0.3 * r();
    g.fillStyle = `rgb(${Math.round(176 * sh)},${Math.round(122 * sh)},${Math.round(72 * sh)})`; g.fillRect(x, 0, w / n + 1, h);
    for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(80,40,15,${0.12 + 0.12 * r()})`; g.lineWidth = 1 + 1.5 * r(); const xx = x + 4 + r() * (w / n - 8); g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 4 * (r() - 0.5), h * 0.3, xx + 6 * (r() - 0.5), h * 0.7, xx + 3 * (r() - 0.5), h); g.stroke(); }
    g.fillStyle = 'rgba(40,20,8,0.55)'; g.fillRect(x, 0, 3, h); }
  for (const y of [0.16, 0.8]) { g.fillStyle = '#2B2F36'; g.fillRect(0, h * y - 10, w, 20); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, h * y - 10, w, 4); for (let x = 20; x < w; x += 64) { g.fillStyle = '#4A505A'; g.beginPath(); g.arc(x, h * y, 3, 0, 7); g.fill(); } } });
const stoneTex = (K, base = '#7A7F88') => K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#3A3E46'; g.fillRect(0, 0, w, h); const r = rng(23);
  for (let row = 0; row < 4; row++) for (let x = -30 + (row % 2) * 30; x < w; x += 60 + r() * 20) { const sh = 0.8 + 0.35 * r(); g.fillStyle = `rgb(${Math.round(122 * sh)},${Math.round(127 * sh)},${Math.round(136 * sh)})`; g.beginPath(); g.roundRect(x + 3, row * h / 4 + 3, 56 + r() * 16, h / 4 - 6, 12); g.fill(); } });
const skyTex = (K, o = {}) => K.canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); (o.stops || [[0, '#2A2A6A'], [0.45, '#7A4A8A'], [0.75, '#E8786A'], [1, '#FFC27A']]).forEach(([k, c]) => gr.addColorStop(k, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const r = rng(4); for (let i = 0; i < (o.stars ?? 90); i++) { g.fillStyle = `rgba(255,255,240,${(0.3 + 0.7 * r()) * (1 - (i % 3) * 0.2)})`; g.fillRect(r() * w, r() * h * 0.5, 1 + r() * 2, 1 + r() * 2); }
  if (o.sun) { const sg = g.createRadialGradient(w * o.sun, h * 0.93, 4, w * o.sun, h * 0.93, 160); sg.addColorStop(0, 'rgba(255,240,200,1)'); sg.addColorStop(0.18, 'rgba(255,200,120,0.9)'); sg.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h); }
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,${150 + i * 12},${140 + i * 8},0.35)`; const x = (i * 197) % w, y = h * (0.5 + 0.06 * (i % 3)); g.beginPath(); g.ellipse(x, y, 150, 10, 0, 0, 7); g.ellipse(x + 80, y - 6, 90, 8, 0, 0, 7); g.fill(); } });
const light = (K, kind, col, I, pos, o = {}) => { const { THREE } = K; let L;
  if (kind === 'spot') { L = new THREE.SpotLight(new THREE.Color(col), I, o.dist ?? 8, o.angle ?? 0.6, o.pen ?? 0.6, 2); L.target.position.set(...o.at); }
  else if (kind === 'point') L = new THREE.PointLight(new THREE.Color(col), I, o.dist ?? 9, 2);
  else { L = new THREE.DirectionalLight(new THREE.Color(col), I); L.target.position.set(...(o.at || [0, 0, 0])); }
  L.position.set(...pos); if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0006; L.shadow.normalBias = 0.02; }
  const g = new THREE.Group(); g.add(L); if (L.target) g.add(L.target); return g; };
const emis = (K, col, I = 1.4, o = {}) => K.mat(col, { emissive: new K.THREE.Color(col), emissiveIntensity: I, ...o });
const blob = (K, sx, sy, sz, col, x, y, z, ry = 0) => { const m = K.sphere(1, K.mat(col), x, y, z); m.scale.set(sx, sy, sz); m.rotation.y = ry; return m; };
const sh = (m) => { m.castShadow = m.receiveShadow = true; return m; };

// ================= the tub (wood-fired barrel hot tub): r 0.78 m, staves 0.95 m tall on a 0.3 m stone base =================
export const TUB = { x: 0, z: -1.6, r: 0.78, base: 0.3, h: 0.95, water: 1.05 };   // rim at base + h = 1.25 m; full water at 1.05 m
const RIM = TUB.base + TUB.h;
const faceOf = (cam) => Math.atan2(cam[0] - TUB.x, cam[2] - TUB.z);   // cylinder theta: x = r sin(theta), z = r cos(theta)
// o.fire: 'under' (a fire-pit opening in the base facing o.fireFace, logs + embers; flames are 2D) | 'box' (base closed; the side stove box)
// o.split: the staves + rim facing the camera (o.face) -> front (mid), the far half -> back; else the whole tub -> back
function tub(K, o = {}) { const { THREE, mat } = K, { x, z, r } = TUB, staveM = mat('#ffffff', { map: staveTex(K), side: THREE.DoubleSide }), out = { back: [], front: [] }, face = o.face || 0, F = o.split ? out.front : out.back;
  const half = (th0) => { const m = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.97, TUB.h, 48, 1, true, th0, Math.PI), staveM)); m.position.set(x, TUB.base + TUB.h / 2, z); return m; };
  out.back.push(half(face + Math.PI / 2)); F.push(half(face - Math.PI / 2));
  // the rim cap: RingGeometry angle a -> world theta = a + PI/2 (after rotation.x = -PI/2), so the camera half is a in [face - PI, face]
  const ring = (a0) => { const m = sh(new THREE.Mesh(new THREE.RingGeometry(r - 0.05, r + 0.012, 48, 1, a0, Math.PI), mat('#C99A64', { side: THREE.DoubleSide }))); m.rotation.x = -Math.PI / 2; m.position.set(x, RIM + 0.003, z); return m; };
  out.back.push(ring(face)); F.push(ring(face - Math.PI));
  out.back.push(sh(K.cyl(r * 0.96, r * 0.96, 0.04, mat('#8A5A34'), x, TUB.base + 0.02, z, 40)));
  if (o.water) { const w = new THREE.Mesh(new THREE.CircleGeometry(r * 0.965, 48), mat('#3FA8B8', { emissive: new THREE.Color('#1A5A70'), emissiveIntensity: 0.3 })); w.rotation.x = -Math.PI / 2; w.position.set(x, TUB.water, z); w.receiveShadow = true; out.back.push(w); }
  const baseM = mat('#ffffff', { map: stoneTex(K) });
  if (o.fire === 'under') { const ff = o.fireFace ?? face, b = sh(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.08, TUB.base, 40, 1, true, ff + 0.55, 2 * Math.PI - 1.1), baseM)); b.position.set(x, TUB.base / 2, z); F.push(b);
    out.back.push(sh(K.cyl(r * 0.98, r * 0.98, 0.02, mat('#2A1A12'), x, 0.012, z, 30)));
    for (let i = 0; i < 3; i++) { const l = sh(K.cyl(0.05, 0.06, 0.62, mat('#ffffff', { map: woodTex(K, '#6A4228') }), x + Math.sin(ff) * 0.42, 0.07, z + Math.cos(ff) * 0.42)); l.rotation.z = Math.PI / 2; l.rotation.y = ff + Math.PI / 2 + (i - 1) * 0.5; out.back.push(l); }
    for (let i = 0; i < 9; i++) out.back.push(blob(K, 0.06, 0.03, 0.05, i % 2 ? '#FF6A1A' : '#E8401A', x + Math.sin(ff) * 0.5 + Math.cos(ff) * (i - 4) * 0.06, 0.04, z + Math.cos(ff) * 0.5 - Math.sin(ff) * (i - 4) * 0.06));
  } else { const b = sh(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.08, TUB.base, 40, 1, false), baseM)); b.position.set(x, TUB.base / 2, z); F.push(b); }
  return out; }
// the side stove box (steel, a glowing door window) + chimney + the two pipes into the tub wall, at world +x of the tub
function stove(K) { const { box, cyl, mat } = K, B = [], sx = TUB.x + TUB.r + 0.42, sz = TUB.z + 0.05, steel = mat('#3A3F48'), dark = mat('#22262E');
  B.push(sh(box(0.62, 0.7, 0.56, steel, sx, TUB.base + 0.35, sz)), sh(box(0.66, 0.05, 0.6, dark, sx, TUB.base + 0.72, sz)), sh(box(0.5, 0.3, 0.5, mat('#5A5E66'), sx, 0.15, sz)));
  B.push(sh(box(0.34, 0.26, 0.02, emis(K, '#FF8A2A', 1.6), sx, TUB.base + 0.34, sz + 0.29)), sh(box(0.4, 0.04, 0.03, dark, sx, TUB.base + 0.49, sz + 0.3)), sh(box(0.4, 0.04, 0.03, dark, sx, TUB.base + 0.19, sz + 0.3)));
  B.push(sh(cyl(0.075, 0.075, 2.2, dark, sx + 0.12, TUB.base + 0.72 + 1.1, sz - 0.1, 16)), sh(cyl(0.16, 0.08, 0.1, dark, sx + 0.12, TUB.base + 2.95, sz - 0.1, 16)));
  for (const y of [TUB.base + 0.18, TUB.base + 0.58]) B.push(sh(cyl(0.05, 0.05, 0.36, mat('#8A9098'), TUB.x + TUB.r + 0.02, y, sz, 12)).rotateZ(Math.PI / 2));
  return B; }
// the pump (a green motor) on a crate (the crate = mid: it hides YOU's legs), pipes down to the tub's left wall
const PUMP = [TUB.x - TUB.r - 0.95, 1.07, TUB.z + 0.35];
function pumpRig(K) { const { THREE, box, cyl, mat } = K, B = [], M = [], [px, , pz] = PUMP, crateM = mat('#ffffff', { map: woodTex(K, '#8A6038') });
  M.push(sh(box(0.66, 0.88, 0.5, crateM, px, 0.44, pz))); for (const y of [0.15, 0.44, 0.73]) M.push(sh(box(0.68, 0.05, 0.52, mat('#6A4628'), px, y, pz)));
  M.push(sh(box(0.5, 0.06, 0.36, mat('#2B2F38'), px, 0.91, pz)), sh(cyl(0.13, 0.13, 0.34, mat('#3FAF6A'), px - 0.06, 1.07, pz, 24)).rotateZ(Math.PI / 2), sh(cyl(0.145, 0.145, 0.04, mat('#2E8A50'), px + 0.12, 1.07, pz, 24)).rotateZ(Math.PI / 2));
  M.push(sh(cyl(0.11, 0.11, 0.12, mat('#9AA0A8'), px + 0.2, 1.02, pz, 24)), sh(box(0.06, 0.12, 0.06, mat('#22262E'), px - 0.22, 1.0, pz)));
  const pipeM = mat('#8A9098'), tube = (pts, rr = 0.045) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); return sh(new THREE.Mesh(new THREE.TubeGeometry(c, 40, rr, 10, false), pipeM)); };
  B.push(tube([[px + 0.22, 1.0, pz], [px + 0.5, 0.9, pz - 0.05], [TUB.x - TUB.r - 0.25, 0.5, TUB.z + 0.25], [TUB.x - TUB.r + 0.02, 0.55, TUB.z + 0.2]]));
  B.push(tube([[px + 0.1, 0.92, pz - 0.2], [px + 0.4, 0.4, pz - 0.35], [TUB.x - TUB.r - 0.2, 0.9, TUB.z - 0.25], [TUB.x - TUB.r + 0.02, 1.0, TUB.z - 0.2]]));
  return { B, M }; }
// a garden hose from the ground up the tub's left wall and over the rim (its mouth = point `hose`, pouring inward)
const HOSE = [TUB.x - 0.5, RIM - 0.1, TUB.z + 0.25];
function hose(K) { const { THREE, cyl, mat } = K, [hx, hy, hz] = HOSE, c = new THREE.CatmullRomCurve3([[-2.4, 0.04, -0.2], [-1.5, 0.04, -0.5], [-0.86, 0.2, -1.2], [-0.84, 1.05, -1.32], [-0.74, RIM + 0.1, -1.38], [hx - 0.08, RIM + 0.06, hz - 0.08], [hx, hy, hz]].map((p) => new THREE.Vector3(...p)));
  return [sh(new THREE.Mesh(new THREE.TubeGeometry(c, 80, 0.022, 10, false), mat('#2FA84A'))), sh(cyl(0.03, 0.026, 0.07, mat('#C9A24A'), hx, hy, hz, 10))]; }

// ================= the world (one lakeside backyard) =================
function world(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [], night = o.sky === 'night', r = rng(31);
  { const f = ground(30, 14, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, night ? '#2E4A3A' : '#4E7A48', 0.1, [10, 5], 8) }); f.position.set(0, 0, 2.6); B.push(f); }
  { const beach = ground(30, 1.4, '#ffffff'); beach.material = mat('#ffffff', { map: noiseTex(K, night ? '#5A5040' : '#B89A6A', 0.12, [10, 1], 5) }); beach.position.set(0, 0.004, -4.2); B.push(beach); }
  { const lake = ground(80, 50, '#ffffff'); lake.material = mat('#ffffff', { color: new THREE.Color(night ? '#1E3E66' : '#3E7AAE'), map: noiseTex(K, '#ffffff', 0.08, [30, 20], 12), emissive: new THREE.Color(night ? '#0A1A3A' : '#5A4A7A'), emissiveIntensity: 0.35 });
    lake.position.set(0, -0.02, -29.9); lake.receiveShadow = true; B.push(lake);
    for (let i = 0; i < 30; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.8 + r() * 2.4, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(night ? '#7A9AD8' : '#FFC8A0'), transparent: true, opacity: 0.55, fog: false })); q.rotation.x = -Math.PI / 2; q.position.set((r() - 0.5) * 30, 0.0, -5.6 - r() * 30); B.push(q); } }
  for (let i = 0; i < 7; i++) B.push(blob(K, 9 + r() * 6, 2.4 + r() * 2.6, 3, night ? '#1A2440' : '#4A3A6A', -36 + i * 12, 0, -52 - r() * 6));
  for (let i = 0; i < 46; i++) { const x = -34 + r() * 68, z = -40 - r() * 8, s = 1.4 + r() * 1.4; B.push(K.cone(0.9 * s, 3.6 * s, mat(night ? '#101A2A' : '#2A2A4A', { flat: true }), x, 1.8 * s - 0.2, z, 7)); }
  for (const [x, z, s] of [[-5.2, -2.6, 1.4], [-6.4, -0.4, 1.7], [5.8, -2.9, 1.5], [7.2, 0.6, 1.9], [-4.6, 2.6, 1.2], [-3.6, -4.6, 1.1], [4.2, -4.9, 1.0], [3.2, -3.2, 1.25]]) B.push(K.cone(0.9 * s, 3.6 * s, mat(night ? '#1E3A34' : '#2E5A44', { flat: true }), x, 1.8 * s, z, 7), cyl(0.09 * s, 0.12 * s, 0.6 * s, mat('#4A3426'), x, 0.3 * s, z, 6));
  { const sky = new THREE.Mesh(new THREE.PlaneGeometry(160, 60), new THREE.MeshBasicMaterial({ map: skyTex(K, night ? { stops: [[0, '#05081C'], [0.55, '#141C44'], [1, '#2E2A5E']], stars: 260 } : { sun: 0.62, stars: 40 }), fog: false })); sky.position.set(0, 22, -60); B.push(sky); }
  { const dk = mat('#ffffff', { map: woodTex(K, '#8A6A4A', [2, 1]) }); B.push(sh(box(1.1, 0.08, 4.2, dk, -3.4, 0.12, -6.4))); for (const [x, z] of [[-3.85, -4.6], [-2.95, -4.6], [-3.85, -8.2], [-2.95, -8.2]]) B.push(sh(cyl(0.06, 0.06, 0.9, mat('#5A4030'), x, -0.2, z, 8))); }
  { const p1 = [-2.6, -3.4], p2 = [2.8, -3.6]; for (const p of [p1, p2]) B.push(sh(cyl(0.05, 0.05, 2.6, mat('#5A4030'), p[0], 1.3, p[1], 8)));
    for (let i = 0; i <= 18; i++) { const u = i / 18, x = p1[0] + (p2[0] - p1[0]) * u, z = p1[1] + (p2[1] - p1[1]) * u, y = 2.5 - 0.45 * 4 * u * (1 - u); B.push(K.sphere(0.035, emis(K, ['#FFD27A', '#FFB060', '#FFE9A8'][i % 3], 3.0), x, y, z)); } }
  const T = tub(K, { split: o.split, water: o.water, fire: o.fire, face: o.face || 0, fireFace: o.fireFace });
  B.push(...T.back); const mid = [...T.front];
  if (o.fire === 'box') B.push(...stove(K));
  if (o.pump) { const P = pumpRig(K); B.push(...P.B); mid.push(...P.M); }
  if (o.hose) B.push(...hose(K));
  const Ls = night ? [light(K, 'dir', '#7A90FF', 1.1, [-4, 7, -9], { at: [0, 0, -1.5], shadow: true }), light(K, 'point', '#FF9A40', 3.0, [TUB.x + 1.25, 0.8, TUB.z + 0.5], { dist: 5 })]
    : [light(K, 'dir', '#FFB878', 2.3, [-5, 4.5, -10], { at: [0, 0, -1.5], shadow: true }), light(K, 'dir', '#8AA0E8', 0.7, [4, 6, 6], { at: [0, 0, -1.5] }),
       light(K, 'point', '#FF9A40', o.fireLight ?? 2.4, o.fire === 'box' ? [TUB.x + 1.25, 0.7, TUB.z + 0.5] : [TUB.x + Math.sin(o.fireFace ?? 0) * 1.0, 0.3, TUB.z + Math.cos(o.fireFace ?? 0) * 1.0], { dist: 4 })];
  return { B: [...B, ...Ls], mid };
}
const stage = (o = {}) => o.night ? { mood: 'night', fov: 46, fog: [9, 60], fogColor: '#141a36', sky: ['#05081c', '#141c44', '#2e2a5e'], ambient: 0.95, ambientSky: '#7a8ad8', keyColor: '#8aa0ff', keyIntensity: 0.6, keyPos: [-4, 7, -9], shadowSize: 6, bloom: 0.8, bloomThreshold: 0.72, dof: 0.012, sat: 1.25, con: 1.08, shadowTint: '#1a2a6a', highTint: '#ffb070' }
  : { mood: 'dusk', fov: 46, fog: [10, 70], fogColor: '#6A4A7A', sky: ['#2A2A6A', '#7A4A8A', '#FFC27A'], ambient: 1.25, ambientSky: '#C8A8E8', keyColor: '#FFB878', keyIntensity: 2.0, keyPos: [-5, 4.5, -10], shadowSize: 6, bloom: 0.6, bloomThreshold: 0.8, dof: 0.012, sat: 1.22, con: 1.06, shadowTint: '#3A2A6A', highTint: '#FFD0A0' };
const A = (K, W, st, cam, extra) => ({ stage: st, layers: ['mid'], add: [...W.B, ...(W.mid.length ? [grp(K.THREE, 'mid', W.mid)] : [])], cam, exposure: 1.0, quads: {}, ...extra });
// 1. her waist-deep in the lake at dusk (the spec clips her at `water`); the far shore + sunset behind
const LAKE = [0.6, -7.2];
const lakeA = (K) => { const W = world(K, {}); return A(K, W, { ...stage(), fog: [14, 80] }, { pos: [LAKE[0] + 0.2, 0.92, LAKE[1] + 2.4], look: [LAKE[0] - 0.05, 0.5, LAKE[1] - 1.0], fov: 50 },
  { focus: 2.4, points: { head: [LAKE[0], 0.58, LAKE[1]], water: [LAKE[0], 0, LAKE[1]], waterL: [LAKE[0] - 1.1, 0, LAKE[1] + 0.5], waterR: [LAKE[0] + 1.1, 0, LAKE[1] + 0.5], waterNear: [LAKE[0], 0, LAKE[1] + 1.3] }, notes: 'her waist-deep in the lake at dusk (clip at water)' }); };
// 2. YOU beside the tub's left side (a woodpile = mid hides his legs), the hose over the rim, the fire pit opening toward the camera-left
const YA_CAM = { pos: [-0.3, 1.75, 1.0], look: [-0.7, 0.95, -1.4], fov: 50 }, YA_FIRE = -0.5;
const yardA = (K) => { const W = world(K, { fire: 'under', hose: 1, fireFace: YA_FIRE, fireLight: 0.25 }); const { box, mat } = K, pile = [];
  for (let row = 0; row < 6; row++) for (let i = 0; i < 4; i++) { const l = sh(K.cyl(0.062, 0.062, 0.42, mat('#ffffff', { map: woodTex(K, (i + row) % 2 ? '#7A5236' : '#8A6040') }), -1.25 + i * 0.13 + (row % 2) * 0.06, 0.066 + row * 0.122, -0.95)); l.rotation.x = Math.PI / 2; pile.push(l); }
  pile.push(sh(box(0.04, 0.8, 0.04, mat('#5A4030'), -1.36, 0.4, -0.95)), sh(box(0.04, 0.8, 0.04, mat('#5A4030'), -0.77, 0.4, -0.95)));
  W.mid.push(...pile);
  return A(K, W, stage(), YA_CAM, { focus: 2.4, points: { you: [-1.05, 1.64, -1.25], hose: HOSE, rimC: [TUB.x, RIM, TUB.z], water: [TUB.x, TUB.water, TUB.z], fire: [TUB.x + Math.sin(YA_FIRE) * 0.86, 0.14, TUB.z + Math.cos(YA_FIRE) * 0.86], pileTop: [-1.0, 0.98, -0.72] }, notes: 'YOU beside the tub (woodpile mid hides his legs), hose over the rim, fire pit opening at `fire`' }); };
// 3. close on the tub's back rim (she sits there in line 3, feet in the water); fire under (out of frame), split tub, 3D water
const YS_CAM = { pos: [0.75, 1.62, 0.25], look: [-0.15, 1.12, -2.2], fov: 50 };
const yardS = (K) => { const fa = faceOf(YS_CAM.pos), W = world(K, { fire: 'under', split: 1, water: 1, face: fa, fireFace: fa }), bx = TUB.x - Math.sin(fa) * (TUB.r - 0.03), bz = TUB.z - Math.cos(fa) * (TUB.r - 0.03);
  return A(K, W, stage(), YS_CAM, { focus: 2.5, points: { seat: [bx, RIM, bz], knee: [bx + Math.sin(fa) * 0.38, TUB.water, bz + Math.cos(fa) * 0.38], rimC: [TUB.x, RIM, TUB.z], water: [TUB.x, TUB.water, TUB.z] }, notes: 'the back rim seat (hip on `seat`), her feet in the water (clip at `knee`)' }); };
// 4. her IN the tub (front staves = mid), leaning on the back wall; the stove box off to the right (its warm light)
const YB_CAM = { pos: [0.45, 1.78, 0.5], look: [0.0, 1.12, -1.95], fov: 50 };
const yardB = (K) => { const fa = faceOf(YB_CAM.pos), W = world(K, { fire: 'box', split: 1, water: 1, face: fa }), hx = TUB.x - Math.sin(fa) * 0.3, hz = TUB.z - Math.cos(fa) * 0.3;
  return A(K, W, stage(), YB_CAM, { focus: 2.5, points: { head: [hx, TUB.water + 0.3, hz], water: [hx, TUB.water, hz], back: [hx - Math.sin(fa) * 0.18, TUB.water - 0.1, hz - Math.cos(fa) * 0.18], rimC: [TUB.x, RIM, TUB.z] }, notes: 'her in the tub (clip at water), leaning on the back wall; the jet is at `back`' }); };
// 5. night: YOU behind the pump crate (mid hides his legs), the pipes to the tub, the moon (2D)
const YC_CAM = { pos: [PUMP[0] + 0.55, 1.55, PUMP[2] + 1.95], look: [PUMP[0] + 0.15, 1.25, PUMP[2] - 1.0], fov: 50 };
const yardC = (K) => { const W = world(K, { sky: 'night', fire: 'box', pump: 1, split: 1, water: 1, face: faceOf(YC_CAM.pos) });
  W.mid.push(sh(K.cyl(0.06, 0.07, 0.16, K.mat('#2B2F38'), PUMP[0] - 0.26, 0.96, PUMP[2] + 0.12, 12)), K.sphere(0.055, emis(K, '#FFD28A', 1.6), PUMP[0] - 0.26, 1.07, PUMP[2] + 0.12)); W.B.push(light(K, 'point', '#FFC070', 1.1, [PUMP[0] - 0.3, 1.6, PUMP[2] - 0.1], { dist: 3.5, shadow: true }), light(K, 'dir', '#9AB0FF', 0.6, [2, 6, 6], { at: [PUMP[0], 0.5, PUMP[2]] }));
  return A(K, W, { ...stage({ night: 1 }), ambient: 1.15 }, YC_CAM, { focus: 2.3, exposure: 1.15, points: { you: [PUMP[0] - 0.05, 1.62, PUMP[2] - 0.55], pump: PUMP, fan: [PUMP[0] + 0.14, PUMP[1], PUMP[2]], pipeIn: [TUB.x - TUB.r + 0.02, 0.55, TUB.z + 0.2] }, notes: 'night: YOU behind the pump crate, pipes to the tub' }); };
// 6. inside the house: the Dutch back door (bottom half closed = mid, hides her legs; top half open) frames her on the porch; night yard behind
const DZ = 3.6;
const doorA = (K) => { const { box, mat } = K, W = world(K, { sky: 'night', fire: 'box', split: 1, water: 1, face: faceOf([0, 1.5, DZ]) }), D = [], wallIn = mat('#ffffff', { map: noiseTex(K, '#6A5A6A', 0.05, [2, 2]) }), trim = mat('#E8E0D0'), leaf = mat('#ffffff', { map: woodTex(K, '#9A5A3A', [1, 2]) });
  D.push(sh(box(1.6, 3, 0.18, wallIn, -1.32, 1.5, DZ)), sh(box(1.6, 3, 0.18, wallIn, 1.32, 1.5, DZ)), sh(box(1.04, 0.8, 0.18, wallIn, 0, 2.62, DZ)));
  D.push(sh(box(0.09, 2.24, 0.22, trim, -0.52, 1.12, DZ + 0.02)), sh(box(0.09, 2.24, 0.22, trim, 0.52, 1.12, DZ + 0.02)), sh(box(1.13, 0.09, 0.22, trim, 0, 2.26, DZ + 0.02)));
  D.push(sh(box(0.94, 1.04, 0.05, leaf, 0, 0.56, DZ + 0.02)), sh(box(1.0, 0.06, 0.12, trim, 0, 1.1, DZ + 0.03)), sh(box(0.7, 0.04, 0.02, mat('#7A3E28'), 0, 0.82, DZ + 0.055)), sh(box(0.7, 0.04, 0.02, mat('#7A3E28'), 0, 0.32, DZ + 0.055)));
  const up = sh(box(0.94, 1.08, 0.05, leaf, -0.5, 1.66, DZ + 0.49)); up.rotation.y = -1.45; D.push(up);
  W.B.push(sh(box(3, 0.1, 3, mat('#ffffff', { map: woodTex(K, '#7A5A3A', [3, 3]) }), 0, 0.05, DZ + 1.5)), sh(box(2.6, 0.12, 2.2, mat('#ffffff', { map: woodTex(K, '#9A7A5A', [3, 1]) }), 0, 0.06, DZ - 1.1)),
    sh(K.cyl(0.07, 0.09, 0.2, mat('#2B2F38'), 0.78, 2.05, DZ - 0.15, 12)), K.sphere(0.07, emis(K, '#FFE0A0', 1.4), 0.78, 1.93, DZ - 0.15),
    light(K, 'point', '#FFD08A', 2.4, [0.7, 1.95, DZ - 0.45], { dist: 4, shadow: true }), light(K, 'point', '#FFB870', 1.4, [0, 2.2, DZ + 1.4], { dist: 3 }));
  W.B.push(...W.mid); W.mid.length = 0; W.mid.push(...D);
  return A(K, W, { ...stage({ night: 1 }), fog: [7, 50] }, { pos: [0.06, 1.52, DZ + 3.0], look: [0, 1.36, DZ - 2.0], fov: 46 },
    { focus: 3.3, exposure: 1.05, points: { head: [0, 1.55, DZ - 0.35], chest: [0, 1.25, DZ - 0.35], doorTop: [0, 1.13, DZ], porchLamp: [0.78, 1.93, DZ - 0.15], tub: [TUB.x, 1.4, TUB.z], sky: [-2.5, 6, -30] }, notes: 'from inside: the Dutch door (bottom half closed) frames her on the porch at night' }); };
// ===== v2 (2026-11-26, creator: "zoomed in too much, you can't see anything"): WIDE + MEDIUM-WIDE cameras of the same world =====
const woodpile = (K) => { const { box, mat } = K, pile = []; for (let row = 0; row < 6; row++) for (let i = 0; i < 4; i++) { const l = sh(K.cyl(0.062, 0.062, 0.42, mat('#ffffff', { map: woodTex(K, (i + row) % 2 ? '#7A5236' : '#8A6040') }), -1.25 + i * 0.13 + (row % 2) * 0.06, 0.066 + row * 0.122, -0.95)); l.rotation.x = Math.PI / 2; pile.push(l); }
  pile.push(sh(box(0.04, 0.8, 0.04, mat('#5A4030'), -1.36, 0.4, -0.95)), sh(box(0.04, 0.8, 0.04, mat('#5A4030'), -0.77, 0.4, -0.95))); return pile; };
// 7. WIDE lake at sunset: her waist-deep (small-medium), the dock, the far shore, string lights over the top (establishing, frame 0)
const LW_CAM = { pos: [1.3, 1.35, -2.3], look: [0.45, 0.62, -7.6], fov: 50 };
const lakeW = (K) => { const W = world(K, {}); return A(K, W, { ...stage(), fog: [16, 90] }, LW_CAM, { focus: 5.0, points: { head: [LAKE[0], 0.58, LAKE[1]], water: [LAKE[0], 0, LAKE[1]] }, notes: 'WIDE: the lake at sunset, her waist-deep (clip at water), dock left' }); };
// 8. WIDE yard at dusk: YOU beside the tub (woodpile = mid hides his legs), the hose over the rim, the fire pit open toward the camera, the lake + sunset behind
const YW_CAM = { pos: [0.85, 2.05, 3.7], look: [-0.3, 0.85, -1.6], fov: 50 };
const yardW = (K) => { const ff = faceOf(YW_CAM.pos), W = world(K, { fire: 'under', hose: 1, fireFace: ff, fireLight: 1.2 }); W.mid.push(...woodpile(K));
  return A(K, W, stage(), YW_CAM, { focus: 5.3, points: { you: [-1.05, 1.64, -1.25], hose: HOSE, rimC: [TUB.x, RIM, TUB.z], water: [TUB.x, TUB.water, TUB.z], fire: [TUB.x + Math.sin(ff) * 0.86, 0.14, TUB.z + Math.cos(ff) * 0.86], baseC: [TUB.x, TUB.base, TUB.z] }, notes: 'WIDE yard: YOU (legs behind the woodpile), the whole tub, hose, fire pit toward the camera' }); };
// 9. WIDE x-ray yard (evening): the tub WITH the side stove box, YOU beside it (woodpile), the whole tub + stove + chimney in frame (the spec draws the x-ray)
const YX_CAM = { pos: [1.05, 2.0, 3.4], look: [0.2, 0.9, -1.55], fov: 50 };
const yardX = (K) => { const W = world(K, { fire: 'box', water: 1 }); W.mid.push(...woodpile(K));
  return A(K, W, stage(), YX_CAM, { focus: 5.0, points: { you: [-1.05, 1.64, -1.25], rimC: [TUB.x, RIM, TUB.z], water: [TUB.x, TUB.water, TUB.z], baseC: [TUB.x, TUB.base, TUB.z], stove: [TUB.x + TUB.r + 0.42, TUB.base + 0.34, TUB.z + 0.34] }, notes: 'WIDE x-ray yard: tub + side stove box + chimney, YOU beside (legs behind the woodpile)' }); };
// 10. MEDIUM-WIDE: her IN the tub (front staves = mid), most of the tub + the stove box on the right in frame (x-ray shots: hot at one end, the jets)
const YM_CAM = { pos: [0.75, 2.1, 1.75], look: [0.25, 0.95, -1.65], fov: 50 };
const yardM = (K) => { const fa = faceOf(YM_CAM.pos), W = world(K, { fire: 'box', split: 1, water: 1, face: fa }), hx = TUB.x - Math.sin(fa) * 0.3, hz = TUB.z - Math.cos(fa) * 0.3;
  return A(K, W, stage(), YM_CAM, { focus: 3.4, points: { head: [hx, TUB.water + 0.3, hz], water: [hx, TUB.water, hz], back: [hx - Math.sin(fa) * 0.18, TUB.water - 0.1, hz - Math.cos(fa) * 0.18], rimC: [TUB.x, RIM, TUB.z], baseC: [TUB.x, TUB.base, TUB.z], stove: [TUB.x + TUB.r + 0.42, TUB.base + 0.34, TUB.z + 0.34] }, notes: 'MEDIUM-WIDE: her in the tub (clip at water), stove box right' }); };
export const angles = { lake200_a: lakeA, yard200_a: yardA, yard200_s: yardS, yard200_b: yardB, yard200_c: yardC, door200_a: doorA, lake200_w: lakeW, yard200_w: yardW, yard200_x: yardX, yard200_m: yardM };
