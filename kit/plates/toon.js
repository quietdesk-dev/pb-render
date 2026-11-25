// kit/plates/toon.js (route A plates, 2026-11-25): our own port of the look-C ideas (TrialStudio lookC.js): MeshStandard -> MeshToon with a
// 3-step ramp (colours + maps kept), and an ink OUTLINE pass (depth + normal edges, drawn before the grade; distant lines fade).
// Objects with userData.ghost (invisible to the camera, shadow only) and userData.noOutline are left out of the outline prepass.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const GRAD = (() => { const t = new THREE.DataTexture(new Uint8Array([105, 185, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const TC = new Map();
function toonOf(m) {
  let t = TC.get(m); if (t) return t;
  t = new THREE.MeshToonMaterial({ gradientMap: GRAD, map: m.map, emissiveMap: m.emissiveMap, transparent: m.transparent, opacity: m.opacity, side: m.side, vertexColors: m.vertexColors });
  t.color = m.color; t.emissive = m.emissive; t.emissiveIntensity = m.emissiveIntensity; t.userData = m.userData; TC.set(m, t); return t;
}
export function toonify(root) {
  root.traverse((o) => { if (!o.isMesh || o.userData.noToon) return; const m = o.material; if (!m || Array.isArray(m) || !m.isMeshStandardMaterial) return; if (m.transparent && m.opacity < 0.6) return; o.material = toonOf(m); });
}
// st = three-kit stage(); amt 0..1; ink colour; fade = [near, far] metres where lines fade out
export function outline(st, o = {}) {
  const cp = st.composer, R = cp.renderer, w = cp.renderTarget1.width, h = cp.renderTarget1.height;
  const nd = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(w, h) });
  const nmat = new THREE.MeshNormalMaterial(), thick = Math.max(1, (o.thick ?? 3.2) * h / 1920);
  const pass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, tN: { value: nd.texture }, tD: { value: nd.depthTexture }, near: { value: 0.1 }, far: { value: 500 }, px: { value: new THREE.Vector2(thick / w, thick / h) }, ink: { value: new THREE.Color(o.ink || '#120e18') }, fade: { value: new THREE.Vector2(...(o.fade || [18, 50])) }, amt: { value: o.amt ?? 0.95 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse, tN, tD; uniform float near, far, amt; uniform vec2 px, fade; uniform vec3 ink; varying vec2 vUv;
      float vz(vec2 u){ float d = texture2D(tD, u).x; return (near * far) / ((far - near) * d - far) * -1.0; }
      vec3 nn(vec2 u){ return texture2D(tN, u).xyz * 2.0 - 1.0; }
      void main(){ vec4 c = texture2D(tDiffuse, vUv); float z = vz(vUv); vec3 n = nn(vUv);
        float zs = 0.0, ns = 0.0; vec2 o[4]; o[0] = vec2(px.x, 0.0); o[1] = vec2(-px.x, 0.0); o[2] = vec2(0.0, px.y); o[3] = vec2(0.0, -px.y);
        for (int i = 0; i < 4; i++) { float zi = vz(vUv + o[i]); zs += max(zi - z, 0.0); ns += 1.0 - clamp(dot(n, nn(vUv + o[i])), 0.0, 1.0); }
        float ed = smoothstep(0.05, 0.14, zs / max(z, 0.05)), en = smoothstep(0.5, 1.0, ns) * 0.8;
        float e = max(ed, en) * (1.0 - smoothstep(fade.x, fade.y, z)) * amt; if (z > far * 0.9) e = 0.0;
        gl_FragColor = vec4(mix(c.rgb, ink, e), c.a); }`,
  });
  cp.insertPass(pass, cp.passes.indexOf(st.grade));
  const scene = st.scene, cam = st.camera, hid = [];
  const prepass = () => {
    pass.uniforms.near.value = cam.near; pass.uniforms.far.value = cam.far; hid.length = 0;
    scene.traverse((q) => { if (q.visible && (q.userData.ghost || q.userData.noOutline || q.isSprite || q.isPoints || (q.isMesh && q.material && !Array.isArray(q.material) && (q.material.transparent && q.material.opacity < 0.6 || q.material.blending === THREE.AdditiveBlending)))) { q.visible = false; hid.push(q); } });
    const bg = scene.background, fog = scene.fog; scene.background = null; scene.fog = null; scene.overrideMaterial = nmat;
    const rt = R.getRenderTarget(); R.setRenderTarget(nd); R.setClearColor(0x8080ff, 1); R.clear(); R.render(scene, cam); R.setRenderTarget(rt);
    scene.overrideMaterial = null; scene.background = bg; scene.fog = fog; for (const q of hid) q.visible = true;
  };
  return { pass, prepass, dispose: () => { nd.dispose(); nmat.dispose(); } };
}
