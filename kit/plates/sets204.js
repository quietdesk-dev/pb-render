// kit/plates/sets204.js (B1, 2026-12-17, s204 "sauna contest"): two NEW library sets in their own module (the shared kit/lib/sets.js stays untouched).
//   SAUNA (sauna_a / sauna_w / sauna_s): a cedar contest sauna, tiered benches, a rock stove, a bucket + ladle, a thermometer dial + a red contest timer (hands/digits drawn by the spec).
//   SPA   (spa_a / spa_b / spa_c): the lobby outside it: the sauna cabin front (glass door, SAUNA CONTEST banner, a big thermometer dial), a sign-up COUNTER (layer 'counter'),
//         a row of lockers on the facing wall, a bench by the door.
// Render: gh workflow run plates.yml -R quietdesk-dev/pb-render -f sets=sets204 -f only=sauna_a,... (kit/plates/<name>.js is loaded by plates.mjs when sets != lib).
// RIG SCALE like the bathroom / living room: real metres inside a group scaled S = 0.5, so the 0.95 m big-head rig reads as an adult. Points + cameras in FINAL metres.
// Seated people: X.place(ang, '<k>Hip', who, act, {seated: 1, dangle: 1}, 0.25, f, {by: 'hip'}) + a SEATS mark. Standing at the counter: by the head (<k>Head), clipBelow the counter top.
const S = 0.5;
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const light = (K, kind, col, I, pos, o = {}) => { const { THREE } = K; let L;
  if (kind === 'spot') { L = new THREE.SpotLight(new THREE.Color(col), I, o.dist ?? 8, o.angle ?? 0.6, o.pen ?? 0.6, 2); L.target.position.set(...o.at); }
  else if (kind === 'point') L = new THREE.PointLight(new THREE.Color(col), I, o.dist ?? 9, 2);
  else { L = new THREE.DirectionalLight(new THREE.Color(col), I); L.target.position.set(...(o.at || [0, 0, 0])); }
  L.position.set(...pos); if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0006; L.shadow.normalBias = 0.02; }
  const g = new THREE.Group(); g.add(L); if (L.target) g.add(L.target); return g; };
const emis = (K, col, I = 1.4, o = {}) => K.mat(col, { emissive: new K.THREE.Color(col), emissiveIntensity: I, ...o });
const hypot3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// vertical cedar planks (saturated orange; dark seams + grain + knots)
const plankTex = (K, base, seam, n = 8, rep = [3, 1], vert = true) => K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(13);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,220,170' : '120,40,10'},${0.06 + 0.08 * r()})`; vert ? g.fillRect(i * w / n, 0, w / n, h) : g.fillRect(0, i * h / n, w, h / n); }
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(110,40,10,${0.06 + 0.1 * r()})`; g.lineWidth = 1 + 2 * r(); const a = r() * (vert ? w : h); g.beginPath(); if (vert) { g.moveTo(a, 0); g.bezierCurveTo(a + 8 * (r() - 0.5), h * 0.3, a + 10 * (r() - 0.5), h * 0.7, a + 6 * (r() - 0.5), h); } else { g.moveTo(0, a); g.bezierCurveTo(w * 0.3, a + 8 * (r() - 0.5), w * 0.7, a + 10 * (r() - 0.5), w, a + 6 * (r() - 0.5)); } g.stroke(); }
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(110,40,12,0.45)'; g.beginPath(); g.ellipse(r() * w, r() * h, vert ? 6 : 10, vert ? 10 : 6, 0, 0, 7); g.fill(); }
  g.strokeStyle = seam; g.lineWidth = 5; for (let i = 0; i <= n; i++) { g.beginPath(); if (vert) { g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); } else { g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); } g.stroke(); } }, rep);
const tileTex = (K, base, line, n = 8, rep = [3, 3]) => K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(5);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(255,255,255,${0.07 * r()})`; g.fillRect(i * w / n, j * h / n, w / n, h / n); } g.strokeStyle = line; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); } }, rep);
const checkTex = (K, a, b, n = 8, rep = [4, 4]) => K.canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * w / n, j * h / n, w / n, h / n); } }, rep);
const signTex = (K, lines, bg, fg, w = 1024, h = 256, px = 120, edge = null) => K.canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (edge) { g.strokeStyle = edge; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18); }
  g.fillStyle = fg; g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((t, i) => g.fillText(t, w / 2, h / 2 + (i - (lines.length - 1) / 2) * px * 1.05 + 4)); });
const dialTex = (K, face = '#FFF8EC') => K.canvasTex(256, 256, (g, w, h) => { const c = w / 2; g.fillStyle = face; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  g.strokeStyle = '#1A1418'; for (let i = 0; i < 24; i++) { const a = Math.PI * 0.75 + i / 23 * Math.PI * 1.5, r0 = i % 4 ? 0.8 : 0.7; g.lineWidth = i % 4 ? 3 : 6; g.beginPath(); g.moveTo(c + Math.cos(a) * c * r0, c + Math.sin(a) * c * r0); g.lineTo(c + Math.cos(a) * c * 0.92, c + Math.sin(a) * c * 0.92); g.stroke(); }
  g.strokeStyle = '#E8302A'; g.lineWidth = 14; g.beginPath(); g.arc(c, c, c * 0.86, Math.PI * 0.75 + Math.PI * 1.5 * 0.72, Math.PI * 2.25); g.stroke(); });

// ================= SAUNA =================
const SAC = { wall: '#E8873A', seam: '#8A3A14', bench: '#D8682A', skirt: '#A84A1C', floor: '#7A3418', towelA: '#16B0A8', towelB: '#E8407A', towelC: '#F2C230', bucket: '#D0602A', band: '#B8782E' };
function sauna(K, o = {}) { const { THREE, box, cyl, mat } = K, C = SAC, B = [];
  const wallM = (rep) => mat('#ffffff', { map: plankTex(K, C.wall, C.seam, 8, rep) }), benchM = mat('#ffffff', { map: plankTex(K, C.bench, '#7A3210', 6, [2, 1], false) }), skirtM = mat('#ffffff', { map: plankTex(K, C.skirt, '#5A2208', 10, [3, 1]) });
  // shell: floor slats, back wall, side walls, ceiling (no front wall: the cameras stand there)
  B.push(box(4.4, 0.04, 4.6, mat('#ffffff', { map: plankTex(K, C.floor, '#3A1608', 12, [2, 2], false) }), 0, -0.02, -0.4));
  B.push(box(4.4, 2.6, 0.08, wallM([3, 1]), 0, 1.3, -2.64), box(0.08, 2.6, 4.6, wallM([3, 1]), -2.04, 1.3, -0.4), box(0.08, 2.6, 4.6, wallM([3, 1]), 2.04, 1.3, -0.4), box(4.4, 0.08, 4.6, wallM([3, 1]), 0, 2.6, -0.4));
  // tiered benches: upper (top 1.0, against the back wall) + lower step (top 0.5)
  B.push(box(4.0, 0.08, 0.66, benchM, 0, 0.96, -2.28), box(4.0, 0.5, 0.05, skirtM, 0, 0.7, -1.95), box(4.0, 0.08, 0.56, benchM, 0, 0.46, -1.68), box(4.0, 0.46, 0.05, skirtM, 0, 0.23, -1.4));
  for (const y of [1.32, 1.52, 1.72]) B.push(box(4.0, 0.12, 0.05, benchM, 0, y, -2.58));   // backrest slats
  // towels on the benches (colour against the orange wood)
  B.push(box(0.5, 0.04, 0.62, mat(C.towelA), -1.55, 1.02, -2.28), box(0.5, 0.42, 0.04, mat(C.towelA), -1.55, 0.79, -1.94), box(0.46, 0.04, 0.62, mat(C.towelB), 1.6, 1.02, -2.28), box(0.46, 0.42, 0.04, mat(C.towelB), 1.6, 0.79, -1.94));
  B.push(box(0.42, 0.09, 0.3, mat(C.towelC), -1.62, 0.55, -1.7), box(0.42, 0.09, 0.3, mat(C.towelA), -1.62, 0.64, -1.7), box(0.42, 0.09, 0.3, mat(C.towelB), -1.62, 0.73, -1.7));
  // the stove (front right): a black box, a steel cage of rocks on top glowing orange between them, a wooden guard rail
  { const blk = mat('#24202A', { roughness: 0.6, metalness: 0.3 }), x = 1.35, z = -0.9; B.push(box(0.66, 0.78, 0.6, blk, x, 0.39, z), box(0.5, 0.18, 0.04, emis(K, '#FF6A1A', 2.2), x, 0.3, z + 0.31));
    for (const [dx, dz] of [[-0.33, -0.3], [0.33, -0.3], [-0.33, 0.3], [0.33, 0.3]]) B.push(box(0.03, 0.34, 0.03, mat('#9AA0AA', { metalness: 0.6 }), x + dx, 0.95, z + dz));
    const r = rng(7); for (let i = 0; i < 30; i++) { const hot = i % 5 === 0; B.push(K.sphere(0.07 + 0.04 * r(), hot ? emis(K, '#FF5A1A', 1.8) : mat(['#4A4652', '#5A5662', '#3E3A46'][i % 3], { roughness: 0.9 }), x + (r() - 0.5) * 0.56, 0.84 + r() * 0.2, z + (r() - 0.5) * 0.5)); }
    for (const dz of [-0.45, 0.45]) B.push(box(0.9, 0.06, 0.06, benchM, x, 0.85, z + dz)); for (const dx of [-0.42, 0.42]) for (const dz of [-0.45, 0.45]) B.push(box(0.06, 0.88, 0.06, benchM, x + dx, 0.44, z + dz)); }
  // wooden bucket + ladle on the lower bench
  { const x = 0.82, z = -1.66, y = 0.5; B.push(cyl(0.17, 0.14, 0.3, mat(C.bucket), x, y + 0.15, z, 20), cyl(0.15, 0.15, 0.02, mat('#7FD0F0', { roughness: 0.2 }), x, y + 0.27, z, 20));
    for (const yy of [0.06, 0.22]) B.push(cyl(0.175, 0.17, 0.03, mat(C.band, { metalness: 0.5, roughness: 0.35 }), x, y + yy, z, 20));
    const h = cyl(0.015, 0.015, 0.6, benchM, x + 0.12, y + 0.42, z + 0.05, 8); h.rotation.z = -0.7; B.push(h, cyl(0.06, 0.05, 0.06, mat(C.band, { metalness: 0.5 }), x - 0.02, y + 0.24, z + 0.05, 12)); }
  // the thermometer dial (high left) + the red contest timer (high right): hands / digits drawn by the spec at points thermo / timer
  B.push(cyl(0.24, 0.24, 0.05, mat('#2A2026'), -0.62, 2.24, -2.6, 40).rotateX(Math.PI / 2), K.plane(0.42, 0.42, mat('#ffffff', { map: dialTex(K), transparent: true }), -0.62, 2.24, -2.57));
  B.push(box(0.74, 0.3, 0.06, mat('#1A1418'), 0.62, 2.24, -2.6), box(0.66, 0.22, 0.02, emis(K, '#3A0808', 0.6), 0.62, 2.24, -2.565));
  // the door (left wall) with a cool blue window + a warm corner lamp (back right)
  B.push(box(0.04, 2.0, 0.84, mat('#B8582A'), -1.99, 1.0, -0.7), box(0.03, 0.7, 0.36, emis(K, '#7ACFF0', 0.9), -1.965, 1.45, -0.7), box(0.06, 0.06, 0.2, mat('#2A2A30', { metalness: 0.6 }), -1.95, 1.0, -0.4));
  B.push(K.sphere(0.12, emis(K, '#FFD08A', 2.6), 1.86, 1.85, -2.45), box(0.34, 0.2, 0.2, mat('#8A3A14'), 1.86, 1.98, -2.45));
  const G = new THREE.Group(); B.forEach((m) => G.add(m)); G.scale.setScalar(S);
  const Ls = [light(K, 'point', '#FFC890', 1.6, [0, 1.15, 0.2], { dist: 5 }), light(K, 'point', '#FF8A3A', 0.9, [0.55, 0.32, -0.2], { dist: 1.6 }), light(K, 'point', '#FFE0B0', 0.9, [0.9, 0.95, -1.2], { dist: 2.0 }),
    light(K, 'spot', '#FFE6C8', 1.5, [0.2, 1.4, 1.8], { at: [0, 0.6, -1.0], angle: 0.8, pen: 0.7, dist: 6, shadow: true }), light(K, 'dir', '#C8D8FF', 0.35, [-1, 3, 2], { at: [0, 0.4, -0.6] })];
  return [G, ...Ls]; }
const saStage = () => ({ mood: 'interiorWarm', fov: 40, fog: [8, 20], fogColor: '#6a2a1a', ambient: 1.05, ambientSky: '#ffd8b8', keyColor: '#ffd8a8', keyIntensity: 1.3, keyPos: [1.2, 4.0, 3.0], shadowSize: 4, bloom: 0.35, bloomThreshold: 0.86, dof: 0.008, sat: 1.3, con: 1.06, shadowTint: '#5a1a3a', highTint: '#ffe0b8' });
// points (FINAL metres): upper bench seats (hip) at y 0.505: hero hip (0), left 'lHip' (-0.5), right 'rHip' (+0.47); lower step seat 'loHip' (left end)
const SA_PTS = { heroHip: [0, 0.505, -1.1], heroHead: [0, 0.94, -1.1], lHip: [-0.5, 0.505, -1.1], lHead: [-0.5, 0.94, -1.1], rHip: [0.47, 0.505, -1.1], rHead: [0.47, 0.94, -1.1],
  loHip: [-0.62, 0.255, -0.82], loHead: [-0.62, 0.69, -0.82], rocks: [0.675, 0.47, -0.45], stove: [0.675, 0.2, -0.3], bucket: [0.41, 0.39, -0.83], ladle: [0.4, 0.38, -0.8],
  thermo: [-0.31, 1.12, -1.285], thermoR: [-0.205, 1.12, -1.285], timer: [0.31, 1.12, -1.28], timerR: [0.475, 1.12, -1.28], doorWin: [-0.98, 0.725, -0.35], lamp: [0.93, 0.925, -1.225], benchTop: [0, 0.5, -0.98], floor: [0, 0, -0.5] };
const SA_CAMS = {
  a: { pos: [0.05, 0.88, 1.05], look: [0.0, 0.84, -1.1], fov: 40, notes: 'HERO MEDIUM front: the top bench, the backrest slats + cedar wall behind, the thermometer dial (left) + the red timer (right) high over the heads; neighbours at lHip / rHip half in frame' },
  w: { pos: [-0.62, 1.0, 1.35], look: [0.12, 0.55, -0.95], fov: 52, notes: 'WIDE from the front left (high): both benches, 3-4 men, the rock stove at the right, the bucket on the step, the dial + timer, the door edge at the left; an establishing / group beat <= 1.5-2 s' },
  c: { pos: [0.78, 0.78, 0.3], look: [-0.08, 0.86, -1.1], fov: 46, notes: 'HERO from the STOVE side: him on the top bench at 3/4, the rock cage in the lower-right foreground (steam rolls from it over him), the left wall + the door with its blue window behind' },
  s: { pos: [0.12, 0.62, 0.28], look: [0.66, 0.42, -0.5], fov: 40, notes: 'STOVE INSERT: the rock cage + the glowing stove mouth, the bucket + ladle on the step, the right wall + the corner lamp behind (no person needed: a ladle of water + steam drawn by the spec)' },
};
export const angles = {};
for (const [k, c] of Object.entries(SA_CAMS)) angles['sauna_' + k] = (K) => ({ stage: saStage(), layers: [], add: sauna(K), cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: 0.85, points: SA_PTS, quads: {}, notes: 'sauna: ' + c.notes });

// ================= SPA LOBBY (outside the sauna) =================
const SPC = { tile: '#1FB0C0', grout: '#0E6A7A', paint: '#F2785A', floorA: '#F2EEDC', floorB: '#2E6AD8', counter: '#7A3AC8', top: '#F4F0E6', lockA: '#2E5BD6', lockB: '#F2B230', bench: '#D8682A' };
function spa(K, o = {}) { const { THREE, box, cyl, mat } = K, C = SPC, B = [], CT = [];
  const tileM = (rep) => mat('#ffffff', { map: tileTex(K, C.tile, C.grout, 8, rep) }), paintM = mat(C.paint), cedar = (rep) => mat('#ffffff', { map: plankTex(K, SAC.wall, SAC.seam, 8, rep) });
  B.push(box(7.0, 0.04, 7.0, mat('#ffffff', { map: checkTex(K, C.floorA, C.floorB, 8, [4, 4]) }), 0, -0.02, 0));
  // back wall (z -3.2): the sauna cabin front in cedar from x -3.2 to 2.4 with a glass door at x -0.7, the banner over it, the big dial at x -2.2; tile + paint at the far right
  B.push(box(5.6, 2.6, 0.12, cedar([4, 1]), -0.4, 1.3, -3.2), box(5.6, 0.14, 0.2, mat('#8A3A14'), -0.4, 2.62, -3.16), box(1.2, 1.3, 0.1, tileM([2, 2]), 3.0, 0.65, -3.2), box(1.2, 1.4, 0.1, paintM, 3.0, 1.9, -3.2));
  B.push(box(0.92, 2.06, 0.08, mat('#B8582A'), -0.7, 1.03, -3.12), box(0.56, 1.3, 0.04, emis(K, '#FFB070', 1.1, { transparent: true, opacity: 0.92 }), -0.7, 1.25, -3.07), box(0.06, 0.3, 0.06, mat('#D8DCE4', { metalness: 0.7 }), -0.36, 1.0, -3.04));
  B.push(K.plane(2.4, 0.56, mat('#ffffff', { map: signTex(K, ['SAUNA CONTEST'], '#E0302A', '#FFD23A', 1024, 240, 128, '#FFD23A') }), -0.7, 2.38, -3.12));
  B.push(cyl(0.36, 0.36, 0.06, mat('#2A2026'), -2.2, 1.62, -3.12, 40).rotateX(Math.PI / 2), K.plane(0.64, 0.64, mat('#ffffff', { map: dialTex(K), transparent: true }), -2.2, 1.62, -3.08));
  B.push(cyl(0.16, 0.12, 0.4, mat('#E8503A'), 2.05, 0.2, -2.95, 16), K.sphere(0.36, mat('#2E9A4A'), 2.05, 0.7, -2.95), K.sphere(0.26, mat('#3AB85A'), 1.9, 0.95, -2.9));
  // the bench by the door (right of it): seat 0.46, cedar
  B.push(box(1.5, 0.08, 0.44, mat('#ffffff', { map: plankTex(K, C.bench, '#7A3210', 5, [2, 1], false) }), 0.58, 0.46, -2.85), box(0.08, 0.42, 0.36, mat('#7A3210'), -0.08, 0.21, -2.85), box(0.08, 0.42, 0.36, mat('#7A3210'), 1.24, 0.21, -2.85));
  B.push(box(0.4, 0.06, 0.3, mat('#16B0A8'), 1.12, 0.53, -2.85));   // a folded towel on the bench end
  // side walls: tile to 1.3 m + coral paint above
  for (const x of [-3.5, 3.5]) B.push(box(0.1, 1.3, 7.0, tileM([4, 1]), x, 0.65, 0), box(0.1, 1.3, 7.0, paintM, x, 1.95, 0));
  // front wall (z +3.2): lockers, a water cooler, a LAST MAN SITTING WINS poster, towel hooks
  B.push(box(7.0, 1.3, 0.1, tileM([4, 1]), 0, 0.65, 3.2), box(7.0, 1.3, 0.1, paintM, 0, 1.95, 3.2));
  for (let i = 0; i < 9; i++) { const x = -2.6 + i * 0.42, col = i % 3 === 1 ? C.lockB : C.lockA; B.push(box(0.4, 1.9, 0.4, mat(col), x, 0.95, 2.95), box(0.36, 0.02, 0.01, mat('#1A1A2A'), x, 1.7, 2.745), box(0.36, 0.02, 0.01, mat('#1A1A2A'), x, 1.64, 2.745), box(0.03, 0.12, 0.02, mat('#D8DCE4', { metalness: 0.7 }), x - 0.12, 1.0, 2.74)); }
  B.push(K.plane(0.9, 1.1, mat('#ffffff', { map: signTex(K, ['LAST MAN', 'SITTING', 'WINS!'], '#FFD23A', '#E0302A', 512, 640, 120) }), 1.6, 1.55, 3.14).rotateY(Math.PI));
  B.push(box(0.36, 1.0, 0.36, mat('#F4F4F0'), 2.6, 0.5, 2.9), cyl(0.15, 0.15, 0.44, mat('#5FC0F0', { transparent: true, opacity: 0.85 }), 2.6, 1.22, 2.9, 16));
  for (const [x, c] of [[0.9, '#E8407A'], [1.2, '#16B0A8'], [2.1, '#F2C230']]) B.push(box(0.26, 0.6, 0.05, mat(c), x, 1.25, 3.12));
  // the sign-up COUNTER (layer 'counter'): x -2.4..-0.6, z -1.0; purple front, white top; a towel stack + a bell + a clipboard drawn by the spec (point clip)
  CT.push(box(1.8, 1.08, 0.6, mat(C.counter), -1.5, 0.54, -1.0), box(1.9, 0.06, 0.7, mat(C.top), -1.5, 1.11, -1.0), box(1.82, 0.1, 0.02, mat('#F2C230'), -1.5, 0.9, -0.69), box(1.82, 0.1, 0.02, mat('#F2C230'), -1.5, 0.9, -1.31));
  CT.push(box(0.36, 0.08, 0.26, mat('#E8407A'), -2.15, 1.18, -1.0), box(0.36, 0.08, 0.26, mat('#16B0A8'), -2.15, 1.26, -1.0), cyl(0.06, 0.07, 0.05, mat('#E8C040', { metalness: 0.6 }), -0.85, 1.17, -1.0, 14));
  const L = o.layers || [], W = (arr, layer) => { const g = new THREE.Group(); arr.forEach((m) => g.add(m)); if (layer && L.includes(layer)) g.userData.layer = layer; return g; };
  const G = new THREE.Group(); G.add(W(B), W(CT, 'counter')); G.scale.setScalar(S);
  const Ls = [light(K, 'point', '#FFF0D8', 1.4, [0, 1.3, 0], { dist: 6 }), light(K, 'point', '#FFB070', 1.0, [-0.35, 0.7, -1.3], { dist: 1.8 }),
    light(K, 'spot', '#FFF0DC', 1.5, [0.2, 1.5, 2.2], { at: [-0.5, 0.5, -1.0], angle: 0.9, pen: 0.7, dist: 7, shadow: true }), light(K, 'spot', '#FFF0DC', 1.2, [-0.6, 1.5, -2.2], { at: [-0.6, 0.5, 1.0], angle: 0.9, pen: 0.7, dist: 7 }), light(K, 'dir', '#D8E8FF', 0.5, [-1, 3, 2], { at: [0, 0.4, 0] })];
  return [G, ...Ls]; }
const spStage = () => ({ mood: 'interiorWarm', fov: 40, fog: [8, 20], fogColor: '#1e4a6a', ambient: 1.1, ambientSky: '#e8e0ff', keyColor: '#fff0d8', keyIntensity: 1.3, keyPos: [1.2, 4.0, 3.0], shadowSize: 4, bloom: 0.3, bloomThreshold: 0.88, dof: 0.008, sat: 1.3, con: 1.06, shadowTint: '#2a2a7a', highTint: '#ffe0b8' });
// points (FINAL metres): 'cust' = the customer side of the counter (the hero signing, seen from behind the counter: spa_a), 'judge' = behind it (spa_b), the bench by the door (spa_c)
const SP_PTS = { custHead: [-0.75, 0.83, -0.12], custFeet: [-0.75, 0, -0.12], judgeHead: [-0.75, 0.83, -0.86], judgeFeet: [-0.75, 0, -0.86], counterTop: [-0.75, 0.585, -0.5], counterBack: [-0.75, 0.585, -0.66], counterFront: [-0.75, 0.585, -0.34],
  clip: [-0.62, 0.59, -0.48], bell: [-0.425, 0.6, -0.5], benchHip: [0.1, 0.255, -1.43], benchHead: [0.1, 0.69, -1.43], bench2Hip: [0.38, 0.255, -1.43], bench2Head: [0.38, 0.69, -1.43],
  door: [-0.35, 0.62, -1.53], doorWin: [-0.35, 0.625, -1.535], banner: [-0.35, 1.19, -1.56], thermo2: [-1.1, 0.81, -1.54], thermo2R: [-0.94, 0.81, -1.54], lockers: [-0.5, 0.5, 1.47], poster: [0.8, 0.775, 1.57], floor: [0, 0, 0] };
const SP_CAMS = {
  a: { pos: [-0.72, 0.86, -1.42], look: [-0.76, 0.76, 0.6], fov: 54, layers: ['counter'], notes: 'COUNTER from behind it: the hero standing on the customer side (custHead) WAIST-UP behind the counter (layer counter), the lockers + the LAST MAN SITTING WINS poster + the cooler behind him' },
  b: { pos: [-0.62, 0.86, 1.25], look: [-0.74, 0.76, -1.5], fov: 44, layers: ['counter'], notes: 'JUDGE behind the counter (judgeHead), WAIST-UP (layer counter), the cedar sauna front behind him: the glowing glass door + SAUNA CONTEST banner (right), the big thermometer dial (left)' },
  c: { pos: [0.1, 0.62, 0.62], look: [0.06, 0.5, -1.45], fov: 44, layers: [], notes: 'BENCH by the sauna door: seated on the bench (benchHip / bench2Hip, legs in view), the glass door at the left edge (steam drawn by the spec), the cedar wall + plant behind' },
};
for (const [k, c] of Object.entries(SP_CAMS)) angles['spa_' + k] = (K) => ({ stage: spStage(), layers: c.layers, add: spa(K, { layers: c.layers }), cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: 0.85, points: SP_PTS, quads: {}, notes: 'spa lobby: ' + c.notes });
