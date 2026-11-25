// engine/three-kit.js — low-poly 3D for establishing shots, orbits and fly-throughs (Three.js).
// Same look as the 2D shots: flat colours, black stick figures with a light outline, warm key light,
// real shadows, additive light shafts, bloom. 1 world unit = 1 metre.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { E, S, mood, shade, rng, key, ease, clamp, lerp } from './core.js';
import { POSES } from './rig2d.js';
export { THREE };

let R = null;
export function getRenderer(canvas) {
  if (R) return R;
  R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  R.setPixelRatio(1); R.setSize(Math.round(E.W * E.PX), Math.round(E.H * E.PX), false);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace;
  return R;
}
const C = (c) => new THREE.Color(c);
export const mat = (c, o = {}) => { const { flat, ...rest } = o; return new THREE.MeshStandardMaterial({ color: C(c), roughness: 0.9, metalness: 0, flatShading: !!flat, ...rest }); };
export const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: C(c), ...o });
export function canvasTex(w, h, draw, repeat = null) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;   /* v10: 4 let floor tiles and wallpaper shimmer at an angle (the user's 'flashing walls') */ if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); } return t; }

// stage({ mood:'dusk', fov:35, bloom, fog:[near,far], sky:[top,bottom] | colour, shadowSize:14 })
export function stage(o = {}) {
  const M = mood(o.mood || 'dusk'), st = S();
  const scene = new THREE.Scene(); const sky = o.sky || M.sky;
  scene.background = Array.isArray(sky) ? canvasTex(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); sky.forEach((c, i) => gr.addColorStop(i / (sky.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) : C(sky);
  if (o.fog !== false) scene.fog = new THREE.Fog(C(o.fogColor || M.dark), ...(o.fog || [18, 70]));
  const camera = new THREE.PerspectiveCamera(o.fov || 35, E.W / E.H, 0.1, 500);
  const hemi = new THREE.HemisphereLight(C(o.ambientSky || M.ambient), C(M.dark), o.ambient ?? 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(C(o.keyColor || M.key), o.keyIntensity ?? 2.3); sun.position.set(...(o.keyPos || [-6, 10, -8])); sun.castShadow = true;
  const ss = o.shadowSize || 14; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -ss, right: ss, top: ss, bottom: -ss, near: 0.5, far: 80 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const w = Math.round(E.W * E.PX), h = Math.round(E.H * E.PX);
  const composer = new EffectComposer(R, new THREE.WebGLRenderTarget(w, h, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  let ao = null; if (o.ao) { ao = new GTAOPass(scene, camera, w, h); ao.blendIntensity = o.ao; ao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.5, thickness: 1.0, scale: 1.0 }); composer.addPass(ao); }
  let dof = null; if (o.dof) { dof = new BokehPass(scene, camera, { focus: 3, aperture: o.dof, maxblur: 0.008 }); composer.addPass(dof); }
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), o.bloom ?? (st.grade.bloom ?? 0.55) * 0.7, 0.5, o.bloomThreshold ?? 0.88); composer.addPass(bloom);
  // the grade: saturation, contrast and a split-tone (shadows take one colour, highlights another), set per scene
  const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, sat: { value: o.sat ?? 1.35 }, con: { value: o.con ?? 1.08 }, sh: { value: new THREE.Color(o.shadowTint || '#2a3a6a') }, hi: { value: new THREE.Color(o.highTint || '#ffd9a8') }, amt: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform float sat, con, amt; uniform vec3 sh, hi; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.2126, 0.7152, 0.0722)); x = mix(vec3(l), x, sat); x = (x - 0.18) * con + 0.18; float L = clamp(l / (l + 0.35), 0.0, 1.0); vec3 lw = vec3(0.2126, 0.7152, 0.0722); vec3 ts = min(sh / max(dot(sh, lw), 0.05), vec3(2.2)); vec3 th = min(hi / max(dot(hi, lw), 0.05), vec3(1.8)); x = mix(x, x * ts, amt * (1.0 - L) * 0.45); x = mix(x, x * th, amt * L * 0.25); gl_FragColor = vec4(max(x, 0.0), c.a); }' });
  composer.addPass(grade); composer.addPass(new OutputPass());
  const api = {
    scene, camera, composer, sun, hemi, M, bloom, ao, dof, grade,
    focusAt: (d, k = 1) => { if (dof) { dof.uniforms.focus.value = d; dof.uniforms.aperture.value = o.dof * k; } },
    add: (...objs) => { objs.forEach(ob => scene.add(ob)); return objs[0]; },
    render: () => composer.render(),
    dispose: () => { scene.traverse(x => { x.geometry?.dispose(); [].concat(x.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); }); composer.renderTarget1?.dispose(); composer.renderTarget2?.dispose(); for (const ps of composer.passes) ps.dispose?.(); },
  };
  return api;
}
// --- primitive builders (all return meshes, already shadow-enabled) ---
const prep = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
export const box = (w, h, d, material, x = 0, y = 0, z = 0) => { const m = prep(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof material === 'string' ? mat(material) : material)); m.position.set(x, y, z); return m; };
export const cyl = (rt, rb, h, material, x = 0, y = 0, z = 0, seg = 16) => { const m = prep(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof material === 'string' ? mat(material) : material)); m.position.set(x, y, z); return m; };
export const cone = (r, h, material, x = 0, y = 0, z = 0, seg = 8) => { const m = prep(new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), typeof material === 'string' ? mat(material, { flat: true }) : material)); m.position.set(x, y, z); return m; };
export const sphere = (r, material, x = 0, y = 0, z = 0) => { const m = prep(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), typeof material === 'string' ? mat(material) : material)); m.position.set(x, y, z); return m; };
export const plane = (w, h, material, x = 0, y = 0, z = 0) => { const m = prep(new THREE.Mesh(new THREE.PlaneGeometry(w, h), typeof material === 'string' ? mat(material) : material), false, true); m.position.set(x, y, z); return m; };
export function ground(w, d, color, tex = null) { const m = plane(w, d, mat('#ffffff', { color: C(color), map: tex })); m.rotation.x = -Math.PI / 2; return m; }
export const planks = (base = '#6a4332', n = 16, rep = [4, 4]) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 5; for (let x = 0; x <= w; x += w / n) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, rep);
export const tiles = (base = '#3a3a48', n = 8, rep = [4, 4]) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 6; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo((i * w) / n, 0); g.lineTo((i * w) / n, h); g.stroke(); g.beginPath(); g.moveTo(0, (i * h) / n); g.lineTo(w, (i * h) / n); g.stroke(); } }, rep);
// glowing window pane with mullions (emissive, blooms)
export function windowPane(w, h, o = {}) { const { glowColor = '#ffe7b0', frame = '#2b1a12', cols = 4, rows = 5, power = 0.55, lit = true, interior = false } = o; const t = canvasTex(256, Math.round(256 * h / w), (g, W, H) => { if (lit) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, glowColor); gr.addColorStop(1, shade(glowColor, -0.45)); g.fillStyle = gr; } else g.fillStyle = '#1a1c2a'; g.fillRect(0, 0, W, H); if (interior) { g.fillStyle = 'rgba(30,18,14,.75)'; g.fillRect(0, H * 0.6, W, 8); for (let k = 0; k < 7; k++) g.fillRect(14 + k * 34, H * 0.6 - 30 - (k % 3) * 8, 14, 30 + (k % 3) * 8); g.beginPath(); g.arc(W * 0.7, H * 0.9, W * 0.12, 0, 7); g.fill(); } g.fillStyle = frame; for (let i = 0; i <= cols; i++) g.fillRect((i * W) / cols - 5, 0, 10, H); for (let j = 0; j <= rows; j++) g.fillRect(0, (j * H) / rows - 5, W, 10); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(power, power * 0.95, power * 0.85) })); return m; }
// soft additive light shaft from (x,y,z) pointing along dir
let _shaftTex = null;
export function shaft(w, len, color = '#ffcf8a', opacity = 0.05) { _shaftTex ||= canvasTex(64, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); const gx = g.createLinearGradient(0, 0, W, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.2, 'rgba(0,0,0,0)'); gx.addColorStop(0.8, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, W, H); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshBasicMaterial({ color: C(color), map: _shaftTex, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.castShadow = false; return m; }
// building with emissive window grid
export function building(w, h, d, o = {}) { const { color = '#2a2238', win = '#ffcf8a', lit = 0.55, seed = 3 } = o; const r = rng(seed); const cols = Math.max(2, Math.round(w / 1.6)), rows = Math.max(2, Math.round(h / 2.2)); const t = canvasTex(cols * 32, rows * 40, (g, W, H) => { g.fillStyle = color; g.fillRect(0, 0, W, H); for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { g.fillStyle = r() < lit ? win : shade(color, -0.35); g.fillRect(i * 32 + 8, j * 40 + 10, 16, 22); } }); const front = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: C('#ffffff'), emissiveIntensity: 0.55, roughness: 1 }); const side = mat(color); const m = prep(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, front, side])); m.position.y = h / 2; return m; }
export function tree3D(x, z, s = 1, color = '#1c1626') { const g = new THREE.Group(); g.add(cyl(0.12 * s, 0.16 * s, 2.2 * s, color, 0, 1.1 * s, 0, 8)); for (const [dx, dy, dz, r] of [[0, 3, 0, 1.1], [-0.6, 2.5, 0.3, 0.8], [0.6, 2.6, -0.2, 0.85]]) g.add(sphere(r * s, mat(color, { flat: true }), dx * s, dy * s, dz * s)); g.position.set(x, 0, z); return g; }
export function pine3D(x, z, s = 1, color = '#1c1626') { const m = cone(0.7 * s, 4 * s, color, x, 2 * s, z, 7); return m; }
// instanced crowd on tiered stands: rows along x, stepping back in z and up in y
export function crowd3D(o = {}) { const { rows = 12, perRow = 80, width = 60, step = 0.8, rise = 0.5, colors = ['#3a3358', '#4a4068', '#2e2a48', '#5a4a70'], seed = 4, z0 = 0, y0 = 0 } = o; const r = rng(seed); const geo = new THREE.CapsuleGeometry(0.16, 0.45, 3, 6); const mesh = new THREE.InstancedMesh(geo, mat('#ffffff'), rows * perRow); const m4 = new THREE.Matrix4(), col = new THREE.Color(); let i = 0; for (let j = 0; j < rows; j++) for (let k = 0; k < perRow; k++) { m4.makeTranslation(-width / 2 + (k + r() * 0.5) * (width / perRow), y0 + j * rise + 0.5, z0 - j * step); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.set(colors[Math.floor(r() * colors.length)])); i++; } mesh.castShadow = false; mesh.receiveShadow = true; const steps = new THREE.Group(); for (let j = 0; j < rows; j++) steps.add(box(width, 0.3, step, mat(shade(colors[0], -0.4)), 0, y0 + j * rise, z0 - j * step)); const g = new THREE.Group(); g.add(mesh, steps); return g; }

// ---------- hands v2 (2026-10-27, the creator: "our hands, fingers and arms aren't good"; research/body-design) ----------
// A glove that contrasts with the sleeve, a cuff band at the wrist, chunky fingers that read at phone size, each finger a
// 2-joint chain the borrowed clips curl (pose.fing = {F|B: [thumb, index, middle, ring, pinky] total curl, radians}) and a
// palm/thumb direction from the clip's hand bones (pose.hb). Variants: 'glove3' (thumb + index + the other three as one)
// and 'five'. Hand space: fingers along -y, thumb on +x, palm faces +z.
const RELAX = [0.35, 0.35, 0.5, 0.6, 0.7], RELAX5 = [0.3, 0.16, 0.24, 0.32, 0.38], GRIPC = [0.95, 1.55, 1.65, 1.7, 1.7];
const FING5 = [[0.026, 0.0135, 0.036, 0.03, 0.12], [0.009, 0.0135, 0.04, 0.032, 0.04], [-0.008, 0.0135, 0.037, 0.03, -0.04], [-0.024, 0.0125, 0.03, 0.025, -0.12]];   // x, radius, proximal, distal, splay ('glove3' uses the index)
const FIVE = [[0.033, 0.0098, 0.038, 0.031, 0.15], [0.011, 0.0098, 0.042, 0.034, 0.05], [-0.011, 0.0096, 0.04, 0.032, -0.05], [-0.032, 0.0092, 0.036, 0.03, -0.16]];   /* the creator picked 'five' but 'the fingers read as a blob': thinner with gaps, a spread, the pinky almost as long as the ring finger */
const GLOVE_EDGE = new THREE.MeshBasicMaterial({ color: '#6f7787', side: THREE.BackSide });   /* (v22: a lighter edge looked like a ghost hand in the dark) */   // a thin light edge round the glove: it reads on a dark door or a dark coat
const edged = (m, k = 1.14) => { const e = new THREE.Mesh(m.geometry, GLOVE_EDGE); e.scale.setScalar(k); m.add(e); return m; };
function makeHand(g, i, skin, variant, foreR, clothes, outfit) {
  const h = new THREE.Group(); g.add(h);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), skin); palm.scale.set(0.05, 0.052, 0.027); palm.position.set(0.002, -0.048, 0); palm.castShadow = true; h.add(edged(palm, 1.08));
  const heel = new THREE.Mesh(new THREE.CylinderGeometry(foreR * 0.95, foreR * 0.9, 0.04, 28), skin); heel.position.y = -0.012; h.add(heel);
  const lum = (() => { const c = new THREE.Color(clothes ? (outfit.color || '#d64a33') : '#222'); return 0.3 * c.r + 0.59 * c.g + 0.11 * c.b; })();
  const CR = foreR + 0.006, cuff = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, 0.028, 32), mat(lum > 0.55 ? '#2b2c34' : '#ece6d8', { roughness: 0.5 })); cuff.position.y = 0.006; cuff.castShadow = true; h.add(cuff);   // the cuff band: the wrist reads
  const chain = (x, y, z, r, l1, l2, sx = 1) => { const p1 = new THREE.Group(); p1.position.set(x, y, z); h.add(p1); const geo = { l1, l2, r };
    const m1 = new THREE.Mesh(new THREE.CapsuleGeometry(r, l1, 4, 10), skin); m1.position.y = -l1 / 2; m1.scale.x = sx; m1.castShadow = true; p1.add(edged(m1, 1.14));
    const p2 = new THREE.Group(); p2.position.y = -l1; p1.add(p2); const m2 = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.94, l2, 4, 10), skin); m2.position.y = -l2 / 2; m2.scale.x = sx; m2.castShadow = true; p2.add(edged(m2, 1.14)); return { p1, p2, ...geo }; };
  const KY = -0.088, fingers = [];
  if (variant === 'five') FIVE.forEach(([x, r, l1, l2, sp], f) => fingers.push({ ids: [f + 1], sp, ...chain(x, KY + Math.abs(x) * 0.2, 0.002, r, l1, l2) }));
  else { const [x, r, l1, l2, sp] = FING5[0]; fingers.push({ ids: [1], sp, ...chain(x + 0.002, KY, 0.002, r + 0.001, l1, l2) });
    fingers.push({ ids: [2, 3, 4], sp: -0.03, ...chain(-0.013, KY + 0.004, 0.002, 0.0155, 0.037, 0.03, 1.75) }); }
  const th = chain(0.034, -0.026, 0.01, 0.0155, 0.03, 0.026); th.p1.rotation.z = 0.8;   // the thumb splits off forward
  const cut = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.015, 0.076), mat('#b3141e', { roughness: 0.35 })); cut.position.set(0, -0.045, 0); cut.rotation.z = 0.45; cut.visible = false; h.add(cut);
  h.userData = { fingers, thumb: th, cut, cuffR: CR, nv: true, variant }; return h;
}
const _hx = new THREE.Vector3(), _hy = new THREE.Vector3(), _hz = new THREE.Vector3(), _gv = new THREE.Vector3(), _gm = new THREE.Matrix4(), _gs = new THREE.Vector3();
/* GRIP SOLVER (2026-10-27, the creator: 'when two solid things touch you get an awkward configuration'): each finger (and the thumb) closes
   step by step until it touches the object's surface (its box, in the object's own frame); a finger already inside opens until it is on
   the surface; one that never reaches keeps its pose. The hand's world matrix must be current. Returns how many digits touch. */
function graspHand(h, mesh, maxC = 2.7) {
  if (!h?.userData?.nv || !mesh?.geometry) return 0;
  mesh.updateWorldMatrix(true, false); if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const bb = mesh.geometry.boundingBox, inv = _gm.copy(mesh.matrixWorld).invert(); mesh.getWorldScale(_gs);
  const inside = (p, r) => { const q = _gv.copy(p).applyMatrix4(inv), rx = r / _gs.x, ry = r / _gs.y, rz = r / _gs.z; return q.x > bb.min.x - rx && q.x < bb.max.x + rx && q.y > bb.min.y - ry && q.y < bb.max.y + ry && q.z > bb.min.z - rz && q.z < bb.max.z + rz; };
  let touching = 0;
  for (const F of [...h.userData.fingers, { ...h.userData.thumb, thumb: true }]) {
    const k1 = F.thumb ? 0.55 : 0.5, set = (c) => { F.p1.rotation.x = -c * k1; F.p2.rotation.x = -c * (1 - k1); };
    const hit = () => { F.p1.updateMatrixWorld(true); return [[F.p1, F.l1 * 0.35], [F.p1, F.l1 * 0.7], [F.p2, 0], [F.p2, F.l2 * 0.33], [F.p2, F.l2 * 0.66], [F.p2, F.l2 + F.r * 0.5]].some(([b, d]) => inside(new THREE.Vector3(0, -d, 0).applyMatrix4(b.matrixWorld), F.r)); };   /* build-6: six points along the finger (three missed a thin phone's corner: fingers 1.2 cm inside, audit L) */
    const c0 = -F.p1.rotation.x / k1; let c = c0;
    if (hit()) { while (c > -0.2 && hit()) { c -= 0.08; set(c); } touching++; }
    else { let ok = false; while (c < maxC) { c += 0.08; set(c); if (hit()) { ok = true; break; } } if (ok) { c -= 0.04; set(c); while (c > c0 && hit()) { c -= 0.03; set(c); } touching++; } else set(c0); }   /* build-6: back off until the finger rests ON the surface */
    if (!F.thumb && F.p2.rotation.x > -2.0) {   /* then the fingertip wraps over the far edge until it touches (not just resting on the back) */
      const r0 = F.p2.rotation.x, tip = () => { F.p1.updateMatrixWorld(true); return inside(new THREE.Vector3(0, -F.l2 - F.r * 0.5, 0).applyMatrix4(F.p2.matrixWorld), F.r); };
      if (!tip()) { let r = r0, ok2 = false; while (r > -2.0) { r -= 0.1; F.p2.rotation.x = r; if (tip()) { ok2 = true; break; } } r = ok2 ? r + 0.05 : r0; F.p2.rotation.x = r; while (ok2 && r < r0 && hit()) { r += 0.04; F.p2.rotation.x = r; } } } }   /* build-6: and the wrapped tip never sinks into the edge */
  h.userData.touching = touching; return touching;
}
function poseHand(h, i, p, P, El, sp, gr) {
  const k = i ? 'B' : 'F', b = p.hb?.[k];
  if (b) {   // the clip's own wrist: fingers along -y, thumb side +x, palm +z (the two hands are mirror images)
    _hy.set(-b[0], -b[1], -b[2]).normalize(); _hx.set(b[3], b[4], b[5]); _hx.addScaledVector(_hy, -_hy.dot(_hx)).normalize(); _hz.crossVectors(_hy, _hx).multiplyScalar(i ? -1 : 1).normalize();
    h.matrixAutoUpdate = false; h.matrix.makeBasis(_hx, _hy, _hz).setPosition(P); h.matrixWorldNeedsUpdate = true;
  } else {   // our own poses: palm toward the body's middle, the hand along the forearm
    h.matrixAutoUpdate = true; h.position.copy(P);
    const pm = p.palm?.[k], y = El.clone().sub(P).normalize(), zr = pm === 'flat' ? new THREE.Vector3(0, -1, 0) : pm === 'face' ? new THREE.Vector3(p.head[0] / 140, -p.head[1] / 140, 0).sub(P).normalize() : new THREE.Vector3(0, 0, i ? 1 : -1);
    let z = zr.clone().sub(y.clone().multiplyScalar(y.dot(zr))); if (z.lengthSq() < 1e-4) z = new THREE.Vector3(1, 0, 0).sub(y.clone().multiplyScalar(y.x)); z.normalize();
    const x = new THREE.Vector3().crossVectors(y, z).normalize(); h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  }
  const fc = p.fing?.[k], RX = h.userData.variant === 'five' ? RELAX5 : RELAX, curl = (id) => { const c = fc ? fc[id] : RX[id]; return c + Math.max(0, GRIPC[id] - c) * gr; };
  for (const F of h.userData.fingers) { const c = F.ids.reduce((s, id) => s + curl(id), 0) / F.ids.length; F.p1.rotation.set(-c * 0.5, 0, F.sp * (1 + 2 * sp) * (1 - gr)); F.p2.rotation.x = -c * 0.5; }
  const tc = curl(0), T = h.userData.thumb; T.p1.rotation.x = -tc * 0.55; T.p2.rotation.x = -tc * 0.45; T.p1.rotation.z = 0.8;   // (tab 25: reset each frame; world3d slabFingers may swing the thumb sideways)
}

// ---------- 3D stick figure (shares POSES with the 2D rig) ----------
const U = 1 / 140; // 2D rig units -> metres (figure ≈ 1.7 m)
export function figure3D(outfit = {}, o = {}) {
  const st = S(), ink = mat(st.ink, { roughness: 0.75 }), rimC = o.rim || '#ffd39b', out = new THREE.MeshBasicMaterial({ color: C(rimC), side: THREE.BackSide, visible: !!o.outline });   // no outline by default (2026-10-21)
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g); g.scale.setScalar((o.s || 1) * (outfit.kid ? 0.72 : 1) * (outfit.tall ?? 1));
  const bw = outfit.build ?? 1;
  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 12), sphGeo = new THREE.SphereGeometry(1, 16, 12);
  const clothes = outfit.top && outfit.top !== 'none' ? mat(outfit.top === 'labcoat' ? '#ebe7f0' : outfit.color || '#d64a33', { roughness: 0.38, metalness: 0.04 }) : null;
  const limbs = [];
  const mk = (a, b, r, m = ink, geo = cylGeo, js = 1, jg = sphGeo) => { const core = new THREE.Mesh(geo, m), ol = new THREE.Mesh(geo, out); core.castShadow = true; g.add(ol, core); const j = new THREE.Mesh(jg, m), jo = new THREE.Mesh(jg, out); j.castShadow = true; g.add(jo, j); limbs.push({ a, b, r, core, ol, j, jo, js }); };
  const long = ['hoodie', 'tracksuit', 'labcoat', 'trench', 'suit'].includes(outfit.top);
  mk('sh', 'head', 0.06, ink);                                   // the neck (its end sits hidden inside the head)
  // torso: a lathe jacket shape (hem -> waist -> chest -> rounded shoulders), wider than deep
  const prof = [[0, 0], [0.9, 0], [1.0, 0.05], [0.95, 0.3], [0.97, 0.62], [1.0, 0.82], [0.88, 0.95], [0.55, 1.02], [0, 1.04]].map(([r, y]) => new THREE.Vector2(r, y));
  const torsoGeo = new THREE.LatheGeometry(prof, 28), TR = 0.17 * bw;
  let torsoM = clothes || ink;
  if (clothes && outfit.stripes) {   /* p09 tab (boss 7 11-07, ADDITIVE: only outfits with stripes): a football shirt with vertical stripes (outfit.color / outfit.color2, `stripes` = how many pairs round the body); outfit.number = a back number decal (no logos) */
    const n = Math.max(2, outfit.stripes | 0), c1 = outfit.color || '#8ac4ec', c2 = outfit.color2 || '#f4f6fa';
    const st = canvasTex(256, 8, (c, w, h) => { for (let i = 0; i < n * 2; i++) { c.fillStyle = i % 2 ? c2 : c1; c.fillRect(i * w / (n * 2), 0, w / (n * 2) + 1, h); } });
    torsoM = new THREE.MeshStandardMaterial({ map: st, roughness: 0.38, metalness: 0.04 });
  }

  const torso = new THREE.Mesh(torsoGeo, torsoM), torsoO = new THREE.Mesh(torsoGeo, out); torso.castShadow = true; g.add(torsoO, torso);
  if (clothes && outfit.number) {   /* the back number (child of the torso: follows its scale; the plane faces -x = the back, the figure faces +x) */
    const nt = canvasTex(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = outfit.numberColor || '#16161a'; c.font = '900 108px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(outfit.number), w / 2, h / 2 + 6); });
    const dm = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4), new THREE.MeshBasicMaterial({ map: nt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    dm.position.set(-1.0, 0.62, 0); dm.rotation.y = -Math.PI / 2; torso.add(dm);
  }
  const hem = clothes ? new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 28), mat(shade(outfit.color || '#d64a33', -0.12), { roughness: 0.4 })) : null; if (hem) { hem.rotation.x = Math.PI / 2; torso.add(hem); hem.position.y = 0.03; }
  const chest = new THREE.Group(); g.add(chest); root.chest = chest;      // things worn on the chest (a badge) follow the torso
  const lg = outfit.legs ? mat(outfit.legs) : ink;
  mk('hip', 'kF', 0.05 * Math.sqrt(bw), lg); mk('kF', 'fF', 0.045 * Math.sqrt(bw), lg); mk('hip', 'kB', 0.05 * Math.sqrt(bw), lg); mk('kB', 'fB', 0.045 * Math.sqrt(bw), lg);
  const sl = clothes && outfit.top !== 'dress', AS = o.v25 ? 0.8 : 1;   // v25 (ep 1, the creator: stiff, thick arms): slimmer arms
  const SHAPED = o.arms === 'shaped', lathe = (pr) => new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, y)), 32).translate(0, -0.5, 0), sphA = SHAPED ? new THREE.SphereGeometry(1, 32, 24) : sphGeo;   /* smooth joints: 14 sides showed saw-tooth rings at the elbow in close-ups */   /* 2026-10-27 (the creator: tube arms): a shaped upper arm and a forearm that tapers to the wrist */
  const upG = SHAPED ? lathe([[0, -0.02], [0.98, 0], [1.03, 0.3], [0.93, 0.65], [0.84, 0.95], [0, 1.0]]) : cylGeo, foG = SHAPED ? lathe([[0, 0], [0.86, 0.02], [0.93, 0.2], [0.8, 0.6], [0.66, 0.9], [0.6, 0.95], [0, 0.96]]) : cylGeo;
  for (const S of ['F', 'B']) { mk('sh', 'e' + S, (sl ? 0.068 : 0.05) * AS, sl ? clothes : ink, upG, SHAPED ? 0.86 : 1, sphA); mk('e' + S, 'h' + S, (sl ? 0.062 : 0.046) * AS, sl ? clothes : ink, foG, SHAPED ? 0.66 : 1, sphA); }
  // hands with fingers (a palm, four fingers, a thumb) and shoes, like the competitors' characters
  const fgGeo = new THREE.CapsuleGeometry(0.016, 0.045, 3, 8), skin = mat(outfit.gloves || st.ink, { roughness: 0.55 });
  const NEWH = o.hands === 'glove3' || o.hands === 'five', foreR = (sl ? 0.062 : 0.046) * AS * 0.66;
  const hands = NEWH ? ['hF', 'hB'].map((k, i) => makeHand(g, i, skin, o.hands, foreR, clothes, outfit)) : ['hF', 'hB'].map((k, i) => { const h = new THREE.Group(); g.add(h); const palm = new THREE.Mesh(sphGeo, skin); palm.scale.set(0.06, 0.068, 0.036); palm.position.y = -0.04; palm.castShadow = true; h.add(palm);
    const wrist = new THREE.Mesh(cylGeo, skin); wrist.scale.set(0.043, 0.05, 0.036); wrist.position.y = -0.005; h.add(wrist);   // v8: the wrist joins the cuff to the hand
    const CR = o.v25 ? 0.056 : 0.066, cuff = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, 0.03, 16), clothes && outfit.top !== 'dress' ? mat(shade(outfit.color || '#d64a33', -0.1), { roughness: 0.45 }) : skin); cuff.position.y = 0.005; h.add(cuff);
    const fg = []; for (let f = 0; f < 4; f++) { const fi = new THREE.Mesh(fgGeo, skin); fi.position.set(0.03 - f * 0.02, -0.098, 0.008); fi.rotation.z = (f - 1.5) * 0.06; h.add(fi); fg.push(fi); }
    const th = new THREE.Mesh(fgGeo, skin); th.position.set(0.045, -0.04, (i ? -1 : 1) * 0.02); th.rotation.z = 0.8; h.add(th);
    const cut = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.015, 0.076), mat('#b3141e', { roughness: 0.35 })); cut.position.set(0, -0.045, 0); cut.rotation.z = 0.45; cut.visible = false; h.add(cut);   // v9c: the rail cuts his palm
    h.userData = { fg, th, cut }; return h; });
  root.hands = hands; root.cuffR = NEWH ? hands[0].userData.cuffR : o.v25 ? 0.056 : 0.066;   // v8: so a wristband can be fixed to the wrist (it moves with the arm, never slides off)
  const shoeM = mat(outfit.shoes || (o.v25 ? '#d8d3c8' : '#2a2b33'), { roughness: 0.55 }), soleM = mat(o.v25 ? '#3a3c44' : '#8e9098', { roughness: 0.9 }), SZ = o.v25 ? 1.35 : 1;   // v25 (ep 1, the creator: 'feet like sticks'): bigger, light shoes   // v9b: soles no longer glow in the dark
  const shoes = ['fF', 'fB'].map(() => { const sh = new THREE.Group(); g.add(sh); const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.045 * SZ, 0.09 * SZ, 4, 10), shoeM); up.rotation.z = Math.PI / 2; up.position.set(0.035 * SZ, (o.v25 ? 0.03 : 0.04) * SZ, 0); up.scale.set(o.v25 ? 0.62 : 0.8, 1, o.v25 ? 0.95 : 1); up.castShadow = true;   // v25: no platform
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.19 * SZ, (o.v25 ? 0.011 : 0.022) * SZ, 0.085 * SZ), soleM); sole.position.set(0.035 * SZ, (o.v25 ? 0.005 : 0.008) * SZ, 0); sole.visible = !o.v25; sh.add(up, sole); return sh; });   // v25: no box under the shoe
  root.shoes = shoes;   // v25: hidden in bed
  const head = new THREE.Group(); const hs = new THREE.Mesh(sphGeo, mat(st.ink, { roughness: 0.42 })); hs.scale.setScalar(26 * U); hs.castShadow = true; const ho = new THREE.Mesh(sphGeo, out); ho.scale.setScalar(26 * U * 1.05); head.add(ho, hs);
  const eyeM = basic(st.feature); if (!o.noEyes) for (const z of [-0.06, 0.06]) { const e = new THREE.Mesh(sphGeo, eyeM); e.scale.setScalar(0.022); e.position.set(0.17, 0.02, z); head.add(e); }
  const hc = outfit.headColor || '#f2c21a', hm = mat(hc, { roughness: 0.5 });
  if (['cap', 'capBack', 'visor'].includes(outfit.head)) { const dome = new THREE.Mesh(new THREE.SphereGeometry(0.195, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.position.y = 0.03; const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.015, 20, 1, false, -0.9, 1.8), hm); brim.position.set(outfit.head === 'capBack' ? -0.1 : 0.1, 0.04, 0); if (outfit.head === 'capBack') brim.rotation.y = Math.PI; head.add(dome, brim); }
  if (outfit.head === 'beanie') { const dome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.scale.y = 1.15; const pom = new THREE.Mesh(sphGeo, mat(shade(hc, 0.3))); pom.scale.setScalar(0.06); pom.position.y = 0.25; head.add(dome, pom); }
  if (outfit.head === 'fedora') { const fm = mat(hc); const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.02, 24), fm); brim.position.y = 0.1; const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.17, 20), fm); crown.position.y = 0.19; head.add(brim, crown); }
  if (outfit.head === 'headband') { const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 8, 24), hm); band.rotation.x = Math.PI / 2; band.position.y = 0.08; head.add(band); }
  if (outfit.head === 'hood') { const hood = new THREE.Mesh(sphGeo, mat(outfit.headColor || outfit.color || '#d64a33')); hood.scale.setScalar(0.23); hood.position.set(-0.04, 0.01, 0); head.add(hood); }
  if (outfit.head === 'bob' || outfit.head === 'long') {                 // hair with a colour (Elena long, Pell bob)
    const hm2 = mat(outfit.headColor || '#4a2a1a', { roughness: 0.6 });
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), hm2); cap.rotation.z = 0.95; cap.position.set(-0.01, 0, 0); cap.castShadow = true; head.add(cap);
    if (outfit.head === 'long') { const back = new THREE.Mesh(sphGeo, hm2); back.scale.set(0.1, outfit.head === 'long' ? 0.3 : 0.13, 0.17); back.position.set(-0.12, outfit.head === 'long' ? -0.12 : -0.03, 0); back.castShadow = true; head.add(back); }
  }
  // look C2 (2026-11-02, the creator: 'the yellow thing doesn't read as a beanie', 'hair covers the eyes'; NEVER-AGAIN 29): real head items whose
  // lower edge stays ABOVE the brows (y 0.1 at the face; the painted eyes sit at y ~0.05), opt-in names, the old ones untouched
  if (outfit.head === 'beanieC') {   // a knit dome that hugs the head, tipped back, a fold-up cuff, ribs, a pom
    const rib = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#c4c4c4'; for (let x = 0; x < w; x += 8) c.fillRect(x, 0, 3, h); });
    const km = mat(hc, { roughness: 0.9 }); km.map = rib;
    const cap = new THREE.Group(); cap.rotation.z = 0.36; head.add(cap); head.userData.hatGrp = cap;   /* tab 28: hatOff */
    const e = 0.3, dome = new THREE.Mesh(new THREE.SphereGeometry(0.203, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2 - e), km); dome.scale.y = 1.12; dome.castShadow = true;
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.203 * Math.cos(e) + 0.006, 0.03, 10, 40), km.clone()); cuff.material.map = rib.clone(); cuff.material.map.needsUpdate = true; cuff.material.map.repeat.set(6, 1); cuff.material.map.wrapS = THREE.RepeatWrapping; cuff.material.color.set(shade(hc, -0.1));
    cuff.rotation.x = Math.PI / 2; cuff.scale.z = 1.6; cuff.position.y = 0.203 * Math.sin(e) * 1.12 + 0.012; cuff.castShadow = true;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 10), mat(shade(hc, 0.15), { roughness: 1, flatShading: true })); pom.position.y = 0.203 * 1.12 + 0.035; cap.add(dome, cuff, pom); }
  if (outfit.head === 'helmetC') {   // (p06 build-3, 2026-11-03) a bike helmet: a hard glossy shell (longer front-back), dark vent slots, a short visor, a chin strap; edge above the brows
    const sh = new THREE.Group(); sh.rotation.z = 0.3; head.add(sh); const hm2 = mat(hc, { roughness: 0.25, metalness: 0.1 });
    const e = 0.28, dome = new THREE.Mesh(new THREE.SphereGeometry(0.228, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2 - e), hm2); dome.scale.set(1.12, 1.05, 1.0); dome.castShadow = true; sh.add(dome);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.228 * Math.cos(e), 0.012, 8, 40), mat(shade(hc, -0.25), { roughness: 0.5 })); rim.rotation.x = Math.PI / 2; rim.scale.x = 1.12; rim.position.y = 0.228 * Math.sin(e) * 1.05; sh.add(rim);
    for (let i = -2; i <= 2; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.022), mat('#16181c', { roughness: 0.8 })); v.position.set(0.0, 0.228 * 1.05 - 0.004 - Math.abs(i) * 0.012, i * 0.06); v.rotation.x = i * 0.25; sh.add(v); }   // the vent slots
    const vis = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.012, 24, 1, false, Math.PI / 2 - 0.7, 1.4), mat(shade(hc, -0.15), { roughness: 0.4 })); vis.position.set(0.03, 0.228 * Math.sin(e) * 1.05 + 0.01, 0); vis.rotation.z = -0.25; sh.add(vis);
    const strapM = mat('#22252a', { roughness: 0.7 }); for (const s of [-1, 1]) { const st2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.16, 0.01), strapM); st2.position.set(0.0, -0.02, s * 0.205); st2.rotation.z = -0.3; head.add(st2); } }
  if (outfit.head === 'capC' || outfit.head === 'capBackC') {   // a baseball cap: crown, a curved bill, a button; worn backwards = the bill at the back and an open strap at the front
    const back = outfit.head === 'capBackC', grp = new THREE.Group(), cap = new THREE.Group(); grp.rotation.y = back ? Math.PI : 0; cap.rotation.z = back ? -0.3 : 0.3; grp.add(cap); head.add(grp); head.userData.hatGrp = grp;   /* tab 28: world3d key hatOff (the hat falls off) */
    const e = 0.32, crown = new THREE.Mesh(new THREE.SphereGeometry(0.202, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2 - e), hm); crown.scale.y = 0.98; crown.castShadow = true;
    const bill = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.016, 24, 1, false, Math.PI / 2 - 1.0, 2.0), mat(shade(hc, -0.08), { roughness: 0.5 })); bill.position.set(0.075, 0.2 * Math.sin(e), 0); bill.rotation.z = back ? 0.22 : -0.42; bill.castShadow = true;
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), hm); btn.position.y = 0.2; cap.add(crown, bill, btn);
    if (back) { const strap = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.014, 0.075), mat(shade(hc, -0.22), { roughness: 0.6 })); strap.position.set(-0.192, 0.062, 0); cap.add(strap); } }   /* p03-C2b (the creator's #6, 4:46 'a black circle on his forehead'): the open strap gap read as a black hole -> a thin strap across, darker cap colour */
  if (outfit.head === 'bobC') {   // a bob: a crown over the forehead (edge at y 0.11) + a curtain round the sides and back, open in front of the face
    const bm = mat(outfit.headColor || '#4a2a1a', { roughness: 0.6, side: THREE.DoubleSide });
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.206, 28, 12, 0, Math.PI * 2, 0, 1.0), bm), cur = new THREE.Mesh(new THREE.SphereGeometry(0.208, 28, 14, Math.PI + 1.2, Math.PI * 2 - 2.4, 0.9, 1.15), bm);
    cur.scale.set(1.03, 1, 1.06); crown.castShadow = cur.castShadow = true; head.add(crown, cur); }
  if (outfit.head === 'fedoraC') {   // st1 C2 (Gus): a real fedora, tipped back: pinched crown with a crease, a dark band, a short brim that curls up (the old 'fedora' brim hid the face from above)
    const fm = mat(hc, { roughness: 0.75, side: THREE.DoubleSide }), hat = new THREE.Group(); hat.rotation.z = 0.3; hat.position.y = 0.12; head.add(hat);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.172, 0.17, 28), fm); crown.scale.x = 1.12; crown.position.y = 0.085; crown.castShadow = true;
    const crease = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 8), mat(shade(hc, -0.18), { roughness: 0.8 })); crease.scale.set(1.25, 0.12, 0.42); crease.position.y = 0.168;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.174, 0.04, 28, 1, true), mat(outfit.bandColor || '#3a2418', { roughness: 0.6, side: THREE.DoubleSide })); band.scale.x = 1.12; band.position.y = 0.024;
    const brim = new THREE.Mesh(new THREE.LatheGeometry([[0.165, 0], [0.22, 0.002], [0.262, 0.014], [0.282, 0.034]].map(([x, y]) => new THREE.Vector2(x, y)), 32), fm); brim.scale.x = 1.1; brim.castShadow = true;
    hat.add(crown, crease, band, brim); }
  if (outfit.head === 'curly') for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const c = new THREE.Mesh(sphGeo, ink); c.scale.setScalar(0.075); c.position.set(Math.cos(a) * 0.13 - 0.03, 0.14 + Math.sin(i * 1.7) * 0.03, Math.sin(a) * 0.13); head.add(c); }
  g.add(head); root.head = head;
  let coat = null; if (['labcoat', 'trench', 'dress'].includes(outfit.top)) { coat = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 1, 12, 1, true), clothes); coat.material.side = THREE.DoubleSide; coat.castShadow = true; g.add(coat); }
  const SW = 0.15 * bw;   // shoulder half-width
  root.sw = SW; root.arm0 = SW + 0.02; root.hw = 0.09 * bw; root.torsoMesh = torso; root.grasp = (i, mesh, maxC) => graspHand(hands[i], mesh, maxC);   // (2026-10-27) the arm roots, for a hand placed on a grip point by IK
  const shM = sl ? clothes : ink, shoulders = [0, 1].map(() => { const m = new THREE.Mesh(sphGeo, shM); m.castShadow = true; m.scale.set(0.085, 0.078, 0.085); g.add(m); return m; });
  const HW = 0.09 * bw;   // hip half-width: legs hang from two hips, like a person
  const P3 = (p, k) => { const arm = /^[eh][FB]$/.test(k), near = /F$/.test(k) ? (arm ? SW + 0.02 : HW) : /B$/.test(k) ? -(arm ? SW + 0.02 : HW) : 0; return new THREE.Vector3(p[0] * U, -p[1] * U, near + Math.sign(near || 1) * (p[2] || 0) * U); };   // v9: p[2] = sideways (arms can open out)
  const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
  root.pt = (k) => { g.updateWorldMatrix(true, false); return P3(root.lastPose[k], k).applyMatrix4(g.matrixWorld); };   // (2026-10-27) a joint exactly where it is drawn (world)
  root.setPose = (pose) => {
    const p = typeof pose === 'string' ? POSES[pose] : pose; root.lastPose = p;
    for (const L of limbs) { const A = P3(p[L.a], L.a), B = P3(p[L.b], L.b); if (L.a === 'sh' && L.b !== 'head') { A.z = Math.sign(B.z) * SW; A.y -= 0.05; } if (L.a === 'hip') { A.z = Math.sign(B.z) * HW; A.y -= 0.02; } const len = A.distanceTo(B); tmp.copy(B).sub(A).normalize();
      for (const [m, k] of [[L.core, 1], [L.ol, 1.15]]) { m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(up, tmp); m.scale.set(L.r * k, len, L.r * k); }
      L.j.position.copy(B); L.j.scale.setScalar(L.r * L.js); L.jo.position.copy(B); L.jo.scale.setScalar(L.r * L.js * 1.15); }
    shoulders.forEach((m, i) => { const S1 = P3(p.sh, 'sh'); m.position.set(S1.x, S1.y - 0.04, (i ? -1 : 1) * (SW - 0.01)); });
    const H = P3(p.head, 'head'); head.position.copy(H);
    { const S0 = P3(p.sh, 'sh').add(new THREE.Vector3(0, 0.03, 0)), Hp = P3(p.hip, 'hip'), dir = S0.clone().sub(Hp).normalize(), bot = Hp.clone().sub(dir.clone().multiplyScalar(0.07)), len = S0.distanceTo(bot);
      chest.position.copy(S0).sub(dir.clone().multiplyScalar(0.2)); chest.quaternion.setFromUnitVectors(up, dir);
      for (const [m, k] of [[torso, 1], [torsoO, 1.06]]) { m.position.copy(bot); m.quaternion.setFromUnitVectors(up, dir); m.scale.set(TR * 0.74 * k, len * (k > 1 ? 1.02 : 1), TR * k); } if (torsoO) torsoO.position.y -= 0.01; }
    if (NEWH) hands.forEach((h, i) => poseHand(h, i, p, P3(p['h' + (i ? 'B' : 'F')], 'h' + (i ? 'B' : 'F')), P3(p['e' + (i ? 'B' : 'F')], 'e' + (i ? 'B' : 'F')), root.spread || 0, i === 0 ? (root.grip || 0) : 0));
    else hands.forEach((h, i) => { const k = i ? 'B' : 'F', P = P3(p['h' + k], 'h' + k), El = P3(p['e' + k], 'e' + k); h.position.copy(P);
      // v8 (2026-10-21): a fixed palm direction. Before, only the arm axis was set, so each hand twisted at random (one fist seen
      // from the front, the other from the back). Now: palm toward the body's middle, thumb forward, for both hands, every pose.
      const pm = p.palm?.[k], y = El.clone().sub(P).normalize(), zr = pm === 'flat' ? new THREE.Vector3(0, -1, 0) : pm === 'face' ? P3(p.head, 'head').sub(P).normalize() : new THREE.Vector3(0, 0, i ? 1 : -1);   // v9c: a hand flat on a table / a palm turned to the face
      let z = zr.clone().sub(y.clone().multiplyScalar(y.dot(zr))); if (z.lengthSq() < 1e-4) z = new THREE.Vector3(1, 0, 0).sub(y.clone().multiplyScalar(y.x)); z.normalize();
      const x = new THREE.Vector3().crossVectors(y, z).normalize(); h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
      const sp = root.spread || 0, gr = i === 0 ? (root.grip || 0) : 0, th = -1.15 * gr; h.userData.fg.forEach((fi, f) => { fi.rotation.z = (f - 1.5) * (0.06 + 0.34 * sp) * (1 - gr); fi.position.x = (0.03 - f * 0.02) * (1 + 0.45 * sp); fi.rotation.x = th; fi.position.y = -0.0595 - 0.0385 * Math.cos(th); fi.position.z = 0.008 - 0.0385 * Math.sin(th); }); h.userData.th.rotation.z = 0.8 + 0.5 * sp + 0.35 * gr; });   // v25i: fingers curl round a held prop (grip 0..1)   // v9c: fingers spread (a glove, not a tube)
    shoes.forEach((sh, i) => { const k = i ? 'fB' : 'fF'; const F = P3(p[k], k), Kn = P3(p['k' + k[1]], 'k' + k[1]); sh.position.set(F.x - 0.02, Math.max(0, F.y), F.z); sh.rotation.z = p.toe ? Math.max(-0.9, Math.min(1.1, p.toe[k[1]] || 0)) : o.v25 && Math.abs(F.y - Kn.y) < Math.abs(F.x - Kn.x) * 0.7 ? Math.PI / 2 : 0; });   // v25p: toes up when the leg lies flat   /* mocap (2026-10-27): a borrowed pose carries its own shoe angle (the flat-leg rule stood a swinging shoe upright) */
    if (o.v25) for (const L of limbs) if (L.b === 'fF' || L.b === 'fB') { L.j.visible = false; L.jo.visible = false; }   // v25p: no ball at the ankle
    if (coat) { const S0 = P3(p.sh, 'sh'), Hp = P3(p.hip, 'hip'); const bottom = Hp.clone().add(new THREE.Vector3(0, outfit.top === 'dress' ? -0.3 : -0.42, 0)); coat.position.copy(S0).add(bottom).multiplyScalar(0.5); coat.scale.y = S0.distanceTo(bottom); coat.quaternion.setFromUnitVectors(up, tmp.copy(S0).sub(bottom).normalize()); }
    return root;
  };
  root.setPose(o.pose || 'stand'); return root;
}
// camera helpers
export function orbit(camera, t, o = {}) { const { target = [0, 1, 0], radius = 8, height = 3, from = -0.6, to = 0.2, dur = 5, e = ease.inOut } = o; const k = e(clamp(t / dur)); const a = lerp(from, to, k), r = typeof radius === 'number' ? radius : lerp(radius[0], radius[1], k), h = typeof height === 'number' ? height : lerp(height[0], height[1], k); camera.position.set(target[0] + Math.sin(a) * r, h, target[2] + Math.cos(a) * r); camera.lookAt(...target); }
// dolly(camera, t, [[0, {pos:[x,y,z], look:[x,y,z]}], [4, {...}]])
export function dolly(camera, t, keys) { const v = key(t, keys); camera.position.set(...v.pos); camera.lookAt(...v.look); if (v.fov) { camera.fov = v.fov; camera.updateProjectionMatrix(); } }
