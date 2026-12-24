// kit/lib/sets.js (Shorts library, 2026-11-25): REUSABLE toon-lit plate sets for the HYBRID D look (same three-kit + toon + ink pipeline
// as kit/plates/sets195d.js, which stays untouched). Rendered once per angle by kit/lib/plates.mjs (--sets lib) or the cloud plates.yml.
// 1 unit = 1 m, y up. userData.layer: 'mid' / 'blanket' / 'fg' = cut-out layers drawn OVER the people (the rest = the back plate).
// Every set is a FUNCTION with options (palette, props, light), so each Short can get a visibly different variant of the same room.
// Every angle exports NAMED points (projected into meta.json): head (where the subject's head goes), chest, props, clock + clockR, ...
// and quads (flat screens). The angle list (what each shows, its points) is in kit/lib/SHORT-TEMPLATE.md.
const grp = (THREE, layer, ...objs) => { const g = new THREE.Group(); objs.flat().forEach((o) => g.add(o)); if (layer) g.userData.layer = layer; return g; };
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
// ---------- code-drawn textures ----------
const noiseTex = (K, base, amt = 0.05, rep = [2, 2], seed = 3) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(seed);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${amt * r()})` : `rgba(255,255,255,${amt * r()})`; g.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); } }, rep);
const skyline = (K, o = {}) => K.canvasTex(512, 640, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#0b1230'); gr.addColorStop(0.65, o.mid || '#2a2f6a'); gr.addColorStop(1, o.low || '#d77a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (o.moon) { g.fillStyle = '#fff3d0'; g.beginPath(); g.arc(w * 0.72, h * 0.2, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(255,243,208,0.15)'; g.beginPath(); g.arc(w * 0.72, h * 0.2, 70, 0, 7); g.fill(); }
  if (o.sun) { g.fillStyle = 'rgba(255,250,220,0.9)'; g.beginPath(); g.arc(w * 0.3, h * 0.25, 40, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,0.75)'; const x = (i * 137) % w, y = 90 + (i * 61) % 200; g.beginPath(); g.ellipse(x, y, 70, 22, 0, 0, 7); g.ellipse(x + 40, y - 12, 44, 20, 0, 0, 7); g.fill(); } }
  const r = rng(11), dayWin = !!o.sun;
  for (let layer = 0; layer < 2; layer++) { let x = -10; while (x < w) { const bw = 40 + r() * 70, bh = (layer ? 140 : 220) + r() * (layer ? 160 : 260); g.fillStyle = dayWin ? (layer ? '#7d8fb0' : '#93a6c6') : layer ? '#141833' : '#1d2246'; g.fillRect(x, h - bh, bw, bh);
      for (let yy = h - bh + 12; yy < h - 10; yy += 18) for (let xx = x + 8; xx < x + bw - 8; xx += 14) if (r() < 0.38) { g.fillStyle = dayWin ? 'rgba(220,235,255,0.7)' : r() < 0.7 ? '#ffcf7a' : '#9fd8ff'; g.fillRect(xx, yy, 7, 9); } x += bw + 4; } } });
const tileTex = (K, base, line, n = 8, rep = [3, 3]) => K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(5);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(255,255,255,${0.05 * r()})`; g.fillRect(i * w / n, j * h / n, w / n, h / n); } g.strokeStyle = line; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); } }, rep);
const checkTex = (K, a, b, n = 8, rep = [4, 4]) => K.canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * w / n, j * h / n, w / n, h / n); } }, rep);
const woodTex = (K, base = '#9a6a42', rep = [1, 1]) => K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(9);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(60,30,10,${0.08 + 0.12 * r()})`; g.lineWidth = 1 + 3 * r(); const y = r() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 10 * (r() - 0.5), w * 0.6, y + 14 * (r() - 0.5), w, y + 8 * (r() - 0.5)); g.stroke(); } }, rep);
const starTex = (K, base, star, rep = [2, 2]) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(21); for (let i = 0; i < 22; i++) { const x = r() * w, y = r() * h, s = 6 + r() * 8; g.fillStyle = star; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? s * 0.45 : s; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); } }, rep);
const posterTex = (K, bg, draw) => K.canvasTex(128, 176, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); draw(g, w, h); });
const signTex = (K, txt, bg, fg, w = 512, h = 128, px = 72) => K.canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${px}px "Arial Black", Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4); });
// ---------- shared pieces ----------
function curtain(K, w, h, col, folds = 9, amp = 0.07) { const { THREE } = K; const geo = new THREE.PlaneGeometry(w, h, folds * 8, 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / w * folds * Math.PI * 2) * amp); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, K.mat(col, { side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; return m; }
const blob = (K, sx, sy, sz, col, x, y, z, ry = 0) => { const m = K.sphere(1, K.mat(col), x, y, z); m.scale.set(sx, sy, sz); m.rotation.y = ry; return m; };
const light = (K, kind, col, I, pos, o = {}) => { const { THREE } = K; let L;
  if (kind === 'spot') { L = new THREE.SpotLight(new THREE.Color(col), I, o.dist ?? 8, o.angle ?? 0.6, o.pen ?? 0.6, 2); L.target.position.set(...o.at); }
  else if (kind === 'point') L = new THREE.PointLight(new THREE.Color(col), I, o.dist ?? 9, 2);
  else { L = new THREE.DirectionalLight(new THREE.Color(col), I); L.target.position.set(...(o.at || [0, 0, 0])); }
  L.position.set(...pos); if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0006; L.shadow.normalBias = 0.02; }
  const g = new THREE.Group(); g.add(L); if (L.target) g.add(L.target); return g; };
const fairy = (K, x0, x1, y, z, sag = 0.12, n = 16, cols = ['#FFD27A', '#FF9AC2', '#9FE3FF', '#FFE9A8']) => { const { THREE } = K, g = new THREE.Group();
  for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, yy = y - sag * 4 * u * (1 - u); g.add(K.sphere(0.018, K.mat(cols[i % cols.length], { emissive: new THREE.Color(cols[i % cols.length]), emissiveIntensity: 2.6 }), x, yy, z)); }
  return g; };
const emis = (K, col, I = 1.4, o = {}) => K.mat(col, { emissive: new K.THREE.Color(col), emissiveIntensity: I, ...o });
// a wall clock (face + rim; the hands are drawn in 2D by the spec: points clock + clockR); n = the wall normal (+z or +x)
function wallClock(K, x, y, z, r = 0.17, side = 'z') { const { cyl, mat } = K, c = cyl(r, r, 0.04, mat('#F7F7F2'), x, y, z, 40), rim = cyl(r * 1.15, r * 1.15, 0.035, mat('#22262E'), x, y, z - (side === 'z' ? 0.02 : 0), 40);
  if (side === 'z') { c.rotation.x = rim.rotation.x = Math.PI / 2; } else { c.rotation.z = rim.rotation.z = Math.PI / 2; rim.position.x = x - 0.02; } return [rim, c]; }
// a window on the back wall (z), with frame + 2 curtains; sky: { night | day }
function backWindow(K, x, y, z, w, h, o = {}) { const { THREE, box, mat } = K, B = [], t = skyline(K, o.day ? { sun: true, top: '#5aa8f0', mid: '#9cd0f5', low: '#e9f2f6' } : { moon: true, ...(o.sky || {}) });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(...(o.day ? [1, 1, 1] : [0.82, 0.82, 0.95])) })); win.position.set(x, y, z); B.push(win);
  const fr = mat(o.frame || '#EDE6F2'); B.push(box(w + 0.12, 0.07, 0.1, fr, x, y + h / 2 + 0.03, z + 0.03), box(w + 0.16, 0.08, 0.2, fr, x, y - h / 2 - 0.03, z + 0.06), box(0.07, h + 0.08, 0.1, fr, x - w / 2 - 0.03, y, z + 0.03), box(0.07, h + 0.08, 0.1, fr, x + w / 2 + 0.03, y, z + 0.03), box(0.05, h, 0.06, fr, x, y, z + 0.02));
  if (o.curtain) for (const cx of [x - w / 2 - 0.2, x + w / 2 + 0.2]) { const c = curtain(K, 0.42, h + 0.6, o.curtain, 4, 0.05); c.position.set(cx, y - 0.05, z + 0.09); B.push(c); }
  return B; }

// ================= THE ER (generalized from sets195d erRoom2): palette + window + a doctor spot =================
// o: wall, curtain, curtain2, blanket, day (window), accent (headwall strip), kid (smaller pillow/bed look is the same; the cast is smaller)
function erRoom(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [];
  const wallM = mat('#ffffff', { map: noiseTex(K, o.wall || '#7FAFA8', 0.04, [3, 2]) }), floorM = mat('#ffffff', { map: tileTex(K, o.floor || '#AEBBC6', 'rgba(60,70,90,0.25)', 8, [5, 5]) });
  { const f = ground(9, 9, '#ffffff'); f.material = floorM; f.position.z = -1; B.push(f); }
  B.push(box(9, 3.0, 0.15, wallM, 0, 1.5, -3.05), box(0.15, 3.0, 9, wallM, -2.4, 1.5, -1), box(0.15, 3.0, 9, wallM, 2.6, 1.5, -1), box(9, 0.12, 9, mat('#DCE4E8'), 0, 3.0, -1));
  B.push(box(9, 0.14, 0.05, mat(o.trim || '#5E8580'), 0, 0.95, -2.95), box(9, 0.16, 0.04, mat('#4F726E'), 0, 0.08, -2.95));
  B.push(box(2.2, 0.3, 0.06, mat('#D9E2E6'), 0, 1.42, -2.95)); for (let i = 0; i < 6; i++) B.push(cyl(0.035, 0.035, 0.03, mat(['#2F9E5B', '#F2F2F2', '#E8C23A', '#2F6FB8', '#2F9E5B', '#D84A3A'][i]), -0.8 + i * 0.32, 1.42, -2.9).rotateX(Math.PI / 2));
  B.push(box(0.7, 0.05, 0.08, emis(K, o.accent || '#fff1d0', 1.1), 0.15, 2.05, -2.93));
  { const t = o.day ? skyline(K, { sun: true, top: '#6fb4ee', mid: '#a8d4f2', low: '#f2e6d0' }) : skyline(K, { moon: true, top: '#0a1630', mid: '#23407a', low: '#5a7fb8' }); const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(0.85, 0.9, 1.0) })); win.position.set(-1.45, 1.7, -2.96); B.push(win);
    const fr = mat('#E8EEF0'); B.push(box(1.32, 0.07, 0.1, fr, -1.45, 2.43, -2.92), box(1.32, 0.07, 0.12, fr, -1.45, 0.98, -2.9), box(0.06, 1.48, 0.1, fr, -2.08, 1.7, -2.92), box(0.06, 1.48, 0.1, fr, -0.82, 1.7, -2.92), box(0.04, 1.4, 0.06, fr, -1.45, 1.7, -2.93)); }
  B.push((() => { const s = K.shaft(1.1, 3.2, o.day ? '#fff0c8' : '#9cc4ff', o.day ? 0.08 : 0.06); s.position.set(-1.1, 1.2, -2.2); s.rotation.set(-0.5, 0.3, 0.7); return s; })());
  B.push(...wallClock(K, -0.62, 2.28, -2.93, 0.2));
  B.push(box(0.08, 0.08, 0.45, mat('#3A3F4A'), -0.72, 1.25, -2.78), box(0.6, 0.45, 0.1, mat('#2B2F38'), -0.72, 1.25, -2.5), box(0.52, 0.36, 0.01, emis(K, '#04110A', 0.9, { emissive: new THREE.Color('#0d4a24') }), -0.72, 1.26, -2.445), cyl(0.02, 0.02, 1.25, mat('#5A606A'), -0.72, 0.62, -2.78));
  B.push(cyl(0.016, 0.016, 2.0, mat('#C9CED6', { metalness: 0.4, roughness: 0.35 }), 0.12, 1.0, -2.9), cyl(0.26, 0.26, 0.03, mat('#5A606A'), 0.12, 0.05, -2.9), box(0.3, 0.02, 0.02, mat('#C9CED6'), 0.12, 1.98, -2.9),
    box(0.17, 0.26, 0.05, mat('#D6EEFA', { emissive: new THREE.Color('#5a8aa8'), emissiveIntensity: 0.35, transparent: true, opacity: 0.85 }), 0.04, 1.8, -2.9));
  { const c = curtain(K, 1.3, 2.4, o.curtain || '#4E86A8', 8, 0.07); c.position.set(1.25, 1.45, -2.82); B.push(c, box(3.4, 0.04, 0.04, mat('#9AA3AD'), 0.8, 2.75, -2.82)); }
  { const c = curtain(K, 0.75, 2.4, o.curtain2 || '#5C96B4', 5, 0.07); c.position.set(-1.05, 1.45, -2.78); B.push(c, box(1.6, 0.04, 0.04, mat('#9AA3AD'), -1.3, 2.75, -2.78)); }
  B.push(box(0.45, 0.7, 0.4, mat('#D6DEE4'), -1.1, 0.35, -2.55), box(0.3, 0.05, 0.25, mat('#EEF3F7'), -1.1, 0.73, -2.55), cyl(0.04, 0.035, 0.1, mat('#F2F2F2'), -1.0, 0.78, -2.5));
  if (o.toy) B.push(blob(K, 0.09, 0.1, 0.08, o.toy, -1.2, 0.8, -2.55), K.sphere(0.04, mat(o.toy), -1.2, 0.93, -2.55), K.sphere(0.025, mat(o.toy), -1.24, 0.97, -2.55), K.sphere(0.025, mat(o.toy), -1.16, 0.97, -2.55));   // a teddy on the cabinet (the kid ER)
  if (o.balloon) { B.push(cyl(0.003, 0.003, 1.0, mat('#F2F2F2'), -1.02, 1.3, -2.5)); B.push(blob(K, 0.15, 0.18, 0.15, o.balloon, -1.02, 1.95, -2.5)); }
  B.push(box(0.5, 0.08, 0.5, mat('#C8874A'), 1.9, 0.45, -1.4), box(0.5, 0.55, 0.07, mat('#C8874A'), 1.9, 0.75, -1.63));
  const bedM = mat('#D9DEE6'), steel = mat('#8F98A3');
  const bedBack = [box(1.1, 0.95, 0.07, bedM, 0, 0.75, -2.66), box(1.16, 0.06, 0.09, steel, 0, 1.24, -2.66), blob(K, 0.42, 0.12, 0.25, '#F7FAFC', 0, 0.78, -2.36)];
  const bedBody = [box(1.05, 0.3, 2.15, steel, 0, 0.36, -1.55), box(1.0, 0.2, 2.05, mat('#EEF3F7'), 0, 0.6, -1.55)];
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bedBody.push(cyl(0.025, 0.025, 0.2, steel, a * 0.45, 0.12, -1.55 + b * 0.95), cyl(0.05, 0.05, 0.04, mat('#2B2F38'), a * 0.45, 0.05, -1.55 + b * 0.95));
  const bl = o.blanket || '#6E9BD8';
  const blanketM = [box(1.04, 0.06, 1.62, mat('#ffffff', { map: o.stars ? starTex(K, bl, '#FFE58A') : noiseTex(K, bl, 0.05, [2, 2]) }), 0, 0.73, -1.27), blob(K, 0.34, 0.1, 0.8, bl, 0, 0.77, -1.38), blob(K, 0.13, 0.07, 0.1, bl, -0.13, 0.79, -0.66), blob(K, 0.13, 0.07, 0.1, bl, 0.13, 0.79, -0.66), box(1.06, 0.1, 0.22, mat('#F2F5F8'), 0, 0.79, -(o.fold ?? 2.03))];
  const rails = [box(0.03, 0.05, 0.9, steel, 0.55, 0.95, -1.95), box(0.03, 0.05, 0.9, steel, 0.55, 0.83, -1.95), ...[-2.35, -1.55].map((z) => cyl(0.012, 0.012, 0.22, steel, 0.55, 0.86, z)), box(1.1, 0.62, 0.07, bedM, 0, 0.74, -0.45), box(1.16, 0.06, 0.09, steel, 0, 1.06, -0.45)];
  const warm = o.warm ?? (o.day ? 7.5 : 16);
  const lights = [light(K, 'spot', '#FFC27A', warm, [0.15, 2.9, -1.9], { at: [0, 0.75, -2.2], angle: 0.42, pen: 0.55, dist: 6, shadow: true }), light(K, 'point', '#FFB060', 0.5, [0, 2.1, -2.7], { dist: 2.5 }), light(K, 'dir', o.day ? '#FFF0D8' : '#7FB2FF', o.day ? 1.6 : 1.2, [-3.5, 2.8, -3.6], { at: [0.5, 0.6, -1.5] }), light(K, 'point', '#3CF08A', 1.4, [-0.72, 1.26, -2.3], { dist: 1.6 })];
  return { B: [...B, ...bedBack, ...lights], bedBody, blanketM, rails };
}
const erStage = (o = {}) => ({ mood: 'interiorCool', fov: 50, fog: [2.4, 8], fogColor: o.day ? '#4a6478' : '#2c4864', ambient: o.day ? 0.85 : 0.6, ambientSky: o.day ? '#b8d0ec' : '#7fa4e0', keyColor: '#a8c8ff', keyIntensity: 0.7, keyPos: [-3, 4, -2], shadowSize: 5, bloom: o.bloom ?? 0.45, bloomThreshold: o.bloomT ?? 0.86, dof: 0.012, sat: 1.22, con: 1.1, shadowTint: '#2a4a7a', highTint: '#ffc890' });
const ER_PTS = { head: [0, 0.92, -2.32], chest: [0, 0.85, -1.85], belly: [0, 0.82, -1.5], clock: [-0.62, 2.28, -2.9], clockR: [-0.39, 2.28, -2.9], iv: [0.04, 1.8, -2.9], blanket: [0, 0.8, -1.4],
  doc: [-0.78, 1.62, -1.72], docChest: [-0.78, 1.3, -1.72], docFeet: [-0.78, 0, -1.72], monitor: [-0.72, 1.26, -2.44], bedEdge: [0, 0.8, -0.45] };
const ER_Q = { monitor: [[-0.98, 1.44, -2.44], [-0.46, 1.44, -2.44], [-0.46, 1.08, -2.44], [-0.98, 1.08, -2.44]] };
// a = three-quarter (head big on the pillow, monitor beside; the blanket + rails are cut layers over the head: D's er_c);
// b = the doctor's side: the bed + blanket in FRONT of a doctor standing on the far side (his legs hidden by the bed), head on the pillow to the right
const erA = (o) => (K) => { const R = erRoom(K, o); return { stage: erStage(o), layers: ['blanket', 'rails'], add: [...R.B, ...R.bedBody, grp(K.THREE, 'blanket', R.blanketM), grp(K.THREE, 'rails', R.rails)], cam: { pos: [1.3, 1.5, -0.6], look: [-0.2, 1.38, -2.6], fov: 50 }, focus: 2.15, exposure: o.day ? 0.8 : 0.82, points: ER_PTS, quads: ER_Q, notes: 'ER three-quarter: head on the pillow, monitor beside, clock above' }; };
const erB = (o) => (K) => { const R = erRoom(K, o); return { stage: erStage(o), layers: ['mid'], add: [...R.B, ...R.rails, grp(K.THREE, 'mid', R.bedBody, R.blanketM)], cam: { pos: [2.05, 1.55, 0.55], look: [-0.42, 1.18, -2.05], fov: 46 }, focus: 3.4, exposure: o.day ? 0.92 : 0.84, points: ER_PTS, quads: ER_Q, notes: 'ER doctor side: a doctor (point doc) behind the bed (mid layer), the patient head on the pillow' }; };
const ER_KID = { wall: '#A6CFC4', curtain: '#E89A7A', curtain2: '#E8B88A', blanket: '#7FC4E8', stars: 1, day: 1, accent: '#FFE7B8', trim: '#5C9A8A', toy: '#C98A4A', balloon: '#FF6F8A' };
const ER_ADULT = { wall: '#8FA7C8', curtain: '#6C7FB8', curtain2: '#8A9AD0', blanket: '#5FAF9A', trim: '#4F6A8E', accent: '#E8F0FF' };

// ================= THE BEDROOM (kid or teen; lit or dark): sit on the bed edge (a) or lie awake in bed (b) =================
// o: theme 'kid' | 'teen', lit (day/lamp on) or night (moonlight + a small lamp), wall, blanket
function bedroom(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [], kid = o.theme === 'kid', lit = !!o.lit;
  const wall = o.wall || (kid ? (lit ? '#7CC4B8' : '#3F6E7A') : (lit ? '#6F7FB0' : '#3A4272')), bl = o.blanket || (kid ? '#F2A43A' : '#5E6A8A');
  const wallM = mat('#ffffff', { map: noiseTex(K, wall, 0.05, [3, 2], 7) });
  { const f = ground(8, 8, '#ffffff'); f.material = mat('#ffffff', { map: woodTex(K, kid ? '#B07A4A' : '#7A5236', [4, 6]) }); B.push(f); }
  B.push(box(8, 3.0, 0.15, wallM, 0, 1.5, -2.3), box(0.15, 3.0, 8, wallM, -2.3, 1.5, 0), box(0.15, 3.0, 8, wallM, 2.3, 1.5, 0), box(8, 0.12, 8, mat(kid ? '#F2EEE6' : '#3E3456'), 0, 3.0, 0), box(8, 0.12, 0.04, mat(kid ? '#F2EEE6' : '#2E2A44'), 0, 0.06, -2.22));
  // a rug
  B.push(cyl(1.05, 1.05, 0.012, mat('#ffffff', { map: kid ? starTex(K, '#3F7FC4', '#FFE58A', [3, 3]) : noiseTex(K, '#8A3F4E', 0.08, [3, 3]) }), 0.2, 0.007, -0.6, 40));
  B.push(...backWindow(K, 0.55, 1.6, -2.21, 1.0, 0.9, { day: lit, curtain: kid ? '#F2D35A' : '#B65A5A', frame: kid ? '#FFFFFF' : '#E0D8EE' }));
  // a cork board with pinned drawings / photos just left of the head (the area the camera sees around the subject)
  B.push(box(0.62, 0.46, 0.03, mat('#C89A62'), -0.95, 1.38, -2.2)); { const r2 = rng(kid ? 3 : 8); for (let i = 0; i < 6; i++) B.push(box(0.13 + r2() * 0.06, 0.1 + r2() * 0.06, 0.01, mat(['#FFFFFF', '#FFE58A', '#9FD8FF', '#FF9AC2', '#B8F0A0', '#FFFFFF'][i]), -1.16 + (i % 3) * 0.2, 1.47 - Math.floor(i / 3) * 0.19, -2.18)); }
  B.push(...wallClock(K, -0.55, 2.2, -2.2, 0.16));
  if (kid) {   // posters (a rocket, a dinosaur shape, a planet), a toy shelf with blocks + a ball, a robot
    B.push(K.plane(0.42, 0.58, mat('#ffffff', { map: posterTex(K, '#1F2A60', (g, w, h) => { g.fillStyle = '#F2F2F2'; g.beginPath(); g.moveTo(w / 2, 22); g.quadraticCurveTo(w / 2 + 26, 70, w / 2 + 18, 120); g.lineTo(w / 2 - 18, 120); g.quadraticCurveTo(w / 2 - 26, 70, w / 2, 22); g.fill(); g.fillStyle = '#FF6F4A'; g.beginPath(); g.moveTo(w / 2 - 12, 122); g.lineTo(w / 2, 158); g.lineTo(w / 2 + 12, 122); g.fill(); g.fillStyle = '#FFE58A'; for (let i = 0; i < 9; i++) g.fillRect((i * 37) % w, (i * 53) % h, 3, 3); }) }), -1.5, 1.85, -2.21));
    B.push(K.plane(0.5, 0.4, mat('#ffffff', { map: posterTex(K, '#9AD96A', (g, w, h) => { g.fillStyle = '#2E8B4E'; g.beginPath(); g.ellipse(w * 0.5, h * 0.6, 40, 22, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * 0.75, h * 0.55); g.quadraticCurveTo(w * 0.95, h * 0.2, w * 0.85, h * 0.12); g.lineWidth = 12; g.strokeStyle = '#2E8B4E'; g.stroke(); g.fillRect(w * 0.32, h * 0.66, 9, 30); g.fillRect(w * 0.58, h * 0.66, 9, 30); }) }), -1.6, 1.15, -2.21));
    B.push(box(0.8, 0.04, 0.25, mat('#FFFFFF'), 1.75, 1.25, -2.1)); for (let i = 0; i < 6; i++) B.push(box(0.09, 0.09, 0.09, mat(['#D84A3A', '#2F6FB8', '#E8C23A', '#2F9E5B', '#F28C28', '#9B59B6'][i]), 1.45 + i * 0.11, 1.32 + (i % 2) * 0.0, -2.1));
    B.push(K.sphere(0.12, mat('#E8503A'), 1.9, 0.12, -1.6), box(0.22, 0.3, 0.18, mat('#9AA6B8'), 1.6, 0.15, -1.9), box(0.16, 0.14, 0.14, mat('#B8C4D6'), 1.6, 0.37, -1.9), K.sphere(0.025, emis(K, '#4AE0FF', 2.2), 1.57, 0.39, -1.82), K.sphere(0.025, emis(K, '#4AE0FF', 2.2), 1.63, 0.39, -1.82));
  } else {   // a teen room: posters (abstract), a desk with a laptop on the right, string lights, a hoodie on the chair, a game controller
    B.push(K.plane(0.5, 0.7, mat('#ffffff', { map: posterTex(K, '#1F2A44', (g, w, h) => { g.fillStyle = '#FF6F61'; g.beginPath(); g.arc(w / 2, h * 0.42, 34, 0, 7); g.fill(); g.fillStyle = '#FFD47E'; g.fillRect(16, h * 0.75, w - 32, 10); }) }), -1.55, 1.8, -2.21));
    B.push(K.plane(0.46, 0.62, mat('#ffffff', { map: posterTex(K, '#2E8B6E', (g, w, h) => { g.fillStyle = '#F2F2E6'; g.beginPath(); g.moveTo(20, h - 30); g.lineTo(w / 2, 30); g.lineTo(w - 20, h - 30); g.closePath(); g.fill(); }) }), -0.95, 1.7, -2.21));
    B.push(fairy(K, -2.0, 1.5, 2.72, -2.2, 0.12, 22));
    B.push(box(1.0, 0.05, 0.55, mat('#ffffff', { map: woodTex(K, '#A0704A') }), 1.65, 0.75, -1.9), box(0.05, 0.73, 0.5, mat('#6A4A3A'), 1.17, 0.37, -1.9), box(0.05, 0.73, 0.5, mat('#6A4A3A'), 2.13, 0.37, -1.9));
    B.push(box(0.36, 0.02, 0.25, mat('#B9C0CA'), 1.6, 0.79, -1.9), (() => { const l = box(0.36, 0.24, 0.015, emis(K, '#7FB8FF', lit ? 0.3 : 1.2), 1.6, 0.91, -2.02); l.rotation.x = -0.25; return l; })());
  }
  // the bed along the back wall (long axis = x), headboard at the LEFT end
  const frameC = kid ? '#4A8AD8' : '#4A3D66', bx = -0.55, bz = -1.45, L = 2.0, Dp = 1.05;
  const bedBack = [box(0.08, 0.95, Dp + 0.06, mat(frameC), bx - L / 2 - 0.02, 0.48, bz), blob(K, 0.22, 0.09, 0.34, '#F4F0F8', bx - L / 2 + 0.28, 0.62, bz)];
  if (kid) bedBack.push(K.sphere(0.06, mat('#FFE58A'), bx - L / 2 - 0.02, 1.0, bz - 0.3), K.sphere(0.06, mat('#FF8A6A'), bx - L / 2 - 0.02, 1.0, bz + 0.3));
  const bedBody = [box(L, 0.3, Dp, mat(frameC), bx, 0.2, bz), box(L - 0.04, 0.18, Dp - 0.04, mat('#EEE8F2'), bx, 0.44, bz), box(0.06, 0.55, Dp + 0.06, mat(frameC), bx + L / 2 + 0.01, 0.3, bz)];
  const duvet = [blob(K, 0.5, 0.07, 0.3, bl, bx + 0.45, 0.62, bz - 0.15, 0.3), blob(K, 0.35, 0.06, 0.25, bl, bx - 0.05, 0.63, bz + 0.2, -0.4), box(L * 0.7, 0.26, 0.03, mat('#ffffff', { map: kid ? starTex(K, bl, '#FFFFFF') : noiseTex(K, bl, 0.06, [2, 1]) }), bx + L * 0.12, 0.45, bz + Dp / 2 + 0.02), blob(K, 0.2, 0.08, 0.3, '#F4F0F8', bx - L / 2 + 0.3, 0.68, bz - 0.2), blob(K, 0.18, 0.07, 0.26, kid ? '#FFE58A' : '#C8D0E8', bx - L / 2 + 0.3, 0.75, bz + 0.18)];   // folds, the edge hanging over the front, two pillows
  const blanket = [box(L * 0.72, 0.06, Dp + 0.02, mat('#ffffff', { map: kid ? starTex(K, bl, '#FFFFFF') : noiseTex(K, bl, 0.06, [2, 2]) }), bx + L * 0.12, 0.56, bz), blob(K, 0.75, 0.1, 0.36, bl, bx + 0.25, 0.6, bz), blob(K, 0.1, 0.05, Dp / 2 + 0.01, '#F2F0F6', bx - L * 0.22, 0.6, bz)];
  // the toy chest / nightstand in FRONT of the bed (mid layer): hides the hips + legs of someone sitting on the bed edge (angle a)
  const chestC = kid ? '#E8503A' : '#6A4A3A';
  const chest = [box(0.95, 0.56, 0.42, mat('#ffffff', { map: woodTex(K, kid ? '#D8603A' : '#7A5A40') }), -0.3, 0.28, -0.55), box(0.99, 0.05, 0.46, mat(chestC), -0.3, 0.58, -0.55)];
  if (kid) chest.push(box(0.2, 0.06, 0.06, mat('#FFD24A'), -0.3, 0.42, -0.33));
  // the lamp on the nightstand (back, right of the bed)
  B.push(box(0.4, 0.5, 0.36, mat(kid ? '#FFFFFF' : '#5A4A3A'), 0.72, 0.25, -1.95), cyl(0.06, 0.08, 0.03, mat('#2B2F38'), 0.72, 0.515, -1.95), cyl(0.012, 0.012, 0.3, mat('#2B2F38'), 0.72, 0.67, -1.95), (() => { const s = K.cone(0.13, 0.16, mat(kid ? '#FFD24A' : '#E8C23A'), 0.72, 0.87, -1.95, 20); return s; })(), K.sphere(0.04, emis(K, '#fff3c0', 3.0), 0.72, 0.8, -1.95));
  const Ls = lit ? [light(K, 'point', '#FFE6C0', 5.5, [0, 2.7, -0.4], { dist: 9 }), light(K, 'dir', '#FFF2D8', 1.4, [1.5, 3.5, -6], { at: [0, 0.5, -1] }), light(K, 'spot', '#FFC890', 1.2, [0.72, 0.85, -1.95], { at: [0, 0.6, -1.4], angle: 1.0, pen: 0.8, dist: 3 })]
    : [light(K, 'spot', '#FFB870', 2.6, [0.72, 0.9, -1.9], { at: [-0.8, 0.6, -1.4], angle: 1.1, pen: 0.85, dist: 4, shadow: true }), light(K, 'point', '#FFB070', 0.8, [0.6, 1.0, -1.7], { dist: 2.5 }), light(K, 'dir', '#7E96FF', 1.2, [0.8, 3.2, -6], { at: [-0.4, 0.5, -1] })];
  return { B: [...B, ...Ls], bedBack, bedBody, blanket, duvet, chest, bx, bz, L };
}
const bedStage = (o) => o.lit ? { mood: 'interiorWarm', fov: 46, fog: [6, 16], fogColor: o.theme === 'kid' ? '#6a8a8a' : '#5a467a', ambient: 2.0, ambientSky: '#f0e0d0', keyColor: '#ffe0b8', keyIntensity: 2.2, keyPos: [1.6, 4.2, 2.6], shadowSize: 4, bloom: 0.55, bloomThreshold: 0.8, dof: 0.01, sat: 1.22, con: 1.05, shadowTint: '#3a4a8a', highTint: '#ffd8a8' }
  : { mood: 'interiorWarm', fov: 46, fog: [4.5, 13], fogColor: '#1e1a40', ambient: 0.85, ambientSky: '#7f88d8', keyColor: '#8aa0ff', keyIntensity: 0.5, keyPos: [-1.0, 4.0, -5.0], shadowSize: 4, bloom: 0.7, bloomThreshold: 0.72, dof: 0.012, sat: 1.25, con: 1.08, shadowTint: '#2a2a7a', highTint: '#ffc890' };
// points: a = sitting on the bed edge (head / chest / belly / chestTop = the toy-chest top); b = lying on the pillow (lieHead, lieChest)
const BED_PTS = { head: [-0.3, 1.14, -1.05], chest: [-0.3, 0.88, -1.05], belly: [-0.3, 0.7, -1.02], chestTop: [-0.3, 0.6, -0.55], chestL: [-0.62, 0.6, -0.5], chestR: [0.02, 0.6, -0.52], clock: [-0.55, 2.2, -2.18], clockR: [-0.37, 2.2, -2.18],
  lieHead: [-1.27, 0.7, -1.45], lieChest: [-0.9, 0.62, -1.45], lamp: [0.72, 0.85, -1.95], window: [0.75, 1.75, -2.2], floor: [-0.3, 0, -1.0] };
const bedA = (o) => (K) => { const R = bedroom(K, o); return { stage: bedStage(o), layers: ['mid'], add: [...R.B, ...R.bedBack, ...R.bedBody, ...R.blanket, grp(K.THREE, 'mid', R.chest)], cam: { pos: [-0.15, 1.12, 1.7], look: [-0.25, 1.02, -1.2], fov: 46 }, focus: 2.75, exposure: o.lit ? 1.02 : 1.1, points: BED_PTS, quads: {}, notes: `bedroom ${o.theme} ${o.lit ? 'lit' : 'night'}: sitting on the bed edge behind the toy chest` }; };
// s = SITTING on the bed edge with the legs + feet in view (no toy chest; the people use seated poses): a wider, lower camera
const bedS = (o) => (K) => { const R = bedroom(K, o); return { stage: bedStage(o), add: [...R.B, ...R.bedBack, ...R.bedBody, ...R.blanket, ...R.duvet], cam: { pos: [-0.1, 1.05, 2.3], look: [-0.3, 0.82, -1.2], fov: 50 }, focus: 3.2, exposure: o.lit ? 1.0 : 1.1,
  points: { ...BED_PTS, seat: [-0.3, 0.54, -0.95], feet: [-0.3, 0, -0.6] }, quads: {}, notes: `bedroom ${o.theme} ${o.lit ? 'lit' : 'night'}: sitting on the bed edge (seat), legs + feet in view` }; };
const bedB = (o) => (K) => { const R = bedroom(K, o); return { stage: bedStage(o), layers: ['blanket'], add: [...R.B, ...R.bedBack, ...R.bedBody, grp(K.THREE, 'blanket', R.blanket), ...R.chest], cam: { pos: [-0.2, 1.5, 0.55], look: [-1.0, 0.66, -1.55], fov: 50 }, focus: 2.2, exposure: o.lit ? 1.0 : 1.12, points: BED_PTS, quads: {}, notes: `bedroom ${o.theme} ${o.lit ? 'lit' : 'night'}: lying in bed, head on the pillow (lieHead), blanket layer` }; };

// ================= THE DINER: an eating-contest table (mid) with the contestants behind it =================
function diner(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [];
  { const f = ground(10, 10, '#ffffff'); f.material = mat('#ffffff', { map: checkTex(K, '#F2EDE4', '#2A2A33', 8, [6, 6]) }); B.push(f); }
  const wallM = mat('#ffffff', { map: noiseTex(K, o.wall || '#C8463E', 0.05, [3, 2], 4) });
  B.push(box(10, 3.2, 0.15, wallM, 0, 1.6, -3.2), box(0.15, 3.2, 10, wallM, -3.0, 1.6, 0), box(0.15, 3.2, 10, wallM, 3.0, 1.6, 0), box(10, 0.12, 10, mat('#3A2E2E'), 0, 3.2, 0));
  B.push(box(10, 1.0, 0.05, mat('#F2EDE4'), 0, 0.5, -3.12), box(10, 0.06, 0.08, mat('#C9CED6', { metalness: 0.5, roughness: 0.3 }), 0, 1.02, -3.1));   // the wainscot + chrome strip
  // the back counter with stools + pie case + the coffee machine
  B.push(box(4.6, 0.95, 0.6, mat('#E8E2D6'), 0.2, 0.48, -2.55), box(4.7, 0.06, 0.7, mat('#C9CED6', { metalness: 0.5, roughness: 0.3 }), 0.2, 0.98, -2.55));
  for (let i = 0; i < 6; i++) { const x = -1.8 + i * 0.75; B.push(cyl(0.2, 0.2, 0.08, mat('#D8323C'), x, 0.72, -2.05, 24), cyl(0.03, 0.03, 0.68, mat('#C9CED6', { metalness: 0.6, roughness: 0.3 }), x, 0.36, -2.05)); }
  B.push(box(0.7, 0.45, 0.4, mat('#DDEEF2', { transparent: true, opacity: 0.7 }), 1.6, 1.25, -2.6)); for (let i = 0; i < 3; i++) B.push(cyl(0.12, 0.12, 0.06, mat(['#E8A040', '#C84A6A', '#F2D06A'][i]), 1.4 + i * 0.2, 1.1, -2.6, 20));
  B.push(box(0.4, 0.5, 0.35, mat('#3A3F4A'), -2.1, 1.25, -2.65), box(0.2, 0.06, 0.2, mat('#C9CED6'), -1.3, 1.02, -2.5));
  // the neon sign over the counter + a banner (the place in the picture)
  B.push(K.plane(1.9, 0.42, new THREE.MeshBasicMaterial({ map: signTex(K, o.banner || 'HOT PEPPER CHALLENGE', '#1A1420', '#FFD24A', 1024, 220, 96) }), 0, 2.45, -3.1));
  B.push(fairy(K, -2.8, 2.8, 2.95, -3.08, 0.08, 26, ['#FF4A5A', '#FFD24A', '#4AE0FF']));
  for (const x of [-2.0, 2.0]) B.push(K.plane(0.9, 0.3, new THREE.MeshBasicMaterial({ map: signTex(K, x < 0 ? 'EAT' : 'OPEN', '#120E18', x < 0 ? '#FF5A6A' : '#4AE0FF', 256, 96, 64) }), x, 2.0, -3.1));
  B.push(box(1.3, 0.75, 0.04, mat('#22262E'), -0.9, 1.75, -3.1)); for (let i = 0; i < 5; i++) B.push(box(0.9 - (i % 2) * 0.25, 0.05, 0.01, mat('#F2EDE4'), -1.0, 1.98 - i * 0.11, -3.07));   // a menu board (lines, no words)
  B.push(...backWindow(K, 1.05, 1.75, -3.1, 1.1, 0.75, { sky: { top: '#0b1230', mid: '#3a2f6a', low: '#d06a5a' }, frame: '#C9CED6' }));
  // pendant lamps
  for (const x of [-1.4, 0, 1.4]) B.push(cyl(0.005, 0.005, 0.7, mat('#2B2F38'), x, 2.85, -1.2), K.cone(0.2, 0.18, mat('#D8323C'), x, 2.45, -1.2, 20).rotateX(Math.PI), K.sphere(0.06, emis(K, '#fff3c0', 2.6), x, 2.38, -1.2));
  // booths on the side walls (far)
  for (const s of [-1, 1]) B.push(box(0.6, 0.9, 1.3, mat('#D8323C'), s * 2.55, 0.45, -1.5), box(0.15, 0.6, 1.3, mat('#B02A33'), s * 2.82, 1.0, -1.5), box(0.8, 0.05, 1.0, mat('#F2EDE4'), s * 2.1, 0.78, -1.5));
  // MID: the contest table (long, in front of the contestants) + plates, peppers, milk, water, a timer
  const T = [box(2.6, 0.06, 0.8, mat('#ffffff', { map: checkTex(K, '#E8404A', '#F7F2EA', 8, [10, 3]) }), 0, 0.76, -0.55), box(2.62, 0.7, 0.04, mat('#ffffff', { map: checkTex(K, '#D8323C', '#F2EDE4', 8, [6, 1]) }), 0, 0.42, -0.16)];
  for (const sx of [-(o.seat ?? 0.85), 0, o.seat ?? 0.85]) { T.push(cyl(0.17, 0.15, 0.025, mat('#FFFFFF'), sx, 0.8, -0.5, 28), cyl(0.04, 0.035, 0.16, mat('#F7F7F2', { transparent: true, opacity: 0.85 }), sx + 0.3, 0.87, -0.62, 16), cyl(0.038, 0.033, 0.11, mat('#FFFFFF'), sx + 0.3, 0.86, -0.62, 16));
    if (sx) for (let k = 0; k < 2; k++) { const p = blob(K, 0.05, 0.035, 0.035, '#D8203A', sx - 0.04 + k * 0.08, 0.83, -0.48 + k * 0.03, 0.4); T.push(p, cyl(0.006, 0.008, 0.03, mat('#2E8B3E'), sx - 0.09 + k * 0.08, 0.84, -0.48 + k * 0.03).rotateZ(1.3)); } }
  T.push(box(0.22, 0.12, 0.12, mat('#2B2F38'), 1.15, 0.85, -0.75), box(0.18, 0.07, 0.01, emis(K, '#FF3A2A', 1.6), 1.15, 0.86, -0.688));
  // the crowd stand-ins far back are drawn in 2D by the spec (calm); here only the room
  const Ls = [light(K, 'point', '#FFE0B8', 5, [0, 2.6, -0.6], { dist: 8 }), light(K, 'spot', '#FFD8A0', 6, [0, 2.4, -0.2], { at: [0, 0.8, -0.6], angle: 0.7, pen: 0.6, dist: 5, shadow: true }), light(K, 'point', '#FF4A6A', 1.2, [0, 2.4, -2.9], { dist: 4 }), light(K, 'point', '#4AE0FF', 0.8, [2.0, 2.0, -2.9], { dist: 3 })];
  return { B: [...B, ...Ls], T };
}
const DINER_STAGE = { mood: 'interiorWarm', fov: 46, fog: [6, 18], fogColor: '#6a3a40', ambient: 1.6, ambientSky: '#ffe0d0', keyColor: '#ffd8a8', keyIntensity: 2.0, keyPos: [1.6, 4.2, 3], shadowSize: 5, bloom: 0.65, bloomThreshold: 0.76, dof: 0.012, sat: 1.25, con: 1.06, shadowTint: '#5a2a4a', highTint: '#ffd8a8' };
const DINER_PTS = { head: [0, 1.32, -0.98], chest: [0, 1.04, -0.98], belly: [0, 0.86, -0.98], headL: [-0.85, 1.3, -1.0], headR: [0.85, 1.3, -1.0], tableTop: [0, 0.79, -0.5], plate: [0, 0.81, -0.5], plateL: [-0.85, 0.81, -0.5], plateR: [0.85, 0.81, -0.5], milk: [0.3, 0.92, -0.62], timer: [1.15, 0.86, -0.69], banner: [0, 2.45, -3.08], neck: [0, 1.18, -0.98] };
const dinerA = (o = {}) => (K) => { const R = diner(K, o); return { stage: DINER_STAGE, layers: ['mid'], add: [...R.B, grp(K.THREE, 'mid', R.T)], cam: { pos: [0.05, 1.42, 1.45], look: [0, 1.18, -1.2], fov: 50 }, focus: 2.45, exposure: 1.0, points: DINER_PTS, quads: {}, notes: 'diner: the contest table, three seats (head, headL, headR), banner behind' }; };
const dinerB = (o = {}) => (K) => { const R = diner(K, o); return { stage: DINER_STAGE, layers: ['mid'], add: [...R.B, grp(K.THREE, 'mid', R.T)], cam: { pos: [1.15, 1.36, 0.75], look: [-0.15, 1.16, -1.1], fov: 46 }, focus: 2.15, exposure: 1.0, points: DINER_PTS, quads: {}, notes: 'diner: three-quarter from the right, close on the middle seat' }; };

// ================= THE HUNTING CAMP (forest): the tent + campfire outside (a), inside the tent in a sleeping bag (b) =================
function camp(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [], night = !o.day;
  { const f = ground(40, 40, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, night ? '#3A4A36' : '#5A7A46', 0.1, [10, 10], 8) }); B.push(f); }
  const r = rng(31);
  for (let i = 0; i < 40; i++) { const a = r() * Math.PI - Math.PI, d = 6 + r() * 12, x = Math.cos(a) * d * 1.3, z = -2 + Math.sin(a) * d; if (z > -2.5 && Math.abs(x) < 4) continue; const s = 0.8 + r() * 0.9;
    B.push(K.cone(0.9 * s, 3.6 * s, mat(night ? ['#1E3A34', '#24433A', '#183028'][i % 3] : ['#2E6A4A', '#3A7A52', '#285E42'][i % 3], { flat: true }), x, 1.8 * s, z, 7), cyl(0.09 * s, 0.12 * s, 0.6 * s, mat('#4A3426'), x, 0.3 * s, z, 6)); }
  if (night) { const sky = K.canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05081c'); gr.addColorStop(1, '#25305e'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const q = rng(4); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,240,${0.3 + 0.7 * q()})`; g.fillRect(q() * w, q() * h * 0.85, 1 + q() * 2.2, 1 + q() * 2.2); } g.fillStyle = '#FFF3D0'; g.beginPath(); g.arc(w * 0.66, h * 0.22, 26, 0, 7); g.fill(); });
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: sky, fog: false })); sp.position.set(0, 12, -24); B.push(sp); }
  // rocks + grass tufts
  for (let i = 0; i < 14; i++) { const x = -3 + r() * 6, z = -3.2 + r() * 2.6; B.push(blob(K, 0.12 + r() * 0.18, 0.08 + r() * 0.1, 0.12 + r() * 0.15, night ? '#5A5E6A' : '#8A8E96', x, 0.04, z)); }
  // the tent (A-frame) behind-left, door open, a lantern glow inside
  { const tc = o.tent || '#E8792E', tx = -1.35, tz = -3.0, w = 1.8, h = 1.3, d = 2.0, sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(0, h); sh.lineTo(w / 2, 0); sh.lineTo(-w / 2, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), m = new THREE.Mesh(geo, mat(tc)); m.position.set(tx, 0, tz - d / 2); m.castShadow = m.receiveShadow = true; B.push(m);
    const door = new THREE.Shape(); door.moveTo(-0.38, 0); door.lineTo(0, 0.95); door.lineTo(0.38, 0); door.lineTo(-0.38, 0); const dm = new THREE.Mesh(new THREE.ShapeGeometry(door), emis(K, '#3A1A10', night ? 0.8 : 0.1, { emissive: new THREE.Color(night ? '#FFB060' : '#2A1A10') })); dm.position.set(tx, 0.005, tz + d / 2 + 0.005); B.push(dm);
    B.push(cyl(0.015, 0.015, 1.45, mat('#5A606A'), tx, 0.72, tz + d / 2 + 0.05)); }
  // the campfire (center front), log seat behind it, gear: a backpack, a cooler, an orange hunter cap on the log, binoculars
  const fire = [], fx = 0.62, fz = -0.7;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; fire.push(blob(K, 0.09, 0.07, 0.08, '#6A6E78', fx + Math.cos(a) * 0.3, 0.05, fz + Math.sin(a) * 0.3)); }
  for (let i = 0; i < 3; i++) fire.push(cyl(0.04, 0.05, 0.5, mat('#5A3A26'), fx, 0.08, fz).rotateZ(Math.PI / 2).rotateY(i * 1.05));
  for (const [s, c, I, dx] of [[0.8, '#E8501A', 1.1, 0], [0.6, '#FF8A1A', 1.3, 0.06], [0.5, '#FF7A1A', 1.2, -0.07], [0.32, '#FFC84A', 1.5, 0.01]]) fire.push(K.cone(0.13 * s + 0.02, 0.45 * s, emis(K, c, I), fx + dx, 0.1 + 0.22 * s, fz, 7));
  fire.push(cyl(0.005, 0.005, 0.9, mat('#3A3F4A'), fx - 0.3, 0.45, fz), cyl(0.005, 0.005, 0.9, mat('#3A3F4A'), fx + 0.3, 0.45, fz), cyl(0.006, 0.006, 0.66, mat('#3A3F4A'), fx, 0.88, fz).rotateZ(Math.PI / 2), cyl(0.1, 0.09, 0.12, mat('#2B2F38'), fx, 0.74, fz, 16));   // a pot on a tripod bar
  B.push(cyl(0.2, 0.2, 1.7, mat('#ffffff', { map: woodTex(K, '#7A5236') }), 0.1, 0.2, -1.3).rotateZ(Math.PI / 2), cyl(0.2, 0.2, 0.02, mat('#C9A070'), 0.96, 0.2, -1.3).rotateZ(Math.PI / 2));
  B.push(box(0.36, 0.5, 0.24, mat('#4A6A3A'), 1.35, 0.25, -1.6), box(0.3, 0.2, 0.06, mat('#3A5A2E'), 1.35, 0.3, -1.47), box(0.55, 0.36, 0.36, mat('#2F6FB8'), -1.6, 0.18, -0.9), box(0.57, 0.05, 0.38, mat('#F2F2F2'), -1.6, 0.38, -0.9));
  B.push(blob(K, 0.09, 0.05, 0.09, '#FF6A1A', 0.78, 0.43, -1.3), box(0.12, 0.07, 0.06, mat('#22262E'), -0.6, 0.43, -1.3));
  const Ls = night ? [light(K, 'point', '#FF9A40', 4.5, [fx, 0.55, fz], { dist: 6, shadow: true }), light(K, 'point', '#FFB060', 1.4, [-0.9, 0.6, -2.0], { dist: 2.5 }), light(K, 'dir', '#6A88FF', 1.0, [-3, 6, -8], { at: [0, 0, -1] })]
    : [light(K, 'dir', '#FFE8C0', 2.4, [3, 7, 4], { at: [0, 0, -1.5], shadow: true }), light(K, 'point', '#FF9A40', 2, [fx, 0.5, fz], { dist: 3 })];
  return { B: [...B, ...Ls], fire };
}
const campStage = (o) => o.day ? { mood: 'golden', fov: 46, fog: [8, 30], fogColor: '#9ab8c8', sky: ['#5a9ae8', '#a8d0f0', '#f2e2c0'], ambient: 1.4, ambientSky: '#d0e4ff', keyColor: '#ffe8c0', keyIntensity: 2.0, keyPos: [3, 7, 4], shadowSize: 6, bloom: 0.5, bloomThreshold: 0.82, dof: 0.012, sat: 1.2, con: 1.05, shadowTint: '#2a4a6a', highTint: '#ffe0b0' }
  : { mood: 'night', fov: 46, fog: [5, 22], fogColor: '#141a36', sky: ['#060a20', '#141c44', '#2a2a5a'], ambient: 0.85, ambientSky: '#6a7ad8', keyColor: '#8aa0ff', keyIntensity: 0.5, keyPos: [-3, 6, -8], shadowSize: 6, bloom: 0.8, bloomThreshold: 0.7, dof: 0.014, sat: 1.25, con: 1.08, shadowTint: '#1a2a6a', highTint: '#ffb070' };
const CAMP_PTS = { head: [0.05, 1.02, -1.3], chest: [0.05, 0.78, -1.3], seat: [0.05, 0.4, -1.3], fire: [0.62, 0.3, -0.7], tent: [-1.35, 0.6, -2.0], cap: [0.78, 0.45, -1.3], floor: [0.05, 0, -1.3] };
const campA = (o = {}) => (K) => { const R = camp(K, o); return { stage: campStage(o), layers: ['mid'], add: [...R.B, grp(K.THREE, 'mid', R.fire)], cam: { pos: [0.15, 1.3, 1.6], look: [-0.05, 0.9, -1.6], fov: 50 }, focus: 2.9, exposure: o.day ? 1.0 : 1.15, points: CAMP_PTS, quads: {}, notes: `hunting camp ${o.day ? 'day' : 'night'}: sitting on the log behind the fire, the tent behind-left` }; };
// b: inside the tent: sloped orange walls, a sleeping bag (blanket layer), a lantern, the door flap open to the dark forest
function tentIn(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, B = [], tc = o.tent || '#E8792E';
  { const f = ground(4, 4, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, '#6A5A4A', 0.08, [3, 3]) }); f.position.y = 0.002; B.push(f); }
  for (const s of [-1, 1]) { const p = K.plane(2.7, 1.68, mat('#ffffff', { map: noiseTex(K, tc, 0.06, [3, 2], 12), side: THREE.DoubleSide }), s * 0.475, 0.69, -1.2); p.rotation.y = Math.PI / 2; p.rotateX(-s * 0.6); B.push(p); }
  B.push(K.plane(2.4, 1.6, mat('#ffffff', { map: noiseTex(K, '#C8662A', 0.06, [2, 2], 13), side: THREE.DoubleSide }), 0, 0.7, -2.4));
  B.push(box(0.03, 1.4, 0.03, mat('#5A606A'), 0, 0.7, -2.35), box(0.02, 0.02, 2.6, mat('#5A606A'), 0, 1.38, -1.2));
  B.push(cyl(0.07, 0.08, 0.2, mat('#2B2F38'), 0.42, 0.1, -1.9), K.sphere(0.06, emis(K, '#FFD28A', 3.2), 0.42, 0.24, -1.9));
  B.push(blob(K, 0.3, 0.1, 0.18, '#E8E2D0', -0.05, 0.12, -2.05));   // the pillow (jacket roll)
  const bag = [blob(K, 0.32, 0.14, 0.9, o.bag || '#3A6AA8', 0, 0.13, -1.25), ...[0, 1, 2, 3, 4].map((i) => blob(K, 0.3, 0.02, 0.012, '#2A5A98', 0, 0.255 - Math.abs(i - 2) * 0.012, -1.6 + i * 0.18)), box(0.5, 0.06, 1.6, mat(o.bag || '#3A6AA8'), 0, 0.06, -1.2), blob(K, 0.3, 0.09, 0.12, '#2A5A98', 0, 0.2, -1.85)];
  const Ls = [light(K, 'point', '#FFC070', 3.2, [0.42, 0.5, -1.9], { dist: 4, shadow: true }), light(K, 'dir', '#5A78E8', 0.6, [0, 2, 3], { at: [0, 0, -1.5] })];
  return { B: [...B, ...Ls], bag }; }
const campB = (o = {}) => (K) => { const R = tentIn(K, o); return { stage: { ...campStage({}), fog: [3, 12], ambient: 0.9 }, layers: ['blanket'], add: [...R.B, grp(K.THREE, 'blanket', R.bag)], cam: { pos: [0.28, 0.92, 0.15], look: [-0.02, 0.15, -1.85], fov: 52 }, focus: 1.95, exposure: 1.1,
  points: { lieHead: [0, 0.2, -1.92], lieChest: [0, 0.17, -1.55], lantern: [0.42, 0.24, -1.9] }, quads: {}, notes: 'inside the tent: asleep in the sleeping bag (lieHead), lantern glow' }; };


// ================= ER v2 (BUILD ORDER #0, boss 11-25: "the best set in the library"): the same room, fully dressed, the head point ON the pillow,
// the blanket folded up to the chin, 4 angles (three-quarter, doctor side, low side, wide establishing with a nurse spot) x day / night =================
function erDress(K, o = {}) { const { THREE, box, cyl, mat } = K, B = [];
  for (let i = 0; i < 12; i++) B.push(box(1.22, 0.035, 0.02, mat('#F2F4F6'), -1.45, 2.36 - i * 0.115, -2.9).rotateX(0.5));   // window blinds, half open
  B.push(box(0.04, 0.9, 0.02, mat('#C9CED6'), -2.0, 1.9, -2.88));
  // headwall equipment: an oxygen flowmeter, a suction canister, a BP cuff basket, the nurse-call cord
  B.push(box(0.12, 0.2, 0.08, mat('#E8EEF0'), -0.42, 1.68, -2.92), cyl(0.03, 0.03, 0.12, mat('#9FE8C0', { transparent: true, opacity: 0.8 }), -0.42, 1.72, -2.86), K.sphere(0.02, mat('#2F9E5B'), -0.42, 1.78, -2.85));
  B.push(cyl(0.07, 0.07, 0.2, mat('#DDEFF8', { transparent: true, opacity: 0.85 }), 0.42, 1.7, -2.88), cyl(0.075, 0.075, 0.03, mat('#5A606A'), 0.42, 1.81, -2.88), box(0.24, 0.14, 0.12, mat('#4A6A8A'), 0.75, 1.62, -2.9));
  B.push(cyl(0.006, 0.006, 0.7, mat('#8F98A3'), 0.3, 1.1, -2.6).rotateX(0.6));
  // a rolling bedside table across the foot of the bed with a cup + a tray, a visitor jacket on the chair, a wall TV, a sanitizer dispenser, a whiteboard
  B.push(box(0.75, 0.04, 0.38, mat('#E2D2B8'), 0.75, 1.0, -1.15), cyl(0.02, 0.02, 0.95, mat('#8F98A3'), 1.08, 0.5, -1.15), box(0.5, 0.04, 0.4, mat('#5A606A'), 1.08, 0.04, -1.15), cyl(0.035, 0.03, 0.1, mat('#F2F2F2'), 0.6, 1.07, -1.1), box(0.3, 0.02, 0.22, mat('#7FB0D8'), 0.85, 1.03, -1.18));
  { const j = K.sphere(1, mat(o.jacket || '#C8502E'), 1.9, 0.56, -1.42); j.scale.set(0.24, 0.1, 0.22); B.push(j); }
  B.push(box(0.05, 0.05, 0.4, mat('#3A3F4A'), 1.75, 2.35, -2.75), box(0.62, 0.38, 0.05, mat('#1A1D24'), 1.75, 2.28, -2.52), box(0.56, 0.32, 0.01, emis(K, o.night ? '#3A5A9A' : '#4A7AB8', o.night ? 1.0 : 0.5), 1.75, 2.28, -2.495));
  B.push(box(0.1, 0.18, 0.08, mat('#F2F2F2'), 2.5, 1.3, -2.0), box(0.06, 0.04, 0.06, mat('#3FA8D8'), 2.5, 1.2, -1.97));
  { const wb = K.plane(0.9, 0.6, mat('#ffffff', { map: K.canvasTex(256, 170, (g, w, h) => { g.fillStyle = '#FAFAF6'; g.fillRect(0, 0, w, h); g.lineWidth = 5; for (const [c, y] of [['#2F6FB8', 30], ['#2F9E5B', 70], ['#D84A3A', 110]]) { g.strokeStyle = c; g.beginPath(); g.moveTo(20, y); for (let x = 20; x < w - 20; x += 12) g.lineTo(x, y + 6 * Math.sin(x * 0.3)); g.stroke(); } g.strokeStyle = '#9AA3AD'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); }) }), 2.52, 1.6, -0.9); wb.rotation.y = -Math.PI / 2; B.push(wb); }
  // ceiling light panels + a vitals cart by the bed (left)
  for (const z of [-0.6, -2.0]) B.push(box(0.8, 0.03, 0.5, emis(K, '#FFF8E8', o.night ? 0.3 : 1.2), 0.3, 2.93, z));
  B.push(box(0.36, 0.5, 0.3, mat('#D6DEE4'), -0.9, 0.95, -1.4), box(0.3, 0.22, 0.05, mat('#2B2F38'), -0.9, 1.34, -1.4), box(0.26, 0.17, 0.01, emis(K, '#0d4a24', 1.2), -0.9, 1.34, -1.37), cyl(0.02, 0.02, 0.7, mat('#8F98A3'), -0.9, 0.35, -1.4));
  return B; }
const ER2_PTS = { ...ER_PTS, head: [0, 0.93, -2.26], chest: [0, 0.86, -1.9], nurse: [1.0, 1.62, -0.85], nurseFeet: [1.0, 0, -0.85], cart: [-0.9, 1.34, -1.37] };
const er2 = (o, cam, layers, notes) => (K) => { const R = erRoom(K, { ...o, fold: 2.12 }), D = erDress(K, o), mid = layers[0] === 'mid';
  return { stage: erStage(o), layers, add: [...R.B, ...D, ...(mid ? [...R.rails, grp(K.THREE, 'mid', R.bedBody, R.blanketM)] : [...R.bedBody, grp(K.THREE, 'blanket', R.blanketM), grp(K.THREE, 'rails', R.rails)])], cam, focus: o.focus || 2.3, exposure: o.expo ?? (o.day ? 0.86 : 0.84), points: ER2_PTS, quads: ER_Q, notes }; };
const ER2 = { wall: '#8FB8B0', curtain: '#4E86A8', curtain2: '#6A9AC0', blanket: '#5E8FD0', trim: '#4F7A74', accent: '#FFE8C8', day: 1, warm: 4.5, bloom: 0.22, bloomT: 0.93, expo: 0.76 }, ER2N = { ...ER2, day: 0, night: 1, warm: 6, expo: 0.74 };   // less bloom + exposure: the white bed was blown out   // a softer warm pool: the bed was blown out at 7.5-16
const ER2_CAMS = { a: { pos: [1.3, 1.5, -0.6], look: [-0.2, 1.38, -2.6], fov: 50 }, b: { pos: [2.05, 1.55, 0.55], look: [-0.42, 1.18, -2.05], fov: 46 }, c: { pos: [1.5, 1.42, -1.3], look: [-0.35, 1.0, -2.45], fov: 52 }, w: { pos: [2.3, 1.75, 1.9], look: [-0.1, 1.05, -1.8], fov: 52 } };
export const anglesER2 = {};
for (const [k, c] of Object.entries(ER2_CAMS)) for (const [sfx, o] of [['', ER2], ['_night', ER2N]]) anglesER2['er2_' + k + sfx] = er2({ ...o, focus: k === 'w' ? 3.6 : k === 'b' ? 3.4 : 2.2 }, c, k === 'b' || k === 'w' ? ['mid'] : ['blanket', 'rails'], `ER v2 ${k}${sfx}`);
// the diner with the side seats INSIDE this camera's view (diner_a's +-0.85 m seats were off the plate): seats at +-0.5 m
// ================= the D sets, kept for reuse (copies of sets195d's dorm + hall would go here; for now import their plates from _work/plates_d) =================
export const angles = {
  er_kid_a: erA(ER_KID), er_kid_b: erB(ER_KID), er_adult_a: erA(ER_ADULT), er_adult_b: erB(ER_ADULT),
  bed_kid_a: bedA({ theme: 'kid', lit: 1 }), bed_kid_b: bedB({ theme: 'kid', lit: 1 }),
  bed_teen_a: bedA({ theme: 'teen', lit: 1 }), bed_teen_a_dark: bedA({ theme: 'teen' }), bed_teen_b_dark: bedB({ theme: 'teen' }), bed_teen_b: bedB({ theme: 'teen', lit: 1 }),
  diner_a: dinerA(), diner_b: dinerB(),
  camp_a: campA(), camp_a_day: campA({ day: 1 }), camp_b: campB(),
  // camp_c: the same camp from the right, closer (a second angle so a camp scene can change pictures every phrase)
  camp_c: (K) => ({ ...campA()(K), cam: { pos: [1.25, 1.12, 0.15], look: [-0.05, 0.98, -1.4], fov: 48 }, focus: 2.0, notes: 'hunting camp night, from the right, closer' }),
  camp_c_day: (K) => ({ ...campA({ day: 1 })(K), cam: { pos: [1.25, 1.12, 0.15], look: [-0.05, 0.98, -1.4], fov: 48 }, focus: 2.0, notes: 'hunting camp day, from the right, closer' }),
  // variants so a batch never repeats a room (s198: an adult's room in terracotta + teal; a night ER in violet + green)
  bed_adult_a: bedA({ theme: 'teen', lit: 1, wall: '#B0705A', blanket: '#3A7A6A' }), bed_adult_a_dark: bedA({ theme: 'teen', wall: '#5A3A44', blanket: '#2A5A50' }),
  ...anglesER2,
  diner2_a: (K) => { const A = dinerA({ seat: 0.5 })(K); return { ...A, points: { ...A.points, headL: [-0.5, 1.3, -1.0], headR: [0.5, 1.3, -1.0], plateL: [-0.5, 0.81, -0.5], plateR: [0.5, 0.81, -0.5] }, notes: 'diner v2: three seats in view (+-0.5 m)' }; },
  bed_kid_s: bedS({ theme: 'kid', lit: 1 }), bed_teen_s: bedS({ theme: 'teen', lit: 1 }), bed_teen_s_dark: bedS({ theme: 'teen' }), bed_adult_s: bedS({ theme: 'teen', lit: 1, wall: '#B0705A', blanket: '#3A7A6A' }),
  er_alt_a: erA({ wall: '#8E8AB8', curtain: '#5E9A6A', curtain2: '#7AB88A', blanket: '#C88A5A', trim: '#5A5A8A', accent: '#FFE0C0' }), er_alt_b: erB({ wall: '#8E8AB8', curtain: '#5E9A6A', curtain2: '#7AB88A', blanket: '#C88A5A', trim: '#5A5A8A', accent: '#FFE0C0' }),
};

// ================= THE HOME KITCHEN (builder 4, 2026-11-26): s202 choking (the chair back), s201 pasta (counter + microwave), + the other kitchen titles =================
// Saturated GOLD structure: warm saffron walls vs deep teal cabinets + cobalt tiles (complementary), a mint fridge, red chairs as the accent.
// Layout (1 m units): back wall z -2.6 (counter run x -2.3..0.5, the window over the sink at x -0.65, the fridge at x 1.0), the table centre (0.2, -0.6),
// HIS chair behind the table (0, -1.22) facing the camera, the KEY chair pulled out at the left (-0.9, -0.42) facing +x (its back rail at x -1.1).
// Leftovers, the steak plate, a phone are 2D props drawn by the spec (points counterL / plate / phone). Layers: 'mid' = the table + the end chair, 'chair' = the key chair.
function kChair(K, x, z, ry, col, solid = false) { const { THREE, box, mat } = K, g = new THREE.Group(), m = mat(col), d = mat('#7A2418');
  for (const p of [box(0.44, 0.05, 0.44, m, 0, 0.46, 0), box(0.4, 0.02, 0.4, mat('#F2D7A8'), 0.01, 0.495, 0), ...[[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].map(([a, b]) => box(0.045, 0.46, 0.045, d, a, 0.23, b))]) g.add(p);
  // solid = the KEY chair (builder 5, 11-26): a SOLID back panel seat-to-rail, 0.52 wide, so a standing big-head rig hung on the rail has its legs hidden behind it
  if (solid) for (const p of [box(0.05, 0.47, 0.52, m, -0.2, 0.735, 0), box(0.012, 0.34, 0.38, mat(shadeC(col, 0.16)), -0.172, 0.72, 0), box(0.07, 0.07, 0.56, m, -0.2, 0.955, 0)]) g.add(p);
  else for (const p of [box(0.045, 0.54, 0.045, m, -0.2, 0.72, -0.19), box(0.045, 0.54, 0.045, m, -0.2, 0.72, 0.19), box(0.06, 0.1, 0.44, m, -0.2, 0.94, 0), box(0.035, 0.06, 0.4, m, -0.2, 0.74, 0)]) g.add(p);
  g.position.set(x, 0, z); g.rotation.y = ry; return g; }
const shadeC = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };
const hypot3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function kitchen(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [], nt = !!o.night;
  const wall = o.wall || (nt ? '#5B3C78' : '#E9A23B'), cab = o.cab || (nt ? '#17566A' : '#16756E'), tile = o.tile || (nt ? '#2440A0' : '#2A52C4'), chairC = o.chair || '#D9452F', fridgeC = o.fridge || '#8FD8C4';
  const gold = mat('#F2D27A', { metalness: 0.6, roughness: 0.3 }), chrome = mat('#E8EEF2', { metalness: 0.7, roughness: 0.25 });
  { const f = ground(9, 9, '#ffffff'); f.material = mat('#ffffff', { map: checkTex(K, nt ? '#8A3A3A' : '#C04A30', nt ? '#C8B8C8' : '#E8C48E', 8, [7, 7]) }); B.push(f); }
  const wallM = mat('#ffffff', { map: noiseTex(K, wall, 0.05, [3, 2], 11) });
  B.push(box(9, 2.8, 0.15, wallM, 0, 1.4, -2.68), box(0.15, 2.8, 9, wallM, -2.45, 1.4, 0), box(0.15, 2.8, 9, wallM, 2.45, 1.4, 0), box(9, 0.12, 9, mat(nt ? '#2A2040' : '#F4EADA'), 0, 2.8, 0));
  B.push(K.plane(2.8, 0.55, mat('#ffffff', { map: tileTex(K, tile, '#F4F0FF', 8, [6, 1.2]) }), -0.9, 1.2, -2.6));          // the cobalt backsplash
  // base cabinets + a butcher-block counter along the back wall, x -2.3..0.5
  B.push(box(2.8, 0.86, 0.62, mat(cab), -0.9, 0.43, -2.3), box(2.86, 0.06, 0.68, mat('#ffffff', { map: woodTex(K, '#C88A50', [3, 1]) }), -0.9, 0.89, -2.28), box(2.8, 0.1, 0.56, mat('#0E2E30'), -0.9, 0.05, -2.24));
  for (let i = 0; i < 6; i++) { const x = -2.08 + i * 0.47; B.push(box(0.43, 0.66, 0.02, mat(shadeC(cab, 0.12)), x, 0.47, -1.985), box(0.1, 0.025, 0.03, gold, x, 0.72, -1.97)); }
  // upper cabinets either side of the window (over the sink)
  for (const [x0, x1] of [[-2.3, -1.2], [-0.1, 0.5]]) { const w = x1 - x0, cx = (x0 + x1) / 2, n = Math.max(1, Math.round(w / 0.5)); B.push(box(w, 0.7, 0.36, mat(cab), cx, 1.92, -2.44));
    for (let i = 0; i < n; i++) B.push(box(w / n - 0.05, 0.6, 0.02, mat(shadeC(cab, 0.12)), x0 + (i + 0.5) * w / n, 1.92, -2.255), box(0.025, 0.1, 0.03, gold, x0 + (i + 0.5) * w / n + (i % 2 ? -0.17 : 0.17), 1.74, -2.24)); }
  B.push(...backWindow(K, -0.65, 1.78, -2.6, 0.9, 0.72, { day: false, sky: nt ? { top: '#06081e', mid: '#1a1e50', low: '#3a2e70' } : { top: '#2a2a78', mid: '#b05a8a', low: '#ffb070' }, curtain: nt ? '#C84A6A' : '#E8503A', frame: '#F4F0FF' }));
  // the sink + faucet under the window, a plant on the sill
  B.push(box(0.6, 0.02, 0.42, mat('#AEB8C4', { metalness: 0.6, roughness: 0.35 }), -0.65, 0.925, -2.3), cyl(0.018, 0.018, 0.3, chrome, -0.65, 1.07, -2.5), box(0.03, 0.03, 0.18, chrome, -0.65, 1.21, -2.42));
  B.push(cyl(0.07, 0.06, 0.12, mat('#E8603A'), -0.3, 1.47, -2.5, 16), blob(K, 0.12, 0.1, 0.1, '#3FAF5A', -0.3, 1.6, -2.5));
  // the MICROWAVE on the counter (left): cream body, a dark door glass, a keypad + a green clock
  B.push(box(0.54, 0.31, 0.4, mat('#F0E8DA'), -1.85, 1.08, -2.36), box(0.36, 0.23, 0.01, nt ? emis(K, '#3A2A1A', 0.6) : mat('#1C1F26', { roughness: 0.2 }), -1.93, 1.08, -2.155), box(0.11, 0.23, 0.01, mat('#C8C0B2'), -1.66, 1.08, -2.155), box(0.07, 0.03, 0.005, emis(K, '#4AFF8A', 2.2), -1.66, 1.17, -2.148));
  for (let i = 0; i < 6; i++) B.push(box(0.022, 0.018, 0.005, mat('#5A5A66'), -1.685 + (i % 2) * 0.045, 1.12 - Math.floor(i / 2) * 0.035, -2.148));
  // the cooktop right of the sink (4 burners) + a red pot, a utensil crock, a fruit bowl
  B.push(box(0.6, 0.02, 0.5, mat('#22252C', { roughness: 0.3 }), 0.12, 0.93, -2.3)); for (const [a, b] of [[-0.13, -2.18], [0.13, -2.18], [-0.13, -2.42], [0.13, -2.42]]) B.push(cyl(0.08, 0.08, 0.005, mat('#3A3E48'), 0.12 + a, 0.943, b, 20));
  B.push(cyl(0.13, 0.12, 0.16, mat('#D8302A'), 0.26, 1.02, -2.42, 20), cyl(0.06, 0.05, 0.18, mat('#2A52C4'), -1.35, 1.01, -2.45, 14)); for (let i = 0; i < 3; i++) B.push(cyl(0.006, 0.006, 0.18, mat('#C9A070'), -1.37 + i * 0.02, 1.15, -2.45));
  B.push(cyl(0.15, 0.1, 0.07, mat('#F2F2EA'), -2.12, 0.96, -2.2, 20), K.sphere(0.05, mat('#F2C230'), -2.15, 1.01, -2.2), K.sphere(0.05, mat('#E8402A'), -2.08, 1.01, -2.18), K.sphere(0.045, mat('#7ACB3A'), -2.12, 1.03, -2.25));
  // the FRIDGE (mint, chrome handles, magnets + a kid's drawing) right of the counter
  B.push(box(0.82, 1.84, 0.7, mat(fridgeC), 1.0, 0.92, -2.27), box(0.8, 0.012, 0.02, mat(shadeC(fridgeC, -0.25)), 1.0, 1.28, -1.915), box(0.03, 0.42, 0.04, chrome, 0.68, 1.55, -1.9), box(0.03, 0.55, 0.04, chrome, 0.68, 0.85, -1.9));
  B.push(K.plane(0.24, 0.3, mat('#ffffff', { map: posterTex(K, '#FFFFFF', (g, w, h) => { g.fillStyle = '#F2C230'; g.beginPath(); g.arc(w * 0.72, h * 0.22, 18, 0, 7); g.fill(); g.fillStyle = '#3FAF5A'; g.fillRect(0, h * 0.78, w, h * 0.22); g.fillStyle = '#E8503A'; g.fillRect(w * 0.2, h * 0.45, w * 0.36, h * 0.33); g.beginPath(); g.moveTo(w * 0.14, h * 0.47); g.lineTo(w * 0.38, h * 0.26); g.lineTo(w * 0.62, h * 0.47); g.fill(); }) }), 1.12, 1.6, -1.914));
  for (let i = 0; i < 5; i++) B.push(box(0.05, 0.05, 0.015, mat(['#E8402A', '#F2C230', '#2A52C4', '#B05ADA', '#FF8A3A'][i]), 0.85 + (i % 3) * 0.17, 1.15 - Math.floor(i / 3) * 0.2 + (i % 2) * 0.05, -1.91));
  B.push(...wallClock(K, 1.85, 2.0, -2.6, 0.17));
  B.push(box(0.5, 0.03, 0.2, mat('#ffffff', { map: woodTex(K, '#A0683E') }), 1.9, 1.45, -2.52), cyl(0.06, 0.05, 0.1, mat('#E8603A'), 1.75, 1.52, -2.52, 14), blob(K, 0.09, 0.12, 0.08, '#3FAF5A', 1.75, 1.64, -2.52), cyl(0.05, 0.05, 0.16, mat('#F2C230'), 2.0, 1.55, -2.52, 14));
  // a pendant lamp over the table
  B.push(cyl(0.006, 0.006, 0.55, mat('#2B2F38'), 0.2, 2.53, -0.6), K.cone(0.26, 0.2, mat(nt ? '#F2C230' : '#2A52C4'), 0.2, 2.18, -0.6, 24).rotateX(Math.PI), K.sphere(0.07, emis(K, '#fff3c0', 3.0), 0.2, 2.1, -0.6));
  // the TABLE (mid layer): wood top, a red check runner, legs; chairs: HIS behind the table, one at the right end (mid), the KEY chair pulled out at the left
  const T = [box(1.3, 0.05, 0.86, mat('#ffffff', { map: woodTex(K, '#B0763E', [2, 1]) }), 0.2, 0.75, -0.6), box(1.32, 0.008, 0.3, mat('#ffffff', { map: checkTex(K, '#E8402A', '#F7F2EA', 8, [6, 2]) }), 0.2, 0.778, -0.6)];
  for (const [a, b] of [[-0.58, -0.36], [0.58, -0.36], [-0.58, 0.36], [0.58, 0.36]]) T.push(box(0.06, 0.73, 0.06, mat('#6A3E22'), 0.2 + a, 0.365, -0.6 + b));
  T.push(kChair(K, 1.02, -0.6, Math.PI, chairC));
  const hisChair = kChair(K, 0.0, -1.22, -Math.PI / 2, chairC), keyChair = [kChair(K, -0.9, -0.42, 0.12, chairC, true)];
  const Ls = nt ? [light(K, 'spot', '#FFC070', 7.5, [0.2, 2.1, -0.6], { at: [0.0, 0.7, -0.6], angle: 0.85, pen: 0.7, dist: 5, shadow: true }), light(K, 'point', '#FFB070', 1.6, [0.2, 1.9, -0.6], { dist: 4 }), light(K, 'dir', '#7E8CFF', 1.5, [-0.6, 2.5, -6], { at: [-0.4, 0.5, -1] }), light(K, 'point', '#4AFFB0', 0.5, [-1.85, 1.1, -1.9], { dist: 1.6 }), light(K, 'point', '#B07AFF', 1.2, [-1.6, 2.2, 0.8], { dist: 6 })]
    : [light(K, 'point', '#FFE6C0', 6.5, [0, 2.6, -0.6], { dist: 10 }), light(K, 'spot', '#FFD8A0', 5.5, [0.2, 2.1, -0.6], { at: [0.0, 0.7, -0.6], angle: 0.8, pen: 0.7, dist: 5, shadow: true }), light(K, 'dir', '#FFC8A8', 1.2, [-0.6, 2.5, -6], { at: [-0.4, 0.5, -1] }), light(K, 'point', '#FFF0D8', 3.5, [-0.9, 1.6, -1.6], { dist: 4 })];
  return { B: [...B, ...Ls, hisChair], T, keyChair };
}
const kitStage = (o) => o.night ? { mood: 'interiorWarm', fov: 48, fog: [5, 14], fogColor: '#2a1a48', ambient: 1.05, ambientSky: '#9a8ae0', keyColor: '#9aa8ff', keyIntensity: 0.7, keyPos: [-1.0, 4.0, -5.0], shadowSize: 5, bloom: 0.55, bloomThreshold: 0.8, dof: 0.01, sat: 1.28, con: 1.08, shadowTint: '#2a2a7a', highTint: '#ffc890' }
  : { mood: 'interiorWarm', fov: 48, fog: [7, 18], fogColor: '#7a4a3a', ambient: 1.9, ambientSky: '#ffe8d0', keyColor: '#ffe0b8', keyIntensity: 2.0, keyPos: [1.6, 4.2, 3.0], shadowSize: 5, bloom: 0.45, bloomThreshold: 0.84, dof: 0.01, sat: 1.25, con: 1.06, shadowTint: '#3a3a8a', highTint: '#ffd8a8' };
// points: seat* = sitting behind the table (head / chest / hip on the seat); plate = his dinner on the table in front of him;
// chairBack = the KEY chair's top rail (upper-belly height); chairFeet / chairHead = standing LEFT of it, facing +x (right);
// counterL = leftovers on the counter; counterHead / counterFeet = standing at the counter (in front of the microwave); mw = the microwave door
const KIT_PTS = { seatHead: [0.0, 1.3, -1.18], seatChest: [0.0, 1.02, -1.18], seatHip: [0.0, 0.52, -1.2], plate: [0.0, 0.785, -0.84], table: [0.2, 0.78, -0.6], tableL: [-0.4, 0.78, -0.6], phone: [0.55, 0.785, -0.5],
  chairBack: [-1.1, 0.99, -0.40], chairRailA: [-1.07, 0.99, -0.12], chairRailB: [-1.13, 0.99, -0.67], chairPanelBot: [-1.1, 0.5, -0.40], slamBody: [-1.32, 0.95, -0.5], chairSeat: [-0.88, 0.5, -0.42], chairFeet: [-1.42, 0, -0.42], chairHead: [-1.42, 1.62, -0.42], floor: [-0.3, 0, -0.1], floorFar: [1.6, 0, -0.9],
  counterL: [-1.25, 0.93, -2.22], counterHead: [-1.3, 1.62, -1.55], counterFeet: [-1.3, 0, -1.55], counterChest: [-1.3, 1.3, -1.55], mw: [-1.93, 1.08, -2.15], mwClock: [-1.66, 1.17, -2.14],
  fridge: [1.0, 1.2, -1.91], fridgeHead: [0.6, 1.62, -1.3], clock: [1.85, 2.0, -2.58], clockR: [2.02, 2.0, -2.58], window: [-0.65, 1.78, -2.58] };
const KIT_CAMS = {
  w: { pos: [1.35, 2.0, 3.3], look: [-0.3, 0.95, -1.25], fov: 60, notes: 'WIDE establishing from the front-right corner: the table + chairs front, the counter + microwave back-left, the fridge back-right' },
  a: { pos: [-1.05, 1.5, 0.45], look: [-1.75, 1.1, -2.3], fov: 50, notes: 'COUNTER medium: the counter, the microwave (left), the window + sink; stand at counterHead' },
  e: { pos: [0.15, 1.45, 0.25], look: [0.7, 1.2, -2.0], fov: 50, notes: 'FRIDGE medium: the mint fridge, the counter end + cooktop, the clock; stand at fridgeHead' },
  b: { pos: [0.1, 1.32, 1.55], look: [-0.1, 0.98, -1.1], fov: 50, notes: 'TABLE medium from the front: sitting behind the table (seatHead; the table = mid), the key chair at the left, the fridge behind-right' },
  c: { pos: [-0.8, 1.25, 2.0], look: [-1.12, 1.0, -0.5], fov: 46, notes: 'the KEY CHAIR side-on: its back rail (chairBack) in profile; stand at chairHead facing right and bend over it; the table end at the right' },
  f: { pos: [0.7, 1.25, 0.84], look: [-1.2, 0.92, -0.75], fov: 46, notes: 'SLAM three-quarter (55 deg off the rail): the key chair SOLID back faces the lens, he stands BEHIND it (legs hidden), folds over the rail (chairRailA-B), the counter + microwave behind' },
  g: { pos: [-0.12, 1.15, 0.97], look: [-1.15, 0.9, -0.5], fov: 46, notes: 'SLAM closer + lower (35 deg off the rail): the solid back in front of his legs, the window + counter behind' },
  d: { pos: [-0.75, 1.25, -0.55], look: [-1.75, 1.04, -2.3], fov: 46, notes: 'MICROWAVE three-quarter close: the microwave + the counter (counterL), the backsplash' },
};
const kitA = (o, c) => (K) => { const R = kitchen(K, o); return { stage: kitStage(o), layers: ['mid', 'chair'], add: [...R.B, grp(K.THREE, 'mid', R.T), grp(K.THREE, 'chair', R.keyChair)], cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.8, exposure: o.night ? 1.08 : 0.9, points: KIT_PTS, quads: {}, notes: `kitchen ${o.night ? 'night' : 'evening'}: ${c.notes}` }; };
export const anglesKitchen = {};
for (const [k, c] of Object.entries(KIT_CAMS)) for (const [sfx, o] of [['', {}], ['_night', { night: 1 }]]) anglesKitchen['kitchen_' + k + sfx] = kitA(o, c);
Object.assign(angles, anglesKitchen);

// ================= THE OPERATING ROOM (builder 4, 2026-11-26): s203 woke up during surgery + the other OR titles =================
// Innocent on purpose: the patient is under a blue sheet, a drape screen at the chest hides the surgical field, no blood, no cut visible.
// Saturated (the whole Short can sit here): deep teal tiled walls, a warm-white pool from the big round lights, surgical-blue drapes, a green monitor.
// Layout: the table along z (head end z -0.45, feet z -2.3, top y 0.95); the anesthesia machine + its monitor at the head end LEFT (x -0.95);
// surgeons are 2D (the spec): surgL on the far/left side, surgR on the right side; the lights hang over the table.
function orRoom(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [], M = [], D = [];   // B = back plate, M = the table + patient (mid / drape layer), D = the drape screen + tube (POV front)
  const wall = o.wall || '#1F8A7C', drape = o.drape || '#2F7FD8', chrome = mat('#D8E0E6', { metalness: 0.65, roughness: 0.3 });
  { const f = ground(10, 10, '#ffffff'); f.material = mat('#ffffff', { map: tileTex(K, '#3A1E4A', '#5A2E6A', 8, [8, 8]) }); B.push(f); }
  const wallM = mat('#ffffff', { map: tileTex(K, wall, shadeC(wall, 0.22), 10, [6, 3]) });
  B.push(box(10, 3.0, 0.15, wallM, 0, 1.5, -3.3), box(0.15, 3.0, 10, wallM, -2.6, 1.5, 0), box(0.15, 3.0, 10, wallM, 2.6, 1.5, 0), box(10, 0.12, 10, mat('#CFE4E0'), 0, 3.0, 0), box(10, 0.3, 0.05, mat(shadeC(wall, -0.35)), 0, 0.15, -3.22));
  for (const [x, z] of [[-1.2, -1.0], [1.2, -1.0], [-1.2, -2.4], [1.2, -2.4], [0, 0.4]]) B.push(box(0.9, 0.02, 0.6, emis(K, '#E8FFF8', 0.7), x, 2.93, z));   // ceiling light panels
  // the back wall: glass cabinets with colourful supplies, an x-ray viewer, a door with a round window, a wall clock
  B.push(box(1.5, 1.2, 0.35, mat('#E4ECEE'), -1.3, 1.6, -3.1), box(1.4, 1.1, 0.01, mat('#BFE8F0', { transparent: true, opacity: 0.45 }), -1.3, 1.6, -2.92));
  { const r = rng(14); for (let i = 0; i < 12; i++) B.push(box(0.12 + r() * 0.1, 0.14 + r() * 0.08, 0.12, mat(['#F2C230', '#E8503A', '#3FAF6A', '#FFFFFF', '#B05ADA', '#3A8AE8'][i % 6]), -1.85 + (i % 4) * 0.36, 1.2 + Math.floor(i / 4) * 0.34, -3.02)); }
  B.push(box(0.9, 0.62, 0.05, mat('#2B2F38'), 0.75, 1.75, -3.2), box(0.82, 0.54, 0.01, emis(K, '#DDF4FF', 1.3), 0.75, 1.75, -3.17));
  B.push(K.plane(0.5, 0.36, new THREE.MeshBasicMaterial({ map: K.canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#0A1A24'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(230,245,255,0.85)'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(w / 2, 40 + i * 24, 70 - i * 3, 12, 0, 0, Math.PI); g.stroke(); } g.beginPath(); g.moveTo(w / 2, 20); g.lineTo(w / 2, h - 10); g.stroke(); }) }), 0.75, 1.75, -3.16));   // a rib x-ray on the viewer
  B.push(box(1.0, 2.1, 0.08, mat('#3E8A82'), 1.9, 1.05, -3.22), cyl(0.16, 0.16, 0.02, mat('#BFE8F0', { transparent: true, opacity: 0.6 }), 1.9, 1.55, -3.17, 28).rotateX(Math.PI / 2), box(0.3, 0.05, 0.05, chrome, 1.55, 1.05, -3.15));
  B.push(...wallClock(K, -0.1, 2.35, -3.2, 0.2));
  // the table (along z) + the patient under the sheet (M); the pillow stays in the back plate (a 2D head can sit on it)
  B.push(box(0.6, 0.08, 0.9, mat('#B8C0C8', { metalness: 0.4, roughness: 0.4 }), 0, 0.04, -1.35), cyl(0.12, 0.16, 0.8, chrome, 0, 0.45, -1.35), blob(K, 0.21, 0.06, 0.14, '#F2F6F8', 0, 1.0, -0.42));
  M.push(box(0.64, 0.1, 2.0, chrome, 0, 0.88, -1.35), box(0.6, 0.06, 1.96, mat('#26364A'), 0, 0.95, -1.35));
  M.push(box(0.82, 0.02, 1.7, mat(drape), 0, 1.0, -1.45), box(0.02, 0.38, 1.7, mat(shadeC(drape, -0.12)), -0.41, 0.82, -1.45), box(0.02, 0.38, 1.7, mat(shadeC(drape, -0.12)), 0.41, 0.82, -1.45));
  M.push(blob(K, 0.25, 0.12, 0.3, drape, 0, 1.06, -0.92), blob(K, 0.23, 0.1, 0.3, drape, 0, 1.05, -1.32), blob(K, 0.2, 0.08, 0.45, drape, 0, 1.02, -1.85), blob(K, 0.08, 0.09, 0.08, drape, -0.09, 1.09, -2.25), blob(K, 0.08, 0.09, 0.08, drape, 0.09, 1.09, -2.25));
  M.push(blob(K, 0.27, 0.05, 0.12, '#9AD0F0', 0, 1.06, -0.64));                     // a pale gown edge at the shoulders
  // the drape SCREEN across the chest (hides the surgical field) on a bar, + the breathing tube from the machine to the mouth
  D.push(box(0.8, 0.2, 0.02, mat(shadeC(drape, 0.1)), 0, 1.12, -0.86), cyl(0.012, 0.012, 0.86, chrome, 0, 1.22, -0.86).rotateZ(Math.PI / 2));
  { const C3 = new THREE.CatmullRomCurve3([[-0.74, 1.2, 0.08], [-0.52, 1.34, -0.05], [-0.22, 1.24, -0.32], [-0.02, 1.1, -0.5]].map((p) => new THREE.Vector3(...p))); const tube = new THREE.Mesh(new THREE.TubeGeometry(C3, 48, 0.026, 10), mat('#8FD0F0', { roughness: 0.35 })); tube.castShadow = true; D.push(tube);
    for (let i = 1; i < 12; i++) { const p = C3.getPoint(i / 12); D.push(K.sphere(0.029, mat('#6FB8E0'), p.x, p.y, p.z)); } }   // corrugated rings
  // the anesthesia machine at the head end left: a cart, gas bottles, dials, the bellows in a clear cylinder, its monitor on top (facing +x)
  B.push(box(0.5, 1.1, 0.6, mat('#F2B83A'), -0.98, 0.6, -0.22), box(0.52, 0.04, 0.62, mat('#9AA6B0'), -0.98, 1.16, -0.22), box(0.02, 0.5, 0.5, mat('#C8D0D8'), -0.725, 0.62, -0.22));
  for (let i = 0; i < 3; i++) B.push(cyl(0.035, 0.035, 0.012, mat(['#3FAF6A', '#F2F2F2', '#3A8AE8'][i]), -0.72, 0.95, -0.38 + i * 0.12, 18).rotateZ(Math.PI / 2));
  B.push(cyl(0.07, 0.07, 0.7, mat('#3FAF6A'), -1.28, 0.4, 0.02, 18), cyl(0.07, 0.07, 0.7, mat('#3A6AE8'), -1.28, 0.4, -0.18, 18));
  B.push(cyl(0.1, 0.1, 0.3, mat('#DDF4FF', { transparent: true, opacity: 0.4 }), -0.82, 1.33, 0.12, 24)); for (let i = 0; i < 4; i++) B.push(cyl(0.075, 0.075, 0.04, mat('#2F7FD8'), -0.82, 1.22 + i * 0.05, 0.12, 20));
  B.push(box(0.06, 0.36, 0.5, mat('#22262E'), -0.9, 1.42, -0.25), box(0.01, 0.29, 0.43, emis(K, '#062A1A', 0.9), -0.866, 1.42, -0.25), cyl(0.02, 0.02, 0.12, chrome, -0.92, 1.22, -0.25));
  // the instrument tray (Mayo stand) over the feet, right: silver tools + the scalpel (its glint is drawn by the spec at point scalpel)
  B.push(box(0.5, 0.02, 0.34, chrome, 0.62, 1.2, -1.95), cyl(0.015, 0.015, 1.2, chrome, 0.85, 0.6, -1.95), box(0.48, 0.005, 0.32, mat('#3A8FD0'), 0.62, 1.212, -1.95));
  for (let i = 0; i < 5; i++) B.push(box(0.24, 0.012, 0.018, chrome, 0.62, 1.222, -2.08 + i * 0.065));
  // the big round surgical LIGHTS on ceiling arms, tilted at the table
  const lamp = (x, y, z, rx, rz) => { const g = new THREE.Group(); g.add(cyl(0.4, 0.44, 0.12, mat('#EEF4F6'), 0, 0, 0, 40), cyl(0.35, 0.35, 0.012, emis(K, '#FFE8B8', 1.7), 0, -0.066, 0, 40), cyl(0.06, 0.06, 0.05, mat('#C8D0D8'), 0, -0.09, 0, 16));
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.add(K.sphere(0.05, emis(K, '#FFF2D0', 2.0), 0.22 * Math.cos(a), -0.07, 0.22 * Math.sin(a))); }
    g.position.set(x, y, z); g.rotation.x = rx; g.rotation.z = rz; return [g, cyl(0.03, 0.03, 3.0 - y, chrome, x * 0.6, (3.0 + y) / 2, z)]; };
  B.push(...lamp(-0.32, 2.2, -1.45, 0.35, -0.3), ...lamp(0.42, 2.28, -2.0, 0.5, 0.35));
  const Ls = [light(K, 'spot', '#FFF6E0', 9, [-0.32, 2.1, -1.4], { at: [0, 0.95, -1.15], angle: 0.55, pen: 0.55, dist: 5, shadow: true }), light(K, 'spot', '#FFF0D0', 6, [0.42, 2.18, -1.95], { at: [0, 0.95, -1.5], angle: 0.6, pen: 0.6, dist: 5 }),
    light(K, 'point', '#FF9A5A', 1.4, [1.6, 2.4, 0.8], { dist: 6 }), light(K, 'point', '#4A9AFF', 1.2, [-1.8, 2.0, -2.4], { dist: 5 }), light(K, 'point', '#FFE8C0', 1.0, [0, 1.6, -0.2], { dist: 2.5 })];
  return { B: [...B, ...Ls], M, D };
}
const OR_STAGE = { mood: 'interiorCool', fov: 50, fog: [5, 14], fogColor: '#0c2a40', ambient: 1.2, ambientSky: '#ffd8c0', keyColor: '#fff2d8', keyIntensity: 1.0, keyPos: [0.5, 4.5, -1.0], shadowSize: 5, bloom: 0.5, bloomThreshold: 0.86, dof: 0.01, sat: 1.3, con: 1.08, shadowTint: '#0a3a4a', highTint: '#fff0c8' };
// points: patientHead (the 2D head on the pillow), mouth (the tube end), chest / belly (under the sheet), screenTop (the drape screen),
// surgLHead/Feet (far side), surgRHead/Feet (right side), anesHead (the anesthesiologist behind the machine), bellows, lamp1/lamp2 (the light faces), scalpel, tray, clock
const OR_PTS = { patientHead: [0, 1.07, -0.43], mouth: [-0.02, 1.1, -0.5], chest: [0, 1.12, -0.95], belly: [0, 1.12, -1.35], screenTop: [0, 1.28, -0.82],
  surgLHead: [-0.38, 1.64, -1.6], surgLFeet: [-0.38, 0, -1.6], surgRHead: [0.38, 1.64, -1.8], surgRFeet: [0.38, 0, -1.8], anesHead: [-1.0, 1.66, 0.35], anesFeet: [-1.0, 0, 0.35],
  bellows: [-0.82, 1.33, 0.12], lamp1: [-0.32, 2.13, -1.43], lamp2: [0.42, 2.2, -1.98], scalpel: [0.6, 1.23, -1.9], tray: [0.62, 1.21, -1.95], clock: [-0.1, 2.35, -3.18], clockR: [0.1, 2.35, -3.18], floor: [0.8, 0, -0.6] };
const OR_Q = { monitor: [[-0.86, 1.56, -0.04], [-0.86, 1.56, -0.46], [-0.86, 1.28, -0.46], [-0.86, 1.28, -0.04]] };
const OR_CAMS = {
  p: { pos: [0, 1.17, -0.36], look: [0, 1.78, -1.8], fov: 70, layers: ['drape'], notes: 'PATIENT POV (you on the table): looking up along your draped body: the drape screen + tube at the bottom (layer drape), the masked surgeons (surgL/surgR) leaning in, the lights above' },
  q: { pos: [0.05, 1.15, -0.34], look: [0.3, 1.95, -1.6], fov: 66, layers: ['drape'], notes: 'PATIENT POV tilted up-right: the right surgeon (surgR) + both lights blazing, the ceiling' },
  s: { pos: [1.87, 1.49, 0.47], look: [-0.15, 1.1, -0.75], fov: 52, layers: ['mid'], notes: 'SIDE medium: the patient head on the pillow (left), the sheet + drape screen, the far surgeon (surgL) behind the table (mid), the machine + monitor behind the head' },
  m: { pos: [1.1, 1.85, 2.0], look: [-0.45, 1.15, -0.2], fov: 64, layers: ['mid'], notes: 'HEAD END from the head-right corner: the anesthesia machine, the bellows, the monitor (quad monitor), the tube into the mouth, the patient head' },
  w: { pos: [2.4, 2.3, 2.3], look: [-0.3, 1.0, -1.4], fov: 60, layers: ['mid'], notes: 'WIDE establishing from the head-right corner: the whole table, both lights, the machine, the back wall (cabinets, x-ray viewer, door, clock)' },
};
const orA = (o, c) => (K) => { const R = orRoom(K, o), pov = c.layers[0] === 'drape'; return { stage: OR_STAGE, layers: c.layers, add: pov ? [...R.B, grp(K.THREE, 'drape', R.M, R.D)] : [...R.B, ...R.D, grp(K.THREE, 'mid', R.M)],
  cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: pov ? 1.4 : hypot3(c.pos, c.look) * 0.9, exposure: o.expo ?? 1.0, points: OR_PTS, quads: OR_Q, notes: `operating room: ${c.notes}` }; };
export const anglesOR = {};
for (const [k, c] of Object.entries(OR_CAMS)) anglesOR['or_' + k] = orA({}, c);
Object.assign(angles, anglesOR);

// ================= s201 (builder 8, 2026-11-26): KITCHEN 2 (a new palette + an ISLAND fore layer), the SOCCER FIELD at dusk, the BEDROOM DOOR angle =================
// KITCHEN 2 = the same room as kitchen() in emerald walls + mustard cabinets + terracotta tiles, cobalt chairs, a pink fridge (a visibly different variant from s202's),
// the key chair taken out and an ISLAND added (layer 'island', top 0.98 m, x -2.0..-0.9, z -1.3..-0.7): a standing big-head rig at islandHead (1.62 m) has its feet at ~0.8 m,
// hidden by construction behind the island top (angle i: the island's back edge hides everything below ~0.95 m at his depth). He faces the lens, the microwave behind him.
const K2 = { wall: '#2E9E6E', cab: '#6A2E7A', tile: '#D2583A', chair: '#F2C230', fridge: '#F4A6B8' }, K2N = { night: 1, wall: '#1C5A54', cab: '#3E1E5A', tile: '#A8402A', chair: '#C89A20', fridge: '#C88AA8' };   // emerald walls, plum cabinets, terracotta tiles, mustard chairs (v1 mustard cabinets bloomed to a washed yellow)
function island(K, o) { const { box, mat } = K, cab = o.cab, top = mat('#ffffff', { map: woodTex(K, '#D89A5A', [2, 1]) });
  const I = [box(1.1, 0.92, 0.6, mat(shadeC(cab, -0.12)), -1.45, 0.46, -1.0), box(1.16, 0.06, 0.66, top, -1.45, 0.95, -1.0), box(1.04, 0.08, 0.54, mat('#2A2420'), -1.45, 0.04, -0.98)];
  for (let i = 0; i < 2; i++) I.push(box(0.5, 0.7, 0.02, mat(shadeC(cab, 0.05)), -1.72 + i * 0.54, 0.5, -0.695), box(0.12, 0.025, 0.03, mat('#2B2F38'), -1.72 + i * 0.54, 0.78, -0.68));
  return I; }
const K2_PTS = { ...KIT_PTS, islandHead: [-1.25, 1.62, -1.62], islandFeet: [-1.25, 0, -1.62], islandTop: [-1.45, 0.98, -1.0], islandBack: [-1.45, 0.98, -1.3], bowlI: [-1.15, 0.99, -0.95] };
const K2_CAMS = { w: KIT_CAMS.w, b: KIT_CAMS.b, e: KIT_CAMS.e,
  d: { pos: [-0.7, 1.42, -0.5], look: [-1.75, 1.04, -2.3], fov: 46, notes: 'MICROWAVE three-quarter close, from over the island corner: the microwave + the counter (counterL), the backsplash' },
  i: { pos: [-0.95, 1.15, 0.55], look: [-1.45, 1.2, -2.3], fov: 50, notes: 'ISLAND medium: he stands BEHIND the island (islandHead) facing the lens, the microwave behind him at the left, the window + sink right' } };
const kit2A = (o, c) => (K) => { const R = kitchen(K, o); return { stage: kitStage(o), layers: ['mid', 'island'], add: [...R.B, grp(K.THREE, 'mid', R.T), grp(K.THREE, 'island', island(K, o))], cam: { pos: c.pos, look: c.look, fov: c.fov },
  focus: hypot3(c.pos, c.look) * 0.8, exposure: o.night ? 1.08 : 0.9, points: K2_PTS, quads: {}, notes: `kitchen 2 ${o.night ? 'night' : 'evening'}: ${c.notes}` }; };
export const anglesKitchen2 = {};
for (const [k, c] of Object.entries(K2_CAMS)) for (const [sfx, o] of [['', K2], ['_night', K2N]]) anglesKitchen2['kitchen2_' + k + sfx] = kit2A(o, c);
Object.assign(angles, anglesKitchen2);

// SOCCER FIELD at dusk: striped grass, white lines, a goal far back, bleachers + floodlights, a tree line, a violet-to-orange sky. The big-head rig stands ON the grass
// at its real size (feet at fieldFeet, head ~0.83 m): no furniture near him to compare, the camera low (0.75 m).
function field(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, B = [];
  { const f = ground(80, 80, '#ffffff'); f.material = mat('#ffffff', { map: K.canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#3FA24A' : '#2F8A3E'; g.fillRect(0, i * h / 8, w, h / 8); } const r = rng(12); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '20,60,20' : '120,200,90'},0.25)`; g.fillRect(r() * w, r() * h, 2, 3); } }, [10, 10]) }); B.push(f); }
  const W = mat('#F4F4EE');
  B.push(box(14, 0.012, 0.09, W, 0, 0.006, -4.0), box(0.09, 0.012, 9, W, -4.5, 0.006, -8.5), cyl(1.8, 1.8, 0.012, W, 0, 0.004, -4.0, 48), cyl(1.7, 1.7, 0.014, mat('#2F8A3E'), 0, 0.006, -4.0, 48), box(6, 0.012, 0.09, W, 0, 0.006, -11.5), box(0.09, 0.012, 2.6, W, -3, 0.006, -12.8), box(0.09, 0.012, 2.6, W, 3, 0.006, -12.8));
  { const gx = -0.8, gz = -14.2; B.push(cyl(0.06, 0.06, 2.44, W, gx - 3.66, 1.22, gz), cyl(0.06, 0.06, 2.44, W, gx + 3.66, 1.22, gz), cyl(0.06, 0.06, 7.44, W, gx, 2.44, gz).rotateZ(Math.PI / 2));
    B.push(box(7.3, 2.4, 0.02, mat('#E8ECF2', { transparent: true, opacity: 0.35 }), gx, 1.2, gz - 1.2), box(7.3, 0.02, 1.2, mat('#E8ECF2', { transparent: true, opacity: 0.3 }), gx, 2.42, gz - 0.6)); }
  for (let i = 0; i < 5; i++) B.push(box(9, 0.35, 0.7, mat(i % 2 ? '#2A52C4' : '#E8ECF2'), 9.5, 0.18 + i * 0.35, -6 - i * 0.7), box(9, 0.04, 0.7, mat('#1A2A60'), 9.5, 0.37 + i * 0.35, -6 - i * 0.7));
  for (const [x, z] of [[-11, -16], [11, -16], [-12, -2], [13, -3]]) B.push(cyl(0.12, 0.16, 12, mat('#5A606A'), x, 6, z), box(1.6, 0.9, 0.3, mat('#3A3F48'), x, 12.2, z), box(1.4, 0.7, 0.05, emis(K, '#FFF4C8', 2.6), x, 12.2, z + 0.17));
  const r = rng(17); for (let i = 0; i < 46; i++) { const x = -30 + i * 1.35 + r() * 0.6, z = -22 - r() * 4, s = 1.2 + r() * 1.4; B.push(K.cone(1.1 * s, 3.8 * s, mat(['#1E4A3A', '#2A5A40', '#173A30'][i % 3]), x, 1.9 * s, z, 7)); }
  B.push(box(0.5, 0.24, 0.26, mat('#D6336C'), 1.35, 0.12, -1.6), box(0.5, 0.03, 0.04, mat('#1A1A22'), 1.35, 0.25, -1.6), cyl(0.04, 0.04, 0.22, mat('#3FC8E8'), 1.0, 0.11, -1.45, 12));
  const Ls = [light(K, 'dir', '#FFB878', 2.6, [-6, 4, -12], { at: [0, 0.5, -1], shadow: true }), light(K, 'dir', '#A8B8FF', 0.9, [4, 6, 6], { at: [0, 0.5, -1] }), light(K, 'point', '#FFF0D0', 1.2, [0.5, 1.6, 0.8], { dist: 4 })];
  return { B: [...B, ...Ls] }; }
const FIELD_STAGE = { mood: 'golden', fov: 50, fog: [14, 60], fogColor: '#8a5a8a', sky: ['#2a2a78', '#b05a9a', '#ffb070'], ambient: 1.3, ambientSky: '#ffd8c8', keyColor: '#ffb878', keyIntensity: 2.2, keyPos: [-6, 4, -12], shadowSize: 6, bloom: 0.55, bloomThreshold: 0.8, dof: 0.01, sat: 1.25, con: 1.06, shadowTint: '#3a2a7a', highTint: '#ffc890' };
const FIELD_PTS = { fieldFeet: [0, 0, -0.6], fieldHead: [0, 0.83, -0.6], ball: [0.35, 0.11, -0.55], goal: [-0.8, 1.2, -14.2], bag: [1.35, 0.12, -1.6] };
angles.field_a = (K) => ({ stage: FIELD_STAGE, add: field(K).B, cam: { pos: [0.55, 0.75, 1.5], look: [-0.15, 0.7, -1.4], fov: 50 }, focus: 2.2, exposure: 0.95, points: FIELD_PTS, quads: {}, notes: 'soccer field at dusk: he stands on the grass (fieldFeet), the goal + floodlights + bleachers behind' });

// BEDROOM DOOR (morning): the teen bedroom from BEHIND the headboard, looking down the bed at a door in the right wall. A tall sleigh FOOTBOARD (layer 'foot', top 1.06 m)
// hides the parents' legs at the door by construction (their feet at ~0.8 m; the footboard line sits at ~0.97 m at the door). His shape = the duvet mound (no face).
const bedDoor = (o) => (K) => { const R = bedroom(K, o), { THREE, box, mat } = K, wallM = mat('#ffffff', { map: noiseTex(K, o.lit ? '#6F7FB0' : '#3A4272', 0.05, [3, 2], 7) }), frameC = '#4A3D66', bl = o.blanket || '#5E6A8A';
  const B = R.B.filter((m) => !(m.isMesh && Math.abs(m.position.x - 2.3) < 0.01 && Math.abs(m.position.z) < 0.01 && m.geometry && m.geometry.parameters && m.geometry.parameters.depth === 8));
  const dz0 = -1.45, dz1 = -0.35, dh = 2.08, x = 2.3;   // the door opening in the right wall + a warm hallway behind it
  B.push(box(0.15, 3.0, dz0 + 4, wallM, x, 1.5, (-4 + dz0) / 2), box(0.15, 3.0, 4 - dz1, wallM, x, 1.5, (dz1 + 4) / 2), box(0.15, 3.0 - dh, dz1 - dz0, wallM, x, (dh + 3.0) / 2, (dz0 + dz1) / 2));
  for (const [w, h, d, px, py, pz] of [[0.2, dh + 0.08, 0.08, x - 0.03, dh / 2, dz0 - 0.02], [0.2, dh + 0.08, 0.08, x - 0.03, dh / 2, dz1 + 0.02], [0.2, 0.08, dz1 - dz0 + 0.2, x - 0.03, dh + 0.04, (dz0 + dz1) / 2]]) B.push(box(w, h, d, mat('#F4F0E8'), px, py, pz));
  B.push(box(0.1, 3, 3, mat('#E8B87A'), x + 1.5, 1.5, (dz0 + dz1) / 2), box(3, 3, 0.1, mat('#E0A870'), x + 0.75, 1.5, dz0 - 0.9), box(3, 3, 0.1, mat('#E0A870'), x + 0.75, 1.5, dz1 + 0.9), box(3, 0.02, 3, mat('#9A6A42'), x + 0.75, 0.01, (dz0 + dz1) / 2));
  B.push(box(0.02, 0.5, 0.4, mat('#3A7AC8'), x + 1.44, 1.55, (dz0 + dz1) / 2 + 0.2), light(K, 'point', '#FFD8A0', 2.2, [x + 0.8, 2.2, (dz0 + dz1) / 2], { dist: 4 }));
  B.push(light(K, 'spot', '#FFE2A8', 3.5, [0.6, 2.4, -1.6], { at: [-0.6, 0.6, -1.4], angle: 0.9, pen: 0.7, dist: 5, shadow: true }));   // morning sun across the duvet
  const foot = [box(0.08, 1.06, 1.13, mat(frameC), 0.47, 0.53, -1.45), box(0.12, 0.07, 1.17, mat(shadeC(frameC, 0.18)), 0.47, 1.06, -1.45), box(0.02, 0.6, 0.85, mat(shadeC(frameC, 0.1)), 0.425, 0.62, -1.45)];
  const body = K.sphere(1, mat(bl), -0.85, 0.6, -1.42); body.scale.set(0.62, 0.17, 0.32);   // his shape under the duvet
  return { stage: bedStage(o), layers: ['foot'], add: [...B, ...R.bedBack, ...R.bedBody, ...R.blanket, ...R.duvet, body, grp(THREE, 'foot', foot)], cam: { pos: [-1.95, 1.15, -1.45], look: [2.2, 1.05, -0.95], fov: 52 }, focus: 3.9, exposure: o.lit ? 1.0 : 1.1,
    points: { ...BED_PTS, momHead: [2.0, 1.6, -1.2], dadHead: [2.08, 1.68, -0.8], footTop: [0.47, 1.06, -1.45], footTopL: [0.47, 1.06, -2.0], footTopR: [0.47, 1.06, -0.9], phoneD: [-0.95, 0.72, -1.2], door: [2.3, 1.1, -0.9] }, quads: {}, notes: `bedroom door ${o.lit ? 'morning' : 'night'}: from behind the headboard down the bed to the door (parents at momHead / dadHead behind the footboard layer)` }; };
angles.bed_door = bedDoor({ theme: 'teen', lit: 1 });

// ================= CAR INTERIOR (builder 9, 2026-11-26): a US sedan (LEFT-hand drive), driving on the RIGHT of a 2-lane suburban road (double yellow on the driver's left) =================
// RIG SCALE, not real metres: the 2D rig sits hip -> head centre 0.43 m, shoulder 0.29 m above the hip, arm reach ~0.30 m, head 0.25 m wide with the chin AT shoulder height.
// So the seat, wheel and dash are placed for the rig: hip on the cushion (dHip / pHip, X.place by: 'hip'), the wheel 0.25 m ahead of the shoulder with its TOP below the
// shoulders (the wheel never crosses the face in the front views), the dash top under the grips. Forward = -z; driver x -0.34, passenger x +0.34.
// Colour (GOLD structure): cobalt paint + navy dash vs TOMATO seats (the teal YOU pops on them; a black head on a mid-tone orange headrest still reads), cream headliner,
// a saturated outside (blue sky, green lawns, coral/yellow/mint houses). No glass anywhere (a pane in a cut layer would paste over the people): glints are 2D (the spec).
const CARC = { paint: '#2F5FD0', seat: '#E2603C', seat2: '#F08A5A', dash: '#25305E', trim: '#F2E6CC', liner: '#C8946A', carpet: '#2A2440' };
function carBar(K, p0, p1, t, m) { const { THREE } = K, a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1), d = b.clone().sub(a), L = Math.max(d.length(), 1e-4), e = K.box(t, L, t, m, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2);
  if (d.length() > 1e-6) e.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return e; }
// the outside world: o.out = 'road' (day, default) | 'night' (streetlights); the road runs along z, the car in the right lane at x 0, the centre line at x -1.8
// o.out = 'lot': parked in a sunny supermarket lot at noon (the hot-car titles): asphalt + white stalls, parked cars both sides, a store front ahead, light poles, a hot pale sky
function carLot(K, o = {}) { const { box, cyl, mat, ground } = K, B = [], r = rng(44);
  { const f = ground(160, 200, '#ffffff'); f.material = mat('#ffffff', { map: K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#5A5E6E'; g.fillRect(0, 0, w, h); const q = rng(9);
      for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${q() < 0.5 ? '0,0,0' : '255,255,255'},${0.07 * q()})`; g.fillRect(q() * w, q() * h, 2 + q() * 3, 2 + q() * 3); }
      g.fillStyle = '#F4F4EE'; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 6, h * 0.42); for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, h * 0.58, 6, h * 0.42); }, [16, 20]) }); f.position.z = -40; B.push(f); }
  const CC = ['#D8302A', '#F2C230', '#F4F4F4', '#2AA8A0', '#8A4AD8', '#E8782A', '#3A3E4A'];
  const parked = (x, z, c, ry = 0) => { const g = new K.THREE.Group(); g.add(box(1.7, 0.62, 4.2, mat(c), 0, 0.55, 0), box(1.42, 0.48, 2.1, mat(shadeC(c, -0.15)), 0, 1.1, 0.2), box(1.3, 0.36, 0.05, mat('#9ACFE8'), 0, 1.12, -0.86), box(1.3, 0.36, 0.05, mat('#9ACFE8'), 0, 1.12, 1.26));
    for (const [a, b] of [[-0.8, -1.3], [0.8, -1.3], [-0.8, 1.3], [0.8, 1.3]]) g.add(cyl(0.32, 0.32, 0.22, mat('#1C1E28'), a, 0.32, b, 16).rotateZ(Math.PI / 2)); g.position.set(x, 0, z); g.rotation.y = ry; return g; };
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) B.push(parked(sx * 2.75 * (i + 1), 0.1 + r() * 0.3, CC[(i * 2 + (sx > 0 ? 1 : 0)) % CC.length]));
  for (let i = 0; i < 9; i++) if (i !== 4) B.push(parked(-11 + i * 2.75, -9.5 + r() * 0.3, CC[(i + 3) % CC.length], Math.PI));
  B.push(box(60, 7, 2, mat('#E86A4A'), 0, 3.5, -30), box(60, 0.6, 2.4, mat('#F4E8D0'), 0, 7.2, -30), box(14, 3.2, 0.1, mat('#9ACFE8'), 0, 1.6, -28.95), box(3.2, 2.6, 0.12, mat('#2A3A5A'), 0, 1.3, -28.9));
  { const t = K.canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#2A8A4A'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFF6E0'; g.font = '900 86px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GROCERY', w / 2, h / 2 + 4); });
    B.push(K.plane(10, 2.5, mat('#ffffff', { map: t }), 0, 5.2, -28.9)); }
  for (const x of [-8, 8]) for (const z of [-5, -18]) B.push(cyl(0.12, 0.14, 9, mat('#9AA0AE'), x, 4.5, z), box(1.2, 0.2, 0.5, mat('#E8ECF2'), x, 9, z));
  for (const [x, z] of [[-14, -16], [14, -16], [-20, -4], [20, -6]]) B.push(cyl(0.18, 0.2, 2.6, mat('#6A4428'), x, 1.3, z), blob(K, 1.8, 1.5, 1.8, '#3FB24A', x, 3.4, z));
  B.push(box(0.9, 0.9, 0.6, mat('#C8CED8', { metalness: 0.5 }), 4.6, 0.6, -4.2));   // a shopping cart left in the lane
  if (o.front) B.push(...carBehind(K, o));
  return B; }
// carBehind (builder 10, front views only): the close front cameras look back over the roof into the sky BEHIND the car, so it gets dressing at z > 0:
// big tree crowns overhanging both verges, a signal mast arm across the road (heads facing us; red at night glows), power lines; in the lot: tall lamp posts + an island tree
function carBehind(K, o) { const { box, cyl, mat } = K, B = [], nt = o.out === 'night', lot = o.out === 'lot';
  const crown = (x, z, s, c, h) => B.push(blob(K, 2.2 * s, 1.3 * s, 2.0 * s, c, x, h, z), blob(K, 1.5 * s, 1.0 * s, 1.4 * s, shadeC(c, 0.12), x + 0.6 * Math.sign(-x || 1), h + 0.7 * s, z - 0.4), cyl(0.22 * s, 0.3 * s, h, mat('#5A3A24'), x + 1.4 * Math.sign(x || 1), h / 2, z));   // crowns low enough to sit in the sky gap over the roof
  if (lot) { for (const [x, z] of [[-2.4, 7], [2.6, 12]]) B.push(cyl(0.12, 0.14, 9, mat('#9AA0AE'), x, 4.5, z), box(1.4, 0.22, 0.5, mat('#E8ECF2'), x, 9, z), box(1.2, 0.05, 0.4, emis(K, '#FFF6D8', 1.2), x, 8.88, z));
    B.push(box(3.2, 0.25, 1.6, mat('#C8CCD6'), 0.6, 0.12, 16)); crown(0.6, 16, 1.1, '#3FB24A', 4.2); return B; }
  const G = nt ? ['#1E5A3A', '#2A6A44'] : ['#2F9A3E', '#3FB24A'];
  crown(2.4, 6, 0.9, G[0], 3.0); crown(-3.6, 9, 1.0, G[1], 3.4); crown(3.0, 17, 1.2, G[1], 4.4); crown(-4.4, 22, 1.2, G[0], 5.0);
  B.push(cyl(0.13, 0.16, 4.8, mat('#5A6070'), 3.4, 2.4, 12), carBar(K, [3.4, 4.75, 12], [-2.6, 4.75, 12], 0.12, mat('#5A6070')));
  for (const x of [1.4, -1.2]) { B.push(box(0.36, 0.95, 0.3, mat('#E8B820'), x, 4.15, 12), box(0.42, 1.05, 0.04, mat('#1C1E28'), x, 4.15, 11.84));
    [['#FF3A2A', 4.45], ['#FFB020', 4.15], ['#2AE070', 3.85]].forEach(([c, y], i) => B.push(K.sphere(0.1, i === 0 ? emis(K, c, nt ? 3 : 1.6) : mat(shadeC(c, -0.45)), x, y, 11.8))); }
  for (const y of [7.0, 7.25]) B.push(carBar(K, [4.6, y, 20], [-6.5, y + 0.3, 26], 0.025, mat('#2A2A30')));
  return B; }
function carWorld(K, o = {}) { if (o.out === 'lot') return carLot(K, o); const { box, cyl, mat, ground } = K, B = [], nt = o.out === 'night', r = rng(31);
  { const f = ground(160, 260, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, nt ? '#1E4A3A' : '#4FAE4A', 0.08, [40, 60], 4) }); f.position.z = -60; B.push(f); }
  const road = K.plane(7.2, 260, mat('#ffffff', { map: K.canvasTex(256, 512, (g, w, h) => { g.fillStyle = nt ? '#2A2C3A' : '#4A4E5E'; g.fillRect(0, 0, w, h); const q = rng(8);
    for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${q() < 0.5 ? '0,0,0' : '255,255,255'},${0.06 * q()})`; g.fillRect(q() * w, q() * h, 2 + q() * 3, 2 + q() * 3); }
    g.fillStyle = '#F2C230'; g.fillRect(w / 2 - 9, 0, 5, h); g.fillRect(w / 2 + 4, 0, 5, h); g.fillStyle = '#F4F4EE'; g.fillRect(7, 0, 5, h); g.fillRect(w - 12, 0, 5, h); }, [1, 26]) }), -1.8, 0.005, -60);
  road.rotation.x = -Math.PI / 2; B.push(road);
  for (const sx of [1, -1]) B.push(box(1.7, 0.12, 260, mat(nt ? '#6A6E80' : '#C8CCD6'), sx > 0 ? 2.75 : -6.35, 0.06, -60), box(0.08, 0.13, 260, mat('#9AA0AE'), sx > 0 ? 1.9 : -5.5, 0.065, -60));
  // houses both sides (gable roofs), trees, mailboxes, telephone poles; colours vary per house
  const HC = ['#F2C230', '#F07A5A', '#7AD6B8', '#B48AE8', '#F4A6B8', '#8AC8F4', '#F2E6CC'], RC = ['#8A2A2A', '#2A3A6A', '#3A2A4A', '#7A3A1A'];
  for (const sx of [1, -1]) for (let i = 0; i < 12; i++) { const z = 26 - i * 13 - (sx < 0 ? 6 : 0) + r() * 3, x = sx > 0 ? 10.5 + r() * 2 : -14 - r() * 2, w = 6 + r() * 2, hh = 3.2 + r() * 1.2, c = HC[(i * 3 + (sx > 0 ? 0 : 2)) % HC.length];
    B.push(box(5.5, hh, w, mat(c), x, hh / 2, z), box(0.08, 1.5, 0.8, mat('#5A3A2A'), x - sx * 2.76, 0.75, z));
    const roof = K.cone(4.3, 1.8, mat(RC[i % RC.length]), x, hh + 0.9, z, 4); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, w / 5.6); B.push(roof);
    for (const dz of [-1.6, 1.6]) B.push(box(0.06, 0.8, 0.9, nt ? emis(K, '#FFC870', 1.6) : mat('#CFE8F8'), x - sx * 2.77, 1.6, z + dz));
    if (sx > 0) B.push(cyl(0.04, 0.04, 1.0, mat('#3A3A44'), 3.95, 0.5, z + 3.2), box(0.2, 0.22, 0.42, mat(['#2A52C4', '#D8302A', '#F4F4F4'][i % 3]), 3.95, 1.08, z + 3.2)); }
  for (let i = 0; i < 26; i++) { const sx = i % 2 ? 1 : -1, z = 30 - i * 6.5 + r() * 2, x = sx > 0 ? 5.2 + r() * 1.5 : -8.6 - r() * 1.5, s = 0.9 + r() * 0.7;
    B.push(cyl(0.12 * s, 0.16 * s, 2.2 * s, mat('#6A4428'), x, 1.1 * s, z), blob(K, 1.3 * s, 1.15 * s, 1.3 * s, ['#2F9A3E', '#3FB24A', '#248A48'][i % 3], x, 2.6 * s, z), blob(K, 0.9 * s, 0.8 * s, 0.9 * s, ['#4FC25A', '#2F9A3E'][i % 2], x + 0.5, 3.2 * s, z + 0.3)); }
  for (let i = 0; i < 10; i++) { const z = 20 - i * 22; B.push(cyl(0.11, 0.13, 8, mat('#7A5A3A'), 4.6, 4, z), box(1.6, 0.1, 0.1, mat('#7A5A3A'), 4.6, 7.4, z)); }
  { const t = K.canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#F7F7F2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = '#111'; g.textAlign = 'center';
      g.font = '900 46px Arial'; g.fillText('SPEED', w / 2, 82); g.fillText('LIMIT', w / 2, 132); g.font = '900 150px Arial'; g.fillText('45', w / 2, 278); });
    B.push(K.plane(0.62, 0.78, mat('#ffffff', { map: t }), 2.4, 2.0, -16), cyl(0.035, 0.035, 2.0, mat('#9AA0AE'), 2.4, 1.0, -16.03)); }
  // two cars far ahead (oncoming in the left lane, one ahead in ours): simple saturated boxes
  for (const [x, z, c] of [[-3.6, -34, '#F2C230'], [0, -48, '#D8302A']]) B.push(box(1.7, 0.7, 4.2, mat(c), x, 0.6, z), box(1.4, 0.5, 2.0, mat(shadeC(c, -0.2)), x, 1.15, z + 0.3), box(1.5, 0.12, 0.05, nt ? emis(K, x < 0 ? '#FFF4D0' : '#FF3A2A', 3) : mat('#2A2A30'), x, 0.72, z + (x < 0 ? -2.12 : 2.12)));
  if (nt) for (let i = 0; i < 8; i++) { const z = 12 - i * 16; B.push(cyl(0.07, 0.09, 6.5, mat('#4A4E5A'), 2.2, 3.25, z), box(1.0, 0.08, 0.1, mat('#4A4E5A'), 1.75, 6.5, z), box(0.5, 0.1, 0.25, emis(K, '#FFC070', 3), 1.3, 6.42, z));
    if (i < 4) B.push(light(K, 'point', '#FFB060', 9, [1.3, 6.2, z], { dist: 18 })); }
  if (o.front) B.push(...carBehind(K, o));
  return B; }
// the car: B = the cabin + body that sit BEHIND people, DASH = the front-view fore pieces (hood, cowl, A-pillars, roof edge, wipers, dash, wheel, mirror),
// CON = the centre console (the profile fore: hides the driver's hip + thighs), the passenger seat is left out with o.noP (the profile camera sits there)
function car(K, o = {}) { const { THREE, box, cyl, mat } = K, C = { ...CARC, ...(o.col || {}) }, nt = o.out === 'night';
  const paint = mat(C.paint, { metalness: 0.25, roughness: 0.35 }), seatM = mat(C.seat), seat2 = mat(C.seat2), dashM = mat(C.dash), trimM = mat(C.trim), chrome = mat('#E0E6EC', { metalness: 0.7, roughness: 0.25 }), blk = mat('#1C1E28');
  const B = [], DASH = [], CON = [];
  // floor, outer body skins (paint) + inner door panels (navy, a tomato armrest, a chrome handle, a speaker), the sills at y 0.88, B + C pillars
  B.push(box(1.56, 0.06, 2.5, mat(C.carpet), 0, 0.21, 0.3));
  for (const sx of [-1, 1]) { B.push(box(0.04, 0.66, 2.6, paint, sx * 0.80, 0.55, 0.35), box(0.03, 0.62, 1.5, dashM, sx * 0.755, 0.57, 0.0), box(0.07, 0.05, 1.6, trimM, sx * 0.76, 0.885, 0.0),
      box(0.08, 0.06, 0.5, seatM, sx * 0.72, 0.66, 0.05), box(0.02, 0.05, 0.14, chrome, sx * 0.735, 0.76, -0.22), cyl(0.06, 0.06, 0.01, mat('#3A4270'), sx * 0.735, 0.38, -0.25, 20).rotateZ(Math.PI / 2),
      box(0.03, 0.62, 0.7, dashM, sx * 0.755, 0.57, 0.95), box(0.07, 0.05, 0.7, trimM, sx * 0.76, 0.885, 0.95));
    B.push(carBar(K, [sx * 0.78, 1.25, 0.42], [sx * 0.78, 0.86, 0.42], 0.09, paint), carBar(K, [sx * 0.78, 1.25, 0.95], [sx * 0.79, 0.88, 1.38], 0.16, paint)); }
  // roof (paint outside, cream headliner inside, a dome light), the rear deck + trunk, the rear seat bench + headrests
  B.push(box(1.64, 0.04, 1.34, paint, 0, 1.285, 0.3), box(1.5, 0.02, 1.3, mat(C.liner), 0, 1.255, 0.3), box(0.12, 0.02, 0.07, mat('#E8C890'), 0, 1.24, 0.05));
  B.push(box(1.6, 0.05, 0.5, dashM, 0, 0.9, 1.43), box(1.64, 0.18, 0.7, paint, 0, 0.8, 1.75));
  B.push(box(1.36, 0.13, 0.48, seatM, 0, 0.47, 0.98));
  { const bk = box(1.36, 0.46, 0.1, seatM, 0, 0.76, 1.26); bk.rotation.x = 0.2; B.push(bk); for (const x of [-0.42, 0.42]) B.push(box(0.26, 0.15, 0.08, seat2, x, 1.08, 1.32)); }
  // the front seats: cushion (hip at y 0.55), back (front face z ~0.22), a headrest behind the head (0.95..1.12), cream piping, a dark base
  const fseat = (x) => { const S = [box(0.5, 0.12, 0.5, seatM, x, 0.47, 0.15), box(0.5, 0.03, 0.03, trimM, x, 0.53, -0.1)]; const bk = box(0.5, 0.42, 0.1, seatM, x, 0.74, 0.28); bk.rotation.x = 0.1; S.push(bk);
    const pip = box(0.32, 0.36, 0.012, seat2, x, 0.75, 0.226); pip.rotation.x = 0.1; S.push(pip, box(0.28, 0.19, 0.09, seat2, x, 1.035, 0.32), cyl(0.008, 0.008, 0.1, chrome, x - 0.08, 0.92, 0.32), cyl(0.008, 0.008, 0.1, chrome, x + 0.08, 0.92, 0.32), box(0.5, 0.16, 0.48, blk, x, 0.33, 0.15)); return S; };
  if (!o.noD) B.push(...fseat(-0.34)); if (!o.noP) B.push(...fseat(0.34));
  // the centre console (CON): a chunky bin + armrest up to ~0.8 between the seats, the shifter, cup holders
  CON.push(box(0.26, 0.54, 0.86, dashM, 0, 0.49, 0.02), box(0.28, 0.05, 0.5, seatM, 0, 0.785, 0.2), box(0.24, 0.02, 0.3, mat('#3A4270'), 0, 0.765, -0.24), cyl(0.012, 0.012, 0.1, chrome, 0.0, 0.81, -0.28), K.sphere(0.03, blk, 0, 0.87, -0.28));
  for (const z of [-0.14, -0.06]) CON.push(cyl(0.032, 0.032, 0.01, blk, 0.05, 0.772, z, 16));
  // the DASH: navy slab, a darker top pad (0.74-0.78), vents, the glovebox, the centre screen + the gauge cluster (facing the driver), the cowl + A-pillars + the roof front edge, side mirrors
  DASH.push(box(1.5, 0.44, 0.48, dashM, 0, 0.52, -0.66), box(1.5, 0.05, 0.5, mat(shadeC(C.dash, -0.25)), 0, 0.755, -0.67), box(1.46, 0.02, 0.02, seatM, 0, 0.72, -0.418));
  for (const x of [-0.62, -0.12, 0.12, 0.62]) DASH.push(box(0.12, 0.05, 0.02, blk, x, 0.66, -0.415));
  DASH.push(box(0.36, 0.14, 0.01, mat(shadeC(C.dash, 0.12)), 0.34, 0.52, -0.415), box(0.06, 0.012, 0.012, chrome, 0.34, 0.565, -0.41));
  DASH.push(box(0.2, 0.13, 0.012, emis(K, nt ? '#1A6AA8' : '#2A4A8A', nt ? 1.6 : 0.8), 0, 0.62, -0.412));
  DASH.push(box(0.34, 0.15, 0.012, mat('#141826'), -0.34, 0.6, -0.413)); DASH.push(box(0.26, 0.06, 0.008, emis(K, nt ? '#1A5A8A' : '#2A3A6A', nt ? 0.9 : 0.4), -0.34, 0.6, -0.406));   // ONE wide digital display (a pair of round dials inside the wheel read as two EYES): the spec writes the mph on quad gauges
  DASH.push(carBar(K, [-0.8, 0.735, -0.92], [0.8, 0.735, -0.92], 0.06, paint), carBar(K, [-0.8, 1.27, -0.36], [0.8, 1.27, -0.36], 0.08, paint));
  for (const sx of [-1, 1]) DASH.push(carBar(K, [sx * 0.78, 0.75, -0.92], [sx * 0.75, 1.27, -0.36], 0.07, paint), box(0.14, 0.1, 0.06, paint, sx * 0.9, 0.9, -0.78), box(0.11, 0.07, 0.01, mat('#BFD8F0'), sx * 0.9, 0.9, -0.745));
  // the hood + fenders + the nose (front views), headlights
  DASH.push(box(1.62, 0.08, 1.2, paint, 0, 0.6, -1.5), box(1.66, 0.3, 1.24, paint, 0, 0.42, -1.5), box(1.66, 0.36, 0.1, paint, 0, 0.44, -2.12), box(0.9, 0.14, 0.02, blk, 0, 0.42, -2.175));   // the hood top 0.64 (under the dash line in the front views)
  for (const sx of [-1, 1]) DASH.push(box(0.36, 0.12, 0.02, emis(K, '#FFF8E0', nt ? 2.4 : 0.9), sx * 0.58, 0.52, -2.175));
  // the STEERING WHEEL (in DASH): centre (-0.34, 0.68, -0.10), r 0.15, tilted 25 deg, a navy hub (the airbag) + 3 spokes; the column into the dash
  { const g = new THREE.Group(); g.position.set(-0.34, 0.68, -0.1); g.rotation.x = -0.44; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 12, 40), blk); ring.castShadow = true; g.add(ring);
    const hub = cyl(0.055, 0.06, 0.05, mat('#2A3366'), 0, 0, 0, 24); hub.rotation.x = Math.PI / 2; g.add(hub); for (const a of [Math.PI / 2, -Math.PI / 2, Math.PI]) { const sp = box(0.12, 0.022, 0.016, blk, 0.085 * Math.cos(a), 0.085 * Math.sin(a), 0); sp.rotation.z = a; g.add(sp); }
    if (!o.noD) DASH.push(g, carBar(K, [-0.34, 0.68, -0.12], [-0.34, 0.6, -0.42], 0.05, blk)); }
  // the interior rear-view mirror (in DASH: it sits between the heads in the front views)
  DASH.push(carBar(K, [0, 1.25, -0.36], [0, 1.17, -0.37], 0.02, blk), box(0.22, 0.06, 0.02, blk, 0, 1.15, -0.37), box(0.2, 0.045, 0.005, mat('#BFD8F0'), 0, 1.15, -0.358));
  // FRONT-VIEW detail (builder 10, o.front: car_d / car_p / car_w only, so the s / ps / v plates stay as accepted): the close front cameras see only the dash TOP pad
  // (the vents + gauges face the driver), so the band gets: a two-tone pad (navy + a plum-red leather top with cream stitching), a glowing ambient strip on the cabin
  // edge (the dashboard light; cyan, brighter at night), round speaker grilles, a phone on a mount right of the wheel (yellow case, its back to us),
  // the sun visors (up) under the roof edge and a round tag hanging from the mirror (the wide)
  if (o.front) { const pad = mat('#4A1630'), stitch = mat('#C89A88'), grille = mat('#151826');
    DASH.push(box(1.5, 0.012, 0.36, pad, 0, 0.786, -0.62), box(1.48, 0.004, 0.006, stitch, 0, 0.7935, -0.46));
    DASH.push(box(1.46, 0.01, 0.014, emis(K, '#3AE0E8', nt ? 2.6 : 1.3), 0, 0.787, -0.428));
    for (const sx of [-1, 1]) { const s = cyl(0.06, 0.06, 0.006, grille, sx * 0.56, 0.794, -0.5, 24); DASH.push(s); for (let i = -2; i <= 2; i++) DASH.push(box(0.1 - Math.abs(i) * 0.016, 0.002, 0.006, mat('#2E3450'), sx * 0.56, 0.798, -0.5 + i * 0.02)); }
    { const g = new THREE.Group(); g.position.set(-0.17, 0.79, -0.47); g.add(cyl(0.022, 0.026, 0.012, blk, 0, 0.006, 0, 16), cyl(0.008, 0.008, 0.05, blk, 0, 0.035, 0, 8), box(0.05, 0.03, 0.02, blk, 0, 0.06, 0.0));
      const ph = new THREE.Group(); ph.position.set(0, 0.11, 0.005); ph.rotation.x = -0.12; ph.add(box(0.062, 0.115, 0.01, mat('#F2C230'), 0, 0, 0), box(0.022, 0.026, 0.004, mat('#1C1E28'), 0.014, 0.038, -0.007), K.sphere(0.005, mat('#3A4270'), 0.009, 0.042, -0.01), box(0.056, 0.007, 0.014, blk, 0, -0.054, 0.0));
      g.add(ph); DASH.push(g); }
    for (const sx of [-1, 1]) DASH.push(box(0.36, 0.022, 0.13, mat(C.liner), sx * 0.36, 1.24, -0.28));   // both visors UP (a lowered visor sat just over the driver's head: a jolt would push the face under a fore layer)
    DASH.push(cyl(0.002, 0.002, 0.09, mat('#F2E6CC'), 0, 1.08, -0.37, 6), cyl(0.035, 0.035, 0.006, mat('#E2603C'), 0, 1.02, -0.37, 20).rotateX(Math.PI / 2)); }
  const Ls = nt ? [light(K, 'dir', '#8A9AFF', 0.8, [4, 6, 6], { at: [0, 0.5, 0] }), light(K, 'point', '#5AC8FF', 0.7, [-0.2, 0.75, -0.3], { dist: 1.4 }), light(K, 'point', '#FFB070', 0.9, [0.5, 1.6, -0.2], { dist: 2.6 }), light(K, 'point', '#C88AFF', 0.5, [0, 1.15, 0.7], { dist: 2.2 })]
    : [light(K, 'dir', '#FFE2B0', 2.4, [-4, 6, -8], { at: [0, 0.5, 0], shadow: true }), light(K, 'dir', '#A8C8FF', 0.8, [4, 5, 6], { at: [0, 0.5, 0] }), light(K, 'point', '#FFE8C8', 0.55, [0, 1.15, 0.15], { dist: 2.4 }), light(K, 'point', '#FFD8B0', 0.35, [0, 1.0, -0.7], { dist: 1.8 })];
  return { B: [...B, ...Ls], W: carWorld(K, o), DASH, CON }; }
const carStage = (o) => o.out === 'lot' ? { mood: 'golden', fov: 40, fog: [30, 120], fogColor: '#f0e0c0', sky: ['#3a8ae8', '#8ac8f8', '#fff0c8'], ambient: 1.05, ambientSky: '#fff0d8', keyColor: '#fff0c8', keyIntensity: 1.5, keyPos: [-2, 9, -3], shadowSize: 6, bloom: 0.25, bloomThreshold: 0.9, dof: 0.008, sat: 1.25, con: 1.06, shadowTint: '#3a3a7a', highTint: '#ffe0a8' }
  : o.out === 'night' ? { mood: 'night', fov: 40, fog: [18, 80], fogColor: '#1a1640', sky: ['#0a0a2a', '#2a1e5e', '#6a3a7a'], ambient: 0.85, ambientSky: '#8a8ae0', keyColor: '#8aa0ff', keyIntensity: 0.6, keyPos: [-3, 6, -8], shadowSize: 6, bloom: 0.45, bloomThreshold: 0.8, dof: 0.008, sat: 1.28, con: 1.08, shadowTint: '#1a2a6a', highTint: '#ffb070' }
  : { mood: 'golden', fov: 40, fog: [28, 110], fogColor: '#a8c8e8', sky: ['#2f6fe0', '#6fb0f0', '#ffe2b8'], ambient: 1.0, ambientSky: '#dfeaff', keyColor: '#ffe2b0', keyIntensity: 1.3, keyPos: [-4, 6, -8], shadowSize: 6, bloom: 0.22, bloomThreshold: 0.92, dof: 0.008, sat: 1.25, con: 1.06, shadowTint: '#2a3a7a', highTint: '#ffd8a8' };
// points: dHip / pHip = the rig HIP on the cushion (X.place ..., {by: 'hip'}), dHead / pHead = where that hip puts the head; gripL / gripR = the 10 + 2 o'clock rim points;
// hub = the wheel centre (the driver airbag), airbagP = the passenger airbag door; beltTop* / beltLow* = the seatbelt ends (draw the belt in 2D across the chest);
// gauge / screen / mirror / shifter; windowD / windowP = the side window centres; dashTopP = the passenger dash top (feet-on-dash); road* + sign = outside
const CAR_PTS = { dHip: [-0.34, 0.55, 0.12], dHead: [-0.34, 0.98, 0.08], dChest: [-0.34, 0.8, 0.1], pHip: [0.34, 0.55, 0.12], pHead: [0.34, 0.98, 0.08], pChest: [0.34, 0.8, 0.1],
  hub: [-0.34, 0.68, -0.08], gripL: [-0.47, 0.748, -0.132], gripR: [-0.21, 0.748, -0.132], wheelTop: [-0.34, 0.816, -0.163], airbagP: [0.34, 0.7, -0.45], dashTopD: [-0.34, 0.76, -0.55], dashTopP: [0.34, 0.76, -0.55],
  beltTopD: [-0.7, 1.08, 0.4], beltLowD: [-0.1, 0.6, 0.28], beltTopP: [0.7, 1.08, 0.4], beltLowP: [0.1, 0.6, 0.28], gauge: [-0.34, 0.6, -0.41], screen: [0, 0.62, -0.41], mirror: [0, 1.15, -0.36], shifter: [0, 0.87, -0.28],
  consoleTop: [0, 0.81, 0.1], windowD: [-0.78, 1.06, 0.0], windowP: [0.78, 1.06, 0.0], rHead: [0.42, 0.96, 0.98], rHip: [0.42, 0.53, 1.02], roadNear: [0, 0, -6], roadFar: [0, 0, -40], sign: [2.4, 2.0, -16] };
const CAR_Q = { windshield: [[-0.72, 1.25, -0.37], [0.72, 1.25, -0.37], [0.74, 0.8, -0.9], [-0.74, 0.8, -0.9]], gauges: [[-0.51, 0.675, -0.405], [-0.17, 0.675, -0.405], [-0.17, 0.525, -0.405], [-0.51, 0.525, -0.405]],
  screen: [[-0.1, 0.685, -0.405], [0.1, 0.685, -0.405], [0.1, 0.555, -0.405], [-0.1, 0.555, -0.405]], windowD: [[-0.76, 1.24, 0.4], [-0.76, 1.24, -0.75], [-0.76, 0.89, -0.75], [-0.76, 0.89, 0.4]] };
const CAR_CAMS = {
  // builder 10 (boss review of cart3): the front cameras moved CLOSER + a little higher (was d/p pos z -2.6 y 1.0 fov 30, w pos [0,1.08,-3.7] fov 34): the dash band went
  // from ~39-51% of the frame to ~22-25% with the head at the frame middle (frame cy = p.hy + 0.15 r); the grips now sit ABOVE the dash edge (fists on the rim, the rim drawn over them)
  d: { pos: [-0.34, 1.12, -1.6], look: [-0.34, 0.96, 0.1], fov: 44, front: 1, layers: ['dash'], notes: 'DRIVER medium from the front, through the windshield: the driver (dHip) behind the wheel (layer dash = hood, cowl, A-pillars, dash, wheel, mirror; the arms reach the rim at gripL/gripR, the fists mostly behind it), the headrest + the rear window behind' },
  w: { pos: [0, 1.22, -1.4], look: [0, 1.08, 0.1], fov: 74, front: 1, layers: ['dash'], notes: 'WIDE front through the windshield: both front seats (dHip + pHip), the dash + wheel (layer dash), the back seat + rear window, the road behind; heads ~230 px (a <1.5 s establishing beat), frame the heads at y ~1010 (cy = p.hy - 50 / z)' },
  p: { pos: [0.34, 1.12, -1.6], look: [0.34, 0.96, 0.1], fov: 44, front: 1, layers: ['dash'], notes: 'PASSENGER medium from the front: the passenger (pHip) behind the dash (layer dash; the passenger airbag door at airbagP), the driver cut at the frame edge' },
  ps: { pos: [-0.62, 1.0, 0.0], look: [0.34, 0.86, -0.02], fov: 76, layers: ['console'], noD: 1, notes: 'PASSENGER profile from the driver seat (no driver seat, no wheel): faces screen LEFT (f -1) to the windshield, the console hides hip + thighs, his window + the roadside behind (feet on the dash: dashTopP)' },
  v: { pos: [-0.34, 1.06, 0.15], look: [-0.34, 0.5, -3], fov: 76, layers: ['dash'], pov: 1, notes: 'DRIVER POV over the wheel: the back plate is the OUTSIDE ONLY (road, sign, cars ahead); the whole car (roof, pillars, dash, wheel, gauges, mirror) is layer dash, so a deer / water / ice / a crash goes BETWEEN. No person: an INSERT (<= 3 s) or draw hands on the wheel' },
  s: { pos: [0.62, 1.0, 0.0], look: [-0.34, 0.86, -0.02], fov: 76, layers: ['console'], noP: 1, notes: 'DRIVER profile from the passenger seat (no passenger seat): he faces screen RIGHT (f 1) at the wheel (hands over the rim), the console (layer console) hides hip + thighs, his window + the road behind him, the windshield at the right' },
};
const carA = (o, c) => (K) => { const R = car(K, { ...o, noP: c.noP, noD: c.noD, front: c.front }), L = c.layers, add = [...R.W];
  if (c.pov) add.push(grp(K.THREE, 'dash', R.B, R.DASH, R.CON));   // POV: the back plate = the outside only; the WHOLE car is the fore (draw a deer / water / ice between)
  else { add.push(...R.B); add.push(L.includes('dash') ? grp(K.THREE, 'dash', R.DASH) : grp(K.THREE, null, R.DASH)); add.push(L.includes('console') ? grp(K.THREE, 'console', R.CON) : grp(K.THREE, null, R.CON)); }
  return { stage: carStage(o), layers: L, add, cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.95, exposure: o.out === 'night' ? 1.0 : 0.85, points: CAR_PTS, quads: CAR_Q, notes: `car ${o.out || 'road'}: ${c.notes}` }; };
export const anglesCar = {};
for (const [k, c] of Object.entries(CAR_CAMS)) for (const [sfx, o] of [['', {}], ['_night', { out: 'night' }], ['_lot', { out: 'lot' }]]) anglesCar['car_' + k + sfx] = carA(o, c);
Object.assign(angles, anglesCar);

// ================= DOCTOR'S OFFICE / CLINIC v2 (builder 11, 2026-11-26; BUILD ORDER 3, 18 titles; v1 = the tall-desk version, plates in _lib\old\clinic-v1) =================
// A US exam room, saturated: cobalt-violet walls + a navy wainscot vs a CORAL vinyl EXAM TABLE (the hero: padded top, a raised head wedge + pillow, a pale-blue paper
// strip off a roll at the head end, coral drawers with chrome pulls, a pull-out STEP at the foot end), a teal speckled floor, teal-green sink cabinets.
// Dressing: eye chart, a wall BP CUFF unit (round gauge + cuff basket + coiled hose), a heart-in-ribs poster, a wall diagnostic set (two scopes on hooks),
// glove boxes, sanitizer, a DIM X-ray lightbox with a chest film (ribs + spine on a dark ground), clock, sink + paper towels + a red sharps box, a waste bin,
// a side chair, a window with blinds. STAGING (v1's lesson: no desk between the lens and the people; seated legs READ, stills clin0 11-26):
// the patient SITS at the FOOT END of the table (patHip, by hip, f 1 = facing the doctor), knees over the end, feet over the step; the doctor SITS on a rolling
// stool (docHip, by hip, f -1), feet on its chrome foot ring. Lying: lieHead on the wedge pillow (angle d, layer 'sheet' = the gown drape; use clipBelow).
// RIG SCALE (seated hip->head 0.43 m): pad top 0.68, stool seat 0.56, step top 0.36. Variants: '' = cobalt, '_b' = green + plum (o.alt). Quad: xray.
const CLC = { wall: '#3F55C4', wain: '#24307E', floor: '#2E8A86', table: '#F0603E', base: '#F2E6CC', cab: '#14806A', trim: '#F2E6CC', drape: '#F2B83A' };
const CLB = { wall: '#1F8A6A', wain: '#105040', floor: '#3A3A8A', table: '#B03A8A', base: '#F2E6CC', cab: '#C8502E', trim: '#F4EAD8', drape: '#5FC0F0' };
function clinic(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, C = o.alt ? CLB : CLC, B = [], S = [];
  const chrome = mat('#E0E6EC', { metalness: 0.7, roughness: 0.25 }), blk = mat('#1C1E28'), trimM = mat(C.trim), wallM = mat('#ffffff', { map: noiseTex(K, C.wall, 0.05, [3, 2], 12) });
  const rot = (m, ax, a) => { m.rotation[ax] = a; return m; };
  { const f = ground(7, 7, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, C.floor, 0.1, [6, 6], 14) }); f.position.z = -0.5; B.push(f); }
  B.push(box(7, 2.8, 0.15, wallM, 0, 1.4, -2.68), box(0.15, 2.8, 7, wallM, -2.45, 1.4, -0.5), box(0.15, 2.8, 7, wallM, 2.45, 1.4, -0.5), box(7, 0.12, 7, mat('#EDE6F4'), 0, 2.8, -0.5), box(7, 2.8, 0.15, wallM, 0, 1.4, 1.9));
  B.push(box(7, 0.95, 0.02, mat(C.wain), 0, 0.475, -2.6), box(7, 0.05, 0.05, trimM, 0, 0.97, -2.6), box(0.02, 0.95, 7, mat(C.wain), -2.37, 0.475, -0.5), box(0.05, 0.05, 7, trimM, -2.37, 0.97, -0.5),
    box(0.02, 0.95, 7, mat(C.wain), 2.37, 0.475, -0.5), box(0.05, 0.05, 7, trimM, 2.37, 0.97, -0.5), box(7, 0.95, 0.02, mat(C.wain), 0, 0.475, 1.82), box(7, 0.05, 0.05, trimM, 0, 0.97, 1.82));
  for (const x of [-1, 1]) B.push(box(1.0, 0.03, 0.6, emis(K, '#FFF6E0', 0.9), x, 2.73, -1.0));   // ceiling light panels (dimmer than v1: no bloom in the wide)
  // ---- the EXAM TABLE (x -1.0 .. -0.15, z -1.78 .. -1.22): base, drawers, pad, wedge + pillow, paper + roll, step ----
  const tz = -1.5, padM = mat(C.table, { roughness: 0.55 }), padD = mat(shadeC(C.table, -0.25));
  B.push(box(0.8, 0.5, 0.5, mat(C.base), -0.6, 0.29, tz), box(0.82, 0.04, 0.52, mat('#3A3A4A'), -0.6, 0.02, tz));
  for (const [x, y, w, h] of [[-0.82, 0.42, 0.32, 0.14], [-0.4, 0.42, 0.32, 0.14], [-0.6, 0.19, 0.74, 0.2]]) B.push(box(w, h, 0.012, padM, x, y, tz + 0.252), box(Math.min(0.14, w * 0.4), 0.022, 0.025, chrome, x, y + h * 0.1, tz + 0.262));
  B.push(box(0.86, 0.09, 0.57, padM, -0.575, 0.635, tz), box(0.87, 0.02, 0.58, padD, -0.575, 0.6, tz));
  for (const zz of [tz - 0.2, tz + 0.2]) B.push(box(0.84, 0.006, 0.006, mat(shadeC(C.table, 0.35)), -0.575, 0.67, zz));   // pad stitching
  B.push(rot(box(0.36, 0.1, 0.57, padM, -0.84, 0.735, tz), 'z', -0.45));   // the raised head wedge (left end up)
  const paper = K.canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#D9E3EE'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,110,140,0.35)'; g.lineWidth = 2; const r = rng(7);
    for (let i = 0; i < 14; i++) { const x = r() * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 30, h); g.stroke(); } g.fillStyle = 'rgba(90,110,140,0.5)'; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); });
  const paperM = mat('#ffffff', { map: paper, roughness: 1 });
  B.push(box(0.64, 0.005, 0.42, paperM, -0.47, 0.683, tz), rot(box(0.37, 0.005, 0.42, paperM, -0.845, 0.79, tz), 'z', -0.45), box(0.005, 0.09, 0.42, paperM, -0.146, 0.64, tz));
  B.push(rot(cyl(0.055, 0.055, 0.46, mat('#E4ECF4'), -1.06, 0.86, tz, 20), 'x', Math.PI / 2), rot(cyl(0.022, 0.022, 0.47, mat('#6A7890'), -1.06, 0.86, tz, 12), 'x', Math.PI / 2));
  for (const zz of [tz - 0.25, tz + 0.25]) B.push(box(0.03, 0.14, 0.02, chrome, -1.06, 0.8, zz));   // roll brackets
  B.push(blob(K, 0.15, 0.05, 0.2, '#F4F7FB', -0.88, 0.84, tz));   // pillow on the wedge
  B.push(box(0.2, 0.32, 0.44, mat(C.base), -0.04, 0.16, tz), box(0.22, 0.03, 0.46, blk, -0.04, 0.335, tz), box(0.22, 0.02, 0.02, chrome, -0.04, 0.33, tz + 0.235));   // the pull-out STEP (top 0.36)
  // ---- the doctor's rolling STOOL (seat top 0.56, a chrome foot ring at 0.3, five casters) at x 0.28 z -1.1 (forward of the table: the wide keeps the patient's 2D feet off him) ----
  { const sx = 0.28, sz = -1.1; B.push(cyl(0.17, 0.16, 0.06, mat('#20232E', { roughness: 0.5 }), sx, 0.53, sz, 24), cyl(0.025, 0.025, 0.45, chrome, sx, 0.28, sz, 10));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 28), chrome); ring.position.set(sx, 0.3, sz); ring.rotation.x = Math.PI / 2; B.push(ring);
    for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5, lg = box(0.24, 0.025, 0.04, blk, sx + Math.cos(a) * 0.12, 0.06, sz + Math.sin(a) * 0.12); lg.rotation.y = -a; B.push(lg, K.sphere(0.03, blk, sx + Math.cos(a) * 0.23, 0.03, sz + Math.sin(a) * 0.23)); } }
  // ---- a side chair (left, under the eye chart) ----
  { const cx = -1.75, cz = -1.75, sm = mat(o.alt ? '#2A4AA0' : '#E8A23A'); B.push(box(0.42, 0.06, 0.4, sm, cx, 0.45, cz), box(0.42, 0.36, 0.05, sm, cx, 0.7, cz - 0.19)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.push(cyl(0.015, 0.015, 0.44, chrome, cx + a * 0.18, 0.22, cz + b * 0.17, 8)); }
  // ---- BACK WALL dressing ----
  const chart = K.canvasTex(256, 400, (g, w, h) => { g.fillStyle = '#FBFBF6'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.textAlign = 'center'; let y = 20;
    for (const [t, px] of [['E', 110], ['F P', 64], ['T O Z', 46], ['L P E D', 34], ['P E C F D', 26], ['E D F C Z P', 20]]) { g.font = '900 ' + px + 'px Arial'; g.fillText(t, w / 2, y + px); y += px + 18; } g.fillStyle = '#D8302A'; g.fillRect(20, h - 40, w - 40, 6); });
  B.push(K.plane(0.46, 0.72, mat('#ffffff', { map: chart }), -1.6, 1.5, -2.59), box(0.5, 0.76, 0.015, mat('#1C1E28'), -1.6, 1.5, -2.6));
  // the wall BP CUFF unit: a white back plate, a round gauge (white face, ticks, red needle, chrome rim), a basket with the navy cuff, a coiled black hose
  const gauge = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 6;
    for (let i = 0; i <= 30; i++) { const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 30, r0 = i % 5 ? 98 : 84; g.beginPath(); g.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0); g.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); g.stroke(); }
    g.strokeStyle = '#D8302A'; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(-0.6) * 92, 128 + Math.sin(-0.6) * 92); g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(128, 128, 14, 0, 7); g.fill(); });
  { const bx = -1.08, by = 1.4, bz = -2.59; B.push(box(0.24, 0.42, 0.03, mat('#EEF0F4'), bx, by, bz), rot(cyl(0.1, 0.1, 0.03, chrome, bx, by + 0.08, bz + 0.03, 32), 'x', Math.PI / 2), K.plane(0.17, 0.17, mat('#ffffff', { map: gauge }), bx, by + 0.08, bz + 0.047),
      box(0.22, 0.1, 0.09, mat('#C8CCD4'), bx, by - 0.12, bz + 0.05), box(0.18, 0.09, 0.07, mat('#1E2E6A'), bx, by - 0.08, bz + 0.05), box(0.16, 0.02, 0.07, mat('#E8C030'), bx, by - 0.04, bz + 0.05));
    for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 6, 18), blk); t.position.set(bx + 0.06, by - 0.26 - i * 0.045, bz + 0.05); B.push(t); } }
  const heart = K.canvasTex(256, 340, (g, w, h) => { g.fillStyle = '#16205A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#F2E6CC'; g.lineWidth = 7; for (let i = 0; i < 6; i++) { const y = 80 + i * 34; g.beginPath(); g.ellipse(w / 2, y, 84 - i * 4, 22, 0, Math.PI * 0.08, Math.PI * 0.92); g.stroke(); }
    g.fillStyle = '#F2E6CC'; g.fillRect(w / 2 - 5, 60, 10, 210); g.fillStyle = '#E8303A'; g.beginPath(); g.moveTo(w / 2 + 6, 205); g.bezierCurveTo(w / 2 - 70, 160, w / 2 - 40, 100, w / 2 - 4, 125); g.bezierCurveTo(w / 2 + 20, 95, w / 2 + 70, 130, w / 2 + 6, 205); g.fill(); g.fillStyle = '#F2C230'; g.fillRect(20, h - 34, w - 40, 14); });
  B.push(K.plane(0.5, 0.66, mat('#ffffff', { map: heart }), -0.55, 1.72, -2.582), box(0.55, 0.71, 0.02, mat('#F2C230'), -0.55, 1.72, -2.6));
  // the wall DIAGNOSTIC set: a grey panel, two scope handles on hooks (otoscope + ophthalmoscope heads), coiled cords
  { const dx = 0.05, dy = 1.42, dz = -2.59; B.push(box(0.34, 0.2, 0.05, mat('#D0D4DC'), dx, dy, dz));
    for (const s of [-1, 1]) { B.push(cyl(0.022, 0.022, 0.16, blk, dx + s * 0.08, dy - 0.02, dz + 0.06, 10), (s < 0 ? K.cone(0.022, 0.06, mat('#2A2E3A'), dx + s * 0.08, dy + 0.1, dz + 0.06, 10) : K.sphere(0.03, mat('#2A2E3A'), dx + s * 0.08, dy + 0.09, dz + 0.06)));
      for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 16), blk); t.position.set(dx + s * 0.08, dy - 0.15 - i * 0.04, dz + 0.04); B.push(t); } } }
  B.push(box(0.5, 0.03, 0.12, chrome, 0.62, 1.42, -2.55)); for (const [x, c] of [[0.46, '#F2C230'], [0.62, '#2AA8E0'], [0.78, '#F2C230']]) B.push(box(0.15, 0.1, 0.1, mat(c), x, 1.49, -2.55));   // glove boxes on a rack
  B.push(box(0.1, 0.16, 0.08, mat('#F4F6FA'), 0.62, 1.2, -2.56), box(0.06, 0.06, 0.01, mat('#3AA0E0'), 0.62, 1.22, -2.515));   // sanitizer
  // the X-RAY LIGHTBOX (dim: a dark film, pale ribs + spine; emissive 0.5, no bloom): quad xray
  const film = K.canvasTex(256, 200, (g, w, h) => { g.fillStyle = '#0E141C'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,150,180,0.35)'; g.beginPath(); g.ellipse(w * 0.33, h * 0.55, 52, 70, 0, 0, 7); g.ellipse(w * 0.67, h * 0.55, 52, 70, 0, 0, 7); g.fill();
    g.strokeStyle = '#C8D6E2'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const y = 46 + i * 22; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2 + s * 8, y); g.quadraticCurveTo(w / 2 + s * 86, y - 8, w / 2 + s * 90, y + 26); g.stroke(); } }
    g.fillStyle = '#DCE6EE'; for (let i = 0; i < 8; i++) g.fillRect(w / 2 - 7, 30 + i * 19, 14, 15); g.strokeStyle = '#C8D6E2'; g.lineWidth = 7; g.beginPath(); g.moveTo(w * 0.22, 30); g.quadraticCurveTo(w / 2, 18, w * 0.78, 30); g.stroke(); });
  B.push(box(0.8, 0.62, 0.06, mat('#E8ECF2'), 1.25, 1.62, -2.58), K.plane(0.7, 0.52, mat('#ffffff', { map: film, emissive: new THREE.Color('#ffffff'), emissiveMap: film, emissiveIntensity: 0.5 }), 1.25, 1.62, -2.545));
  B.push(...wallClock(K, -0.25, 2.2, -2.59, 0.14));
  // SINK counter + cabinets (right), paper towels, soap, a red sharps box, upper cabinets, a waste bin
  B.push(box(1.4, 0.9, 0.6, mat(C.cab), 1.65, 0.45, -2.3), box(1.46, 0.05, 0.64, mat('#E8E4DA'), 1.65, 0.92, -2.3), box(0.4, 0.04, 0.3, chrome, 1.95, 0.93, -2.3), cyl(0.015, 0.015, 0.25, chrome, 1.95, 1.06, -2.5, 8));
  for (const x of [1.3, 1.7, 2.1]) B.push(box(0.02, 0.6, 0.01, mat(shadeC(C.cab, -0.2)), x - 0.2, 0.45, -1.995), box(0.08, 0.02, 0.02, chrome, x - 0.12, 0.7, -1.99));
  B.push(box(1.4, 0.5, 0.36, mat(C.cab), 1.65, 2.35, -2.42), box(0.16, 0.22, 0.12, mat('#D8302A'), 2.2, 1.06, -2.4), box(0.08, 0.04, 0.1, mat('#F2C230'), 2.2, 1.18, -2.4));
  B.push(box(0.26, 0.3, 0.12, mat('#F4F6FA'), 2.25, 1.45, -2.55), box(0.18, 0.02, 0.02, mat('#C8CCD4'), 2.25, 1.29, -2.5), cyl(0.03, 0.035, 0.16, mat('#F2E6CC'), 1.5, 1.03, -2.42, 12));
  B.push(cyl(0.13, 0.12, 0.38, mat('#D8302A'), 0.85, 0.19, -2.35, 20), cyl(0.135, 0.135, 0.03, mat('#B8202A'), 0.85, 0.395, -2.35, 20));
  // RIGHT WALL: a window with blinds (a day sky). FRONT WALL: the door + diplomas
  { const t = skyline(K, { sun: true, top: '#4a90e8', mid: '#9cd0f5', low: '#f0e8d0' }), win = K.plane(1.2, 1.0, mat('#ffffff', { map: t }), 2.37, 1.6, -0.6); win.rotation.y = -Math.PI / 2; B.push(win, box(0.05, 1.1, 1.3, trimM, 2.4, 1.6, -0.6));
    for (let i = 0; i < 9; i++) B.push(box(0.02, 0.025, 1.2, mat('#F4F0E4'), 2.35, 1.17 + i * 0.1, -0.6)); }
  for (const [x, y] of [[-1.2, 1.7], [-0.6, 1.75]]) B.push(box(0.4, 0.3, 0.03, mat('#C89A5A'), x, y, 1.82), box(0.34, 0.24, 0.01, mat('#FBF6E8'), x, y, 1.805), K.sphere(0.03, mat('#D8302A'), x + 0.1, y - 0.06, 1.8));
  B.push(box(0.9, 2.05, 0.05, mat('#C8844A'), 0.9, 1.03, 1.82), K.sphere(0.03, chrome, 0.55, 1.0, 1.79));
  // the gown DRAPE over a lying patient (layer 'sheet', angle d only): from the chest (x -0.72) to the foot end, a body bump, a folded hem at the chest
  const dr = mat('#ffffff', { map: noiseTex(K, C.drape, 0.06, [2, 2], 5) });
  S.push(box(0.6, 0.05, 0.58, dr, -0.44, 0.71, tz), blob(K, 0.3, 0.08, 0.24, C.drape, -0.42, 0.74, tz), blob(K, 0.07, 0.06, 0.27, shadeC(C.drape, 0.35), -0.72, 0.76, tz), box(0.6, 0.12, 0.01, dr, -0.44, 0.66, tz + 0.29));
  const Ls = [light(K, 'point', '#FFF0D8', 4.0, [-0.5, 2.5, -0.6], { dist: 8 }), light(K, 'spot', '#FFE2C0', 3.0, [-0.2, 2.6, 0.9], { at: [-0.3, 0.9, -1.5], angle: 0.9, pen: 0.7, dist: 7, shadow: true }), light(K, 'point', '#BFE4FF', 0.4, [1.25, 1.62, -2.2], { dist: 2 }), light(K, 'dir', '#C8D8FF', 0.9, [3, 4, 2], { at: [0, 1, -1] })];
  return { B: [...B, ...Ls], S }; }
const clStage = (o) => ({ mood: 'interiorWarm', fov: 46, fog: [7, 18], fogColor: o.alt ? '#1a4a3a' : '#2a2a6a', ambient: 1.5, ambientSky: '#f0e8ff', keyColor: '#fff0d8', keyIntensity: 1.6, keyPos: [1.2, 4.2, 2.5], shadowSize: 5, bloom: 0.3, bloomThreshold: 0.9, dof: 0.01, sat: 1.25, con: 1.06, shadowTint: '#2a2a7a', highTint: '#ffe0b8' });
const CL_PTS = { patHip: [-0.3, 0.72, -1.5], patHead: [-0.3, 1.15, -1.52], patChest: [-0.3, 0.97, -1.51], docHip: [0.28, 0.6, -1.1], docHead: [0.28, 1.03, -1.12], docChest: [0.28, 0.85, -1.11],
  lieHead: [-0.86, 0.93, -1.5], lieChest: [-0.62, 0.8, -1.5], drapeTop: [-0.72, 0.8, -1.5], tableTop: [-0.5, 0.69, -1.5], tableEnd: [-0.15, 0.68, -1.5], step: [-0.04, 0.36, -1.5], roll: [-1.06, 0.86, -1.5], wedge: [-0.84, 0.8, -1.5],
  xray: [1.25, 1.62, -2.54], chart: [-1.6, 1.5, -2.58], poster: [-0.55, 1.72, -2.58], cuff: [-1.08, 1.48, -2.55], diag: [0.05, 1.42, -2.55], gloves: [0.62, 1.49, -2.5], clock: [-0.25, 2.2, -2.56], clockR: [-0.11, 2.2, -2.56],
  sink: [1.95, 0.95, -2.3], window: [2.36, 1.6, -0.6], chairSeat: [-1.75, 0.48, -1.75], door: [0.9, 1.0, 1.8], floor: [0, 0, -1.0] };
const CL_Q = { xray: [[0.9, 1.88, -2.54], [1.6, 1.88, -2.54], [1.6, 1.36, -2.54], [0.9, 1.36, -2.54]] };
// cameras projected in node first (scratchpad b11/cp.mjs): head px at the planned zoom, the table's wedge / roll / step / pad + the wall dressing inside each frame
const CL_CAMS = {
  w: { pos: [-2.0, 1.35, -0.25], look: [-0.12, 0.92, -1.55], fov: 62, notes: 'WIDE from the front-left corner down the room: the whole exam table (roll, wedge, pad, step) with the patient at its foot end, the doctor on his stool, the X-ray lightbox, the sink, the window; heads ~175-200 px at z ~0.70 (frame the roll..doctor span; an establishing beat <= 1.5 s)' },
  a: { pos: [0.9, 1.15, 0.9], look: [-0.5, 0.95, -1.6], fov: 46, notes: 'PATIENT medium: sitting at the foot end of the exam table (patHip, f 1), the wedge + pillow + paper behind him, knees over the end, feet over the step; the eye chart, BP cuff + heart poster behind' },
  b: { pos: [-0.9, 1.1, 0.9], look: [0.5, 1.0, -1.6], fov: 46, notes: 'DOCTOR medium: on the rolling stool (docHip, f -1), the dim X-ray lightbox + glove boxes + the sink counter behind him (stethoscope = 2D, short.js clinicScope)' },
  c: { pos: [-0.1, 1.2, 1.2], look: [0.0, 1.0, -1.5], fov: 46, notes: 'TWO-SHOT medium-wide (the consult): the patient on the table end (left) + the doctor on the stool (right), the diagnostic set + glove boxes between them' },
  d: { pos: [0.9, 1.5, 0.6], look: [-0.65, 0.85, -1.55], fov: 44, lie: 1, notes: 'LYING on the exam table: the head on the wedge pillow (lieHead, sleepHead/bedHead + clipBelow), the gown drape over the body (layer sheet), the paper roll + eye chart behind' },
};
const clA = (o, c) => (K) => { const R = clinic(K, o); return { stage: clStage(o), layers: c.lie ? ['sheet'] : [], add: c.lie ? [...R.B, grp(K.THREE, 'sheet', R.S)] : R.B, cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.8, exposure: 0.92, points: CL_PTS, quads: CL_Q, notes: `clinic ${o.alt ? 'green' : 'cobalt'}: ${c.notes}` }; };
export const anglesClinic = {};
for (const [k, c] of Object.entries(CL_CAMS)) for (const [sfx, o] of [['', {}], ['_b', { alt: 1 }]]) anglesClinic['clinic_' + k + sfx] = clA(o, c);
Object.assign(angles, anglesClinic);

// ================= ROAD / STREET OUTSIDE (builder 11, 2026-11-26; BUILD ORDER 4, 13 titles) =================
// A RIG-SCALE suburban street: the car set's outside world (carWorld: road, double yellow, houses, trees, mailboxes, poles, SPEED LIMIT 45) is built in real metres
// and wrapped in a group scaled ST_S = 0.5, so a STANDING rig (head-to-feet ~0.68 m, ~0.8 m tall) reads as an adult: a car roof lands at his shoulder, a mailbox at
// his waist. People stand with their FEET ON THE SIDEWALK (place by head, then land the feet: short.js standOn). Added (also real metres, inside the same group):
// our COBALT sedan parked at the right curb (the car set's paint), a yellow car further down, a zebra CROSSWALK + a corner signal with a pedestrian signal
// (orange hand; o.walk = the white walking figure), a push button, a fire hydrant, a white picket fence + hedges along the yards, a trash can.
// All named points / cameras below are in FINAL (scaled) metres. Variants: '' = day, '_night' (streetlights, glowing windows).
const ST_S = 0.5;
function sedanX(K, col, o = {}) { const { box, cyl, mat } = K, g = new K.THREE.Group(), glass = mat(o.night ? '#2A3A6A' : '#9ACFE8', { roughness: 0.2, metalness: 0.3 }), body = mat(col, { roughness: 0.35, metalness: 0.2 }), dk = mat(shadeC(col, -0.35)), blkM = mat('#1C1E28'), chromeM = mat('#E0E6EC', { metalness: 0.7, roughness: 0.25 });
  g.add(box(1.8, 0.55, 4.6, body, 0, 0.62, 0), box(1.82, 0.12, 4.62, dk, 0, 0.36, 0), box(1.6, 0.06, 1.3, body, 0, 0.92, -1.55), box(1.6, 0.06, 0.9, body, 0, 0.92, 1.75));   // body, rocker, hood, trunk lid
  const cab = box(1.56, 0.5, 2.3, body, 0, 1.17, 0.15); g.add(cab, box(1.5, 0.04, 2.0, body, 0, 1.43, 0.15));
  { const ws = box(1.46, 0.04, 0.85, glass, 0, 1.15, -1.12); ws.rotation.x = -0.95; const rw = box(1.46, 0.04, 0.7, glass, 0, 1.15, 1.42); rw.rotation.x = 0.9; g.add(ws, rw); }
  for (const s of [-1, 1]) { g.add(box(0.02, 0.36, 0.95, glass, s * 0.785, 1.18, -0.42), box(0.02, 0.36, 0.85, glass, s * 0.785, 1.18, 0.62), box(0.03, 0.4, 0.06, blkM, s * 0.79, 1.18, 0.12));   // windows + B pillar
    g.add(box(0.02, 0.5, 0.012, dk, s * 0.905, 0.62, -0.25), box(0.02, 0.5, 0.012, dk, s * 0.905, 0.62, 0.95), box(0.03, 0.04, 0.16, chromeM, s * 0.915, 0.78, -0.05), box(0.03, 0.04, 0.16, chromeM, s * 0.915, 0.78, 1.15));   // door seams + handles
    g.add(box(0.14, 0.1, 0.2, body, s * 0.98, 1.0, -0.75));   // mirrors
    for (const z of [-1.45, 1.45]) { const w = cyl(0.34, 0.34, 0.24, blkM, s * 0.82, 0.34, z, 20); w.rotation.z = Math.PI / 2; const hb = cyl(0.17, 0.17, 0.25, chromeM, s * 0.83, 0.34, z, 16); hb.rotation.z = Math.PI / 2; g.add(w, hb); } }
  g.add(box(1.4, 0.1, 0.05, chromeM, 0, 0.5, -2.31), box(0.36, 0.14, 0.04, emis(K, '#FFF6D8', o.night ? 2.2 : 0.6), -0.62, 0.72, -2.3), box(0.36, 0.14, 0.04, emis(K, '#FFF6D8', o.night ? 2.2 : 0.6), 0.62, 0.72, -2.3));   // grille, headlights
  g.add(box(0.4, 0.12, 0.04, emis(K, '#FF2A2A', o.night ? 2.4 : 0.9), -0.62, 0.78, 2.31), box(0.4, 0.12, 0.04, emis(K, '#FF2A2A', o.night ? 2.4 : 0.9), 0.62, 0.78, 2.31), box(0.5, 0.14, 0.02, mat('#F4F0E0'), 0, 0.6, 2.32));   // tail lights + plate
  return g; }
function street(K, o = {}) { const { box, cyl, mat, THREE } = K, nt = o.out === 'night', R = [], r = rng(57);
  R.push(...carWorld(K, { out: o.out }));
  // the parked cars at the right curb (lane edge x 1.8): ours (cobalt, nose toward -z) + a yellow one down the block
  // o.carLayer (b12): our sedan goes in the cut layer 'car' (drawn OVER the people: a person behind the hood in angle a, a far walker behind it in w)
  { const a = sedanX(K, '#2456C8', { night: nt }); a.position.set(0.85, 0, -2.6); if (o.carLayer) a.userData.layer = 'car'; R.push(a); const b = sedanX(K, '#F2C230', { night: nt }); b.position.set(0.85, 0, -15); R.push(b); }
  // the zebra CROSSWALK (z -9 .. -12) + white stop bars
  for (let x = -5.0; x <= 1.4; x += 1.0) R.push(box(0.5, 0.012, 3.0, mat('#F4F4EE'), x, 0.012, -10.5));
  R.push(box(3.4, 0.012, 0.35, mat('#F4F4EE'), 0.1, 0.012, -8.4));
  // the corner SIGNAL (pole at the curb, a mast arm over the road, 3 heads) + the PEDESTRIAN signal (faces +z, down the sidewalk) + push button
  const pole = mat('#4A5060'); R.push(cyl(0.12, 0.15, 5.2, pole, 2.3, 2.6, -8.9), carBar(K, [2.3, 5.0, -8.9], [-3.4, 5.0, -8.9], 0.1, pole));
  for (const x of [-0.4, -3.0]) { R.push(box(0.4, 1.0, 0.32, mat('#E8B820'), x, 4.45, -8.9), box(0.46, 1.08, 0.04, mat('#1C1E28'), x, 4.45, -8.72));
    [['#FF3A2A', 4.75], ['#FFB020', 4.45], ['#2AE070', 4.15]].forEach(([c, y], i) => R.push(K.sphere(0.11, i === (o.walk ? 0 : 2) ? emis(K, c, nt ? 3 : 1.8) : mat(shadeC(c, -0.45)), x, y, -8.7))); }
  { const ped = K.canvasTex(200, 200, (g, w, h) => { g.fillStyle = '#121418'; g.fillRect(0, 0, w, h); g.fillStyle = o.walk ? '#F4F8FF' : '#FF8A1A'; g.strokeStyle = g.fillStyle; g.lineCap = 'round';
      if (o.walk) { g.beginPath(); g.arc(100, 46, 16, 0, 7); g.fill(); g.lineWidth = 20; g.beginPath(); g.moveTo(100, 70); g.lineTo(96, 120); g.moveTo(96, 120); g.lineTo(72, 168); g.moveTo(96, 120); g.lineTo(124, 166); g.moveTo(100, 82); g.lineTo(70, 108); g.moveTo(100, 82); g.lineTo(128, 104); g.stroke(); }
      else { g.beginPath(); g.roundRect(64, 80, 74, 86, 18); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(64 + i * 19, 28 + (i === 0 || i === 3 ? 14 : 0), 15, 70, 8); g.fill(); } g.beginPath(); g.roundRect(30, 96, 44, 18, 9); g.fill(); } });
    R.push(box(0.5, 0.5, 0.36, mat('#E8B820'), 2.3, 2.4, -8.66), K.plane(0.4, 0.4, mat('#ffffff', { map: ped, emissive: new THREE.Color('#ffffff'), emissiveMap: ped, emissiveIntensity: nt ? 1.6 : 0.9 }), 2.3, 2.4, -8.475)); }   // b12: centre 2.4 m (bottom ~7 ft) so it shares a waist-up frame with the head
  R.push(box(0.16, 0.26, 0.12, mat('#E8B820'), 2.3, 1.15, -8.74), cyl(0.045, 0.045, 0.03, mat('#2A2E3A'), 2.3, 1.17, -8.67).rotateX(Math.PI / 2));
  // a fire hydrant, a green trash can, a white PICKET FENCE + hedges along the yards (x 4.95), a gate gap at each front walk
  { const hz = -13.6; R.push(cyl(0.16, 0.18, 0.6, mat('#D8302A'), 2.4, 0.42, hz, 16), K.sphere(0.17, mat('#D8302A'), 2.4, 0.74, hz), cyl(0.06, 0.06, 0.42, mat('#F2C230'), 2.4, 0.5, hz, 10).rotateZ(Math.PI / 2), cyl(0.24, 0.24, 0.06, mat('#F2C230'), 2.4, 0.13, hz, 16)); }   // hydrant past the crosswalk
  R.push(cyl(0.3, 0.27, 1.0, mat('#2A8A4A'), 3.3, 0.62, -19, 18), cyl(0.32, 0.32, 0.06, mat('#1E6A38'), 3.3, 1.14, -19, 18));
  const white = mat('#F7F4EC');
  for (let z = 12; z > -40; z -= 0.22) { if (((z % 13) + 13) % 13 < 1.2) continue; R.push(box(0.04, 1.0, 0.12, white, 4.95, 0.62, z), K.cone(0.07, 0.12, white, 4.95, 1.18, z, 4)); }
  for (const y of [0.4, 0.9]) R.push(box(0.04, 0.07, 52, white, 4.92, y + 0.12, -14));
  for (let i = 0; i < 9; i++) { const z = 10 - i * 6 + r() * 2; R.push(blob(K, 0.6, 0.55, 1.5, ['#2F9A3E', '#3FB24A', '#248A48'][i % 3], 5.6, 0.65, z)); }
  const G = new THREE.Group(); R.forEach((m) => G.add(m)); G.scale.setScalar(ST_S); return G; }
const stStage = (o) => { const s = carStage(o), nt = o.out === 'night'; return { ...s, fog: [s.fog[0] * ST_S, s.fog[1] * ST_S], shadowSize: 4, sat: nt ? 1.3 : 1.45, ...(nt ? { ambient: 1.35, ambientSky: '#9a9af0', keyIntensity: 0.9 } : {}) }; };
// points (FINAL metres = real x 0.5): xFeet = where a standing rig's feet go (on the sidewalk, top y 0.06), xHead = about where that head lands
const ST_PTS = { carFeet: [1.15, 0.06, -2.8], carHead: [1.15, 0.74, -2.8], curbFeet: [1.08, 0.06, -4.1], curbHead: [1.08, 0.74, -4.1], walkFeet: [1.35, 0.06, -4.9], walkHead: [1.35, 0.74, -4.9],
  farFeet: [1.62, 0.06, -3.9], farHead: [1.62, 0.89, -3.9], hoodFeet: [1.15, 0.06, -2.2], hoodHead: [1.15, 0.89, -2.2], strollFeet: [1.35, 0.06, -5.35], strollHead: [1.35, 0.89, -5.35],
  xwStartFeet: [0.0, 0.006, -5.25], xwStartHead: [0.0, 0.84, -5.25], xwFeet: [-0.4, 0.006, -5.25], xwHead: [-0.4, 0.69, -5.25], carRoof: [0.43, 0.72, -1.25], carHood: [0.43, 0.47, -2.1], carDoor: [0.88, 0.4, -1.3],
  pedSig: [1.15, 1.2, -4.24], button: [1.15, 0.58, -4.35], hydrant: [1.2, 0.3, -6.8], mailbox: [1.97, 0.54, -0.2], sign: [1.2, 1.0, -8], crosswalk: [-0.9, 0.006, -5.25], road: [-0.9, 0, -3], floor: [1.35, 0.06, -3],
  sideFeet: [1.3, 0.06, -2.5], sideHead: [1.3, 0.89, -2.5], side2Feet: [1.62, 0.06, -2.36], side2Head: [1.62, 0.89, -2.36] };   // K3 12-20: street_a full-body spots LEFT of the car (side = ~210 px, feet in view; side2 = a 2nd person behind, ~390 px); patched into street_a(+_night)/meta.json, no re-render
const ST_CAMS = {
  w: { pos: [1.5, 0.9, 2.6], look: [0.7, 0.5, -5.0], fov: 56, layers: ['car'], notes: 'WIDE on the sidewalk down the block: the cobalt car parked at the curb (layer car: a walker on the crosswalk passes BEHIND it), the crosswalk + the corner signal ahead, the fence, houses, trees (people at carFeet + farFeet, a walker from xwStart; heads ~160 px, feet in view: an establishing beat <= 1.5 s)' },
  a: { pos: [-0.8, 0.58, -2.68], look: [1.15, 0.67, -2.2], fov: 42, layers: ['car'], notes: 'BY THE CAR (b12, boss ruling: waist-up): from the road, low, abeam the front wheel: a person standing on the sidewalk BEHIND the hood (hoodFeet; the car = layer car hides him from the hip down, band ~17%), the headlight + fender at the left, the picket fence + hedges + a house behind' },
  b: { pos: [-0.5, 0.62, -2.2], look: [1.15, 0.72, -4.3], fov: 46, notes: 'CROSSWALK curb: a person waiting at the curb (curbFeet; frame waist-up, the ped signal above the head) beside the signal pole + the pedestrian signal (orange hand / WALK), the zebra stripes in front' },
  c: { pos: [-0.9, 0.7, -4.9], look: [1.4, 0.62, -4.9], fov: 50, notes: 'SIDEWALK PROFILE from across the lane: a person standing on the sidewalk (walkFeet; frame waist-up), the fence + mailboxes + trees + houses behind; a WALK crosses screen left-right along +z (strollFeet, a wide <= 1.5 s: the plate holds ~0.8 m of walk)' },
};
const stA = (o, c) => (K) => ({ stage: stStage(o), layers: c.layers || [], add: [street(K, { ...o, carLayer: !!c.layers })], cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: o.out === 'night' ? 1.5 : 0.9, points: ST_PTS, quads: {}, notes: `street ${o.out || 'day'}: ${c.notes}` });
export const anglesStreet = {};
for (const [k, c] of Object.entries(ST_CAMS)) for (const [sfx, o] of [['', {}], ['_night', { out: 'night' }]]) anglesStreet['street_' + k + sfx] = stA(o, c);
for (const k of ['w', 'b']) anglesStreet['street_' + k + '_walk'] = stA({ walk: true }, ST_CAMS[k]);   // b12: the white WALK figure lit (cars get RED); default = the orange hand (cars GREEN)
Object.assign(angles, anglesStreet);

// ================= BACKYARD (builder 12, 2026-11-26; BUILD ORDER 5, 18 titles: nail, dog lick, slug, bee in the throat, hornet, fire ants, black widow, hogweed, lawn chair balloons ...) =================
// The street's RIG-SCALE trick: everything is built in REAL metres and wrapped in a group scaled BY_S = 0.5, so the big-head rig (standing ~0.95 m, seated hip
// ~0.27 m) reads as an adult. A US suburban backyard: the back of a cornflower house (back door + step, windows, porch light), a terracotta PATIO with a round table
// in a red-white GINGHAM cloth to the ground (layer 'patio': a seated person behind it = legs hidden), teal chairs, a pitcher of lemonade, string lights on posts,
// a black GRIDDLE CART with burgers + hot dogs (layer 'grill': the cook stands behind it, waist-up), a mowed striped lawn, a raised GARDEN BED (tomatoes in cages,
// sunflowers, marigolds, layer 'bed': stand behind it), a big tree with a tire swing, a red shed, a doghouse, a hose reel, a stained privacy fence, the neighbors
// trees + roofs beyond. Variants: '' = sunny afternoon, '_dusk' = violet-orange evening (string lights + windows + porch light glow).
// Named points / cameras are in FINAL metres (= real x 0.5).
const BY_S = 0.5;
const lawnTex = (K, a, b) => K.canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * w / 8, 0, w / 8, h); } const r = rng(12);
  for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,40,0' : '220,255,180'},${0.08 * r()})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 3 + r() * 5); } }, [12, 12]);
const boardTex = (K, base, rep) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(14);
  for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '40,20,0' : '255,230,200'},${0.06 + 0.06 * r()})`; g.fillRect(i * w / 16, 0, w / 16, h); g.fillStyle = 'rgba(40,20,10,0.35)'; g.fillRect(i * w / 16, 0, 2, h); } }, rep);
const sidingTex = (K, base, rep) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(20,30,80,0.22)'; g.fillRect(0, i * h / 12, w, 3); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, i * h / 12 + 3, w, 3); } }, rep);
const ginghamTex = (K, c) => K.canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = c + '99'; for (let i = 0; i < 8; i += 2) { g.fillRect(i * 16, 0, 16, h); g.fillRect(0, i * 16, w, 16); } }, [4, 2]);
function backyard(K, o = {}) { const { THREE, box, cyl, mat } = K, dk = o.out === 'dusk', B = [], P = [], GR = [], BED = [], r = rng(77);
  const wood = mat('#B0703E', { map: boardTex(K, '#B0703E', [6, 1]) }), white = mat('#F6F2EA'), steel = mat('#C8302A', { roughness: 0.45 });   // b12: a RED cart (black read as a hole)
  { const f = K.ground(160, 160, '#ffffff'); f.material = mat('#ffffff', { map: lawnTex(K, dk ? '#3A9A48' : '#47A844', dk ? '#48AA52' : '#5CBF56') }); B.push(f); }
  // the HOUSE back wall (z 6, facing -z): cornflower clapboard, white trim, 2 windows, the back door + step + porch light, a dark shingle roof edge
  const sid = mat('#6A9AE0', { map: sidingTex(K, '#6A9AE0', [8, 2]) });
  B.push(box(22, 3.3, 0.3, sid, 0, 1.65, 6.15), box(22, 0.25, 0.4, white, 0, 3.3, 6.0), box(22.6, 0.22, 2.0, mat('#3A3550'), 0, 3.55, 5.6).rotateX(0.32), box(22, 0.35, 0.32, mat('#E8E4DC'), 0, 0.17, 5.98));
  for (const x of [-5.2, 5.4]) { B.push(box(1.5, 1.2, 0.06, dk ? emis(K, '#FFC870', 0.7) : mat('#BFE4F8', { roughness: 0.2 }), x, 1.65, 5.99), box(1.66, 0.1, 0.12, white, x, 2.3, 5.97), box(1.7, 0.1, 0.2, white, x, 1.0, 5.95), box(0.08, 1.2, 0.1, white, x, 1.65, 5.97));
    for (const s of [-1, 1]) B.push(box(0.4, 1.3, 0.05, mat('#2A3A6A'), x + s * 1.0, 1.65, 5.97)); }   // shutters
  B.push(box(1.0, 2.15, 0.08, mat('#C8382E'), 1.0, 1.1, 5.97), box(0.55, 0.7, 0.04, dk ? emis(K, '#FFD890', 0.35) : mat('#BFE4F8'), 1.0, 1.55, 5.92), box(1.2, 0.1, 0.12, white, 1.0, 2.2, 5.95), cyl(0.04, 0.04, 0.06, mat('#E8C040'), 1.38, 1.05, 5.9).rotateX(Math.PI / 2));
  B.push(box(1.6, 0.2, 0.8, mat('#D8D2C8'), 1.0, 0.1, 5.6), box(0.16, 0.24, 0.14, dk ? emis(K, '#FFE2A0', 1.1) : mat('#F4E6B8'), 1.75, 2.0, 5.92));   // step, porch light
  { const hr = cyl(0.28, 0.28, 0.16, mat('#2A9A5A'), 6.6, 0.5, 5.85, 18); hr.rotation.x = Math.PI / 2; B.push(hr, box(0.6, 0.1, 0.3, mat('#2A9A5A'), 6.6, 0.05, 5.85)); }   // hose reel
  // the PATIO (pavers) + the round TABLE in a gingham cloth to the ground (layer patio) + teal chairs + lemonade
  { const t = K.plane(11, 5, mat('#ffffff', { map: tileTex(K, '#C87850', '#8A4A2E', 8, [6, 3]) }), -1.5, 0.012, 3.5); t.rotation.x = -Math.PI / 2; B.push(t); }
  const TX = -3.0, TZ = 2.6, gm = mat('#ffffff', { map: ginghamTex(K, '#D8302A') });
  P.push(cyl(0.62, 0.62, 0.04, gm, TX, 0.75, TZ, 40), cyl(0.63, 0.66, 0.62, gm, TX, 0.43, TZ, 40));   // top + hanging cloth (to 0.12 m)
  P.push(cyl(0.1, 0.08, 0.26, mat('#F2D040', { roughness: 0.2 }), TX + 0.45, 0.9, TZ + 0.05, 18), cyl(0.05, 0.045, 0.12, mat('#F8E890'), TX - 0.2, 0.83, TZ + 0.2, 12), cyl(0.05, 0.045, 0.12, mat('#F8E890'), TX + 0.18, 0.83, TZ + 0.3, 12));   // b13: the pitcher moved to his right (it sat in front of his chest)
  const chairM = mat('#14A0A0');
  const chair = (x, z, ry) => { const g = new THREE.Group(); g.add(box(0.48, 0.06, 0.46, chairM, 0, 0.45, 0), box(0.48, 0.5, 0.05, chairM, 0, 0.75, -0.22)); for (const sx of [-0.2, 0.2]) for (const sz of [-0.2, 0.2]) g.add(cyl(0.02, 0.02, 0.45, chairM, sx, 0.22, sz, 8)); g.position.set(x, 0, z); g.rotation.y = ry; return g; };
  B.push(chair(TX, TZ - 0.78, 0), chair(TX - 0.8, TZ + 0.1, Math.PI / 2), chair(TX + 0.8, TZ + 0.1, -Math.PI / 2));   // the yard-side chair (a seat for the person facing the house)
  // STRING LIGHTS on 4 posts round the patio
  const posts = [[-6.6, 1.2], [-0.4, 1.2], [-6.6, 5.6], [-0.4, 5.6]]; for (const [x, z] of posts) B.push(cyl(0.06, 0.07, 2.6, mat('#5A3A22'), x, 1.3, z, 8));
  const bulbM = (i) => emis(K, ['#FFD27A', '#FFB060', '#FFE9A8'][i % 3], dk ? 3.0 : 0.6);
  for (const [[x0, z0], [x1, z1]] of [[posts[0], posts[1]], [posts[0], posts[3]], [posts[2], posts[1]]]) { const q = (u) => [x0 + (x1 - x0) * u, 2.55 - 0.45 * 4 * u * (1 - u), z0 + (z1 - z0) * u]; for (let i = 0; i <= 14; i++) { const u = i / 14; B.push(K.sphere(0.035, bulbM(i), ...q(u)).translateY(-0.05)); if (i < 14) B.push(carBar(K, q(u), q((i + 1) / 14), 0.015, mat('#1C1C22'))); } }   // b12: a black cable carries the bulbs
  // the GRIDDLE CART (layer grill): black steel body to the ground, red side shelves, a flat-top with burgers + hot dogs, knobs facing the cook (+z), a propane tank
  const GX = 2.4, GZ = 3.6;
  GR.push(box(1.05, 0.78, 0.58, steel, GX, 0.47, GZ), box(1.1, 0.05, 0.62, mat('#2A2C34'), GX, 0.89, GZ), box(1.0, 0.03, 0.52, mat('#9AA2AE', { metalness: 0.45, roughness: 0.35 }), GX, 0.925, GZ));
  for (const s of [-1, 1]) GR.push(box(0.4, 0.04, 0.5, mat('#D8302A'), GX + s * 0.75, 0.88, GZ));
  for (let i = 0; i < 4; i++) GR.push(cyl(0.025, 0.025, 0.04, mat('#E0E0E0'), GX - 0.36 + i * 0.24, 0.8, GZ + 0.3, 10).rotateX(Math.PI / 2));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) GR.push(cyl(0.06, 0.06, 0.05, mat('#111111'), GX + sx * 0.45, 0.06, GZ + sz * 0.22, 12).rotateZ(Math.PI / 2));
  for (let i = 0; i < 5; i++) { const px = GX - 0.38 + (i % 3) * 0.2, pz = GZ - 0.12 + Math.floor(i / 3) * 0.2; GR.push(cyl(0.075, 0.075, 0.035, mat('#8A421E'), px, 0.955, pz, 16)); if (i % 2 === 0) GR.push(box(0.11, 0.008, 0.11, mat('#FFC81E'), px, 0.975, pz).rotateY(Math.PI / 4)); }   // b13: lighter steel top, browner patties, cheese slices
  for (let i = 0; i < 3; i++) { const bn = K.sphere(0.075, mat('#E8A04A'), GX + 0.75, 0.92, GZ - 0.14 + i * 0.14); bn.scale.set(1, 0.5, 1); GR.push(bn); }   // b13: buns on the right shelf
  GR.push(box(0.05, 0.005, 0.1, mat('#C8CCD4', { metalness: 0.6 }), GX - 0.05, 0.96, GZ + 0.18), box(0.02, 0.02, 0.18, mat('#1C1C22'), GX - 0.05, 0.965, GZ + 0.3));   // a spatula
  for (let i = 0; i < 3; i++) { const d = cyl(0.025, 0.025, 0.2, mat('#C8442A'), GX + 0.28, 0.96, GZ - 0.15 + i * 0.1, 10); d.rotation.z = Math.PI / 2; GR.push(d); }
  GR.push(cyl(0.15, 0.15, 0.45, mat('#F4F4F4'), GX - 0.75, 0.25, GZ, 16));
  // the RAISED GARDEN BED (layer bed): a wood box 2.6 x 1.1, 0.5 tall; tomatoes in wire cages, sunflowers at the ends, marigolds along the front
  const BX = 3.0, BZ = -4.2;
  BED.push(box(2.6, 0.5, 0.08, wood, BX, 0.25, BZ + 0.55), box(2.6, 0.5, 0.08, wood, BX, 0.25, BZ - 0.55), box(0.08, 0.5, 1.1, wood, BX - 1.3, 0.25, BZ), box(0.08, 0.5, 1.1, wood, BX + 1.3, 0.25, BZ), box(2.5, 0.04, 1.0, mat('#5A3A24'), BX, 0.46, BZ));
  for (let i = 0; i < 7; i++) { const x = BX - 1.05 + i * 0.35; BED.push(blob(K, 0.27, 0.36 + 0.06 * (i % 2), 0.3, ['#3DB04A', '#52C45A', '#34A050'][i % 3], x, 0.82, BZ - 0.05));   // a dense row of tomato plants (no gaps: they hide the legs)
    if (i % 2 === 0) BED.push(cyl(0.012, 0.012, 1.0, mat('#C8A878'), x, 0.95, BZ - 0.2, 6));   // stakes
    for (let k = 0; k < 2; k++) BED.push(K.sphere(0.055, mat('#E8302A'), x + (r() - 0.5) * 0.3, 0.68 + r() * 0.35, BZ + 0.2 + r() * 0.06)); }
  for (const x of [BX - 1.15, BX + 1.15]) { BED.push(cyl(0.025, 0.03, 1.6, mat('#3A8A3A'), x, 1.25, BZ - 0.3, 8)); const fl = cyl(0.16, 0.16, 0.05, mat('#F2C230'), x, 2.05, BZ - 0.27, 16); fl.rotation.x = Math.PI / 2 - 0.3; BED.push(fl, K.sphere(0.08, mat('#5A3A1A'), x, 2.05, BZ - 0.22), blob(K, 0.14, 0.06, 0.1, '#52C45A', x + 0.1, 1.4, BZ - 0.3)); }
  for (let i = 0; i < 9; i++) BED.push(K.sphere(0.07, mat(['#FF8A1A', '#F2C230', '#FF5A2A'][i % 3]), BX - 1.1 + i * 0.27, 0.56, BZ + 0.38));
  // the TREE + tire swing (left back), the red SHED (right back corner), a DOGHOUSE (left fence), the privacy FENCE + the neighbors trees + roofs
  B.push(cyl(0.28, 0.4, 3.6, mat('#6A4428'), -4.6, 1.8, -8), blob(K, 2.4, 1.8, 2.4, '#3DB04A', -4.6, 4.4, -8), blob(K, 1.7, 1.4, 1.7, '#5FD068', -3.4, 5.0, -7.4), blob(K, 1.6, 1.3, 1.6, '#34A050', -5.8, 4.9, -8.6));
  { const br = carBar(K, [-4.6, 3.6, -8], [-2.6, 3.9, -7.6], 0.16, mat('#6A4428')); B.push(br); for (const dz of [-0.12, 0.12]) B.push(cyl(0.012, 0.012, 2.6, mat('#D8C8A0'), -2.9, 2.5, -7.66 + dz, 6)); const tire = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.11, 10, 24), mat('#1C1C22')); tire.position.set(-2.9, 1.0, -7.66); tire.rotation.y = Math.PI / 2; B.push(tire); }
  { const SX = 6.0, SZ = -11.5, sh = mat('#C8382E'); B.push(box(3.2, 2.2, 3.0, sh, SX, 1.1, SZ)); const rf = K.cone(2.5, 1.2, mat('#3A3550'), SX, 2.8, SZ, 4); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.95); B.push(rf);
    B.push(box(1.6, 1.8, 0.06, mat('#B02A22'), SX, 0.95, SZ + 1.52), box(0.08, 1.8, 0.08, white, SX, 0.95, SZ + 1.55), box(1.7, 0.08, 0.08, white, SX, 1.88, SZ + 1.55), carBar(K, [SX - 0.8, 0.1, SZ + 1.56], [SX + 0.8, 1.8, SZ + 1.56], 0.07, white), carBar(K, [SX + 0.8, 0.1, SZ + 1.56], [SX - 0.8, 1.8, SZ + 1.56], 0.07, white)); }
  { const DX = -7.6, DZ = -3.2; B.push(box(0.9, 0.7, 1.1, mat('#F2C230'), DX, 0.35, DZ)); const rf = K.cone(0.85, 0.5, mat('#C8382E'), DX, 0.95, DZ, 4); rf.rotation.y = Math.PI / 4; rf.scale.set(0.85, 1, 1.05); B.push(rf, box(0.05, 0.5, 0.4, mat('#1C1C22'), DX + 0.46, 0.3, DZ), K.sphere(0.12, mat('#D8302A'), DX + 0.8, 0.04, DZ + 0.5)); }   // + a red dog bowl
  const fence = mat('#A8683C', { map: boardTex(K, '#A8683C', [20, 1]) });
  B.push(box(18.4, 1.8, 0.08, fence, 0, 0.9, -14), box(0.08, 1.8, 20, fence, -9.2, 0.9, -4), box(0.08, 1.8, 20, fence, 9.2, 0.9, -4));
  for (let x = -9; x <= 9; x += 2.4) B.push(box(0.12, 1.9, 0.12, mat('#7A4A28'), x, 0.95, -13.95));
  for (let i = 0; i < 9; i++) { const x = -14 + i * 3.6 + r() * 1.5, z = -17 - r() * 3, s = 1 + r() * 0.8; B.push(cyl(0.15 * s, 0.2 * s, 2.5 * s, mat('#6A4428'), x, 1.25 * s, z), blob(K, 1.6 * s, 1.4 * s, 1.6 * s, ['#3DB04A', '#52C45A', '#34A050'][i % 3], x, 3.2 * s, z)); }
  for (const [x, c] of [[-8, '#F07A5A'], [4, '#F2E6CC'], [14, '#B48AE8']]) { B.push(box(7, 3.6, 5, mat(c), x, 1.8, -24)); const rf = K.cone(5.2, 2, mat('#2A3A6A'), x, 4.6, -24, 4); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.75); B.push(rf); }
  const L = o.layers || [], W = (arr, layer) => { const g = new THREE.Group(); arr.forEach((m) => g.add(m)); if (layer && L.includes(layer)) g.userData.layer = layer; return g; };
  const G = new THREE.Group(); G.add(W(B), W(P, 'patio'), W(GR, 'grill'), W(BED, 'bed')); G.scale.setScalar(BY_S); return G; }
const byStage = (o) => o.out === 'dusk'
  ? { mood: 'night', fov: 40, fog: [14, 60], fogColor: '#4a2e6a', sky: ['#1e1a5a', '#6a3a8a', '#ff9a5a'], ambient: 2.1, ambientSky: '#b8a0ff', keyColor: '#ffb070', keyIntensity: 1.0, keyPos: [-6, 4, -8], shadowSize: 4, bloom: 0.4, bloomThreshold: 0.82, dof: 0.008, sat: 1.32, con: 1.08, shadowTint: '#2a1e6a', highTint: '#ffb070' }
  : { mood: 'golden', fov: 40, fog: [16, 70], fogColor: '#a8d0f0', sky: ['#2f6fe0', '#6fb0f0', '#ffe8c0'], ambient: 1.25, ambientSky: '#dfeaff', keyColor: '#fff0c8', keyIntensity: 1.35, keyPos: [-4, 7, 3], shadowSize: 4, bloom: 0.2, bloomThreshold: 0.92, dof: 0.008, sat: 1.4, con: 1.06, shadowTint: '#2a3a7a', highTint: '#ffd8a8' };
// points (FINAL metres): standing = xFeet (ground) + xHead (about where the head lands; standOn lands the feet); seated = xHip (by: 'hip') + xHead
const BY_PTS = { tblHip: [-1.5, 0.275, 0.92], tblHead: [-1.5, 0.71, 0.92], tableTop: [-1.5, 0.385, 1.3], pitcher: [-1.275, 0.45, 1.325], cookFeet: [1.2, 0.006, 2.12], cookHead: [1.2, 0.89, 2.12], griddle: [1.2, 0.47, 1.8],
  bedFeet: [1.5, 0.006, -2.55], bedHead: [1.5, 0.89, -2.55], bedTop: [1.5, 0.25, -2.1], tomato: [1.2, 0.4, -2.05], lawnFeet: [-0.3, 0.006, -1.8], lawnHead: [-0.3, 0.89, -1.8], swingFeet: [-1.1, 0.006, -3.3], swingHead: [-1.1, 0.89, -3.3],
  tire: [-1.45, 0.5, -3.83], doghouse: [-3.8, 0.2, -1.6], shed: [3.0, 0.6, -5.0], door: [0.5, 0.55, 2.98], window: [2.7, 0.82, 2.99], floor: [-0.2, 0, -1.6] };
const BY_CAMS = {
  w: { pos: [-0.5, 1.5, 2.7], look: [0.2, 0.25, -2.6], fov: 58, layers: ['bed'], notes: 'WIDE from the back porch (high, the fence line stays above the heads): the lawn, the tree + tire swing (left), the garden bed (right, layer bed: a person behind it), the shed, the fence + the neighbors (a person at lawnFeet / swingFeet with feet in view: an establishing beat <= 1.5 s)' },
  a: { pos: [-1.1, 0.6, 2.6], look: [-1.6, 0.58, 0.6], fov: 56, layers: ['patio'], notes: 'PATIO TABLE: seated at the gingham table facing the house (tblHip; the cloth hides the legs), lemonade in front, the lawn + tree + shed + fence behind' },
  b: { pos: [1.3, 0.95, 0.6], look: [1.1, 0.6, 2.2], fov: 54, layers: ['grill'], notes: 'GRIDDLE: the cook behind the flat-top (cookFeet; the cart hides the legs), burgers + hot dogs in front, the house: back door, window, porch light, string lights behind' },
  c: { pos: [1.35, 0.8, -0.55], look: [1.5, 0.6, -2.6], fov: 48, layers: ['bed'], notes: 'GARDEN: standing behind the raised bed (bedFeet; tomatoes in cages, marigolds, sunflowers hide the legs), the lawn, the shed + fence + neighbors behind' },
};
const byA = (o, c) => (K) => ({ stage: byStage(o), layers: c.layers, add: [backyard(K, { ...o, layers: c.layers }), light(K, 'dir', o.out === 'dusk' ? '#c8a0ff' : '#fff0d8', o.out === 'dusk' ? 0.6 : 0.9, [0.5, 2.5, -3], { at: [1.1, 0.5, 2.5] }), light(K, 'dir', o.out === 'dusk' ? '#ffc890' : '#fff4e0', o.out === 'dusk' ? 1.0 : 0.5, [-0.5, 2.0, 3.5], { at: [0, 0.4, -2.5] })],   // + a fill from the house side (dusk: the string-light glow) onto the yard faces w / a / c see   // b13: a fill from the yard side (the key grazed the house wall: yard_b saw only unlit faces)
  cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: o.out === 'dusk' ? 2.0 : 1.1, points: BY_PTS, quads: {}, notes: `backyard ${o.out || 'day'}: ${c.notes}` });
export const anglesBackyard = {};
for (const [k, c] of Object.entries(BY_CAMS)) for (const [sfx, o] of [['', {}], ['_dusk', { out: 'dusk' }]]) anglesBackyard['yard_' + k + sfx] = byA(o, c);
Object.assign(angles, anglesBackyard);

// ================= BATHROOM (builder 13, 2026-11-26; BUILD ORDER 6, 13 titles: phone in the bath, showering in a storm, slipped in the shower, pimple at the mirror, kidney stone, snake up the toilet ...) =================
// The street/yard RIG-SCALE trick: built in REAL metres inside a group scaled BA_S = 0.5 (the big-head rig reads as an adult). A US bathroom, no front wall (the cameras
// stand where it would be) and walls 3.6 m high (no ceiling in view): flamingo-pink tile wainscot + teal paint, a navy/cream checker floor. Back-left: a TUB (pink tile
// apron, white rim, foam; layer 'tub' = the apron + front rim + the front water/foam: sitting in it = shoulders up over the rim, CLOTHED). Back-right: a walk-in SHOWER
// stall (blue mosaic, a frosted glass band up to 1.5 m real, layer 'glass': standing inside = the head above the glass, nothing else). Right wall: the TOILET facing -x
// (closed orange lid: sit on the lid), a shelf with towels + a plant, a framed print, toilet paper, a plunger, the DOOR (a purple robe on its hook). Left wall: the
// plum VANITY + sink (layer 'vanity': standing behind it = waist-up) under a gold-framed MIRROR + a globe light bar, a towel bar with towels near the front.
// Angle m is the MIRROR POV: the camera stands in the mirror (the left wall is not built for m), so a person at the sink faces the lens (calmWatch looks off to the side: a lens-facing act/expression is not tested).
// Variants: '' = day (frosted window bright), '_night' (window navy + moon, warmer light). Named points / cameras in FINAL metres (= real x 0.5).
const BA_S = 0.5;
const BAC = { wall: '#24A89E', tile: '#EE6A94', tileLine: '#B23C6A', stall: '#3A78E0', stallLine: '#1C449A', floorA: '#22307A', floorB: '#4FC0B0', vanity: '#6A2E7A', counter: '#F0E4CC', lid: '#F29A2A', towel: '#F2A23A', towel2: '#F2C230', robe: '#8A5AE0', mat: '#F2C230' };
const mirrorTex = (K) => K.canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#CDEEFA'); gr.addColorStop(0.5, '#96CFEA'); gr.addColorStop(1, '#78B0DC'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.55)'; for (const [x, d] of [[60, 34], [130, 16], [170, 10]]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + d, 0); g.lineTo(x + d - 110, h); g.lineTo(x - 110, h); g.fill(); } });
const frostTex = (K, base) => K.canvasTex(128, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.1 + 0.18 * r()})`; g.fillRect(r() * w, 0, 2 + r() * 4, h); } });
const printTex = (K) => posterTex(K, '#FFB86A', (g, w, h) => { g.fillStyle = '#FF6A3A'; g.beginPath(); g.arc(w / 2, h * 0.42, 30, 0, 7); g.fill(); g.fillStyle = '#1E6AC8'; g.fillRect(0, h * 0.55, w, h * 0.45); g.fillStyle = '#5FC8F0'; for (let i = 0; i < 4; i++) g.fillRect(10 + i * 30, h * 0.62 + (i % 2) * 18, 22, 5); g.fillStyle = '#123A7A'; g.beginPath(); g.ellipse(w * 0.62, h * 0.8, 26, 9, 0, 0, 7); g.fill(); g.fillRect(w * 0.62 - 34, h * 0.8 - 12, 10, 14); });
function bathroom(K, o = {}) { const { THREE, box, cyl, mat } = K, nt = o.out === 'night', C = BAC, B = [], TUB = [], VAN = [], GL = [];
  const rot = (m, ax, a) => { m.rotation[ax] = a; return m; };
  const white = mat('#F4F2EC', { roughness: 0.3 }), chrome = mat('#E0E6EC', { metalness: 0.7, roughness: 0.25 }), wallM = mat('#ffffff', { map: noiseTex(K, C.wall, 0.04, [3, 2], 12) });
  const tileM = (rep) => mat('#ffffff', { map: tileTex(K, C.tile, C.tileLine, 8, rep) }), stallM = (rep) => mat('#ffffff', { map: tileTex(K, C.stall, C.stallLine, 12, rep) }), trim = (w, d, x, y, z) => box(w, 0.05, d, white, x, y, z);
  { const f = K.ground(14, 14, '#ffffff'); f.material = mat('#ffffff', { map: checkTex(K, C.floorA, C.floorB, 8, [5, 5]) }); B.push(f); }
  // WALLS (3.6 m, no front wall): back z -2.2, right x 1.75, left x -1.75 (not built for the mirror POV)
  B.push(box(3.8, 5.0, 0.15, wallM, 0, 2.5, -2.28), box(0.15, 5.0, 4.2, wallM, 1.83, 2.5, -0.1));   // b13: 5 m (the wide saw over 3.6 m walls)
  if (!o.noLeft) B.push(box(0.15, 5.0, 4.2, wallM, -1.83, 2.5, -0.1));
  B.push(box(2.2, 1.9, 0.02, tileM([1.8, 1.6]), -0.65, 0.95, -2.2), trim(2.2, 0.06, -0.65, 1.92, -2.19));   // tub tiles (back)
  B.push(box(1.3, 2.3, 0.02, stallM([1.1, 2]), 1.1, 1.15, -2.2), box(0.02, 2.3, 1.05, stallM([0.9, 2]), 1.74, 1.15, -1.675));   // stall mosaic
  B.push(box(0.02, 1.1, 2.75, tileM([2.3, 0.9]), 1.74, 0.55, 0.225), trim(0.06, 2.75, 1.73, 1.12, 0.225));   // right wainscot
  if (!o.noLeft) B.push(box(0.02, 1.9, 0.75, tileM([0.6, 1.6]), -1.74, 0.95, -1.825), box(0.02, 1.1, 3.05, tileM([2.5, 0.9]), -1.74, 0.55, 0.08), trim(0.06, 3.05, -1.73, 1.12, 0.08));
  // the window over the tub (frosted day / navy night + moon), a plant on the sill
  { const wx = -0.9, win = nt ? emis(K, '#22306A', 0.35) : mat('#ffffff', { map: skyline(K, { sun: true, top: '#3a80e0', mid: '#8cc4f0', low: '#e0ecf4' }), emissive: new THREE.Color('#ffffff'), emissiveMap: skyline(K, { sun: true, top: '#3a80e0', mid: '#8cc4f0', low: '#e0ecf4' }), emissiveIntensity: 0.3 }); B.push(box(1.0, 0.72, 0.06, white, wx, 1.9, -2.18), box(0.9, 0.62, 0.02, win, wx, 1.9, -2.15), box(0.04, 0.62, 0.03, white, wx, 1.9, -2.14), box(1.1, 0.05, 0.16, white, wx, 1.56, -2.12));
    if (nt) B.push(K.sphere(0.06, emis(K, '#FFF3C8', 1.6), wx + 0.25, 2.06, -2.13));
    B.push(cyl(0.07, 0.05, 0.12, mat('#C8642E'), wx + 0.35, 1.64, -2.1, 12), blob(K, 0.12, 0.1, 0.09, '#2FA048', wx + 0.35, 1.76, -2.1)); }
  // the TUB (x -1.75..-0.05, z -2.2..-1.45, rim 0.56): back + ends + water + foam behind the bather = back plate; apron + front rim + front water/foam = layer 'tub'
  { const tx = -0.9, foam = (x, y, z, s, arr) => arr.push(blob(K, 0.13 * s, 0.07 * s, 0.1 * s, '#DCD6FF', x, y, z)), water = mat('#6CC8EC', { roughness: 0.15 });
    B.push(box(1.72, 0.08, 0.12, white, tx, 0.53, -2.14), box(0.12, 0.08, 0.75, white, -1.69, 0.53, -1.825), box(0.12, 0.08, 0.75, white, -0.11, 0.53, -1.825), box(1.5, 0.42, 0.02, white, tx, 0.3, -2.08), box(1.5, 0.02, 0.55, white, tx, 0.1, -1.825));
    B.push(box(1.5, 0.01, 0.2, water, tx, 0.45, -1.98)); for (let i = 0; i < 9; i++) foam(-1.55 + i * 0.17, 0.48, -2.02 + (i % 2) * 0.04, 1 + (i % 3) * 0.2, B);
    TUB.push(box(1.72, 0.5, 0.06, tileM([1.4, 0.4]), tx, 0.25, -1.47), box(1.72, 0.08, 0.12, white, tx, 0.53, -1.5), box(1.5, 0.01, 0.34, water, tx, 0.45, -1.72));
    for (let i = 0; i < 11; i++) foam(-1.6 + i * 0.15, 0.52 + (i % 3) * 0.03, -1.64 + (i % 2) * 0.06, 1.1 + (i % 4) * 0.2, TUB);
    for (const [x, s] of [[-1.25, 1.5], [-0.62, 1.4], [-0.32, 1.2]]) foam(x, 0.58, -1.62, s, TUB);
    // a rubber duck on the foam (front right), shampoo bottles + a pink loofah on the back right corner, the chrome spout + handles at the left end
    TUB.push(K.sphere(0.07, mat('#F7D21E'), -0.35, 0.66, -1.62), K.sphere(0.045, mat('#F7D21E'), -0.3, 0.74, -1.62), rot(K.cone(0.02, 0.05, mat('#F27A1E'), -0.25, 0.74, -1.62, 8), 'z', -Math.PI / 2));
    B.push(cyl(0.04, 0.04, 0.2, mat('#1FB0C0'), -0.25, 0.67, -2.12, 12), cyl(0.035, 0.035, 0.16, mat('#F2662A'), -0.15, 0.65, -2.1, 12), cyl(0.012, 0.012, 0.04, mat('#ffffff'), -0.25, 0.79, -2.12, 6), blob(K, 0.07, 0.05, 0.06, '#FF7AB0', -0.42, 0.6, -2.12));
    B.push(rot(cyl(0.025, 0.025, 0.16, chrome, -1.66, 0.72, -1.825, 10), 'z', Math.PI / 2), cyl(0.035, 0.035, 0.03, chrome, -1.72, 0.72, -1.825, 10)); for (const dz of [-0.14, 0.14]) B.push(cyl(0.03, 0.03, 0.06, chrome, -1.72, 0.86, -1.825 + dz, 8), box(0.02, 0.02, 0.08, chrome, -1.69, 0.9, -1.825 + dz)); }
  // the SHOWER STALL (x 0.45..1.75, z -2.2..-1.15): tray, head on an arm, valve, soap niche; layer 'glass' = the frosted band (to 1.5 m) + chrome frame + a towel over the rail
  { B.push(box(1.3, 0.08, 1.05, white, 1.1, 0.04, -1.675), carBar(K, [1.1, 2.12, -2.18], [1.1, 2.26, -1.98], 0.03, chrome)); const sh = cyl(0.1, 0.06, 0.05, chrome, 1.1, 2.22, -1.93, 18);   // b13: the head higher (it sat behind the bather's head top)
    sh.rotation.x = 0.5; B.push(sh, box(0.012, 0.012, 0.01, mat('#4A5060'), 1.1, 2.19, -1.9));
    B.push(rot(cyl(0.05, 0.05, 0.03, chrome, 1.1, 1.15, -2.18, 16), 'x', Math.PI / 2), box(0.12, 0.025, 0.04, chrome, 1.1, 1.15, -2.15), box(0.36, 0.3, 0.02, mat('#12306A'), 1.48, 1.32, -2.19));
    B.push(cyl(0.035, 0.035, 0.15, mat('#F2C230'), 1.4, 1.25, -2.17, 10), cyl(0.03, 0.03, 0.12, mat('#FF5A7A'), 1.52, 1.24, -2.17, 10));
    const fr = mat('#ffffff', { map: frostTex(K, '#48A2DA'), roughness: 0.3 });   // b13: a deeper aqua, no glow (v1 read as a white sheet)
    GL.push(box(1.3, 1.42, 0.02, fr, 1.1, 0.79, -1.15), box(0.02, 1.42, 1.05, fr, 0.45, 0.79, -1.675));
    for (const [w, d, x, y, z] of [[1.32, 0.04, 1.1, 1.5, -1.15], [0.04, 1.07, 0.45, 1.5, -1.675], [1.32, 0.04, 1.1, 2.3, -1.15], [0.04, 1.07, 0.45, 2.3, -1.675], [1.32, 0.04, 1.1, 0.1, -1.15]]) GL.push(box(w, 0.035, d, chrome, x, y, z));
    for (const [x, z] of [[0.45, -1.15], [1.75, -1.15], [0.45, -2.2]]) GL.push(box(0.04, 2.3, 0.04, chrome, x, 1.15, z));
    GL.push(box(0.035, 0.03, 0.025, chrome, 0.98, 1.0, -1.13), box(0.035, 0.03, 0.025, chrome, 0.98, 1.2, -1.13), box(0.02, 0.24, 0.02, chrome, 0.98, 1.1, -1.11), box(0.02, 1.42, 0.03, chrome, 1.2, 0.79, -1.14));   // b13: the door edge stops at the glass top (it crossed the bather's head)
    GL.push(box(0.36, 0.42, 0.03, mat(C.towel), 0.66, 1.3, -1.12), box(0.36, 0.2, 0.03, mat(C.towel), 0.66, 1.42, -1.18), box(0.36, 0.04, 0.09, mat(C.towel), 0.66, 1.53, -1.15)); }
  // the TOILET on the right wall (faces -x), closed orange lid; a shelf + towels + a plant + candle above, a framed print, toilet paper, a plunger, a waste bin
  { const tz = -0.55; B.push(box(0.2, 0.38, 0.5, white, 1.62, 0.62, tz), box(0.23, 0.04, 0.53, white, 1.62, 0.83, tz), box(0.03, 0.02, 0.08, chrome, 1.5, 0.76, tz - 0.2));
    B.push(cyl(0.15, 0.12, 0.38, white, 1.36, 0.19, tz, 20)); const bowl = cyl(0.19, 0.16, 0.08, white, 1.3, 0.39, tz, 24); bowl.scale.set(1.3, 1, 1); const lid = cyl(0.2, 0.2, 0.035, mat(C.lid, { roughness: 0.9 }), 1.29, 0.445, tz, 24); lid.scale.set(1.3, 1, 1);
    B.push(bowl, lid, box(0.05, 0.08, 0.36, mat(C.lid, { roughness: 0.9 }), 1.53, 0.47, tz));
    B.push(box(0.26, 0.03, 0.8, white, 1.62, 1.55, tz), box(0.22, 0.08, 0.3, mat(C.towel), 1.62, 1.61, tz - 0.18), box(0.22, 0.08, 0.3, mat(C.towel2), 1.62, 1.69, tz - 0.18), box(0.22, 0.08, 0.3, mat('#1FB0C0'), 1.62, 1.77, tz - 0.18));
    B.push(cyl(0.07, 0.06, 0.12, mat('#F2F0E8'), 1.62, 1.63, tz + 0.22, 12), blob(K, 0.12, 0.1, 0.1, '#2FA048', 1.62, 1.76, tz + 0.22), blob(K, 0.05, 0.16, 0.05, '#3FB24A', 1.62, 1.55, tz + 0.3), cyl(0.04, 0.04, 0.08, mat('#E8302A'), 1.62, 1.6, tz + 0.05, 12));
    B.push(box(0.04, 0.6, 0.48, mat('#F2C230'), 1.73, 2.08, tz), K.plane(0.4, 0.52, mat('#ffffff', { map: printTex(K) }), 1.705, 2.08, tz).rotateY(-Math.PI / 2));
    B.push(rot(cyl(0.065, 0.065, 0.11, mat('#FAFAF4'), 1.66, 0.65, -0.05, 16), 'x', Math.PI / 2), box(0.1, 0.02, 0.02, chrome, 1.7, 0.72, -0.05));
    B.push(cyl(0.012, 0.012, 0.5, mat('#C8945A'), 1.5, 0.3, -0.98, 8), cyl(0.09, 0.07, 0.07, mat('#D8302A'), 1.5, 0.04, -0.98, 16), cyl(0.12, 0.1, 0.28, mat('#8A5AE0'), 1.55, 0.14, 0.18, 16)); }
  // the DOOR on the right wall near the front (white panels, gold knob) + a purple robe on its hook; a yellow bath mat; a towel bar with towels + a wicker hamper (left front)
  { const dz = 0.9; B.push(box(0.05, 2.1, 0.86, white, 1.74, 1.05, dz), box(0.03, 2.02, 0.78, mat('#F6EEDC'), 1.72, 1.03, dz)); for (const y of [0.55, 1.45]) B.push(box(0.02, 0.6, 0.6, mat('#E8DCC4'), 1.7, y, dz));
    B.push(K.sphere(0.035, mat('#E8C040', { metalness: 0.5 }), 1.68, 1.0, dz + 0.32), blob(K, 0.05, 0.42, 0.2, C.robe, 1.66, 1.45, dz - 0.1), blob(K, 0.06, 0.14, 0.16, shadeC(C.robe, -0.2), 1.66, 1.78, dz - 0.1)); }
  B.push(box(1.1, 0.012, 0.6, mat(C.mat, { roughness: 1 }), -0.75, 0.006, -1.05), box(1.0, 0.014, 0.5, mat('#F28A2A', { roughness: 1 }), -0.75, 0.008, -1.05));
  if (!o.noLeft) { B.push(box(0.05, 0.03, 0.8, chrome, -1.7, 1.25, 1.0)); for (const [z, c] of [[0.8, C.towel], [1.2, C.towel2]]) B.push(box(0.04, 0.6, 0.36, mat(c), -1.69, 0.97, z), box(0.08, 0.05, 0.36, mat(c), -1.69, 1.27, z)); }
  B.push(cyl(0.2, 0.17, 0.5, mat('#C8924A', { map: woodTex(K, '#C8924A', [3, 1]) }), -1.45, 0.25, 0.95, 16), blob(K, 0.18, 0.06, 0.14, '#F2F0E8', -1.45, 0.52, 0.95));
  // the VANITY (left wall: x -1.75..-1.2, z -0.9..0.4, counter 0.89) = layer 'vanity'; the MIRROR + globe light bar above it (left wall, not built for m)
  { const vz = -0.25, vM = mat(C.vanity), vD = mat(shadeC(C.vanity, -0.25)), gold = mat('#E8B830', { metalness: 0.5, roughness: 0.35 });
    VAN.push(box(0.55, 0.8, 1.3, vM, -1.475, 0.44, vz), box(0.5, 0.06, 1.25, vD, -1.5, 0.03, vz)); for (const dz2 of [-0.32, 0.32]) VAN.push(box(0.01, 0.6, 0.58, vD, -1.195, 0.45, vz + dz2), K.sphere(0.022, gold, -1.18, 0.62, vz + dz2 + (dz2 < 0 ? 0.22 : -0.22)));
    VAN.push(box(0.6, 0.05, 1.38, mat('#ffffff', { map: noiseTex(K, C.counter, 0.08, [2, 2], 4) }), -1.45, 0.885, vz));
    const sink = cyl(0.2, 0.17, 0.03, white, -1.47, 0.9, vz, 28); sink.scale.set(1, 1, 1.3); const bas = cyl(0.16, 0.14, 0.01, mat('#BFD6E2'), -1.47, 0.915, vz, 28); bas.scale.set(1, 1, 1.3); VAN.push(sink, bas, cyl(0.02, 0.02, 0.012, mat('#5A6070'), -1.47, 0.922, vz, 10));
    VAN.push(cyl(0.025, 0.025, 0.18, chrome, -1.69, 0.98, vz, 10), carBar(K, [-1.69, 1.06, vz], [-1.56, 1.04, vz], 0.035, chrome)); for (const dz2 of [-0.13, 0.13]) VAN.push(cyl(0.025, 0.025, 0.06, chrome, -1.69, 0.94, vz + dz2, 8));
    VAN.push(cyl(0.045, 0.04, 0.11, mat('#1FB0C0'), -1.62, 0.965, 0.14, 12), rot(cyl(0.008, 0.008, 0.2, mat('#F2662A'), -1.63, 1.05, 0.12, 6), 'z', 0.25), rot(cyl(0.008, 0.008, 0.2, mat('#3AD06A'), -1.6, 1.05, 0.16, 6), 'z', -0.2));
    VAN.push(rot(box(0.05, 0.035, 0.18, mat('#F2F2F2'), -1.38, 0.925, 0.22), 'y', 0.5), box(0.02, 0.04, 0.04, mat('#E8302A'), -1.38, 0.925, 0.12), cyl(0.04, 0.045, 0.13, mat('#FF7AB0'), -1.62, 0.975, -0.65, 12), cyl(0.008, 0.008, 0.05, chrome, -1.62, 1.06, -0.63, 6));
    if (!o.noLeft) { B.push(box(0.04, 1.0, 1.2, gold, -1.73, 1.52, vz), K.plane(1.08, 0.88, mat('#ffffff', { map: mirrorTex(K), roughness: 0.1 }), -1.705, 1.52, vz).rotateY(Math.PI / 2), box(0.06, 0.06, 0.9, chrome, -1.69, 2.1, vz));
      for (const dz2 of [-0.32, 0, 0.32]) B.push(K.sphere(0.06, emis(K, '#FFE8B0', nt ? 2.2 : 1.2), -1.64, 2.08, vz + dz2)); } }
  const L = o.layers || [], W = (arr, layer) => { const g = new THREE.Group(); arr.forEach((m) => g.add(m)); if (layer && L.includes(layer)) g.userData.layer = layer; return g; };
  const G = new THREE.Group(); G.add(W(B), W(TUB, 'tub'), W(VAN, 'vanity'), W(GL, 'glass')); G.scale.setScalar(BA_S);
  const Ls = [light(K, 'point', nt ? '#FFD8A8' : '#FFF0D8', nt ? 1.6 : 1.4, [0, 1.4, -0.3], { dist: 5 }), light(K, 'point', '#FFE8C0', nt ? 0.9 : 0.6, [-0.7, 1.05, -0.12], { dist: 2.2 }), light(K, 'point', '#DDF2FF', 0.6, [0.55, 1.15, -0.85], { dist: 1.6 }),   // b13: v1 was washed out (S 0.21-0.37, V 0.9)
    light(K, 'spot', '#FFE6C8', 1.6, [0.3, 1.5, 1.8], { at: [0, 0.45, -0.6], angle: 0.8, pen: 0.7, dist: 6, shadow: true }), light(K, 'dir', nt ? '#8AA0FF' : '#D8E8FF', nt ? 0.4 : 0.6, [-1, 3, 2], { at: [0, 0.4, -0.6] })];
  return [G, ...Ls]; }
const baStage = (o) => ({ mood: 'interiorWarm', fov: 40, fog: [8, 20], fogColor: o.out === 'night' ? '#2a1e5a' : '#1e4a6a', ambient: o.out === 'night' ? 1.0 : 1.1, ambientSky: '#e8e0ff', keyColor: '#fff0d8', keyIntensity: 1.3, keyPos: [1.2, 4.0, 3.0], shadowSize: 4, bloom: 0.25, bloomThreshold: 0.9, dof: 0.008, sat: 1.3, con: 1.06, shadowTint: '#2a2a7a', highTint: '#ffe0b8' });
// points (FINAL metres): standing = xFeet (floor) + xHead (standOn lands the feet); seated = xHip (by: 'hip') + xHead
const BA_PTS = { tubHip: [-0.45, 0.075, -0.95], tubHead: [-0.45, 0.51, -0.95], foam: [-0.45, 0.3, -0.82], duck: [-0.17, 0.35, -0.81], spout: [-0.83, 0.36, -0.91], window: [-0.45, 0.95, -1.09],
  mirFeet: [-0.48, 0.0, -0.12], mirHead: [-0.48, 0.83, -0.12], sink: [-0.735, 0.46, -0.125], counter: [-0.6, 0.445, -0.12], cup: [-0.81, 0.48, 0.07], mirror: [-0.86, 0.76, -0.125],
  loHip: [0.65, 0.235, -0.275], loHead: [0.65, 0.67, -0.275], lid: [0.645, 0.225, -0.275], tp: [0.83, 0.325, -0.025], shelf: [0.81, 0.8, -0.275], plunger: [0.75, 0.15, -0.49],
  shFeet: [0.55, 0.04, -0.85], shHead: [0.55, 0.87, -0.85], showerhead: [0.55, 1.11, -0.965], glassTop: [0.55, 0.75, -0.575],
  midFeet: [0.05, 0.0, -0.15], midHead: [0.05, 0.83, -0.15], mat: [-0.375, 0.0, -0.525], door: [0.86, 0.55, 0.45], floor: [0, 0, -0.3] };
const BA_CAMS = {
  w: { pos: [0.7, 1.4, 2.4], look: [0.05, 0.42, -0.6], fov: 58, layers: [], notes: 'WIDE from the doorway side (high, no front wall): the tub + window (back left), the shower stall (back right), the toilet + door (right), the vanity + mirror (left); a person standing on the bath mat (midFeet, feet in view: <= 1.5 s) + one seated on the toilet lid (loHip). NO cut layers in the wide (the tub / glass layers would cover the standing person): nobody in the tub or the stall here' },
  m: { pos: [-3.2, 0.82, -0.12], look: [0, 0.7, -0.12], fov: 40, layers: ['vanity'], mirror: 1, notes: 'MIRROR POV (the camera is the mirror): standing at the sink (mirFeet) WAIST-UP behind the vanity counter (layer vanity: sink, faucet, toothbrush cup), the toilet + shelf + print behind (calmWatch looks to the side; a look-at-lens act not tested)' },
  t: { pos: [-0.12, 0.68, 1.7], look: [-0.45, 0.42, -0.95], fov: 40, layers: ['tub'], notes: 'TUB: sitting in the bath (tubHip, CLOTHED: shoulders up over the foam; layer tub = apron + rim + front foam + the duck), the pink tiles + frosted window behind' },
  s: { pos: [-0.35, 0.72, 2.1], look: [0.62, 0.5, -0.28], fov: 40, layers: [], notes: 'TOILET: sitting on the closed orange lid (loHip, facing left), the tank + the shelf of towels + the print behind, toilet paper at the right' },
  h: { pos: [0.1, 0.84, 1.7], look: [0.55, 0.78, -0.85], fov: 40, layers: ['glass'], notes: 'SHOWER: standing in the stall (shFeet) behind the frosted glass band (layer glass): only the HEAD shows over it, the shower head right above, blue mosaic behind' },
};
const baA = (o, c) => (K) => ({ stage: baStage(o), layers: c.layers, add: bathroom(K, { ...o, layers: c.layers, noLeft: !!c.mirror }), cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: 0.8, points: BA_PTS, quads: {}, notes: `bathroom ${o.out || 'day'}: ${c.notes}` });
export const anglesBath = {};
for (const [k, c] of Object.entries(BA_CAMS)) for (const [sfx, o] of [['', {}], ['_night', { out: 'night' }]]) anglesBath['bath_' + k + sfx] = baA(o, c);
Object.assign(angles, anglesBath);

// ================= LIVING ROOM (builder 13, 2026-11-26; BUILD ORDER 7, 13 titles: stroke, heart attack, restart a heart, hickey, cat bite, helium, inherited debt, memory ...) =================
// RIG-SCALE (real metres in a group scaled LV_S = 0.5, like the street / yard / bathroom), no front wall (the cameras stand there; the TV is the "fourth wall" and is
// only built for angle c), walls 3.6 m. A US living room: violet walls + white trim, warm wood floor, a magenta/mustard rug, a CORAL couch floated off the back wall
// (layer 'couch' = its back + arms: a person STANDING BEHIND it reads waist-up), a walnut COFFEE TABLE with chips, soda, the remote, a magazine (layer 'table': the
// occluder in front of a seated person), a TEAL ARMCHAIR at the right facing the couch, a brass floor lamp, a side table + table lamp, a window with gold curtains,
// a big framed print over the couch, a white bookshelf, plants. Angle c sees the TV (a black flat screen on a media console, quad 'tv' for the spec to draw on).
// Variants: '' = evening (lamps lit, the window dusk-blue, the TV glow), '_day' (sunny window), '_party' (day + balloons, streamers, a HAPPY BIRTHDAY banner, a pizza
// box, a helium tank). Named points / cameras in FINAL metres (= real x 0.5).
const LV_S = 0.5;
const LVC = { wall: '#5A48B8', trim: '#F4EEE0', floor: '#B0703E', rug: '#C8307A', rug2: '#F2B830', couch: '#E8603A', arm: '#14A0A0', wood: '#6A3A22', shade: '#F6E6C0', curtain: '#E8B030' };
const rugTex = (K, a, b) => K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.strokeStyle = b; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 4; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 60 + i * 46, y = 60 + j * 46; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); } });
const booksTex = (K) => K.canvasTex(256, 64, (g, w, h) => { const r = rng(19), cols = ['#E8302A', '#1F6AE0', '#F2C230', '#2AA05A', '#E8603A', '#8A4AD0', '#14A0A0', '#F4EEE0']; let x = 0; while (x < w) { const bw = 8 + r() * 12, bh = h * (0.7 + 0.3 * r()); g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, h - bh, bw - 1, bh); x += bw; } });
const artTex = (K) => K.canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#F2E6CC'; g.fillRect(0, 0, w, h); g.fillStyle = '#F28A2A'; g.beginPath(); g.arc(w * 0.7, h * 0.35, 36, 0, 7); g.fill(); g.fillStyle = '#1F6AE0'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.35, h * 0.4); g.lineTo(w * 0.65, h); g.fill(); g.fillStyle = '#14A0A0'; g.beginPath(); g.moveTo(w * 0.35, h); g.lineTo(w * 0.7, h * 0.55); g.lineTo(w, h); g.fill(); });
function livingRoom(K, o = {}) { const { THREE, box, cyl, mat } = K, ev = !o.out, party = o.out === 'party', C = LVC, B = [], CO = [], TB = [], AR = [], r = rng(83);
  const rot = (m, ax, a) => { m.rotation[ax] = a; return m; };
  const trimM = mat(C.trim), wallM = mat('#ffffff', { map: noiseTex(K, C.wall, 0.04, [3, 2], 15) }), woodM = mat('#ffffff', { map: woodTex(K, C.wood, [1, 1]) }), brass = mat('#D8A838', { metalness: 0.55, roughness: 0.35 });
  { const f = K.ground(16, 16, '#ffffff'); f.material = mat('#ffffff', { map: woodTex(K, C.floor, [6, 12]) }); B.push(f); }
  // WALLS: back z -2.6, left x -2.6, right x 2.6 (3.6 m tall), white baseboards + a picture rail
  B.push(box(5.6, 5.0, 0.15, wallM, 0, 2.5, -2.68), box(0.15, 5.0, 5.0, wallM, -2.68, 2.5, -0.2), box(0.15, 5.0, 5.0, wallM, 2.68, 2.5, -0.2));   // 5 m: no sky over the walls in a wide
  B.push(box(5.4, 0.14, 0.03, trimM, 0, 0.07, -2.59), box(0.03, 0.14, 5.0, trimM, -2.59, 0.07, -0.2), box(0.03, 0.14, 5.0, trimM, 2.59, 0.07, -0.2), box(5.4, 0.05, 0.03, trimM, 0, 2.5, -2.59), box(0.03, 0.05, 5.0, trimM, -2.59, 2.5, -0.2), box(0.03, 0.05, 5.0, trimM, 2.59, 2.5, -0.2));
  // the RUG under the couch + coffee table
  B.push(box(3.0, 0.012, 2.2, mat('#ffffff', { map: rugTex(K, C.rug, C.rug2) }), 0, 0.006, -0.9));
  // the COUCH (x -1.1..1.1, z -1.9..-1.0, seat 0.42): base + seat cushions = back plate (a seated person sits ON them); back + arms = layer 'couch'
  { const cz = -1.45, cM = mat(C.couch, { roughness: 0.85 }), cD = mat(shadeC(C.couch, -0.22), { roughness: 0.9 });
    B.push(box(2.2, 0.26, 0.86, cD, 0, 0.2, cz), box(2.24, 0.06, 0.9, mat('#3A2418'), 0, 0.04, cz)); for (const x of [-0.53, 0.53]) B.push(box(1.02, 0.14, 0.72, cM, x, 0.39, cz + 0.06), box(1.0, 0.012, 0.02, cD, x, 0.39, cz + 0.42));
    CO.push(box(2.2, 0.5, 0.2, cM, 0, 0.62, cz - 0.36)); for (const x of [-0.53, 0.53]) CO.push(blob(K, 0.48, 0.2, 0.09, C.couch, x, 0.66, cz - 0.25));
    for (const s of [-1, 1]) CO.push(box(0.2, 0.32, 0.9, cM, s * 1.0, 0.46, cz), blob(K, 0.1, 0.06, 0.45, C.couch, s * 1.0, 0.62, cz));
    B.push(rot(box(0.38, 0.34, 0.12, mat(C.rug2), -0.72, 0.6, cz - 0.15), 'z', 0.2), rot(box(0.36, 0.32, 0.12, mat('#14A0A0'), 0.74, 0.6, cz - 0.15), 'z', -0.2));   // throw pillows
    for (const [x, z] of [[-1.0, cz - 0.35], [1.0, cz - 0.35], [-1.0, cz + 0.35], [1.0, cz + 0.35]]) B.push(cyl(0.03, 0.02, 0.06, brass, x, 0.03, z, 8)); }
  // the COFFEE TABLE (x -0.6..0.6, z -0.65..-0.15, top 0.45) = layer 'table': chips bowl, a soda can, the remote, a magazine (party: a pizza box + cups)
  { const tz = -0.4, dkW = mat(shadeC(C.wood, -0.25)); TB.push(box(1.24, 0.05, 0.58, woodM, 0, 0.5, tz), box(1.16, 0.44, 0.52, woodM, 0, 0.255, tz), box(1.0, 0.012, 0.01, dkW, 0, 0.36, tz + 0.262), box(0.16, 0.025, 0.02, mat('#D8A838', { metalness: 0.5 }), 0, 0.3, tz + 0.27), box(1.18, 0.04, 0.54, dkW, 0, 0.02, tz));   // b13: a SOLID storage table (top 0.52 real) = the occluder in front of a seated person
    TB.push(cyl(0.13, 0.08, 0.08, mat('#E8302A'), -0.25, 0.565, tz, 18)); for (let i = 0; i < 6; i++) TB.push(blob(K, 0.05, 0.015, 0.04, '#F2C230', -0.27 + (r() - 0.5) * 0.12, 0.61, tz + (r() - 0.5) * 0.1));
    TB.push(cyl(0.033, 0.033, 0.12, mat('#1F6AE0'), 0.12, 0.585, tz + 0.08, 14), box(0.05, 0.02, 0.17, mat('#1C1C22'), 0.3, 0.535, tz - 0.05), box(0.24, 0.01, 0.3, mat('#F2E6CC'), 0.38, 0.53, tz + 0.08), box(0.2, 0.005, 0.12, mat('#E8603A'), 0.38, 0.536, tz + 0.02));
    if (party) TB.push(box(0.42, 0.05, 0.42, mat('#F4F0E4'), 0.05, 0.55, tz - 0.05), box(0.1, 0.005, 0.18, mat('#D8302A'), 0.05, 0.577, tz - 0.05), cyl(0.04, 0.035, 0.11, mat('#E8302A'), -0.45, 0.58, tz + 0.12, 12), cyl(0.04, 0.035, 0.11, mat('#1F6AE0'), 0.5, 0.58, tz + 0.15, 12)); }
  // the ARMCHAIR (teal, x 1.85, z -0.4, faces -x toward the couch) + the side table + table lamp (right of the couch) + the brass FLOOR LAMP (left of the couch)
  { const ax = 1.85, az = -0.4, aM = mat(C.arm, { roughness: 0.85 }); B.push(box(0.85, 0.3, 0.85, mat(shadeC(C.arm, -0.2)), ax, 0.22, az), box(0.75, 0.12, 0.7, aM, ax - 0.03, 0.42, az), box(0.2, 0.62, 0.85, aM, ax + 0.34, 0.6, az));
    for (const s of [-1, 1]) (s > 0 ? AR : B).push(box(0.8, 0.22, 0.16, aM, ax, 0.48, az + s * 0.36)); }   // b13: the near (+z) arm = layer 'arm' (angle c: it hides the sitter's hip + thighs)
  { const sx = 1.45, sz = -1.75; B.push(cyl(0.25, 0.25, 0.04, woodM, sx, 0.58, sz, 24), cyl(0.04, 0.04, 0.56, mat(shadeC(C.wood, -0.2)), sx, 0.29, sz, 10), cyl(0.18, 0.18, 0.03, woodM, sx, 0.02, sz, 20));
    B.push(cyl(0.09, 0.07, 0.24, mat('#14A0A0'), sx, 0.72, sz, 14), cyl(0.13, 0.17, 0.2, ev ? emis(K, C.shade, 0.9) : mat(C.shade), sx, 0.96, sz, 20), cyl(0.07, 0.06, 0.03, mat('#F2F2F2'), sx - 0.1, 0.61, sz + 0.12, 14)); }
  { const fx = -1.55, fz = -1.85; B.push(cyl(0.16, 0.18, 0.03, brass, fx, 0.015, fz, 20), cyl(0.018, 0.018, 1.6, brass, fx, 0.8, fz, 8), cyl(0.18, 0.24, 0.3, ev ? emis(K, C.shade, 1.0) : mat(C.shade), fx, 1.68, fz, 22)); }
  // BACK WALL: a big framed print over the couch, the WINDOW (right) with gold curtains, plants; LEFT WALL: a white bookshelf with books + a plant
  B.push(box(1.3, 0.95, 0.05, mat('#1C1C22'), 0, 1.65, -2.59), K.plane(1.18, 0.83, mat('#ffffff', { map: artTex(K) }), 0, 1.65, -2.56));
  { const wx = 1.75, sky = skyline(K, ev ? { moon: true, top: '#1a1e5a', mid: '#4a3a8a', low: '#e88a5a' } : { sun: true, top: '#4a90e8', mid: '#9cd0f5', low: '#f0e8d0' }); B.push(K.plane(1.1, 1.3, mat('#ffffff', { map: sky, emissive: new THREE.Color('#ffffff'), emissiveMap: sky, emissiveIntensity: ev ? 0.5 : 0.35 }), wx, 1.55, -2.58), box(1.24, 1.44, 0.05, trimM, wx, 1.55, -2.6), box(0.04, 1.3, 0.04, trimM, wx, 1.55, -2.56), box(1.1, 0.04, 0.04, trimM, wx, 1.55, -2.56), box(1.4, 0.06, 0.16, trimM, wx, 0.88, -2.54));
    for (const s of [-1, 1]) { const cu = curtain(K, 0.42, 2.0, C.curtain, 5, 0.04); cu.position.set(wx + s * 0.78, 1.45, -2.5); B.push(cu); } B.push(cyl(0.015, 0.015, 1.9, brass, wx, 2.47, -2.5, 8).rotateZ(Math.PI / 2)); }
  B.push(cyl(0.16, 0.13, 0.32, mat('#E8603A'), -2.25, 0.16, -2.25, 16), blob(K, 0.32, 0.5, 0.32, '#2FA048', -2.25, 0.75, -2.25), blob(K, 0.22, 0.3, 0.22, '#52C45A', -2.15, 1.15, -2.2));
  { const bx = -2.45, bz = 1.0; B.push(box(0.36, 1.9, 1.1, trimM, bx, 0.95, bz));   // b13: moved to the front-left (camera c stood inside it) for (let i = 0; i < 4; i++) { B.push(box(0.32, 0.03, 1.04, mat('#E4DCCC'), bx + 0.02, 0.1 + i * 0.47, bz)); const bk = K.plane(1.0, 0.3, mat('#ffffff', { map: booksTex(K) }), bx + 0.16, 0.28 + i * 0.47, bz); bk.rotation.y = Math.PI / 2; B.push(bk); }
    B.push(cyl(0.07, 0.06, 0.12, mat('#F2C230'), bx + 0.05, 1.97, bz - 0.3, 12), blob(K, 0.12, 0.12, 0.12, '#3DB04A', bx + 0.05, 2.1, bz - 0.3)); }
  // RIGHT WALL behind the armchair: a gallery of 3 frames + a wall clock (points clock + clockR: the spec draws the hands)
  for (const [z, y, w, h, c] of [[-1.05, 1.5, 0.45, 0.6, '#F2C230'], [-0.45, 1.62, 0.5, 0.38, '#1F6AE0'], [0.2, 1.48, 0.4, 0.5, '#E8302A']]) B.push(box(0.04, h, w, mat('#1C1C22'), 2.58, y, z), box(0.01, h - 0.08, w - 0.08, mat(c), 2.555, y, z));
  { const ck = wallClock(K, 0, 0, 0, 0.17); const g = new THREE.Group(); ck.forEach((m) => g.add(m)); g.rotation.y = -Math.PI / 2; g.position.set(2.57, 2.12, -0.4); B.push(g); }
  // the TV (angle v only: o.tv): a front wall (z 2.0), a black 55-inch flat screen on a walnut media console (z 1.7, faces -z), a soundbar, a game console, a plant
  if (o.tv) { const tz = 1.7, tvx = 0.0; B.push(box(5.6, 3.6, 0.15, wallM, 0, 1.8, 2.08), box(5.4, 0.14, 0.03, trimM, 0, 0.07, 1.99), box(5.4, 0.05, 0.03, trimM, 0, 2.5, 1.99), box(1.8, 0.5, 0.45, woodM, tvx, 0.25, tz), box(1.28, 0.74, 0.06, mat('#121218'), tvx, 1.0, tz - 0.05), K.plane(1.2, 0.67, ev ? emis(K, '#2A4AC0', 0.2) : mat('#1E2A4A', { roughness: 0.2 }), tvx, 1.0, tz - 0.085).rotateY(Math.PI), cyl(0.14, 0.11, 0.3, mat('#E8603A'), 1.25, 0.15, tz, 16), blob(K, 0.26, 0.42, 0.26, '#3DB04A', 1.25, 0.6, tz));
    B.push(box(0.9, 0.08, 0.1, mat('#1C1C22'), tvx, 0.55, tz - 0.12), box(0.3, 0.06, 0.25, mat('#F4F4F4'), tvx + 0.6, 0.53, tz), box(0.04, 0.3, 0.3, mat('#121218'), tvx, 0.62, tz - 0.05)); }
  // PARTY: balloons on strings tied to the couch arm + the armchair, paper streamers across the back wall, a HAPPY BIRTHDAY banner, a helium tank
  if (party) { const bal = (x, y, z, c) => { B.push(blob(K, 0.15, 0.18, 0.15, c, x, y, z), carBar(K, [x, y - 0.18, z], [x + 0.05, 0.62, z + 0.05], 0.006, mat('#F4F4F4'))); };
    [[-1.15, 1.55, -1.5, '#E8302A'], [-0.95, 1.75, -1.6, '#1F6AE0'], [-1.3, 1.85, -1.3, '#F2C230'], [1.75, 1.5, -0.55, '#2AA05A'], [2.0, 1.7, -0.3, '#FF6AB0']].forEach(([x, y, z, c]) => bal(x, y, z, c));
    for (let i = 0; i < 9; i++) { const x0 = -2.4 + i * 0.55; B.push(carBar(K, [x0, 2.45, -2.55], [x0 + 0.27, 2.2, -2.55], 0.03, mat(['#F2C230', '#1F6AE0', '#E8302A'][i % 3])), carBar(K, [x0 + 0.27, 2.2, -2.55], [x0 + 0.55, 2.45, -2.55], 0.03, mat(['#F2C230', '#1F6AE0', '#E8302A'][(i + 1) % 3]))); }
    B.push(K.plane(1.5, 0.28, mat('#ffffff', { map: signTex(K, 'HAPPY BIRTHDAY', '#E8302A', '#FFF4D0', 768, 128, 70) }), 0, 2.3, -2.55));
    B.push(cyl(0.1, 0.1, 0.65, mat('#9AA4B4', { metalness: 0.5 }), -1.3, 0.33, -0.75, 16), K.sphere(0.1, mat('#9AA4B4', { metalness: 0.5 }), -1.3, 0.66, -0.75), cyl(0.025, 0.025, 0.1, mat('#2A2E3A'), -1.3, 0.78, -0.75, 8), box(0.12, 0.12, 0.004, mat('#2AA05A'), -1.3, 0.38, -0.65)); }
  const L = o.layers || [], W = (arr, layer) => { const g = new THREE.Group(); arr.forEach((m) => g.add(m)); if (layer && L.includes(layer)) g.userData.layer = layer; return g; };
  const G = new THREE.Group(); G.add(W(B), W(CO, 'couch'), W(TB, 'table'), W(AR, 'arm')); G.scale.setScalar(LV_S);
  const Ls = [light(K, 'point', ev ? '#FFC890' : '#FFF0D8', ev ? 1.8 : 1.4, [0, 1.5, -0.4], { dist: 6 }), light(K, 'point', '#FFD8A0', ev ? 1.1 : 0.4, [-0.78, 0.84, -0.92], { dist: 2 }), light(K, 'point', '#FFD8A0', ev ? 0.8 : 0.3, [0.72, 0.5, -0.87], { dist: 1.6 }),
    light(K, 'spot', '#FFE6C8', ev ? 1.5 : 1.7, [0.4, 1.6, 2.0], { at: [0, 0.35, -0.7], angle: 0.85, pen: 0.7, dist: 7, shadow: true }), light(K, 'dir', ev ? '#8A90FF' : '#FFF4DC', ev ? 0.5 : 1.0, [1.5, 3, -2], { at: [0, 0.3, -0.5] })];
  if (o.tv && ev) Ls.push(light(K, 'point', '#5A8AFF', 0.5, [0, 0.55, 0.7], { dist: 2.2 }));
  return [G, ...Ls]; }
const lvStage = (o) => ({ mood: 'interiorWarm', fov: 40, fog: [8, 22], fogColor: !o.out ? '#2a1e5a' : '#4a3a7a', ambient: !o.out ? 1.05 : 1.2, ambientSky: '#e8e0ff', keyColor: '#fff0d8', keyIntensity: 1.3, keyPos: [1.2, 4.0, 3.0], shadowSize: 5, bloom: 0.25, bloomThreshold: 0.9, dof: 0.008, sat: 1.3, con: 1.06, shadowTint: '#2a2a7a', highTint: '#ffe0b8' });
// points (FINAL metres): seated = xHip (by: 'hip') + xHead; standing = xFeet + xHead (standOn)
const LV_PTS = { couchHip: [-0.2, 0.22, -0.7], couchHead: [-0.2, 0.655, -0.7], couchHip2: [0.25, 0.22, -0.7], couchHead2: [0.25, 0.655, -0.7], behindFeet: [0.1, 0, -1.12], behindHead: [0.1, 0.83, -1.12],
  armHip: [0.9, 0.24, -0.2], armHead: [0.9, 0.675, -0.2], standFeet: [-0.55, 0, -0.1], standHead: [-0.55, 0.83, -0.1], floorFeet: [0.0, 0.0, 0.1], floorHead: [0.0, 0.83, 0.1],
  tableTop: [0, 0.265, -0.2], chips: [-0.125, 0.285, -0.2], remote: [0.15, 0.27, -0.225], soda: [0.06, 0.295, -0.16], lamp: [-0.775, 0.84, -0.925], window: [0.875, 0.78, -1.29], art: [0, 0.825, -1.28], tv: [0, 0.5, 0.807], clock: [1.27, 1.06, -0.2], clockR: [1.27, 1.06, -0.115], gallery: [1.29, 0.78, -0.22], tank: [-0.65, 0.2, -0.375], floor: [0, 0, -0.3] };
const LV_Q = { tv: [[0.3, 0.668, 0.807], [-0.3, 0.668, 0.807], [-0.3, 0.332, 0.807], [0.3, 0.332, 0.807]] };
const LV_CAMS = {
  w: { pos: [1.3, 1.45, 2.4], look: [-0.1, 0.32, -0.75], fov: 56, layers: ['table'], notes: 'WIDE from the front-right (high, no front wall): the couch + coffee table on the rug, the armchair (right), the floor lamp + plant (left), the print, the window + curtains, the bookshelf; a person seated on the couch + one standing on the rug (standFeet, feet in view: <= 1.5 s)' },
  a: { pos: [0.1, 0.5, 2.0], look: [-0.12, 0.44, -0.75], fov: 40, layers: ['table'], notes: 'COUCH: seated on the coral couch (couchHip, or couchHip2 for a 2nd person) behind the coffee table (layer table: chips, soda, remote), the print + floor lamp behind' },
  b: { pos: [-0.3, 0.86, 2.1], look: [0.1, 0.72, -1.12], fov: 40, layers: ['couch'], notes: 'BEHIND THE COUCH: standing behind the couch back (behindFeet; layer couch = back + arms hide him below the hip), the print + window + side-table lamp behind' },
  c: { pos: [0.3, 0.72, 1.9], look: [0.9, 0.5, -0.2], fov: 40, layers: ['arm'], notes: 'ARMCHAIR 3/4 from the open front: seated in the teal armchair in PROFILE (armHip, f -1 = facing the couch, screen left), the near arm = layer arm hides the hip + thighs, the knees + shins over the seat front; the right wall gallery + clock behind (v1 looked at the chair front: the profile legs crossed the armrest)' },
  v: { pos: [0.0, 0.66, -0.8], look: [0, 0.36, 0.85], fov: 60, layers: [], tv: 1, notes: 'TV POV INSERT (no person, like car_v: <= 3 s): from the couch across the coffee table to the TV (quad tv for the spec to draw the show / the news), the console, a plant' },
};
const lvA = (o, c) => (K) => ({ stage: lvStage(o), layers: c.layers, add: livingRoom(K, { ...o, layers: c.layers, tv: !!c.tv }), cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: hypot3(c.pos, c.look) * 0.9, exposure: o.out ? 0.85 : 0.95, points: LV_PTS, quads: c.tv ? LV_Q : {}, notes: `living room ${o.out || 'evening'}: ${c.notes}` });
export const anglesLiving = {};
for (const [k, c] of Object.entries(LV_CAMS)) for (const [sfx, o] of [['', {}], ['_day', { out: 'day' }], ['_party', { out: 'party' }]]) anglesLiving['living_' + k + sfx] = lvA(o, c);
Object.assign(angles, anglesLiving);

// ================= CLASSROOM (B3b 12-17, s213): a US classroom at diner/rig scale (head 1.32 m seated, desk top 0.79 m = layer mid) =================
// the student sits behind his desk FACING the lens, the green chalkboard + clock behind him (reads "class" at a glance), windows on the left wall, a bulletin
// board + cubbies + pennants on the right wall, 2 classmates' desks at +-0.95 m (spec places calm classmates at headL / headR). a = front medium, b = 3/4 from the right.
function classroom(K, o = {}) {
  const { THREE, box, cyl, mat, ground } = K, B = [];
  { const f = ground(10, 10, '#ffffff'); f.material = mat('#ffffff', { map: checkTex(K, '#E8D9B8', '#C9B48E', 8, [8, 8]) }); B.push(f); }
  const wallM = mat('#ffffff', { map: noiseTex(K, o.wall || '#F2B33D', 0.05, [3, 2], 7) }), lowM = mat('#ffffff', { map: noiseTex(K, o.low || '#2E9C9A', 0.05, [3, 1], 8) });
  B.push(box(10, 3.2, 0.15, wallM, 0, 1.6, -3.2), box(0.15, 3.2, 10, wallM, -3.0, 1.6, 0), box(0.15, 3.2, 10, wallM, 3.0, 1.6, 0), box(10, 0.12, 10, mat('#EDE6D6'), 0, 3.2, 0));
  B.push(box(10, 0.95, 0.05, lowM, 0, 0.47, -3.12), box(0.05, 0.95, 10, lowM, -2.92, 0.47, 0), box(0.05, 0.95, 10, lowM, 2.92, 0.47, 0));
  // the CHALKBOARD (wood frame + tray), chalk doodles drawn on its texture (no readable words)
  const cb = K.canvasTex(1024, 400, (g, w, h) => { g.fillStyle = '#1F5A3E'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(245,245,230,0.85)'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.arc(200, 190, 80, 0, 6.28); g.moveTo(120, 190); g.lineTo(280, 190); g.stroke(); g.font = '900 70px Arial'; g.fillStyle = 'rgba(245,245,230,0.85)'; g.fillText('2 + 3 = 5', 380, 150); g.fillText('A B C', 420, 280);
    g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(780 + i * 35, 300 - (i % 2) * 120); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, Math.random() * h, 60, 8); });
  B.push(K.plane(2.8, 1.1, new THREE.MeshBasicMaterial({ map: cb }), 0, 1.75, -3.1), box(2.95, 0.08, 0.06, mat('#9A6A42'), 0, 2.33, -3.09), box(2.95, 0.08, 0.06, mat('#9A6A42'), 0, 1.17, -3.09), box(2.95, 0.04, 0.14, mat('#9A6A42'), 0, 1.15, -3.04));
  for (const x of [-1.44, 1.44]) B.push(box(0.08, 1.24, 0.06, mat('#9A6A42'), x, 1.75, -3.09));
  B.push(...wallClock(K, 1.9, 2.55, -3.1, 0.2));
  // alphabet strip over the board (colored cards, no letters)
  for (let i = 0; i < 12; i++) B.push(box(0.3, 0.22, 0.02, mat(['#E84A5F', '#4A90E2', '#7ED321', '#F5A623', '#9B59B6', '#1ABC9C'][i % 6]), -1.9 + i * 0.35, 2.75, -3.1));
  // left wall: 2 big windows (day sky) ; right wall: bulletin board + pennants + cubbies
  for (const z of [-2.2, -0.6]) { const W = backWindow(K, 0, 1.75, 0, 1.2, 1.1, { day: 1, frame: '#F7F2E6' }); const gW = grp(THREE, null, W); gW.rotation.y = Math.PI / 2; gW.position.set(-2.9, 0, z); B.push(gW); }
  B.push(box(0.04, 1.0, 1.6, mat('#C88A4A'), 2.9, 1.7, -1.6)); for (let i = 0; i < 6; i++) B.push(box(0.02, 0.28, 0.22, mat(['#FFFFFF', '#FFE08A', '#A8E6FF', '#FFB3C8', '#C8F7A8', '#FFFFFF'][i]), 2.87, 1.85 - (i % 2) * 0.35, -2.15 + floorDiv(i) * 0.5));
  for (let i = 0; i < 5; i++) B.push(box(0.02, 0.3, 0.3, mat(['#E84A5F', '#4A90E2', '#F5A623', '#7ED321', '#9B59B6'][i]), 2.88, 2.45, -2.6 + i * 0.4).rotateX(0.785));
  B.push(box(0.4, 0.9, 1.8, mat('#E8E2D0'), 2.75, 0.45, 0.4)); for (let i = 0; i < 6; i++) B.push(box(0.02, 0.32, 0.5, mat(['#4A90E2', '#E84A5F', '#7ED321'][i % 3]), 2.54, 0.25 + Math.floor(i / 3) * 0.42, -0.1 + (i % 3) * 0.55));
  // the teacher's desk (back right) with apple + books ; a globe
  B.push(box(1.2, 0.75, 0.6, mat('#8A5A3A'), 1.9, 0.38, -2.5), K.sphere(0.07, mat('#D8203A'), 1.6, 0.82, -2.4), box(0.3, 0.08, 0.22, mat('#4A90E2'), 2.1, 0.79, -2.45), box(0.28, 0.06, 0.2, mat('#F5A623'), 2.1, 0.86, -2.45));
  B.push(cyl(0.02, 0.05, 0.25, mat('#5A4A3A'), -1.9, 0.9, -2.6), K.sphere(0.17, mat('#3A8AD8'), -1.9, 1.15, -2.6), box(0.8, 0.75, 0.5, mat('#8A5A3A'), -1.9, 0.38, -2.6));
  // the chairs behind the 3 seats (blue plastic backs)
  for (const x of [-(o.seat ?? 0.95), 0, o.seat ?? 0.95]) { const z = x ? -1.45 : -1.25; B.push(box(0.42, 0.04, 0.4, mat('#2F6FD0'), x, 0.42, z), box(0.42, 0.36, 0.04, mat('#2F6FD0'), x, 0.68, z - 0.22)); for (const dx of [-0.18, 0.18]) B.push(cyl(0.015, 0.015, 0.42, mat('#C9CED6', { metalness: 0.5 }), x + dx, 0.21, z)); }
  // MID: the 3 desks (his in front of him, the classmates' at +-0.95, a bit further back), notebook + pencil on his
  const T = []; for (const x of [-(o.seat ?? 0.95), 0, o.seat ?? 0.95]) { const z = x ? -0.82 : -0.55; T.push(box(0.9, 0.05, 0.6, mat('#E6C48E'), x, 0.77, z), box(0.86, 0.5, 0.03, mat('#7A8A9A', { metalness: 0.3 }), x, 0.5, z + 0.28)); }
  T.push(box(0.34, 0.012, 0.25, mat('#FFFFFF'), 0.05, 0.8, -0.5), box(0.33, 0.004, 0.24, mat('#7FB8F0'), 0.05, 0.807, -0.5), cyl(0.008, 0.008, 0.18, mat('#F5C518'), 0.28, 0.805, -0.45).rotateZ(1.57));
  const Ls = [light(K, 'point', '#FFF2D8', 5, [0, 2.7, -0.6], { dist: 8 }), light(K, 'spot', '#FFE8C0', 6, [0.4, 2.5, 0.2], { at: [0, 0.9, -0.8], angle: 0.8, pen: 0.6, dist: 6, shadow: true }), light(K, 'point', '#BFE4FF', 2.4, [-2.4, 1.9, -1.4], { dist: 5 })];
  return { B: [...B, ...Ls], T };
}
function floorDiv(i) { return Math.floor(i / 2); }
const CLASS_STAGE = { mood: 'interiorWarm', fov: 46, fog: [7, 18], fogColor: '#8a7a5a', ambient: 2.0, ambientSky: '#fff4e0', keyColor: '#fff0d8', keyIntensity: 2.2, keyPos: [1.6, 4.2, 3], shadowSize: 5, bloom: 0.5, bloomThreshold: 0.8, dof: 0.01, sat: 1.25, con: 1.05, shadowTint: '#6a4a5a', highTint: '#fff0d0' };
const CLASS_PTS = { head: [0, 1.32, -0.98], chest: [0, 1.04, -0.98], belly: [0, 0.86, -0.98], hip: [0, 0.5, -1.0], headL: [-0.95, 1.3, -1.2], headR: [0.95, 1.3, -1.2], deskTop: [0, 0.8, -0.55], notebook: [0.05, 0.81, -0.5], board: [0, 1.75, -3.1], clock: [1.9, 2.55, -3.08], clockR: [2.09, 2.55, -3.08], window: [-2.9, 1.75, -1.4] };
const classA = (o = {}) => (K) => { const R = classroom(K, o); return { stage: CLASS_STAGE, layers: ['mid'], add: [...R.B, grp(K.THREE, 'mid', R.T)], cam: { pos: [0.05, 1.42, 1.45], look: [0, 1.2, -1.2], fov: 50 }, focus: 2.45, exposure: 1.0, points: CLASS_PTS, quads: {}, notes: 'classroom a: front medium, the chalkboard + clock behind him, classmates at headL/headR' }; };
const classB = (o = {}) => (K) => { const R = classroom(K, o); return { stage: CLASS_STAGE, layers: ['mid'], add: [...R.B, grp(K.THREE, 'mid', R.T)], cam: { pos: [1.25, 1.38, 0.7], look: [-0.35, 1.16, -1.15], fov: 46 }, focus: 2.15, exposure: 1.0, points: CLASS_PTS, quads: {}, notes: 'classroom b: 3/4 from the right, the window wall + chalkboard behind' }; };
Object.assign(angles, { class_a: classA(), class_b: classB() });

// ================= s209 (B10 12-17): TATTOO PARLOR (tattoo_a/b), BEACH (beach_w/a/c), HOSPITAL CORRIDOR side view (hosp_h) =================
// TATTOO PARLOR at clinic/rig scale (seated hip->head 0.43 m): crimson/cream checker floor, deep-teal walls, a back wall of framed FLASH ART + a pink TATTOO neon + an
// AFTERCARE poster (NO SWIMMING 2 WEEKS); a black leather tattoo CHAIR (seat top 0.67, the client sits by hip at chairHip facing right, shins dangle off the front edge),
// the artist's LOW stool (stoolHip, facing left, his hand reaches the client's calf), a steel TRAY cart with ink cups (layer 'tray' in a), a mustard front COUNTER along
// the left wall (layer 'counter' in b: the artist stands behind it at counterHead, waist-up by construction), ink-bottle shelves + a mirror + a heart neon behind it.
function tattooShop(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, B = [], TR = [], CT = [];
  { const f = ground(8, 8, '#ffffff'); f.material = mat('#ffffff', { map: checkTex(K, '#C42A44', '#F4E6C8', 8, [6, 6]) }); f.position.z = -0.5; B.push(f); }
  const wallM = mat('#ffffff', { map: noiseTex(K, '#1AA49C', 0.05, [3, 2], 31) }), lowM = mat('#ffffff', { map: noiseTex(K, '#7A2A8A', 0.05, [3, 1], 32) });
  B.push(box(8, 2.8, 0.15, wallM, 0, 1.4, -2.68), box(0.15, 2.8, 8, wallM, -2.35, 1.4, -0.5), box(0.15, 2.8, 8, wallM, 2.35, 1.4, -0.5), box(8, 0.12, 8, mat('#2A2234'), 0, 2.8, -0.5));
  B.push(box(8, 0.8, 0.03, lowM, 0, 0.4, -2.6), box(0.03, 0.8, 8, lowM, -2.32, 0.4, -0.5), box(0.03, 0.8, 8, lowM, 2.32, 0.4, -0.5), box(8, 0.05, 0.05, mat('#F2C230'), 0, 0.82, -2.59), box(0.05, 0.05, 8, mat('#F2C230'), -2.31, 0.82, -0.5));
  // FLASH ART: 10 framed sheets (heart + banner, anchor, rose, star, swallow, lightning, cherry, sun, moon, diamond), no readable words
  const flash = (k) => K.canvasTex(160, 200, (g, w, h) => { g.fillStyle = '#F6EBD2'; g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = '#1A1A1A'; const c = ['#E8303A', '#2A8AE0', '#2AA84A', '#F2B233', '#9A3AC8'][k % 5];
    g.fillStyle = c; g.beginPath();
    if (k === 0 || k === 5) { g.moveTo(80, 160); g.bezierCurveTo(10, 110, 30, 40, 80, 75); g.bezierCurveTo(130, 40, 150, 110, 80, 160); }
    else if (k === 1 || k === 6) { g.arc(80, 60, 18, 0, 7); g.moveTo(80, 78); g.lineTo(80, 160); g.moveTo(40, 130); g.quadraticCurveTo(80, 185, 120, 130); g.moveTo(55, 95); g.lineTo(105, 95); }
    else if (k === 2 || k === 7) { for (let i = 0; i < 6; i++) { const a = i * 1.05; g.moveTo(80, 95); g.arc(80 + 26 * Math.cos(a), 95 + 26 * Math.sin(a), 24, 0, 7); } }
    else if (k === 3 || k === 8) { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 26 : 62; g.lineTo(80 + r * Math.cos(a), 100 + r * Math.sin(a)); } }
    else { g.moveTo(20, 90); g.quadraticCurveTo(80, 40, 140, 70); g.quadraticCurveTo(100, 100, 140, 140); g.quadraticCurveTo(70, 110, 20, 90); }
    g.closePath(); g.fill(); g.stroke(); if (k === 0 || k === 5) { g.fillStyle = '#F6EBD2'; g.fillRect(25, 100, 110, 22); g.strokeRect(25, 100, 110, 22); } g.strokeStyle = '#C8B48A'; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12); });
  for (let i = 0; i < 10; i++) { const x = -1.9 + (i % 5) * 0.42, y = 1.95 - Math.floor(i / 5) * 0.52; B.push(box(0.36, 0.45, 0.02, mat('#1A1A22'), x, y, -2.6), K.plane(0.32, 0.4, mat('#ffffff', { map: flash(i) }), x, y, -2.585)); }
  // the TATTOO neon (pink, emissive) + a lightning bolt neon
  B.push(K.plane(1.1, 0.3, new THREE.MeshBasicMaterial({ map: signTex(K, 'TATTOO', '#2A0A2A', '#FF5FC8', 512, 140, 96) }), 0.95, 2.35, -2.59), box(1.16, 0.36, 0.02, mat('#101018'), 0.95, 2.35, -2.6));
  B.push(light(K, 'point', '#FF4FB8', 2.2, [0.95, 2.2, -2.2], { dist: 3.2 }));
  // the AFTERCARE poster (the rule, readable in a push): a crossed-out wave + NO SWIMMING + 2 WEEKS
  const after = K.canvasTex(300, 420, (g, w, h) => { g.fillStyle = '#FFF4D6'; g.fillRect(0, 0, w, h); g.fillStyle = '#C42A44'; g.fillRect(0, 0, w, 70); g.fillStyle = '#FFF4D6'; g.textAlign = 'center'; g.font = '900 40px Arial'; g.fillText('AFTERCARE', w / 2, 50);
    g.strokeStyle = '#1E7AD8'; g.lineWidth = 12; g.beginPath(); for (let x = 50; x <= 250; x += 4) g.lineTo(x, 175 + 18 * Math.sin(x / 18)); g.stroke(); g.strokeStyle = '#E8303A'; g.lineWidth = 14; g.beginPath(); g.arc(150, 175, 80, 0, 7); g.moveTo(93, 118); g.lineTo(207, 232); g.stroke();
    g.fillStyle = '#1A1A22'; g.font = '900 44px Arial'; g.fillText('NO SWIMMING', w / 2, 320); g.fillStyle = '#C42A44'; g.font = '900 52px Arial'; g.fillText('2 WEEKS', w / 2, 385); });
  B.push(K.plane(0.42, 0.59, mat('#ffffff', { map: after }), 0.62, 1.55, -2.585), box(0.46, 0.63, 0.02, mat('#F2C230'), 0.62, 1.55, -2.6));
  // the TATTOO CHAIR (black leather, chrome column): seat x -0.62..-0.06, backrest at the left, an armrest
  const lea = mat('#1E1C26', { roughness: 0.45 }), chrome = mat('#E0E6EC', { metalness: 0.7, roughness: 0.25 }), tz = -1.5;
  B.push(box(0.56, 0.1, 0.5, lea, -0.34, 0.62, tz), cyl(0.05, 0.05, 0.5, chrome, -0.34, 0.31, tz, 12), cyl(0.28, 0.3, 0.05, chrome, -0.34, 0.03, tz, 24));
  { const bk = box(0.1, 0.62, 0.5, lea, -0.66, 0.95, tz); bk.rotation.z = -0.22; B.push(bk, box(0.4, 0.05, 0.1, lea, -0.36, 0.83, tz - 0.3), cyl(0.02, 0.02, 0.15, chrome, -0.36, 0.73, tz - 0.3, 8)); }
  for (const zz of [tz - 0.18, tz + 0.18]) B.push(box(0.54, 0.006, 0.006, mat('#5A5868'), -0.34, 0.675, zz));
  // the artist's low STOOL (seat top 0.42) + the gooseneck LAMP
  B.push(cyl(0.16, 0.15, 0.06, lea, 0.36, 0.39, -1.2, 24), cyl(0.025, 0.025, 0.36, chrome, 0.36, 0.18, -1.2, 10), cyl(0.2, 0.2, 0.03, chrome, 0.36, 0.02, -1.2, 20));
  // the TRAY cart (layer tray): a steel tray + 5 ink cups + a spray bottle + paper towels on a chrome pole, front-right of the stool
  TR.push(box(0.42, 0.03, 0.3, chrome, 0.62, 0.56, -0.78), cyl(0.02, 0.02, 0.55, chrome, 0.62, 0.28, -0.78, 8), box(0.3, 0.02, 0.3, chrome, 0.62, 0.03, -0.78));
  ['#E8303A', '#1A1A22', '#2A8AE0', '#2AA84A', '#F2B233'].forEach((c, i) => TR.push(cyl(0.022, 0.018, 0.03, mat(c), 0.48 + i * 0.07, 0.59, -0.72, 12)));
  TR.push(cyl(0.03, 0.03, 0.13, mat('#7FD8F0'), 0.74, 0.64, -0.86, 12), cyl(0.045, 0.045, 0.1, mat('#F4F4F0'), 0.52, 0.63, -0.88, 16));
  // the front COUNTER (layer counter) along the left wall: mustard panels + black top, a flash binder, a plant; the artist stands behind it (x -1.9)
  CT.push(box(0.4, 0.5, 1.5, mat('#F2B233'), -1.45, 0.25, -0.5), box(0.46, 0.05, 1.56, mat('#1A1A22'), -1.45, 0.52, -0.5), box(0.02, 0.36, 1.3, mat('#C42A44'), -1.24, 0.27, -0.5));
  CT.push(box(0.22, 0.03, 0.3, mat('#2A2A6A'), -1.4, 0.56, -0.2), cyl(0.06, 0.05, 0.1, mat('#C8602E'), -1.45, 0.6, -1.05, 12), K.sphere(0.09, mat('#2AA84A'), -1.45, 0.72, -1.05));
  // the left wall behind the counter: ink-bottle shelves, a round mirror, a red heart neon
  for (let s = 0; s < 3; s++) { B.push(box(0.12, 0.02, 1.2, mat('#7A4A2A'), -2.24, 1.0 + s * 0.3, -0.75)); for (let i = 0; i < 9; i++) B.push(cyl(0.025, 0.025, 0.09, mat(['#E8303A', '#1A1A22', '#2A8AE0', '#2AA84A', '#F2B233', '#9A3AC8', '#FF7A3A', '#F4F4F0', '#1AB8B0'][(i + s * 2) % 9]), -2.22, 1.06 + s * 0.3, -1.25 + i * 0.12, 10)); }
  { const m = cyl(0.3, 0.3, 0.02, mat('#CFE4F0', { metalness: 0.6, roughness: 0.15 }), -2.27, 1.55, 0.25, 32); m.rotation.z = Math.PI / 2; const fr = cyl(0.33, 0.33, 0.015, mat('#F2C230'), -2.28, 1.55, 0.25, 32); fr.rotation.z = Math.PI / 2; B.push(fr, m); }
  { const hs = K.canvasTex(200, 200, (g, w, h) => { g.fillStyle = '#2A0A1A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FF3A5A'; g.lineWidth = 14; g.shadowColor = '#FF3A5A'; g.shadowBlur = 20; g.beginPath(); g.moveTo(100, 170); g.bezierCurveTo(10, 110, 40, 30, 100, 70); g.bezierCurveTo(160, 30, 190, 110, 100, 170); g.stroke(); });
    const hp = K.plane(0.42, 0.42, new THREE.MeshBasicMaterial({ map: hs }), -2.26, 2.0, -0.75); hp.rotation.y = Math.PI / 2; B.push(hp, light(K, 'point', '#FF3A5A', 1.6, [-1.9, 2.0, -0.75], { dist: 2.5 })); }
  const Ls = [light(K, 'point', '#FFE8C8', 4, [0, 2.5, -0.4], { dist: 7 }), light(K, 'spot', '#FFF0D8', 5, [0.4, 2.4, 0.6], { at: [-0.2, 0.7, -1.4], angle: 0.8, pen: 0.6, dist: 6, shadow: true }), light(K, 'point', '#7FE8FF', 1.4, [1.8, 1.6, 0.5], { dist: 5 })];
  return { B: [...B, ...Ls], TR, CT }; }
const TAT_STAGE = { mood: 'interiorWarm', fov: 46, fog: [7, 18], fogColor: '#3a2a4a', ambient: 2.3, ambientSky: '#ffe8f0', keyColor: '#ffe8d0', keyIntensity: 2.0, keyPos: [1.6, 4.2, 3], shadowSize: 5, bloom: 0.5, bloomThreshold: 0.8, dof: 0.01, sat: 1.28, con: 1.06, shadowTint: '#3a1a5a', highTint: '#ffd8c8' };
const TAT_PTS = { chairHip: [-0.3, 0.71, -1.5], chairHead: [-0.3, 1.14, -1.52], stoolHip: [0.36, 0.46, -1.2], stoolHead: [0.36, 0.89, -1.22], counterHead: [-1.92, 0.83, -0.5], counterFeet: [-1.92, 0, -0.5],
  poster: [0.62, 1.55, -2.58], neon: [0.95, 2.35, -2.58], tray: [0.62, 0.6, -0.78], floor: [0, 0, -1.2] };
angles.tattoo_a = (K) => { const R = tattooShop(K); return { stage: TAT_STAGE, layers: ['tray'], add: [...R.B, ...R.CT, grp(K.THREE, 'tray', R.TR)], cam: { pos: [0.0, 1.0, 1.9], look: [0.0, 0.78, -1.4], fov: 46 }, focus: 3.3, exposure: 1.12, points: TAT_PTS, quads: {}, notes: 'tattoo parlor a: the client on the chair (chairHip, f 1), the artist on the low stool (stoolHip, f -1) inking the calf; flash wall + TATTOO neon + AFTERCARE poster behind; tray = layer' }; };
angles.tattoo_b = (K) => { const R = tattooShop(K); return { stage: TAT_STAGE, layers: ['counter'], add: [...R.B, ...R.TR, grp(K.THREE, 'counter', R.CT)], cam: { pos: [0.3, 0.95, -0.3], look: [-2.3, 0.74, -0.55], fov: 46 }, focus: 2.2, exposure: 1.12, points: TAT_PTS, quads: {}, notes: 'tattoo parlor b: the artist standing behind the front counter (counterHead; counter = layer, waist-up), ink shelves + mirror + heart neon behind' }; };

// BEACH (sunny noon), rig scale (standing head 0.83 m like field_a; umbrellas / stand / towels at 0.5 of real size): gold sand (+z), a turquoise-to-cobalt sea (-z) with the
// shoreline at z -2.0 + foam lines, a red-white LIFEGUARD STAND, striped umbrellas, towels, a cooler, a beach ball, palms. The water surface is y 0.02:
// in beach_c (from the water, looking back at the beach) the sea plane is layer 'surf' (stand him with feet at seaFeet, y -0.42 = chest deep); in beach_a
// (side view along the run) a band of wave crests between the lens and the run line is layer 'surf' (his legs vanish into the surf past the shoreline).
function beach(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, B = [], S = [];
  { const f = ground(80, 50, '#ffffff'); f.material = mat('#ffffff', { map: K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#E8A848'; g.fillRect(0, 0, w, h); const r = rng(41); for (let i = 0; i < 1400; i++) { g.fillStyle = r() > 0.5 ? 'rgba(170,100,40,0.35)' : 'rgba(255,220,150,0.4)'; g.fillRect(r() * w, r() * h, 2, 2); } }, [16, 10]) }); f.position.z = 23; B.push(f); }
  { const f = ground(80, 50, '#ffffff'); f.material = mat('#ffffff', { map: K.canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0A3AA8'); gr.addColorStop(0.7, '#0E78C8'); gr.addColorStop(1, '#10B8B0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, [1, 1]) });
    f.position.set(0, -0.01, -27); B.push(f); }
  // wet sand strip + foam lines at the shore (z -2.0) and two farther
  B.push(box(80, 0.004, 0.5, mat('#C89A50'), 0, 0.003, -1.8));
  const foam = mat('#FFFFFF', { roughness: 0.9 }), r = rng(43);
  for (const [z, w] of [[-2.05, 0.06], [-3.1, 0.04]]) for (let i = 0; i < 26; i += 2) { const x = -13 + i + r() * 0.4; B.push(box(0.8 + r() * 0.5, 0.02, w, foam, x, 0.025, z + 0.08 * Math.sin(i * 1.7))); }
  // the sun + a few clouds
  B.push(K.sphere(3, emis(K, '#FFF6C8', 2.4), 18, 22, -70)); for (const [x, y, z, s] of [[-14, 10, -50, 3], [-6, 12, -55, 2.4], [10, 9, -48, 2.8]]) { B.push(blob(K, 2.2 * s, 0.7 * s, 1 * s, '#FFFFFF', x, y, z), blob(K, 1.3 * s, 0.8 * s, 1 * s, '#FFFFFF', x + 1.5 * s, y + 0.4 * s, z)); }
  // the LIFEGUARD STAND (red legs, white hut, red roof, a flag) right of center, on the sand
  { const x = 1.7, z = -0.9, red = mat('#E8303A'), wh = mat('#F6F4EE'); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.push(box(0.05, 0.9, 0.05, red, x + a * 0.25, 0.45, z + b * 0.2));
    B.push(box(0.6, 0.04, 0.5, wh, x, 0.9, z), box(0.6, 0.4, 0.04, wh, x, 1.12, z - 0.23), box(0.04, 0.4, 0.5, wh, x - 0.3, 1.12, z), box(0.04, 0.4, 0.5, wh, x + 0.3, 1.12, z), box(0.7, 0.05, 0.6, red, x, 1.35, z), box(0.6, 0.12, 0.02, red, x, 1.0, z + 0.25));
    for (let i = 0; i < 5; i++) B.push(box(0.4, 0.025, 0.08, wh, x, 0.15 + i * 0.17, z + 0.35 + i * 0.0)); B.push(cyl(0.01, 0.01, 0.5, wh, x + 0.3, 1.6, z, 6), box(0.22, 0.12, 0.01, mat('#F2C230'), x + 0.42, 1.78, z)); }
  // striped UMBRELLAS + towels + a cooler + a beach ball
  const stripe = (a, b) => mat('#ffffff', { map: K.canvasTex(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * w / 8, 0, w / 8, h); } }, [1, 1]) });
  for (const [x, z, a, b] of [[-1.3, -0.6, '#E8303A', '#FFFFFF'], [0.9, 1.6, '#F2B233', '#2A8AE0'], [-2.8, 1.2, '#2AA84A', '#FFFFFF']]) { B.push(cyl(0.015, 0.015, 1.1, mat('#F4F4F0'), x, 0.55, z, 8), K.cone(0.55, 0.22, stripe(a, b), x, 1.16, z, 16)); }
  B.push(box(0.35, 0.008, 0.7, mat('#FF5FA8'), -1.05, 0.006, -0.2), box(0.35, 0.008, 0.7, mat('#1AB8B0'), -0.6, 0.006, 1.4), box(0.3, 0.2, 0.2, mat('#2A6AE0'), -1.55, 0.1, -0.15), box(0.31, 0.03, 0.21, mat('#FFFFFF'), -1.55, 0.21, -0.15));
  { const ball = K.sphere(0.1, mat('#ffffff', { map: K.canvasTex(128, 64, (g, w, h) => { ['#E8303A', '#FFFFFF', '#2A8AE0', '#F2C230', '#FFFFFF', '#2AA84A'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 6, 0, w / 6, h); }); }) }), 0.55, 0.1, -1.2); B.push(ball); }
  // PALMS (far back on the land, for the view from the water) + a dune line
  for (const [x, z, s] of [[-3.2, 5.5, 1], [2.6, 6.5, 1.2], [5.5, 5.2, 0.9], [-6, 6.8, 1.1]]) { const tr = cyl(0.06 * s, 0.1 * s, 2.6 * s, mat('#9A6A3A'), x, 1.3 * s, z, 8); tr.rotation.z = 0.12; B.push(tr);
    for (let i = 0; i < 7; i++) { const a = i * 0.9, lf = box(1.0 * s, 0.03, 0.22 * s, mat(['#1E8A3A', '#2AA84A'][i % 2]), x + 0.15 * s + Math.cos(a) * 0.45 * s, 2.55 * s - 0.15 * Math.abs(Math.sin(a)), z + Math.sin(a) * 0.45 * s); lf.rotation.y = -a; lf.rotation.z = -0.35; B.push(lf); } }
  for (let i = 0; i < 12; i++) B.push(blob(K, 2.4, 0.5, 1.2, '#E8B45E', -14 + i * 2.6, 0.1, 8.5 + (i % 3) * 0.6));
  // layer 'surf' pieces: (a) wave crests near the lens for beach_a, (c) the water surface for beach_c (a turquoise sheet + foam rings)
  const crestM = mat('#14A8C0', { roughness: 0.4 }), SA = [];
  for (let i = 0; i < 7; i++) { const z = -2.35 - i * 0.55; SA.push(box(0.5, 0.36, 0.52, crestM, 0.62, 0.0, z), box(0.52, 0.05, 0.54, foam, 0.62, 0.18 + 0.02 * Math.sin(i), z)); }
  const SC = [];
  { const s = ground(30, 2.2, '#ffffff'); s.material = mat('#ffffff', { map: K.canvasTex(256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12B4C0'); gr.addColorStop(1, '#0C6EC8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 3; const q = rng(47); for (let i = 0; i < 40; i++) { const x = q() * w, y = q() * h; g.beginPath(); g.ellipse(x, y, 14 + q() * 20, 3, 0, 0, 7); g.stroke(); } }, [3, 1]) }); s.position.set(0, 0.02, -4.35); SC.push(s); }
  SC.push(box(3.2, 0.12, 0.12, foam, 0, 0.05, -4.3), box(3.0, 0.09, 0.26, crestM, 0, 0.04, -4.22));
  const Ls = [light(K, 'dir', '#FFF0D0', 2.6, [6, 9, 4], { at: [0, 0.4, -1], shadow: true }), light(K, 'dir', '#9AD8FF', 1.0, [-5, 5, -8], { at: [0, 0.4, -1] })];
  return { B: [...B, ...Ls], SA, SC }; }
const BEACH_STAGE = { mood: 'golden', fov: 46, fog: [60, 220], fogColor: '#5AB0F0', sky: ['#0A38B0', '#2A88F0', '#8AD8FF'], ambient: 1.1, ambientSky: '#c8e4ff', keyColor: '#fff0d0', keyIntensity: 1.8, keyPos: [6, 9, 4], shadowSize: 6, bloom: 0.2, bloomThreshold: 0.93, dof: 0.01, sat: 1.3, con: 1.06, shadowTint: '#2a5aa0', highTint: '#fff0c8' };
const BEACH_PTS = { sandFeet: [0, 0, 0.3], sandHead: [0, 0.83, 0.3], runFeet: [0, 0, 0.4], runHead: [0, 0.83, 0.4], shore: [0, 0, -2.0], seaFeet: [0, -0.42, -3.2], seaHead: [0, 0.41, -3.2], stand: [1.7, 1.12, -0.9], floor: [0, 0, 0] };
angles.beach_w = (K) => { const R = beach(K); return { stage: BEACH_STAGE, add: [...R.B], cam: { pos: [0.35, 0.72, 2.3], look: [0.05, 0.62, -3.0], fov: 46 }, focus: 2.0, exposure: 0.78, points: BEACH_PTS, quads: {}, notes: 'beach w: wide from up the sand toward the sea; stand at sandFeet (feet in view: <= 1.5 s), the lifeguard stand right, an umbrella left' }; };
angles.beach_a = (K) => { const R = beach(K); return { stage: BEACH_STAGE, layers: ['surf'], add: [...R.B, grp(K.THREE, 'surf', R.SA)], cam: { pos: [3.4, 0.62, -1.6], look: [0, 0.5, -1.6], fov: 46 }, focus: 3.4, exposure: 0.78, points: BEACH_PTS, quads: {}, notes: 'beach a: side view along the run (sand left, sea right); runFeet start, run f 1 (= toward the sea); surf = wave crests past the shoreline hide the legs' }; };
angles.beach_c = (K) => { const R = beach(K); return { stage: BEACH_STAGE, layers: ['surf'], add: [...R.B, grp(K.THREE, 'surf', R.SC)], cam: { pos: [0.25, 0.72, -5.4], look: [0, 0.55, 0], fov: 46 }, focus: 2.2, exposure: 0.78, points: BEACH_PTS, quads: {}, notes: 'beach c: from the water looking back at the beach (sand, stand, umbrellas, palms); seaFeet (y -0.42) = chest deep behind the surf layer (the water surface)' }; };

// HOSPITAL CORRIDOR, side view (the gurney rush): a long wall (teal over navy, a handrail, two plum doors, room numbers), the SURGERY double doors at the right
// (round windows, a red SURGERY sign + a red light), ceiling light panels, a glossy blue floor. The camera looks at the wall: a rush runs left -> right (f 1).
function hospHall(K, o = {}) { const { THREE, box, cyl, mat, ground } = K, B = [];
  { const f = ground(14, 6, '#ffffff'); f.material = mat('#ffffff', { map: noiseTex(K, '#3A62D0', 0.06, [8, 3], 51), roughness: 0.3 }); B.push(f); }
  B.push(box(14, 2.6, 0.12, mat('#ffffff', { map: noiseTex(K, '#22A89A', 0.04, [4, 1], 52) }), 0, 1.3, -1.3), box(14, 0.7, 0.02, mat('#1E2E7A'), 0, 0.35, -1.23), box(14, 0.05, 0.06, mat('#F2E6CC'), 0, 0.72, -1.21), box(14, 0.12, 6, mat('#E6ECF4'), 0, 2.6, 1));
  B.push(box(14, 0.04, 0.05, mat('#F2B233'), 0, 0.62, -1.17)); for (let i = 0; i < 14; i++) B.push(box(0.03, 0.06, 0.05, mat('#C8A030'), -6.5 + i, 0.6, -1.2));
  for (const x of [-1.9, -0.55]) { B.push(box(0.55, 1.15, 0.04, mat('#7A3A8A'), x, 0.58, -1.22), box(0.6, 1.2, 0.03, mat('#F2E6CC'), x, 0.6, -1.235), box(0.05, 0.05, 0.04, mat('#E0E6EC', { metalness: 0.7 }), x + 0.2, 0.58, -1.19), box(0.18, 0.12, 0.01, mat('#F6F4EE'), x - 0.05, 0.95, -1.195)); }
  { const x = 0.8; for (const s of [-1, 1]) { B.push(box(0.36, 1.3, 0.05, mat('#D8E0EA'), x + s * 0.19, 0.65, -1.2)); const w = cyl(0.08, 0.08, 0.02, mat('#9AD8FF', { roughness: 0.1 }), x + s * 0.19, 0.95, -1.17, 20); w.rotation.x = Math.PI / 2; B.push(w); }
    B.push(box(0.8, 1.38, 0.02, mat('#3A3A4A'), x, 0.67, -1.235), K.plane(0.62, 0.17, new THREE.MeshBasicMaterial({ map: signTex(K, 'SURGERY', '#C81E2E', '#FFFFFF', 512, 140, 92) }), x, 1.5, -1.18), K.sphere(0.05, emis(K, '#FF3030', 2.4), x + 0.42, 1.5, -1.18), light(K, 'point', '#FF4040', 1.2, [x, 1.5, -0.9], { dist: 1.8 })); }
  for (let i = 0; i < 7; i++) B.push(box(0.5, 0.02, 0.3, emis(K, '#FFF8E8', 1.6), -3 + i * 1.0, 2.58, -0.4));
  B.push(box(0.24, 0.5, 0.2, mat('#F2C230'), -2.6, 0.25, -1.1), cyl(0.12, 0.12, 0.35, mat('#E8303A'), -0.75, 0.18, -1.12, 12), box(0.6, 0.4, 0.02, mat('#ffffff', { map: posterTex(K, '#1E7AD8', (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(w / 2 - 12, 30, 24, 90); g.fillRect(w / 2 - 45, 63, 90, 24); }) }), -0.75, 1.5, -1.23));
  const Ls = [light(K, 'point', '#FFF4E0', 4, [0, 2.3, 0.4], { dist: 7 }), light(K, 'spot', '#FFF0D8', 4, [0, 2.4, 1.5], { at: [0, 0.6, -1.2], angle: 0.9, pen: 0.6, dist: 6, shadow: true })];
  return { B: [...B, ...Ls] }; }
const HOSP_STAGE = { mood: 'interiorCool', fov: 46, fog: [6, 16], fogColor: '#2a5a7a', ambient: 1.7, ambientSky: '#e8f4ff', keyColor: '#fff4e0', keyIntensity: 1.6, keyPos: [1, 4, 3], shadowSize: 5, bloom: 0.45, bloomThreshold: 0.85, dof: 0.01, sat: 1.25, con: 1.06, shadowTint: '#1a3a7a', highTint: '#fff0d8' };
const HOSP_PTS = { pushHead: [-0.6, 0.83, -0.35], pushFeet: [-0.6, 0, -0.35], gurney: [-0.25, 0.48, -0.35], doors: [0.8, 0.67, -1.2], sign: [0.8, 1.5, -1.18], floor: [0, 0, -0.35] };
angles.hosp_h = (K) => { const R = hospHall(K); return { stage: HOSP_STAGE, add: [...R.B], cam: { pos: [0.0, 0.8, 2.9], look: [0.0, 0.62, -1.2], fov: 46 }, focus: 3.2, exposure: 0.95, points: HOSP_PTS, quads: {}, notes: 'hospital corridor side view: the gurney rush left -> right to the SURGERY doors (gurney + people drawn by the spec)' }; };

// ================= s223 (W1d 12-18): TOUR BOAT on the open ocean (boat_a/c/w, helm_a, sea_w, sea_c) + a RESCUE boat (rescue_a). RIG SCALE (final metres:
// a standing person = feet y 0, head 0.83). Deck y 0, sea surface y -0.42. The bow points to -z. Solid white bulwarks to y 0.42 (+ a chrome rail) hide a
// person at the rail below the waist from outside (spec: clipBelow at the bulwark top). Whales, spouts, splashes and the ship's wheel are 2D (the spec).
function seaWorld(K) { const { THREE, mat } = K, B = [];
  { const f = K.ground(400, 400, '#ffffff'); f.material = mat('#ffffff', { map: K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#0C86D0'; g.fillRect(0, 0, w, h); const q = rng(61);
      for (let i = 0; i < 90; i++) { g.strokeStyle = q() > 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(10,60,140,0.35)'; g.lineWidth = 2; const x = q() * w, y = q() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 4, x + 16 + q() * 10, y); g.stroke(); } }, [60, 60]), roughness: 0.35 });
    f.position.set(0, -0.42, -60); B.push(f); }
  B.push(K.sphere(3, emis(K, '#FFF6C8', 2.4), 22, 20, -70));
  for (const [x, y, z, s] of [[-16, 10, -52, 3], [-5, 13, -58, 2.4], [12, 9, -50, 2.8], [30, 11, 10, 3], [-30, 9, 20, 3]]) B.push(blob(K, 2.2 * s, 0.7 * s, 1 * s, '#FFFFFF', x, y, z), blob(K, 1.3 * s, 0.8 * s, 1 * s, '#FFFFFF', x + 1.5 * s, y + 0.4 * s, z));
  for (const [x, z, s, c] of [[-40, -90, 9, '#2E8A5A'], [-22, -95, 6, '#3AA060'], [35, -100, 11, '#2A7A50'], [60, -60, 7, '#3AA060']]) B.push(blob(K, 2.2 * s, 0.45 * s, 1.0 * s, c, x, -0.4, z));   // far green islands
  return B; }
function tourBoat(K, o = {}) { const { THREE, box, cyl, mat } = K, B = [], hullC = o.hull || '#F6F6F0', trimC = o.trim || '#1E3A8A', bootC = o.boot || '#E8302A', deckC = o.deck || '#B8834E';
  const out = [[1.0, -1.6], [1.0, 2.6], [0.55, 3.4], [0, 3.9], [-0.55, 3.4], [-1.0, 2.6], [-1.0, -1.6]];   // shape (x, -z)
  const shp = (s) => { const S = new THREE.Shape(); out.forEach(([x, y], i) => (i ? S.lineTo(x * s, y * s + (1 - s) * 1.1) : S.moveTo(x * s, y * s + (1 - s) * 1.1))); S.closePath(); return S; };
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(shp(1), { depth: 0.62, bevelEnabled: false }), mat(hullC, { roughness: 0.5 })); hull.rotation.x = -Math.PI / 2; hull.position.y = -0.62; hull.castShadow = hull.receiveShadow = true; B.push(hull);
  for (const [y, d, c] of [[-0.36, 0.06, bootC], [-0.12, 0.05, trimC]]) { const st = new THREE.Mesh(new THREE.ExtrudeGeometry(shp(1.004), { depth: d, bevelEnabled: false }), mat(c)); st.rotation.x = -Math.PI / 2; st.position.y = y; B.push(st); }
  const dk = new THREE.Mesh(new THREE.ShapeGeometry(shp(0.97)), mat('#ffffff', { map: woodTex(K, deckC, [3, 6]) })); dk.rotation.x = -Math.PI / 2; dk.position.y = 0.004; dk.receiveShadow = true; B.push(dk);
  // bulwarks (solid, to 0.42) + a chrome top rail, along the outline (stern open behind the cabin: a low transom)
  const wallM = mat(hullC, { roughness: 0.6 }), railM = mat('#DDE4EC', { metalness: 0.6, roughness: 0.3 });
  const seg = (x0, z0, x1, z1, h) => { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), w = box(L + 0.02, h, 0.04, wallM, (x0 + x1) / 2, h / 2, (z0 + z1) / 2); w.rotation.y = a;
    const r = cyl(0.018, 0.018, L + 0.02, railM, (x0 + x1) / 2, h + 0.03, (z0 + z1) / 2, 8); r.rotation.z = Math.PI / 2; r.rotation.y = a; return [w, r]; };
  const P = out.map(([x, y]) => [x * 0.98, -y * 0.98]);
  for (let i = 0; i + 1 < P.length; i++) B.push(...seg(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], 0.42));
  B.push(...seg(-0.98, 1.57, 0.98, 1.57, 0.26));
  for (let i = 0; i < 11; i++) { const z = -2.4 + i * 0.36; for (const s of [-1, 1]) B.push(cyl(0.012, 0.012, 0.1, railM, s * 0.98, 0.42, z, 6)); }
  // the cabin (wheelhouse): walls with window OPENINGS (the sea shows through), roof, a sign, a mast + flag, life rings
  const cw = mat(o.cabin || '#F4F2EA'), cx0 = -0.65, cx1 = 0.65, cz0 = 0.1, cz1 = 1.25, H = 1.05, wl = 0.5, wh = 0.88;
  const wallX = (x, z0, z1, wins) => { const L = z1 - z0; B.push(box(0.04, wl, L, cw, x, wl / 2, (z0 + z1) / 2), box(0.04, H - wh, L, cw, x, (wh + H) / 2, (z0 + z1) / 2)); let z = z0; for (const [a, b] of wins) { B.push(box(0.04, wh - wl, a - z, cw, x, (wl + wh) / 2, (z + a) / 2)); z = b; } B.push(box(0.04, wh - wl, z1 - z, cw, x, (wl + wh) / 2, (z + z1) / 2)); };
  const wallZ = (z, x0, x1, wins, door) => { const L = x1 - x0; if (!door) B.push(box(L, wl, 0.04, cw, (x0 + x1) / 2, wl / 2, z)); else { B.push(box(door[0] - x0, wl, 0.04, cw, (x0 + door[0]) / 2, wl / 2, z), box(x1 - door[1], wl, 0.04, cw, (door[1] + x1) / 2, wl / 2, z)); }
    B.push(box(L, H - wh, 0.04, cw, (x0 + x1) / 2, (wh + H) / 2, z)); let x = x0; for (const [a, b] of wins) { B.push(box(a - x, wh - wl, 0.04, cw, (x + a) / 2, (wl + wh) / 2, z)); x = b; } B.push(box(x1 - x, wh - wl, 0.04, cw, (x + x1) / 2, (wl + wh) / 2, z)); };
  wallX(cx0, cz0, cz1, [[0.25, 1.1]]); wallX(cx1, cz0, cz1, [[0.25, 1.1]]); wallZ(cz0, cx0, cx1, [[-0.55, -0.22], [-0.17, 0.17], [0.22, 0.55]]); wallZ(cz1, cx0, cx1, [[-0.6, -0.3], [0.3, 0.6]], [-0.22, 0.22]);
  const roofC = o.roof || trimC; B.push(box(1.46, 0.05, 1.36, mat(roofC), 0, H + 0.03, (cz0 + cz1) / 2), box(1.48, 0.06, 0.03, mat(bootC), 0, H + 0.01, cz0 - 0.03));
  for (const [x0, x1, z] of [[-0.55, -0.22, cz0], [-0.17, 0.17, cz0], [0.22, 0.55, cz0]]) B.push(box(x1 - x0 + 0.03, 0.025, 0.06, mat(trimC), (x0 + x1) / 2, wl, z));
  if (o.sign) B.push(K.plane(1.0, 0.16, mat('#ffffff', { map: signTex(K, o.sign, trimC, '#FFFFFF', 768, 122, 70) }), 0, H + 0.15, cz0 - 0.01), box(1.04, 0.2, 0.02, mat(trimC), 0, H + 0.15, cz0 + 0.0));
  B.push(cyl(0.015, 0.015, 0.6, railM, 0.3, H + 0.35, 0.9, 8), box(0.2, 0.12, 0.005, mat('#E8302A'), 0.4, H + 0.58, 0.9));
  const ring = (x, y, z, ry) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 10, 24), mat(o.ringC || '#FF6A1A')); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; B.push(m);
    for (let i = 0; i < 4; i++) { const b = box(0.03, 0.08, 0.075, mat('#FFFFFF'), x + Math.cos(i * Math.PI / 2) * 0.11 * Math.cos(ry), y + Math.sin(i * Math.PI / 2) * 0.11, z - Math.cos(i * Math.PI / 2) * 0.11 * Math.sin(ry)); b.rotation.y = ry; b.rotation.z = i * Math.PI / 2; B.push(b); } };
  ring(0.42, 0.27, cz0 - 0.04, 0); ring(-0.42, 0.27, cz0 - 0.04, 0);
  // inside: the helm console + a screen, the captain's seat (pole + round cushion), a chart on the back wall
  B.push(box(0.72, 0.42, 0.16, mat('#2A3A6A'), 0.15, 0.21, cz0 + 0.1), box(0.3, 0.14, 0.02, emis(K, '#2AE0E8', 1.0), 0.15, 0.47, cz0 + 0.12));
  B.push(cyl(0.02, 0.02, 0.22, railM, 0.15, 0.11, 0.62, 8), cyl(0.12, 0.12, 0.04, mat('#E8302A'), 0.15, 0.24, 0.62, 18), box(0.4, 0.3, 0.01, mat('#F2E6C8'), -0.45, 0.7, cz1 - 0.03));
  // the deck: a centre bench row with blue cushions, a cooler
  B.push(box(0.32, 0.2, 1.6, mat('#7A4A2A'), 0, 0.1, -1.4), box(0.34, 0.04, 1.62, mat(o.cushion || '#2A8AE0'), 0, 0.22, -1.4), box(0.25, 0.18, 0.18, mat('#F2C230'), -0.6, 0.09, 1.4));
  if (o.platform) { B.push(box(1.5, 0.04, 0.36, mat('#E8E4DA'), 0, -0.31, 1.8)); for (const x of [0.5, 0.62]) B.push(cyl(0.012, 0.012, 0.5, railM, x, -0.45, 2.0, 6)); }
  const G = new THREE.Group(); B.forEach((m) => G.add(m)); if (o.at) G.position.set(...o.at); if (o.ry) G.rotation.y = o.ry; return G; }
const BOAT_STAGE = { ...BEACH_STAGE, fog: [40, 260] };
const BOAT_PTS = { railFeet: [0.8, 0, -1.6], railHead: [0.8, 0.83, -1.6], rail2Feet: [0.78, 0, -0.75], rail2Head: [0.78, 0.83, -0.75], rail3Feet: [-0.78, 0, -1.3], rail3Head: [-0.78, 0.83, -1.3],
  midFeet: [0.25, 0, -2.2], midHead: [0.25, 0.83, -2.2], bulwark: [0.98, 0.42, -1.6], bulwark2: [0.98, 0.42, -0.75], bow: [0, 0.3, -3.3], seatHip: [0.15, 0.25, 0.62], seatHead: [0.15, 0.68, 0.62], hub: [0.15, 0.5, 0.36],
  winS: [0.66, 0.69, 0.68], swimFeet: [1.35, -0.88, -1.0], swimHead: [1.35, -0.05, -1.0], swimWater: [1.35, -0.42, -1.0], sea: [2.6, -0.42, -1.6], seaFar: [0, -0.42, -12], hullTop: [1.0, 0.42, -1.0], stern: [0, 0.5, 1.6], floor: [0, 0, -1] };
const RESC_PTS = { crewFeet: [0.3, -0.29, 1.86], crewHead: [0.3, 0.54, 1.86], swimFeet: [0.3, -0.83, 2.14], swimHead: [0.3, 0.0, 2.14], swimWater: [0.3, -0.42, 2.14], plat: [0.3, -0.29, 1.95], floor: [0, -0.42, 2] };
const BOAT_CAMS = {
  boat_a: { pos: [2.55, 1.0, -2.8], look: [0.55, 0.55, -1.0], fov: 46, focus: 2.2, notes: 'tour boat a: from OUTSIDE over the water (starboard), at the rail: railFeet (the bulwark hides him below the waist: clipBelow at bulwark), the deck + bench + far port rail + sea behind' },
  boat_c: { pos: [-0.35, 0.98, -3.5], look: [0.8, 0.5, -1.1], fov: 46, focus: 2.0, notes: 'tour boat c: from the BOW looking aft: railFeet at the starboard rail (screen left), the cabin + WHALE WATCH sign behind, sea both sides (waist-up by crop)' },
  boat_w: { pos: [1.7, 2.55, 3.4], look: [0.0, 0.0, -1.9], fov: 50, focus: 5.0, notes: 'tour boat w: HIGH WIDE from behind the stern (drone): the cabin roof, the front deck, the bow, the sea ahead (heads small: <= 2.5 s, the whale is the subject)' },
  helm_a: { pos: [-0.58, 0.84, 0.15], look: [0.28, 0.6, 0.74], fov: 72, focus: 0.8, notes: 'wheelhouse: the captain on the helm seat (seatHip, by hip, seated), the 2D wheel at hub, the starboard window (winS, screen left) shows the sea' },
  sea_w: { pos: [7.5, 5.5, -14], look: [0.2, -0.5, -0.8], fov: 40, focus: 16.0, notes: 'open ocean WIDE (drone from the starboard bow quarter): the whole boat small on the sea; the whale (2D) at the point sea' },
  sea_c: { pos: [3.0, -0.18, -0.25], look: [1.0, 0.05, -1.25], fov: 46, focus: 1.9, notes: 'in the water by the starboard hull (low camera): swimFeet (clipBelow at swimWater), the white hull + rail tower behind' } };
export const anglesBoat = {};
for (const [k, c] of Object.entries(BOAT_CAMS)) anglesBoat[k] = (K) => ({ stage: BOAT_STAGE, add: [...seaWorld(K), tourBoat(K, { sign: 'WHALE WATCH' }), light(K, 'dir', '#FFF0D0', 2.6, [6, 9, 4], { at: [0, 0.3, -1], shadow: true }), light(K, 'dir', '#9AD8FF', 1.0, [-5, 5, -8], { at: [0, 0.3, -1] }), light(K, 'point', '#FFF4E0', k === 'helm_a' ? 1.6 : 0, [0.1, 0.95, 0.7], { dist: 2 })],
  cam: { pos: c.pos, look: c.look, fov: c.fov }, focus: c.focus, exposure: 0.8, points: BOAT_PTS, quads: {}, notes: c.notes });
anglesBoat.rescue_a = (K) => ({ stage: BOAT_STAGE, add: [...seaWorld(K), tourBoat(K, { hull: '#E8562A', trim: '#FFFFFF', boot: '#1E2A5A', roof: '#1E2A5A', cabin: '#F4F2EA', ringC: '#FFFFFF', cushion: '#F2C230', deck: '#C89A5E', platform: 1 }),
  light(K, 'dir', '#FFF0D0', 2.6, [6, 9, 4], { at: [0, 0.3, 1], shadow: true }), light(K, 'dir', '#9AD8FF', 1.0, [-5, 5, -8], { at: [0, 0.3, 1] })],
  cam: { pos: [2.35, 0.02, 1.15], look: [0.3, -0.05, 2.05], fov: 46, focus: 2.2 }, focus: 2.3, exposure: 0.8, points: RESC_PTS, quads: {}, notes: 'rescue boat (orange hull, swim platform at the stern): the crewman on the platform (crewFeet, standOn, f -1 = facing the stern, screen left) hauls the swimmer (swimFeet, clipBelow at swimWater) out of the water' });
Object.assign(angles, anglesBoat);

export { car as _car, carBar as _carBar, carStage as _carStage, CAR_PTS as _CAR_PTS, CAR_Q as _CAR_Q, grp as _grp, shadeC as _shadeC };   // bp 12-23: for kit/plates/setsBP.js (the yellow taxi)
