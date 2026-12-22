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
            if sum(g.weight for g in v.groups if g.group in gi) > thr and (test is None or test(src.matrix_world @ v.co)): keep.add(v.index)
        if len(keep) < 12: continue
        o = src.copy(); o.data = src.data.copy(); o.name = f'wear.{name}.{src.name[:30]}'
        for col in src.users_collection: col.objects.link(o)
        o.parent = src.parent; o.matrix_parent_inverse = src.matrix_parent_inverse.copy(); o.matrix_world = src.matrix_world.copy()
        for m in list(o.modifiers):
            if m.type == 'MASK': o.modifiers.remove(m)
        bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in keep], context='VERTS'); nf = len(bm.faces); bm.to_mesh(o.data); bm.free()
        dp = o.modifiers.new('wear', 'DISPLACE'); dp.strength = off; dp.mid_level = 0.0
        PP.prim_mat(o, hexc); out.append(o); log(f'  wear {name}: {src.name} {nf} faces')
    assert out, f'wear {name}: nothing under {keys}'
    return out


def along(b0, b1, lo, hi, tail1=False):
    """rest-pose test: the point's fraction along b0.head -> b1.head lies in [lo, hi]"""
    a = PP.world_bone(X.rig, b0); b = PP.world_bone(X.rig, b1, tail1); d = b - a; L2 = d.length_squared
    return lambda q: lo <= (q - a).dot(d) / L2 <= hi


def top_mesh(): return next(o for o in X.P['meshes'] if any(k in o.name.lower() for k in ('sweater', 'shirt', 'top', 'tee', 'casualsuit')) and gsum(o, ('spine01',), None))


def surfs(p, d):
    """nearest hit on any clothes / body mesh, coming from outside along d"""
    best = None
    for o in X.P['meshes'] + [X.P['body']]:
        if o.hide_viewport or any(k in o.name.lower() for k in ('hair', 'eye', 'brow', 'lash')): continue
        h = PP.surf(o, p, d)
        if h is not None and (best is None or (h - p).dot(d) < (best - p).dot(d)): best = h
    return best


def ribbon(name, pts, w, hexc, bone):
    """flat strap through pts = [(point, outward normal)]"""
    bm = bmesh.new(); row = []; n = len(pts)
    for i, (p, nn) in enumerate(pts):
        t = (pts[min(n - 1, i + 1)][0] - pts[max(0, i - 1)][0]).normalized(); a = t.cross(nn).normalized()
        row.append([bm.verts.new(p + a * w / 2 + nn * 0.011), bm.verts.new(p - a * w / 2 + nn * 0.011), bm.verts.new(p - a * w / 2 + nn * 0.001), bm.verts.new(p + a * w / 2 + nn * 0.001)])
    for r, q in zip(row, row[1:]):
        for j in range(4): bm.faces.new((r[j], r[(j + 1) % 4], q[(j + 1) % 4], q[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = PP.mesh_from_bm(bm, name); PP.prim_mat(o, hexc); PP.bone_parent(o, X.rig, bone); return o


ARM = ('lowerarm', 'wrist', 'metacarpal')


def w_cast(s): return lambda: shell('cast', ARM, s, 0.013, '#EEF0F3')


WEAR['cast'] = w_cast('L'); WEAR['cast_r'] = w_cast('R')


def w_splint():
    shell('splint', ARM, 'L', 0.012, '#55657C')
    for k, t in enumerate((0.15, 0.5, 0.85)): shell(f'band{k}', ('lowerarm', 'wrist'), 'L', 0.017, '#E9ECF1', test=along('lowerarm01.L', 'wrist.L', t - 0.07, t + 0.07))


WEAR['splint'] = w_splint
WEAR['wristbrace'] = lambda: (shell('wb', ARM, 'R', 0.009, '#33373F', test=along('lowerarm01.R', 'wrist.R', 0.62, 1.32)), shell('wbs', ARM, 'R', 0.013, '#8D96A5', test=along('lowerarm01.R', 'wrist.R', 0.78, 0.90)))
WEAR['handbandage'] = lambda: shell('hb', ('wrist', 'metacarpal'), 'R', 0.007, '#F1EFE8')
WEAR['bandage'] = lambda: shell('fb', ('finger2', 'finger3'), 'L', 0.006, '#F1EFE8')
WEAR['fingersplint'] = lambda: shell('fs', ('finger2',), 'R', 0.007, '#C9D2DE')


def w_leg(s, col, band=None, t0=-0.02):
    ts = along(f'lowerleg01.{s}', f'foot.{s}', t0, 1.6)
    shell('leg', ('lowerleg', 'foot', 'toe'), s, 0.016, col, test=ts)
    if band:
        for k, t in enumerate((0.42, 0.62, 0.82)): shell(f'legb{k}', ('lowerleg', 'foot'), s, 0.022, band, test=along(f'lowerleg01.{s}', f'foot.{s}', t - 0.035, t + 0.035))


WEAR['legcast'] = lambda: w_leg('R', '#EEF0F3')
WEAR['boot'] = lambda: w_leg('R', '#3A3F48', '#9AA3B2', t0=0.30)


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
        X.wprops.append(ribbon(f'wear.tape{sg}', pts, 0.034, '#B9BFC9', 'spine01'))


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
            zc = ctr - UP * (0.0 if a > 0 else 0.0); h = surfs(zc + dr * 0.45, -dr)
            if h is not None and (h - zc).length < 0.26: pts.append((h, dr))
        pts2 = []
        f = V((0, -1, 0))
        for k in range(1, 7):
            p = V((sh.x + sx * (0.088 + 0.045 * k / 6), 0, pts[-1][0].z - 0.026 * k)); h = surfs(p + f * 0.45, -f)
            if h is not None: pts2.append((h, f))
        ribbon(f'wear.strap{sx}', pts + pts2, 0.042, '#7E2A1C' if n == 1 else '#22548C', 'spine01')


WEAR['backpack'] = lambda: w_pack(1); WEAR['backpacks2'] = lambda: w_pack(2)


# ---- sling: the left forearm lies across the belly in a cloth trough, a strap runs to the neck
WEAR['sling'] = lambda: shell('sling', ('lowerarm', 'wrist', 'metacarpal'), 'L', 0.021, '#3E62AE', thr=0.45)


def wp_sling():
    ch = wb('spine03'); p = ch + X.F * (X.belly_fwd + 0.055) + UP * 0.045 - X.Lf * 0.045; fd = (-X.Lf * 0.93 + X.F * 0.10 + UP * 0.28).normalized()
    ik('L', palm_to_wrist(p, fd), 1.0, fd, -X.F, pole=wb('upperarm01.L') + X.Lf * 0.22 - UP * 0.35 - X.F * 0.05); fing('L', base=16, live=1.5)


WPOSE['sling'] = wp_sling


def wl_sling():
    out = []; F = X.F; nk = wb('neck01')
    for nm, a, b in (('a', wb('wrist.L') - X.Lf * 0.01, nk - X.Lf * 0.062 + UP * 0.02), ('b', wb('lowerarm01.L') + F * 0.03, nk + X.Lf * 0.062 + UP * 0.02)):
        pts = []
        for k in range(13):
            q = a.lerp(b, 0.04 + 0.96 * k / 12); h = surfs(q + F * 0.45, -F); 
            if h is not None: pts.append((h + F * 0.002, F))
        out.append(ribbon(f'wear.slstrap{nm}', pts, 0.036, '#3E62AE', 'spine01'))
    return out


WLATE['sling'] = wl_sling
