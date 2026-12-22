# K10 costume variants ("WEARABLES" in CLIP-NEEDS.md). Executed inside k10.py's namespace. spec option wear='sling' -> WEAR[name]() builds it on the rest pose
# (right after build_char); WPOSE[name]() overrides an arm after the act (every frame); WLATE[name]() builds on the frame-0 pose.
WEAR, WPOSE, WLATE = {}, {}, {}


def gsum(o, keys, s):
    return {g.index for g in o.vertex_groups if any(g.name.lower().startswith(k) for k in keys) and (s is None or g.name.endswith('.' + s) or f'.{s}' in g.name)}


def shell(name, keys, s, off, hexc, test=None, objs=None, thr=0.5):
    """A skin over whatever covers those bones (sleeve, hand, trouser leg, shoe): copied faces, pushed out by `off`, one flat colour. Deforms with the rig."""
    out = []
    for src in objs or X.P['meshes'] + [X.P['body']]:
        if src.type != 'MESH' or any(k in src.name.lower() for k in ('hair', 'brow', 'lash', 'eye', 'poly', 'teeth', 'tongue')) or any(o.name.startswith(f'wear.{name}.{src.name[:30]}') for o in out): continue
        gi = gsum(src, keys, s)
        if not gi: continue
        keep = set()
        for v in src.data.vertices:
            if sum(g.weight for g in v.groups if g.group in gi) > thr: keep.add(v.index)
        if len(keep) < 12: continue
        o = src.copy(); o.data = src.data.copy(); o.name = f'wear.{name}.{src.name[:30]}'
        for col in src.users_collection: col.objects.link(o)
        o.parent = src.parent; o.matrix_parent_inverse = src.matrix_parent_inverse.copy(); o.matrix_world = src.matrix_world.copy()
        for m in list(o.modifiers):
            if m.type == 'MASK' and m.vertex_group != 'body': o.modifiers.remove(m)   # 'body' hides MakeHuman's helper shapes (the skirt)
        bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in keep], context='VERTS'); 
        if test is not None: bcut(bm, o.matrix_world, test.pt(test.lo), -test.d); bcut(bm, o.matrix_world, test.pt(test.hi), test.d)   # clean straight ends
        nf = len(bm.faces); bm.to_mesh(o.data); bm.free()
        dp = o.modifiers.new('wear', 'DISPLACE'); dp.strength = off; dp.mid_level = 0.0
        PP.prim_mat(o, hexc); out.append(o); log(f'  wear {name}: {src.name} {nf} faces')
    assert out, f'wear {name}: nothing under {keys}'
    return out


class along:
    """the slice lo..hi of the way b0.head -> b1.head (rest pose)"""
    def __init__(self, b0, b1, lo, hi):
        a, b = PP.world_bone(X.rig, b0), PP.world_bone(X.rig, b1); self.a = a; self.d = b - a; self.lo, self.hi = lo, hi

    def f(self, q): return (q - self.a).dot(self.d) / self.d.length_squared
    def pt(self, t): return self.a + self.d * t


def bcut(bm, M, co, no):
    """cut the mesh at a world plane and drop the side `no` points to"""
    Mi = M.inverted(); g = list(bm.verts) + list(bm.edges) + list(bm.faces)
    if g: bmesh.ops.bisect_plane(bm, geom=g, plane_co=Mi @ co, plane_no=(M.to_3x3().transposed() @ V(no)).normalized(), dist=1e-6, clear_outer=True)


def skin_like(o, src):
    """let a strap bend with the clothes: weights of the nearest cloth vertex"""
    from mathutils.kdtree import KDTree
    kd = KDTree(len(src.data.vertices))
    for v in src.data.vertices: kd.insert(src.matrix_world @ v.co, v.index)
    kd.balance(); nm = {g.index: g.name for g in src.vertex_groups}; bones = {b.name for b in X.rig.data.bones}; mw = o.matrix_world.copy()
    for v in o.data.vertices:
        k = kd.find(mw @ v.co)[1]
        for g in src.data.vertices[k].groups:
            if nm[g.group] in bones and g.weight > 0.01: (o.vertex_groups.get(nm[g.group]) or o.vertex_groups.new(name=nm[g.group])).add([v.index], g.weight, 'REPLACE')
    o.parent = X.rig; o.parent_type = 'OBJECT'; o.matrix_world = mw
    ms = next(m for m in src.modifiers if m.type == 'ARMATURE'); m = o.modifiers.new('arm', 'ARMATURE'); m.object = X.rig; m.use_deform_preserve_volume = ms.use_deform_preserve_volume


def top_mesh():
    c = [o for o in X.P['meshes'] if gsum(o, ('spine01',), None) and not any(k in o.name.lower() for k in ('casualsuit', 'pants', 'shoe', 'hair', 'eye', 'brow', 'lash', 'body', 'poly', 'teeth', 'tongue'))]
    assert c, ('no top', [o.name for o in X.P['meshes']]); return max(c, key=lambda o: len(o.data.vertices))


def surfs(p, d, only=None):
    """nearest hit on any clothes / body mesh, coming from outside along d"""
    best = None
    for o in only or X.P['meshes'] + [X.P['body']]:
        if o.hide_viewport or any(k in o.name.lower() for k in ('hair', 'eye', 'brow', 'lash')): continue
        h = PP.surf(o, p, d)
        if h is not None and (best is None or (h - p).dot(d) < (best - p).dot(d)): best = h
    return best


def ribbon(name, pts, w, hexc, bone, off=0.011):
    """flat strap through pts = [(point, outward normal)]"""
    bm = bmesh.new(); row = []; n = len(pts)
    for i, (p, nn) in enumerate(pts):
        t = (pts[min(n - 1, i + 1)][0] - pts[max(0, i - 1)][0]).normalized(); a = t.cross(nn).normalized()
        row.append([bm.verts.new(p + a * w / 2 + nn * off), bm.verts.new(p - a * w / 2 + nn * off), bm.verts.new(p - a * w / 2 + nn * 0.001), bm.verts.new(p + a * w / 2 + nn * 0.001)])
    for r, q in zip(row, row[1:]):
        for j in range(4): bm.faces.new((r[j], r[(j + 1) % 4], q[(j + 1) % 4], q[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = PP.mesh_from_bm(bm, name); PP.prim_mat(o, hexc)
    if bone == 'cloth': skin_like(o, top_mesh())
    else: PP.bone_parent(o, X.rig, bone)
    return o


ARM = ('lowerarm', 'wrist', 'metacarpal')


def w_cast(s): return lambda: shell('cast', ARM, s, 0.013, '#EEF0F3')


WEAR['cast'] = w_cast('L'); WEAR['cast_r'] = w_cast('R')


def w_splint():
    shell('splint', ARM, 'L', 0.012, '#55657C')
    for k, t in enumerate((0.15, 0.5, 0.85)): shell(f'band{k}', ('lowerarm', 'wrist'), 'L', 0.017, '#E9ECF1', test=along('lowerarm01.L', 'wrist.L', t - 0.07, t + 0.07))


WEAR['splint'] = w_splint
WEAR['wristbrace'] = lambda: (shell('wb', ARM, 'R', 0.009, '#33373F', test=along('lowerarm01.R', 'wrist.R', 0.62, 1.30)), shell('wbs', ARM, 'R', 0.013, '#8D96A5', test=along('lowerarm01.R', 'wrist.R', 0.78, 0.90)))
WEAR['handbandage'] = lambda: shell('hb', ('wrist', 'metacarpal'), 'R', 0.007, '#F1EFE8')
WEAR['bandage'] = lambda: shell('fb', ('finger2', 'finger3'), 'L', 0.006, '#F1EFE8')
WEAR['fingersplint'] = lambda: shell('fs', ('finger2',), 'R', 0.007, '#C9D2DE')


def w_leg(s, col, band=None, t0=0.02):
    """The trouser leg is cut off just inside the boot / cast, which is built on the leg itself (the wide trouser leg made a bell)."""
    a, b = f'lowerleg01.{s}', f'foot.{s}'; ts = along(a, b, t0, 9.0); body = X.P['body']; sx = 1 if s == 'L' else -1
    shoes = [o for o in X.P['meshes'] if 'shoe' in o.name.lower() or 'boot' in o.name.lower() or 'sneaker' in o.name.lower()]
    shell('leg', ('lowerleg', 'upperleg02'), s, 0.024, col, test=along(a, b, t0, 1.02), objs=[body], thr=0.3)
    shell('shoe', ('foot', 'toe', 'lowerleg'), s, 0.010, col, objs=shoes or None)
    if band:
        for k, t in enumerate((0.45, 0.63, 0.81)): shell(f'legb{k}', ('lowerleg',), s, 0.030, band, test=along(a, b, t - 0.045, t + 0.045), objs=[body], thr=0.3)
    for o in X.P['meshes']:
        if not any(k in o.name.lower() for k in ('casualsuit', 'pants', 'jeans')): continue
        gi = gsum(o, ('lowerleg', 'foot'), s); bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
        side = {v.index for v in o.data.vertices if (o.matrix_world @ v.co).x * sx > 0 and any(g.group in gi and g.weight > 0.2 for g in v.groups)}
        vs = [v for v in bm.verts if v.index in side]; es = [e for e in bm.edges if all(v.index in side for v in e.verts)]; fs = [f for f in bm.faces if all(v.index in side for v in f.verts)]
        co = o.matrix_world.inverted() @ ts.pt(t0 + 0.05); no = (o.matrix_world.to_3x3().transposed() @ ts.d).normalized()
        bmesh.ops.bisect_plane(bm, geom=vs + es + fs, plane_co=co, plane_no=no, dist=1e-6, clear_outer=True); bm.to_mesh(o.data); bm.free(); log(f'  trouser leg cut on {o.name}')


WEAR['legcast'] = lambda: w_leg('R', '#EEF0F3', t0=0.10)
WEAR['boot'] = lambda: w_leg('R', '#3A3F48', '#9AA3B2', t0=0.32)


def w_neck(lo, hi, off, col, nm):
    a = PP.world_bone(X.rig, 'neck01'); b = PP.world_bone(X.rig, 'head'); z0, z1 = a.z + (b.z - a.z) * lo, a.z + (b.z - a.z) * hi
    r = 0.066; bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=36, radius1=r + off, radius2=r + off * 0.75, depth=z1 - z0)
    c = a.lerp(b, (lo + hi) / 2)
    o = PP.mesh_from_bm(bm, 'wear.' + nm); o.matrix_world = Matrix.Translation(c) @ V((0, 0, 1)).rotation_difference((b - a).normalized()).to_matrix().to_4x4() @ Matrix.Diagonal((1.0, 1.1, 1.0, 1.0))
    bv = o.modifiers.new('bv', 'BEVEL'); bv.width = min(0.008, (z1 - z0) * 0.3); bv.segments = 3; PP.prim_mat(o, col); PP.bone_parent(o, X.rig, 'neck02' if 'neck02' in X.rig.pose.bones else 'neck01'); return o


WEAR['neckbrace'] = lambda: w_neck(0.02, 0.98, 0.022, '#EFE9DC', 'neckbrace')


def w_bell():
    w_neck(0.12, 0.34, 0.012, '#C4342F', 'ribbon'); a = PP.world_bone(X.rig, 'neck01'); f = V((0, -1, 0))
    h = surfs(a - UP * 0.055 + f * 0.3, -f); c = h + f * 0.026
    X.wprops += [PP.blob('wear.bell', c, (0.027, 0.027, 0.029), '#E8B62E', rig=X.rig, bone='spine01'), PP.blob('wear.bellslot', c + f * 0.0235 - UP * 0.010, (0.017, 0.006, 0.004), '#4A3510', rig=X.rig, bone='spine01')]


WEAR['bell'] = w_bell


def w_clock():
    f = V((0, -1, 0)); a = PP.world_bone(X.rig, 'spine01') - UP * 0.03; c = surfs(a + f * 0.4, -f) + f * 0.026; rx = Matrix.Rotation(math.radians(90), 4, 'X')

    def disc(nm, r, d, p, col):
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=40, radius1=r, radius2=r, depth=d); o = PP.mesh_from_bm(bm, nm); o.matrix_world = Matrix.Translation(p) @ rx
        bv = o.modifiers.new('bv', 'BEVEL'); bv.width = 0.004; bv.segments = 2; PP.prim_mat(o, col); PP.bone_parent(o, X.rig, 'spine01'); return o
    X.wprops += [disc('wear.clock', 0.074, 0.044, c, '#D23B34'), disc('wear.face', 0.060, 0.010, c + f * 0.021, '#FAF7EE')]
    for sx in (-1, 1): PP.blob(f'wear.cb{sx}', c + V((sx * 0.044, 0, 0.074)), (0.026, 0.020, 0.018), '#C9CED6', rig=X.rig, bone='spine01', rot=(0, sx * 0.5, 0))
    box('wear.h1', (0.007, 0.036, 0.004), c + f * 0.028 + V((0, 0, 0.016)), f, UP, '#22252B', bone='spine01', bev=0.001); box('wear.h2', (0.006, 0.044, 0.004), c + f * 0.029 + V((0.014, 0, 0.012)), f, UP * 0.6 + V((0.9, 0, 0)), '#22252B', bone='spine01', bev=0.001)
    for sg in (-1, 1):   # tape, crossing under the clock onto the sweater
        pts = []
        for k in range(9):
            q = (k / 8 - 0.5) * 0.30; p = a + V((q, 0, q * sg * 0.62)); h = surfs(p + f * 0.4, -f)
            if h is not None: pts.append((h, f))
        X.wprops.append(ribbon(f'wear.tape{sg}', pts, 0.034, '#B9BFC9', 'cloth'))


WEAR['clock'] = w_clock


def w_pack(n=1):
    bk = V((0, 1, 0)); sh = (PP.world_bone(X.rig, 'upperarm01.L') + PP.world_bone(X.rig, 'upperarm01.R')) / 2; c0 = V((sh.x, sh.y, sh.z - 0.17)); y = surfs(c0 + bk * 0.4, -bk).y
    d = 0.17
    for i in range(n):
        col, dk = (('#C8452F', '#9E3221'), ('#2F6FB5', '#22548C'))[i]; c = V((sh.x, y + 0.012 + d / 2 + i * (d + 0.03), c0.z - 0.02 * i))
        X.wprops += [box(f'wear.pack{i}', (0.31, 0.44, d), c, bk, UP, col, bone='spine02' if 'spine02' in X.rig.pose.bones else 'spine03', bev=0.055),
                     box(f'wear.pocket{i}', (0.23, 0.17, 0.05), c + bk * (d / 2 + 0.012) - UP * 0.10, bk, UP, dk, bone='spine02' if 'spine02' in X.rig.pose.bones else 'spine03', bev=0.022)]
    for sx in (-1, 1):
        pts = []; ctr = V((sx * 0.088 + sh.x, sh.y, sh.z - 0.045))
        for k in range(17):
            a = math.radians(150 - k * 195 / 16); dr = V((0, -math.cos(a) * -1, math.sin(a)))   # behind the shoulder, over it, down the chest
            zc = ctr - UP * (0.0 if a > 0 else 0.0); h = surfs(zc + dr * 0.45, -dr, [top_mesh()])
            if h is not None and (h - zc).length < 0.26: pts.append((h, dr))
        pts2 = []
        f = V((0, -1, 0))
        for k in range(1, 7):
            p = V((sh.x + sx * (0.088 + 0.045 * k / 6), 0, pts[-1][0].z - 0.026 * k)); h = surfs(p + f * 0.45, -f, [top_mesh()])
            if h is not None: pts2.append((h, f))
        ribbon(f'wear.strap{sx}', pts + pts2, 0.042, '#7E2A1C' if n == 1 else '#22548C', 'cloth', off=0.026)


WEAR['backpack'] = lambda: w_pack(1); WEAR['backpacks2'] = lambda: w_pack(2)


# ---- sling: the left forearm lies across the belly in a cloth trough, a strap runs to the neck
WEAR['sling'] = lambda: shell('sling', ('lowerarm', 'wrist'), 'L', 0.021, '#3E62AE', thr=0.45)


def torso_axes():
    if X.base != 'bedsit': return UP, X.F
    ut = (wb('neck01') - wb('spine04')).normalized(); f = (X.F - ut * X.F.dot(ut)).normalized(); return ut, f


def wp_sling():
    ut, f = torso_axes(); bed = X.base == 'bedsit'; ch = wb('spine03')
    p = ch + f * (X.belly_fwd + (0.075 if bed else 0.055)) + ut * (0.10 if bed else 0.045) - X.Lf * 0.045; fd = (-X.Lf * 0.93 + f * 0.10 + ut * 0.28).normalized()
    ik('L', palm_to_wrist(p, fd), 1.0, fd, -f, pole=wb('upperarm01.L') + X.Lf * 0.22 - ut * 0.35 - f * 0.05); fing('L', base=16, live=1.5)


WPOSE['sling'] = wp_sling


def wl_sling():
    out = []; ut, f = torso_axes(); nk = wb('neck01'); tp = [top_mesh()]
    for nm, a, b in (('a', wb('wrist.L') - X.Lf * 0.01, nk - X.Lf * 0.066), ('b', wb('lowerarm01.L') + f * 0.03, nk + X.Lf * 0.066)):
        fa = a.dot(f) + 0.03; pts = []
        for k in range(15):
            t = 0.03 + 0.95 * k / 14; q = a.lerp(b, t); h = surfs(q + f * 0.45, -f, tp)
            if h is None: continue
            d = max(h.dot(f), lerp(fa, nk.dot(f) + 0.05, min(1.0, t * 1.4)) if t < 0.7 else -9); pts.append((h + f * (d - h.dot(f) + 0.003), f))   # hangs free from the arm, then lies on the chest
        out.append(ribbon(f'wear.slstrap{nm}', pts, 0.036, '#3E62AE', 'spine01'))
    return out


WLATE['sling'] = wl_sling
