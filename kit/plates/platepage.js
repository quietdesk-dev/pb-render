// kit/plates/platepage.js: boots the old three-kit (TrialStudio/studio/engine) for ONE plate angle and renders its layers (see plates.mjs).
import * as THREE from 'three';
import { E, setStyle } from '/engine/core.js';
import * as K from '/engine/three-kit.js';
import { toonify, outline } from '/plates/toon.js';
try {
  const q = new URLSearchParams(location.search);
  const mod = await import('/plates/' + q.get('sets') + '.js?v=' + Date.now());
  window.ANGLES = Object.keys(mod.angles);
  if (!q.get('list')) {
    const PX = +(q.get('px') || 1), FW = 1620, FH = 2880;   // plate = 1.5x a 1080x1920 frame
    setStyle(q.get('style') || 'golden'); E.W = FW; E.H = FH; E.PX = PX; E.vertical = true;
    const cv = document.getElementById('c'); K.getRenderer(cv); const R = K.getRenderer();
    const A = await mod.angles[q.get('angle')]({ ...K, THREE });
    const st = K.stage(A.stage || {}); st.scene.add(...A.add);
    const cam = st.camera; cam.fov = A.cam.fov || 40; cam.position.set(...A.cam.pos); cam.lookAt(...A.cam.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    if (A.focus) st.focusAt(A.focus); if (A.exposure) R.toneMappingExposure = A.exposure;
    toonify(st.scene); const OL = outline(st, A.outline || {});
    const layerOf = (o) => { for (let p = o; p; p = p.parent) if (p.userData.layer) return p.userData.layer; return 'back'; };
    const meshes = []; st.scene.traverse((o) => { if (o.isMesh) meshes.push({ o, L: layerOf(o), m: o.material, vis: o.visible }); });
    const GH = new Map(); const ghostOf = (m) => { if (Array.isArray(m)) return m.map(ghostOf); let g = GH.get(m); if (!g) { g = m.clone(); g.colorWrite = false; g.depthWrite = false; GH.set(m, g); } return g; };
    const setGhost = (set) => { for (const e of meshes) { const gh = set.has(e.L); e.o.material = gh ? ghostOf(e.m) : e.m; e.o.userData.ghost = gh; } };
    const beauty = () => { OL.prepass(); st.composer.render(); return cv.toDataURL('image/png'); };
    // the matte: layer L white, the rest black, `hide` layers removed, unlit, no tone mapping, no fog
    const WH = new THREE.MeshBasicMaterial({ color: 0xffffff }), BL = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const matte = (L, hide) => { for (const e of meshes) { e.o.material = e.L === L ? WH : BL; e.o.visible = e.vis && !hide.includes(e.L); e.o.userData.ghost = false; }
      const bg = st.scene.background, fog = st.scene.fog, tm = R.toneMapping; st.scene.background = new THREE.Color(0); st.scene.fog = null; R.toneMapping = THREE.NoToneMapping; R.setRenderTarget(null); R.setClearColor(0, 1); R.clear(); R.render(st.scene, cam);
      const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = cv.height; c2.getContext('2d').drawImage(cv, 0, 0);
      st.scene.background = bg; st.scene.fog = fog; R.toneMapping = tm; for (const e of meshes) { e.o.material = e.m; e.o.visible = e.vis; } return c2; };
    const load = (src) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = src; });
    // a colour image cut by a matte (red channel = alpha); blur = a soft edge for the out-of-focus foreground
    const cut = async (src, mc, blur = 0) => { const im = await load(src), c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d');
      const m2 = document.createElement('canvas'); m2.width = c.width; m2.height = c.height; const mg = m2.getContext('2d'); if (blur) mg.filter = `blur(${blur * PX}px)`; mg.drawImage(mc, 0, 0);
      const md = mg.getImageData(0, 0, c.width, c.height); for (let i = 0; i < md.data.length; i += 4) { md.data[i + 3] = md.data[i]; md.data[i] = md.data[i + 1] = md.data[i + 2] = 255; } mg.putImageData(md, 0, 0);
      g.drawImage(im, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(m2, 0, 0); return c.toDataURL('image/png'); };
    const project = (p) => { const v = new THREE.Vector3(...p).project(cam); return [+((v.x + 1) / 2 * FW).toFixed(1), +((1 - v.y) / 2 * FH).toFixed(1), +v.z.toFixed(4)]; };
    window.renderPlate = async () => {
      // A.layers = the cut-out layers from back to front (default mid, fg); each is rendered with the layers IN FRONT of it ghosted
      const has = (L) => meshes.some((e) => e.L === L), layers = {}, ORD = (A.layers || ['mid', 'fg']).filter(has);
      setGhost(new Set(ORD)); layers.back = beauty();
      for (let i = 0; i < ORD.length; i++) { const L = ORD[i], front = ORD.slice(i + 1); setGhost(new Set(front)); const c = beauty(); layers[L] = await cut(c, matte(L, front), L === 'fg' ? (A.fgBlur ?? 6) : 0); }
      if (q.get('full') || A.full) { setGhost(new Set()); layers.full = beauty(); }
      const pts = {}; for (const [k, p] of Object.entries(A.points || {})) pts[k] = project(p);
      const quads = {}; for (const [k, ps] of Object.entries(A.quads || {})) quads[k] = ps.map(project);
      // pixels per metre at each point (for the person's scale): a 1 m vertical stick there
      const ppm = {}; for (const [k, p] of Object.entries(A.points || {})) { const a = project(p), b = project([p[0], p[1] + 1, p[2]]); ppm[k] = +Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(1); }
      return { layers, meta: { w: FW, h: FH, px: PX, layers: ["back", ...ORD], cam: A.cam, focus: A.focus || null, points: pts, ppm, quads, notes: A.notes || '' } };
    };
    // U1 12-17 ORBIT: the same scene from N cameras on an arc around a vertical axis through def.pivot (the whole camera rig rotates rigidly, so any point
    // on that axis, e.g. the subject's head + feet, projects to the SAME plate pixel in every frame). One scene build, beauty pass only (no cut-out layers).
    window.renderOrbit = async (def) => { setGhost(new Set()); const P0 = [...(def.pos || A.cam.pos)], L0 = [...(def.look || A.cam.look)], pv = def.pivot, frames = [], fpts = [], t0 = performance.now();
      const rot = (p, a) => { const dx = p[0] - pv[0], dz = p[2] - pv[2]; return [pv[0] + dx * Math.cos(a) + dz * Math.sin(a), p[1], pv[2] - dx * Math.sin(a) + dz * Math.cos(a)]; };
      for (let k = 0; k < def.n; k++) { const a = (def.deg[0] + (def.deg[1] - def.deg[0]) * k / (def.n - 1)) * Math.PI / 180;
        cam.position.set(...rot(P0, a)); cam.lookAt(...rot(L0, a)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
        OL.prepass(); st.composer.render(); frames.push(cv.toDataURL('image/jpeg', def.q || 0.9));
        const pts = {}; for (const [kk, p] of Object.entries({ ...(A.points || {}), orbHead: pv, orbFeet: [pv[0], 0, pv[2]], ...(def.points || {}) })) pts[kk] = project(p); fpts.push(pts); }
      cam.position.set(...P0); cam.lookAt(...L0); cam.updateMatrixWorld();
      const pts = fpts[0], ppm = {}; for (const [k, p] of Object.entries({ ...(A.points || {}), orbHead: pv, orbFeet: [pv[0], 0, pv[2]], ...(def.points || {}) })) { const a = project(p), b = project([p[0], p[1] + 1, p[2]]); ppm[k] = +Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(1); }
      return { frames, meta: { w: FW, h: FH, px: PX, ext: 'jpg', layers: ['back'], cam: { ...A.cam, pos: P0, look: L0 }, focus: A.focus || null, points: pts, ppm, quads: {}, orbit: { pivot: pv, deg: def.deg, n: def.n, sec: +((performance.now() - t0) / 1000).toFixed(1), drift: fpts.map((q) => [q.orbHead[0], q.orbHead[1]]) }, notes: 'ORBIT of ' + q.get('angle') + ' (U1): ' + (def.notes || '') } }; };
  }
  window.READY = true;
} catch (e) { window.BOOT_ERROR = String(e && e.stack || e); }
