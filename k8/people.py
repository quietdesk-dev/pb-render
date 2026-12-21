# K8 people: HERO + DOCTOR from MPFB2 (CC0 MakeHuman assets), cartoon tweaks, hair shell, hoodie/lab-coat extras, posing helpers.
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector, Matrix, Quaternion, Euler
import k8lib as K
from k8lib import log, lin, ARGS

V = Vector
EXTRA_T = []   # per-clip extra face targets (e.g. a grin)
UPD = lambda: bpy.context.view_layer.update()

HERO = dict(
    name='hero', skin='#5E3A22', lips='#52301C', hair='#141011', brow='#120d0b', top='#F07A3A', jeans='#1F2A4A', shoe='#F4F4F2', sole='#DADADA',
    phen={"gender": 1.0, "age": 0.3, "muscle": 0.5, "weight": 0.42, "proportions": 0.5, "height": 0.42, "cupsize": 0.5, "firmness": 0.5,
          "race": {"asian": 0.0, "caucasian": 0.0, "african": 1.0}},
    clothes=["male_casualsuit02/male_casualsuit02.mhclo", "shoes05/shoes05.mhclo"], brows="eyebrow009/eyebrow009.mhclo",
    targets=[("head-scale-vert-incr", 0.15), ("head-round", 0.3), ("mouth-lowerlip-volume-decr", 0.35), ("mouth-upperlip-volume-decr", 0.3), ("l-eye-scale-incr", 0.8), ("r-eye-scale-incr", 0.8),
             ("measure-neck-circ-incr", 0.2)],
    head_scale=1.13, curls=True, hair_th=0.026, hair_min=0.25, hair_gamma=0.7)
DOCTOR = dict(
    name='doctor', skin='#B9825A', lips='#A87050', hair='#2A1E17', brow='#24190f', coat='#F7F8FA', shirt='#A9C8EE', tie='#2F4E8C', pants='#2B2F3A',
    shoe='#1E1A1A', sole='#1E1A1A', glasses='#1c1c22',
    phen={"gender": 1.0, "age": 0.56, "muscle": 0.45, "weight": 0.55, "proportions": 0.5, "height": 0.6, "cupsize": 0.5, "firmness": 0.5,
          "race": {"asian": 0.35, "caucasian": 0.4, "african": 0.25}},
    clothes=["toigo_suit_with_dinner_jacket/toigo_suit_with_dinner_jacket.mhclo", "toigo_ankle_boots_male/toigo_ankle_boots_male.mhclo",
             "spamrakuen_tbm_glasses"],
    brows="eyebrow001/eyebrow001.mhclo",
    targets=[("head-scale-vert-incr", 0.1), ("mouth-lowerlip-volume-decr", 0.6), ("mouth-upperlip-volume-decr", 0.5), ("head-square", 0.3), ("l-eye-scale-incr", 0.7), ("r-eye-scale-incr", 0.7)],
    head_scale=1.1, curls=False, hair_th=0.026, hair_min=0.08, hair_gamma=1.4)


def find_frag(name, sub='clothes'):
    """'name' or 'name/x.mhclo' -> a fragment MPFB can resolve (search by folder prefix if needed)."""
    root = os.path.join(K.mpfb()['LS'].get_user_data(), sub)
    stem = name.split('/')[0]
    if os.path.isdir(os.path.join(root, stem)):
        f = [x for x in os.listdir(os.path.join(root, stem)) if x.endswith('.mhclo')]
        if f: return f'{stem}/{f[0]}'
    cand = sorted(d for d in os.listdir(root) if d.startswith(stem))
    if cand:
        f = [x for x in os.listdir(os.path.join(root, cand[0])) if x.endswith('.mhclo')]
        log('find_frag', name, '->', cand[0]); return f'{cand[0]}/{f[0]}'
    log('find_frag MISSING', name); return None


# ------------------------------------------------------------------ geometry helpers
def islands(o):
    bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
    seen = set(); out = []
    for f in bm.faces:
        if f.index in seen: continue
        st = [f]; comp = []; seen.add(f.index)
        while st:
            g = st.pop(); comp.append(g.index)
            for e in g.edges:
                for h in e.link_faces:
                    if h.index not in seen: seen.add(h.index); st.append(h)
        out.append(comp)
    bm.free(); return out


def tex_colors(o, faces):
    img = K.first_image(o)
    if img is None: return None
    w, h = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)
    uv = o.data.uv_layers.active.data; cols = []
    for fi in faces[::max(1, len(faces) // 300)]:
        p = o.data.polygons[fi]; u = sum((uv[li].uv for li in p.loop_indices), V((0, 0))) / p.loop_total
        cols.append(px[int(min(h - 1, max(0, u.y * h))), int(min(w - 1, max(0, u.x * w)))][:3])
    return np.array(cols).mean(0)


def comp_info(o):
    info = []
    for c in islands(o):
        zs = [o.data.vertices[v].co.z for fi in c for v in o.data.polygons[fi].vertices]
        xs = [o.data.vertices[v].co.x for fi in c for v in o.data.polygons[fi].vertices]
        col = tex_colors(o, c)
        info.append(dict(faces=c, n=len(c), zmin=min(zs), zmax=max(zs), zc=sum(zs) / len(zs), w=max(xs) - min(xs),
                         lum=float(col.mean()) if col is not None else -1, col=col))
    for i, d in enumerate(info):
        log(f'  comp {o.name}#{i} faces={d["n"]} z={d["zmin"]:.2f}..{d["zmax"]:.2f} w={d["w"]:.2f} lum={d["lum"]:.2f}')
    return info


def assign_comps(o, info, pick):
    """pick(d) -> hex colour (or None to delete the island)."""
    o.data.materials.clear(); mats = {}; dele = []
    for d in info:
        hexc = pick(d)
        if hexc is None: dele += d['faces']; continue
        if hexc not in mats:
            mats[hexc] = len(o.data.materials); o.data.materials.append(K.toon_mat(f'{o.name}_{hexc}', hexc))
        for fi in d['faces']: o.data.polygons[fi].material_index = mats[hexc]
    if dele:
        bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
        bmesh.ops.delete(bm, geom=[bm.faces[i] for i in dele], context='FACES'); bm.to_mesh(o.data); bm.free()


def extend_hem(o, faces_of, length, flare=1.10, steps=4, front=0.0):
    """Lab coat: extrude the bottom boundary of one island straight down (rest pose), flaring a little."""
    bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table(); bm.verts.ensure_lookup_table()
    fs = set(faces_of); vs = {v for fi in fs for v in bm.faces[fi].verts}
    zmin = min(v.co.z for v in vs)
    edges = [e for e in bm.edges if e.is_boundary and all(v in vs for v in e.verts) and max(v.co.z for v in e.verts) < zmin + 0.05]
    cx = sum(v.co.x for v in vs) / len(vs); cy = sum(v.co.y for v in vs) / len(vs)
    log(f'  hem: {len(edges)} boundary edges at z~{zmin:.2f}')
    for s in range(steps):
        r = bmesh.ops.extrude_edge_only(bm, edges=edges)
        nv = [g for g in r['geom'] if isinstance(g, bmesh.types.BMVert)]
        k = flare ** (1 / steps)
        for v in nv:
            v.co.z -= length / steps; v.co.x = cx + (v.co.x - cx) * k; v.co.y = cy + (v.co.y - cy) * k
            if v.co.y < cy: v.co.y -= front / steps
        edges = [g for g in r['geom'] if isinstance(g, bmesh.types.BMEdge) and g.is_boundary]
    bm.to_mesh(o.data); bm.free()


def body_copy(body, group, name, min_w=0.5):
    """New mesh object = the body's verts in `group` (rest shape incl. targets), all weights dropped."""
    saved = [(m, m.show_viewport) for m in body.modifiers]
    for m, _ in saved: m.show_viewport = False
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=dg)
    for m, s in saved: m.show_viewport = s
    gi = body.vertex_groups[group].index
    bm = bmesh.new(); bm.from_mesh(me); dl = bm.verts.layers.deform.active
    keep = {v for v in bm.verts if dl and v[dl].get(gi, 0) >= min_w}
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v not in keep], context='VERTS')
    bm.to_mesh(me); bm.free()
    for k in list(me.attributes):
        pass
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    o.matrix_world = body.matrix_world.copy()
    o.vertex_groups.clear()
    log(f'  {name}: {len(me.vertices)} verts from group {group}')
    return o


def bone_parent(o, rig, bone):
    mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = bone
    UPD(); o.matrix_world = mw


def rest_coords(body):
    saved = [(m, m.show_viewport) for m in body.modifiers]
    for m, _ in saved: m.show_viewport = False
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh()
    co = [v.co.copy() for v in me.vertices]; ev.to_mesh_clear()
    for m, s in saved: m.show_viewport = s
    return co


def hair_shell(P):
    body, rig = P['body'], P['rig']
    o = body_copy(body, 'scalp', P['name'] + '.hair')
    if len(o.data.vertices) < 50:
        bpy.data.objects.remove(o); o = body_copy(body, 'helper-hair', P['name'] + '.hair')
    for p in o.data.polygons: p.use_smooth = True
    zs = [v.co.z for v in o.data.vertices]; zlo, zhi = min(zs), max(zs)
    g = o.vertex_groups.new(name='thick'); gam = P.get('hair_gamma', 0.8)
    for v in o.data.vertices:
        w = max(0.0, min(1.0, (v.co.z - zlo) / (zhi - zlo))) ** gam
        if v.co.y < -0.02 and not P['curls']: w = min(1.0, w * 1.15)      # a little lift at the front
        g.add([v.index], w, 'REPLACE')
    sol = o.modifiers.new('thick', 'SOLIDIFY'); sol.thickness = P.get('hair_th', 0.03); sol.offset = 1.0
    sol.use_even_offset = True; sol.use_rim = True; sol.vertex_group = 'thick'; sol.thickness_vertex_group = P.get('hair_min', 0.12)
    if not P['curls']:
        sm = o.modifiers.new('smooth', 'SMOOTH'); sm.factor = 0.6; sm.iterations = 6
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
    if P['curls']:
        tx = bpy.data.textures.new('curls', 'VORONOI'); tx.noise_scale = float(ARGS.get('curl_size', '0.016')); tx.distance_metric = 'DISTANCE'
        tx.color_mode = 'INTENSITY'; tx.noise_intensity = 1.0
        dp = o.modifiers.new('curl', 'DISPLACE'); dp.texture = tx; dp.texture_coords = 'LOCAL'; dp.strength = float(ARGS.get('curl_amp', '0.009')); dp.mid_level = 0.6
        dp.vertex_group = 'thick'
    K.set_mat(o, K.toon_mat(o.name + '_m', P['hair']))
    bone_parent(o, rig, 'head'); K.to_ink([o])
    return o


def face_normals(P):
    """Cartoon face shading: blend the face's normals toward a head-sized ellipsoid (Data Transfer), so the cel line runs
    in one clean curve across the face instead of following every real-anatomy bump."""
    body, rig = P['body'], P['rig']; co = rest_coords(body)
    hz = RS(rig)['head'][1].z
    g = body.vertex_groups.new(name='k8face'); pts = []
    for i, c in enumerate(co):
        if c.z < hz - 0.03 or abs(c.x) > 0.13 or c.y > 0.12: continue
        w = max(0.0, min(1.0, (c.z - (hz - 0.015)) / 0.05))
        if w > 0: g.add([i], w, 'REPLACE')
        if w > 0.9: pts.append(c)
    xs = [p.x for p in pts]; ys = [p.y for p in pts]; zz = [p.z for p in pts]
    ctr = V(((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2 - 0.01, (max(zz) + min(zz)) / 2 - 0.01))
    hs = V(((max(xs) - min(xs)) / 2 * 0.85, (max(ys) - min(ys)) / 2 * 0.95, (max(zz) - min(zz)) / 2 * 1.05))
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=32, radius=1.0)
    for v in bm.verts: v.co = V((v.co.x * hs.x, v.co.y * hs.y, v.co.z * hs.z))
    ell = mesh_from_bm(bm, P['name'] + '.faceball'); ell.location = ctr
    for p in ell.data.polygons: p.use_smooth = True
    ell.hide_render = True; ell.visible_camera = False; ell.visible_shadow = False
    bone_parent(ell, rig, 'head')
    dt = body.modifiers.new('facenorm', 'DATA_TRANSFER'); dt.object = ell; dt.use_object_transform = True
    dt.use_loop_data = True; dt.data_types_loops = {'CUSTOM_NORMAL'}; dt.loop_mapping = 'POLYINTERP_NEAREST'
    dt.vertex_group = 'k8face'; dt.mix_factor = float(P.get('facemix', ARGS.get('facemix', '0.85')))
    log(f'  face normals: ctr {tuple(round(x, 3) for x in ctr)} half {tuple(round(x, 3) for x in hs)} verts {len(pts)}')


def prim_mat(o, hexc, ink=True):
    K.set_mat(o, K.toon_mat(o.name + '_m', hexc))
    for p in o.data.polygons: p.use_smooth = True
    if ink: K.to_ink([o])


def add_obj(me, name):
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o


def mesh_from_bm(bm, name):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return add_obj(me, name)


def patch(name, target, center, w, h, normal=V((0, -1, 0)), hexc='#ffffff', rig=None, offset=0.004, taper=0.0):
    """A pocket-like patch shrink-wrapped onto `target` (clothes), outlined by the ink."""
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=8, y_segments=8, size=0.5)
    for v in bm.verts:
        x, y = v.co.x, v.co.y
        v.co = V((x * w * (1 - taper * (y + 0.5)), 0, y * h))
    o = mesh_from_bm(bm, name)
    q = V((0, -1, 0)).rotation_difference(normal)
    o.matrix_world = Matrix.Translation(center) @ q.to_matrix().to_4x4()
    sw = o.modifiers.new('wrap', 'SHRINKWRAP'); sw.target = target; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'OUTSIDE_SURFACE'; sw.offset = offset
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 1
    prim_mat(o, hexc)
    if rig is not None:
        mw = o.matrix_world.copy(); o.parent = rig; UPD(); o.matrix_world = mw
    return o


def tube(name, a, b, r, hexc, rig=None, bone=None):
    d = b - a; L = d.length
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=r, radius2=r, depth=L)
    o = mesh_from_bm(bm, name)
    o.matrix_world = Matrix.Translation((a + b) / 2) @ V((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4()
    prim_mat(o, hexc)
    if rig is not None: bone_parent(o, rig, bone)
    return o


def blob(name, center, size, hexc, rig=None, bone=None, rot=(0, 0, 0), taper=0.0):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1.0)
    for v in bm.verts:
        t = 1 - taper * (1 - v.co.z) / 2
        v.co = V((v.co.x * size[0] * t, v.co.y * size[1], v.co.z * size[2]))
    o = mesh_from_bm(bm, name)
    o.matrix_world = Matrix.Translation(center) @ Euler(rot).to_matrix().to_4x4()
    prim_mat(o, hexc)
    if rig is not None: bone_parent(o, rig, bone)
    return o


def torus(name, center, R, r, hexc, scale=(1, 1, 1), rot=(0, 0, 0), rig=None, bone=None):
    bm = bmesh.new()
    nu, nv = 32, 12
    vs = [[bm.verts.new(V(((R + r * math.cos(b)) * math.cos(a) * scale[0], (R + r * math.cos(b)) * math.sin(a) * scale[1], r * math.sin(b) * scale[2])))
           for b in [j * 2 * math.pi / nv for j in range(nv)]] for a in [i * 2 * math.pi / nu for i in range(nu)]]
    for i in range(nu):
        for j in range(nv):
            bm.faces.new((vs[i][j], vs[(i + 1) % nu][j], vs[(i + 1) % nu][(j + 1) % nv], vs[i][(j + 1) % nv]))
    o = mesh_from_bm(bm, name)
    o.matrix_world = Matrix.Translation(center) @ Euler(rot).to_matrix().to_4x4()
    prim_mat(o, hexc)
    if rig is not None: bone_parent(o, rig, bone)
    return o


# ------------------------------------------------------------------ build
def build(P):
    m = K.mpfb()
    info = {"name": P['name'], "phenotype": P['phen'], "eyes": "high-poly/high-poly.mhclo", "eyebrows": P['brows'],
            "targets": [{"target": t, "value": v} for t, v in P['targets'] + EXTRA_T],
            "clothes": [f for f in (find_frag(c) for c in P['clothes']) if f]}
    rig, body, meshes = K.human(info)
    P.update(rig=rig, body=body, meshes=meshes)
    rest_frames(rig)
    lips = body.vertex_groups.get('lips')
    body.data.materials.clear(); body.data.materials.append(K.toon_mat(P['name'] + '_skin', P['skin']))
    if lips is not None:
        body.data.materials.append(K.toon_mat(P['name'] + '_lips', P['lips'])); gi = lips.index
        vin = {v.index for v in body.data.vertices if any(g.group == gi and g.weight > 0.5 for g in v.groups)}
        for p in body.data.polygons:
            if all(v in vin for v in p.vertices): p.material_index = 1
    K.to_ink([body])
    for o in meshes:
        t = m['OS'].get_object_type(o); nm = o.name.lower()
        if o == body: continue
        if t == 'Eyes':
            img = K.first_image(o); mt = bpy.data.materials.new(o.name + '_eye'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear()
            tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; em = nt.nodes.new('ShaderNodeEmission'); em.inputs[1].default_value = 1.0
            bw = nt.nodes.new('ShaderNodeRGBToBW'); rp = nt.nodes.new('ShaderNodeValToRGB'); cr = rp.color_ramp; cr.interpolation = 'CONSTANT'
            cr.elements[0].position = 0.0; cr.elements[0].color = K.lin('#0E0B0B')
            cr.elements[1].position = float(ARGS.get('eye_iris', '0.07')); cr.elements[1].color = K.lin(P.get('iris', '#3B2416'))
            e3 = cr.elements.new(float(ARGS.get('eye_white', '0.33'))); e3.color = K.lin('#F3F2EE')
            tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader'); out = nt.nodes.new('ShaderNodeOutputMaterial')
            nt.links.new(tx.outputs[0], bw.inputs[0]); nt.links.new(bw.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], em.inputs[0])
            nt.links.new(tx.outputs['Alpha'], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2])
            nt.links.new(mx.outputs[0], out.inputs[0]); K.set_mat(o, mt)
        elif t == 'Eyebrows':
            K.set_mat(o, K.toon_mat(o.name + '_m', P['brow'], alpha_img=K.first_image(o)))
        elif 'shoe' in nm or 'boot' in nm:
            info_c = comp_info(o); K.to_ink([o])
            assign_comps(o, info_c, lambda d: P['shoe'] if d['lum'] > 0.35 or P['shoe'] == P['sole'] else ('#C9C9C9' if d['zmax'] < 0.04 else '#3A3F55'))
        elif 'glasses' in nm:
            img = K.first_image(o); K.set_mat(o, K.toon_mat(o.name + '_m', P['glasses'], alpha_img=img)); K.to_ink([o])
        elif 'sweater' in nm:
            K.set_mat(o, K.toon_mat(o.name + '_m', P['top'])); K.to_ink([o])
            for p in o.data.polygons: p.use_smooth = True
        elif 'casualsuit' in nm:
            info_c = comp_info(o); K.to_ink([o])
            waist = 0.93
            assign_comps(o, info_c, lambda d: (None if P.get('jeans_only') else P['top']) if d['zc'] > waist else P['jeans'])
        elif 'suit' in nm:
            info_c = comp_info(o); K.to_ink([o])
            coat = max((d for d in info_c if d['zc'] > 0.9), key=lambda d: d['w'] * d['n'])

            def pick(d):
                if d is coat: return P['coat']
                if d['zc'] < 0.9: return P['pants']
                if d['w'] < 0.07 and d['zc'] > 1.45 and d['lum'] < 0.3: return P['tie']
                if d['lum'] < 0.3: return P['coat']   # lapel facings / dark trims on the jacket -> white coat
                return P['shirt']
            assign_comps(o, info_c, pick)
            if ARGS.get('hem', '1') == '1':
                info2 = comp_info(o); coat2 = max((d for d in info2 if d['zc'] > 0.9), key=lambda d: d['w'] * d['n'])
                extend_hem(o, coat2['faces'], float(ARGS.get('hem_len', '0.30')), flare=float(ARGS.get('flare', '1.22')), front=float(ARGS.get('front', '0.05')))
        else:
            c = K.mean_color(K.first_image(o)); log('other mesh', o.name, c)
            K.set_mat(o, K.toon_mat(o.name + '_m', tuple(float(x) for x in c) + (1,) if c is not None else K.lin('#888888'))); K.to_ink([o])
    face_normals(P)
    P['hairobj'] = hair_shell(P)
    if P.get('flat_skin'):      # no cast shadows from skin / hair / glasses (faces stay one flat tone + one clean terminator)
        for o in [body, P['hairobj']] + [o for o in meshes if 'glasses' in o.name.lower() or m['OS'].get_object_type(o) in ('Eyes', 'Eyebrows')]:
            o.visible_shadow = False
    pb = rig.pose.bones['head']; pb.scale = (P['head_scale'],) * 3
    return P


# ------------------------------------------------------------------ posing (armature space; rig object kept at identity while posing)
RESTS = {}


class _Rest(dict):
    def clear(self): pass


REST = _Rest()   # legacy no-op


def rest_frames(rig):
    RESTS[rig.name] = {b.name: (b.matrix_local.to_3x3().copy(), b.head_local.copy(), b.tail_local.copy()) for b in rig.data.bones}


def RS(rig):
    if rig.name not in RESTS: rest_frames(rig)
    return RESTS[rig.name]


def H(rig, n): UPD(); return rig.pose.bones[n].head.copy()


def T(rig, n): UPD(); return rig.pose.bones[n].tail.copy()


def set_rot(rig, n, R3):
    pb = rig.pose.bones[n]; UPD(); M = pb.matrix.copy()
    s = M.to_scale(); Mn = (R3.normalized().to_4x4() @ Matrix.Diagonal((*s, 1))); Mn.translation = M.translation
    sc0 = pb.scale.copy(); pb.matrix = Mn; pb.scale = sc0; UPD()   # rotation only: never let the matrix write change the scale


def rot(rig, n, axis, deg):
    pb = rig.pose.bones[n]; UPD(); R = pb.matrix.to_3x3().normalized()
    set_rot(rig, n, Quaternion(V(axis).normalized(), math.radians(deg)).to_matrix() @ R)


def aim(rig, n, target_pt=None, d=None):
    pb = rig.pose.bones[n]; UPD(); R = pb.matrix.to_3x3().normalized()
    if d is None: d = target_pt - pb.head
    q = R.col[1].rotation_difference(V(d).normalized())
    set_rot(rig, n, q.to_matrix() @ R)


def two_bone(rig, segs_a, segs_b, target, pole):
    """segs_a: upper bones (chain), segs_b: lower bones. Places the joint toward `pole` so the end reaches `target`."""
    S = H(rig, segs_a[0]); Jr = RS(rig)[segs_b[0]][1]; Er = RS(rig)[segs_b[-1]][2]
    a = (Jr - RS(rig)[segs_a[0]][1]).length; b = (Er - Jr).length
    D = target - S; dl = min(D.length, a + b - 1e-4); Dn = D.normalized()
    x = (a * a - b * b + dl * dl) / (2 * dl); hgt = math.sqrt(max(0, a * a - x * x))
    pv = (pole - S); pv = (pv - Dn * pv.dot(Dn)).normalized()
    J = S + Dn * x + pv * hgt
    for n in segs_a: aim(rig, n, J)
    E = S + Dn * dl
    for n in segs_b: aim(rig, n, E)


ARM = {s: ([f'upperarm01.{s}', f'upperarm02.{s}'], [f'lowerarm01.{s}', f'lowerarm02.{s}']) for s in 'LR'}
LEG = {s: ([f'upperleg01.{s}', f'upperleg02.{s}'], [f'lowerleg01.{s}', f'lowerleg02.{s}']) for s in 'LR'}


def hand_frame(rig, s, rest=False):
    g = (lambda n: RS(rig)[n][1]) if rest else (lambda n: H(rig, n))
    w = g(f'wrist.{s}'); f = (g(f'finger3-1.{s}') - w).normalized()
    side = g(f'finger2-1.{s}') - g(f'finger5-1.{s}'); side = (side - f * side.dot(f)).normalized()
    palm = f.cross(side) * (1 if s == 'L' else -1)
    return f, palm


def orient_hand(rig, s, fdir, palm):
    f0, p0 = hand_frame(rig, s)
    f1 = V(fdir).normalized(); p1 = V(palm); p1 = (p1 - f1 * p1.dot(f1))
    if p1.length < 0.05: p1 = p0 - f1 * p0.dot(f1)   # palm (nearly) along the finger direction: keep the current palm, never a collapsed frame
    p1 = p1.normalized()
    A = Matrix((f0, p0, f0.cross(p0))).transposed(); B = Matrix((f1, p1, f1.cross(p1))).transposed()
    Rd = B @ A.inverted()
    pb = rig.pose.bones[f'wrist.{s}']; UPD(); R = pb.matrix.to_3x3().normalized()
    set_rot(rig, f'wrist.{s}', Rd @ R)


def curl(rig, s, deg, thumb=None, spread=0.0):
    """Bend every finger joint toward the palm by deg (list of 3 or a number). thumb: separate degrees."""
    degs = deg if isinstance(deg, (list, tuple)) else [deg * 0.8, deg, deg * 0.8]
    for fi in range(1, 6):
        dd = (thumb if thumb is not None else [x * 0.5 for x in degs]) if fi == 1 else degs
        for j in range(1, 4):
            n = f'finger{fi}-{j}.{s}'
            if n not in rig.pose.bones: continue
            _, palm = hand_frame(rig, s); UPD(); y = rig.pose.bones[n].matrix.col[1].xyz.normalized()
            ax = y.cross(palm)
            if ax.length < 1e-4: continue
            rot(rig, n, ax, dd[j - 1])


def keep_foot_flat(rig, s):
    pb = rig.pose.bones[f'foot.{s}']; set_rot(rig, f'foot.{s}', RS(rig)[f'foot.{s}'][0])


def arms_down(rig, out=0.10, fwd=0.04, bend=0.07, palm_in=True):
    for s, sx in (('L', 1), ('R', -1)):
        S = H(rig, f'upperarm01.{s}')
        W = S + V((sx * out, -fwd, -0.5))
        two_bone(rig, *ARM[s], W, S + V((sx * 0.05, 0.4, -0.25)))
        orient_hand(rig, s, V((sx * 0.06, -0.12, -1)), V((-sx, 0.15, 0)) if palm_in else V((0, 1, 0)))
        curl(rig, s, 14, thumb=[0, 6, 6])


def legs_stand(rig, apart=0.10):
    for s, sx in (('L', 1), ('R', -1)):
        Hp = H(rig, f'upperleg01.{s}'); A = RS(rig)[f'foot.{s}'][1].copy(); A.x = sx * apart
        two_bone(rig, *LEG[s], A, Hp + V((0, -1, -0.3)))
        keep_foot_flat(rig, s)


def neutral(P):
    rig = P['rig']; legs_stand(rig, 0.105); arms_down(rig)
    rot(rig, 'head', (1, 0, 0), 2)


def place(rig, loc, rz=0.0, rx=0.0, s=1.0):
    rig.matrix_world = Matrix.Translation(loc) @ Matrix.Rotation(math.radians(rz), 4, 'Z') @ Matrix.Rotation(math.radians(rx), 4, 'X') @ Matrix.Diagonal((s, s, s, 1))
    UPD()


def world_bone(rig, n, tail=False):
    UPD(); pb = rig.pose.bones[n]; return rig.matrix_world @ (pb.tail if tail else pb.head)


def head_center(rig):
    return (world_bone(rig, 'head') + world_bone(rig, 'head', True)) / 2


# ------------------------------------------------------------------ outfit extras (after build, before posing)
def surf(o, p, d):
    """First hit on the evaluated mesh of o along d, starting 0.5 m behind p (world). None if no hit."""
    UPD(); d = V(d).normalized(); mi = o.matrix_world.inverted()
    org = mi @ (p - d * 0.5); dl = (mi.to_3x3() @ d).normalized()
    hit, loc, n, i = o.ray_cast(org, dl, depsgraph=bpy.context.evaluated_depsgraph_get())
    return (o.matrix_world @ loc) if hit else None


def hoodie_extras(P):
    rig = P['rig']; top = next(o for o in P['meshes'] if 'casualsuit' in o.name)
    nb = RS(rig)['neck01'][1]
    col = P['top']
    # hood lying down on the upper back + a thick collar roll around the neck
    torus(P['name'] + '.hoodroll', nb + V((0, 0.012, -0.03)), 0.072, 0.024, col, scale=(1.08, 1.0, 0.9), rot=(math.radians(-24), 0, 0), rig=rig, bone='spine01')
    hb = surf(top, nb + V((0, 0, -0.1)), (0, -1, 0)) or (nb + V((0, 0.07, -0.1)))
    blob(P['name'] + '.hood', hb + V((0, 0.028, -0.03)), (0.13, 0.042, 0.12), col, rig=rig, bone='spine01', rot=(math.radians(-10), 0, 0), taper=0.45)
    # strings (white) from the collar front
    for sx in (1, -1):
        a = surf(top, nb + V((sx * 0.035, 0, -0.05)), (0, 1, 0)) or (nb + V((sx * 0.035, -0.085, -0.05)))
        a = a + V((0, -0.008, 0)); b = a + V((sx * 0.004, -0.02, -0.13))
        tube(P['name'] + f'.string{sx}', a, b, 0.0042, '#FFFFFF', rig=rig, bone='spine01')
        tube(P['name'] + f'.tip{sx}', b, b + V((0, -0.002, -0.018)), 0.0062, '#E9E9E9', rig=rig, bone='spine01')
    # kangaroo pocket on the belly
    pz = RS(rig)['spine04'][1].z + 0.02
    patch(P['name'] + '.pouch', top, V((0, -0.2, pz)), 0.19, 0.11, hexc=col, rig=rig, offset=0.003, taper=0.25)
    # cuffs/waistband are part of the top's mesh lines


def coat_extras(P):
    rig = P['rig']; suit = next(o for o in P['meshes'] if 'suit' in o.name and 'boots' not in o.name)
    hip = RS(rig)['pelvis.L'][1].z
    for sx in (1, -1):
        patch(P['name'] + f'.pocket{sx}', suit, V((sx * 0.13, -0.25, hip - 0.08)), 0.13, 0.14, hexc=P['coat'], rig=rig, offset=0.004)
    cz = RS(rig)['spine01'][1].z - 0.02
    patch(P['name'] + '.chestpocket', suit, V((0.1, -0.25, cz)), 0.09, 0.1, hexc=P['coat'], rig=rig, offset=0.004)
    # pen clipped in the chest pocket
    for i, (dx, c) in enumerate(((0.085, '#2F6BD8'), (0.105, '#D84040'))):
        a = (surf(suit, V((dx, 0, cz + 0.02)), (0, 1, 0)) or V((dx, -0.14, cz + 0.02))) + V((0, -0.006, 0)); tube(P['name'] + f'.pen{i}', a, a + V((0, 0, 0.07)), 0.0045, c, rig=rig, bone='spine01')
