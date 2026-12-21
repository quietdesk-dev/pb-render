# K8 stills: part=hero | doctor (turnarounds + close-up checks) | scenes (bed / ER / kitchen with the plate cameras).
import os, sys, math, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector as V, Matrix
import k8lib as K
import people as PP
from k8lib import log, ARGS

PART = ARGS.get('part', 'hero'); RES = float(ARGS.get('res', '1.0'))
HERE = os.path.dirname(os.path.abspath(__file__))
TIMES = {}


def R(name):
    TIMES[name] = round(K.render(os.path.join(K.OUT, name + '.png')), 2)


def objs_of(rig):
    out = [rig]
    for o in bpy.data.objects:
        p = o.parent
        while p is not None:
            if p == rig: out.append(o); break
            p = p.parent
    return out


def show_only(rigs):
    keep = set()
    for r in rigs: keep |= set(objs_of(r))
    for o in bpy.data.objects:
        if o.type in ('MESH', 'ARMATURE'): o.hide_render = o not in keep
    for o in bpy.data.objects:
        if o.name.startswith('prop.'): o.hide_render = o.get('owner') not in [r.name for r in rigs]


def reset_pose(rig):
    for pb in rig.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    rig.pose.bones['head'].scale = (rig.get('head_scale', 1.0),) * 3
    rig.matrix_world = Matrix.Identity(4); PP.UPD()


def turnaround(P, tag):
    rig = P['rig']; reset_pose(rig); PP.neutral(P)
    cam = K.camera((0, -6.2, 0.92), (0, 0, 0.86), lens=float(ARGS.get('lens', '95')))
    K.sun_from_cam(cam)
    for i, ang in enumerate((0, 45, 90, 135, 180)):
        PP.place(rig, V((0, 0, 0)), rz=ang); R(f'{tag}_turn{i}_{ang}')
    # close-up checks (face front + 3/4, hands)
    for ang in (0, 35):
        PP.place(rig, V((0, 0, 0)), rz=ang); hc = PP.head_center(rig)
        c2 = K.camera(hc + V((0, -1.25, 0.02)), hc, lens=85); K.sun_from_cam(c2); R(f'{tag}_face_{ang}')
    PP.place(rig, V((0, 0, 0)), rz=20); w = PP.world_bone(rig, 'wrist.R')
    c3 = K.camera(w + V((0.15, -0.9, 0.12)), w + V((0, 0, -0.06)), lens=85); K.sun_from_cam(c3); R(f'{tag}_hand')
    PP.place(rig, V((0, 0, 0)), rz=0)


# ------------------------------------------------------------------ poses for the scenes
def pose_sit_box(H):
    rig = H['rig']; reset_pose(rig)
    for s, sx in (('L', 1), ('R', -1)):
        hp = PP.H(rig, f'upperleg01.{s}'); kn = hp + V((sx * 0.03, -0.43, 0.0)); an = kn + V((0, 0.02, -0.43))
        PP.two_bone(rig, *PP.LEG[s], an, hp + V((0, -1.0, 0.4))); PP.keep_foot_flat(rig, s)
    for n, d in (('spine03', 4), ('spine02', 3), ('spine01', 3)): PP.rot(rig, n, (1, 0, 0), d)
    C = V((0, -0.33, 1.08))
    for s, sx in (('L', 1), ('R', -1)):
        S = PP.H(rig, f'upperarm01.{s}')
        W = C + V((sx * 0.095, 0.075, -0.045))
        PP.two_bone(rig, *PP.ARM[s], W, S + V((sx * 0.3, 0.25, -0.45)))
        PP.orient_hand(rig, s, V((-sx * 0.38, -0.85, 0.32)), V((-sx, 0.05, 0.1)))
        PP.curl(rig, s, 32, thumb=[10, 22, 18])
    PP.rot(rig, 'neck01', (1, 0, 0), 9); PP.rot(rig, 'head', (1, 0, 0), 13)
    return C


def palm_center(rig, s):
    f, palm = PP.hand_frame(rig, s)
    return (PP.H(rig, f'wrist.{s}') * 0.45 + PP.H(rig, f'finger3-1.{s}') * 0.55) + palm * 0.018


def med_box(H, tag='prop.box'):
    rig = H['rig']
    pl = rig.matrix_world @ palm_center(rig, 'L'); pr = rig.matrix_world @ palm_center(rig, 'R')
    c = (pl + pr) / 2; xa = (pl - pr); w = max(0.06, xa.length - 0.008); xa.normalize()
    za = V((0, 0, 1)); za = (za - xa * za.dot(xa)).normalized(); ya = za.cross(xa)
    Mr = Matrix((xa, ya, za)).transposed().to_4x4(); Mr.translation = c + za * 0.02
    out = []
    for nm, size, off, col in ((tag, (w, 0.05, 0.13), (0, 0, 0), '#2F6BD8'), (tag + '.label', (w * 0.82, 0.004, 0.07), (0, -0.026, 0.0), '#FFFFFF'),
                               (tag + '.cross1', (0.034, 0.004, 0.01), (0, -0.0285, 0.0), '#E23B3B'), (tag + '.cross2', (0.01, 0.004, 0.034), (0, -0.0285, 0.0), '#E23B3B')):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
        for v in bm.verts: v.co = V((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2])) + V(off)
        o = PP.mesh_from_bm(bm, nm); o.matrix_world = Mr.copy()
        if nm == tag:
            bv = o.modifiers.new('bev', 'BEVEL'); bv.width = 0.006; bv.segments = 3
        K.set_mat(o, K.toon_mat(nm + '_m', col)); K.to_ink([o]); o['owner'] = rig.name; out.append(o)
    log(f'box width {w:.3f}')
    return out


def blanket(H, top_y, hexc='#0F5A92'):
    """A drape over the lying patient (world space): heights from raycasts down onto his meshes, smoothed, hanging at the sides."""
    rig = H['rig']; meshes = [o for o in objs_of(rig) if o.type == 'MESH' and not o.hide_render and 'faceball' not in o.name]
    dg = bpy.context.evaluated_depsgraph_get()
    pts = [o.matrix_world @ v.co for o in [H['body']] for v in o.evaluated_get(dg).to_mesh().vertices]
    H['body'].evaluated_get(dg).to_mesh_clear()
    xc = sum(p.x for p in pts) / len(pts); ymin = min(p.y for p in pts); zbed = min(p.z for p in pts) + 0.03
    nx, ny = 26, 40; x0, x1 = xc - 0.47, xc + 0.47; y0, y1 = ymin - 0.12, top_y
    Z = [[zbed] * nx for _ in range(ny)]
    for j in range(ny):
        for i in range(nx):
            x = x0 + (x1 - x0) * i / (nx - 1); y = y0 + (y1 - y0) * j / (ny - 1); best = zbed
            for o in meshes:
                mi = o.matrix_world.inverted(); org = mi @ V((x, y, 3.0)); d = (mi.to_3x3() @ V((0, 0, -1))).normalized()
                hit, loc, n, idx = o.ray_cast(org, d, depsgraph=dg)
                if hit: best = max(best, (o.matrix_world @ loc).z)
            Z[j][i] = best + 0.035
    for it in range(6):
        Z = [[(Z[j][i] * 2 + Z[max(0, j - 1)][i] + Z[min(ny - 1, j + 1)][i] + Z[j][max(0, i - 1)] + Z[j][min(nx - 1, i + 1)]) / 6 for i in range(nx)] for j in range(ny)]
    bm = bmesh.new(); vs = []
    for j in range(ny):
        row = []
        for i in range(nx):
            x = x0 + (x1 - x0) * i / (nx - 1); y = y0 + (y1 - y0) * j / (ny - 1); z = Z[j][i]
            e = min(i, nx - 1 - i)
            if e < 3: z -= (3 - e) * 0.07          # hang over the mattress sides
            row.append(bm.verts.new((x, y, z)))
        vs.append(row)
    for j in range(ny - 1):
        for i in range(nx - 1): bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    o = PP.mesh_from_bm(bm, 'prop.blanket'); o['owner'] = rig.name
    sol = o.modifiers.new('th', 'SOLIDIFY'); sol.thickness = 0.02; sol.offset = 1
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
    PP.prim_mat(o, hexc)
    # folded white sheet band at the top edge
    bm = bmesh.new(); vv = []
    for k, (dy, dz) in enumerate(((-0.09, 0.012), (0.0, 0.02))):
        y = y1 + dy; j = min(ny - 1, max(0, int((y - y0) / (y1 - y0) * (ny - 1))))
        vv.append([bm.verts.new((x0 + (x1 - x0) * i / (nx - 1), y, Z[j][i] + dz - (max(0, 3 - min(i, nx - 1 - i)) * 0.07))) for i in range(nx)])
    for i in range(nx - 1): bm.faces.new((vv[0][i], vv[0][i + 1], vv[1][i + 1], vv[1][i]))
    b = PP.mesh_from_bm(bm, 'prop.sheet'); b['owner'] = rig.name
    sol = b.modifiers.new('th', 'SOLIDIFY'); sol.thickness = 0.012; sol.offset = 1
    sub = b.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 1
    PP.prim_mat(b, '#F2F4F6')
    log(f'blanket x {x0:.2f}..{x1:.2f} y {y0:.2f}..{y1:.2f} zbed {zbed:.2f}')


def pose_lie(H):
    rig = H['rig']; reset_pose(rig); PP.legs_stand(rig, 0.09); PP.arms_down(rig, out=0.11, fwd=-0.03)
    PP.rot(rig, 'neck01', (1, 0, 0), 12); PP.rot(rig, 'head', (1, 0, 0), 14)
    PP.rot(rig, 'neck01', (0, 0, 1), 16); PP.rot(rig, 'head', (0, 0, 1), 20)


def pose_doc_gesture(D):
    rig = D['rig']; reset_pose(rig); PP.legs_stand(rig, 0.12)
    PP.arms_down(rig)
    S = PP.H(rig, 'upperarm01.R')
    PP.two_bone(rig, *PP.ARM['R'], S + V((-0.06, -0.34, -0.27)), S + V((-0.35, 0.15, -0.3)))
    PP.orient_hand(rig, 'R', V((0.15, -0.95, 0.12)), V((0.1, 0, 1)))
    for n in [f'finger{i}-{j}.R' for i in range(1, 6) for j in range(1, 4)]: rig.pose.bones[n].matrix_basis = Matrix.Identity(4)
    PP.curl(rig, 'R', 10, thumb=[0, 5, 5])
    PP.rot(rig, 'neck01', (1, 0, 0), 6); PP.rot(rig, 'head', (1, 0, 0), 8); PP.rot(rig, 'head', (0, 0, 1), 10)


def scenes(H, D):
    meta = {k: json.load(open(os.path.join(HERE, 'plates', k + '.json'))) for k in ('bed_teen_a', 'er_adult_b', 'kitchen2_e')}
    hr, dr = H['rig'], D['rig']
    # 1. bedroom: sitting up holding the medicine box
    m = meta['bed_teen_a']; show_only([hr]); pose_sit_box(H)
    hc = PP.head_center(hr); hip = PP.world_bone(hr, 'upperleg01.L')
    s = max(0.78, min(1.0, (1.14 - 0.61) / (hc.z - hip.z)))
    PP.place(hr, V((0, 0, 0)), s=s); hc = PP.head_center(hr); tgt = K.plate_pt(m, 'head')
    PP.place(hr, tgt - hc, s=s); log(f'bed scale {s:.3f}')
    med_box(H); show_only([hr])
    cam = K.plate_cam(m); K.sun_from_cam(cam); R('scene_bed')
    # 2. ER: lying under the blanket (plate mid layer), doctor beside the bed gesturing to him
    m = meta['er_adult_b']
    for o in bpy.data.objects:
        if o.name.startswith('prop.'): o.hide_render = True
    ls = float(ARGS.get('lie_scale', '0.95')); inc = -90 + float(ARGS.get('incline', '9'))
    pose_lie(H); PP.place(hr, V((0, 0, 0)), rx=inc, s=ls)
    hc = PP.head_center(hr); PP.place(hr, K.plate_pt(m, 'head') - hc + V((0, 0.06, 0.0)), rx=inc, s=ls)
    pose_doc_gesture(D); ft = K.plate_pt(m, 'docFeet'); ft.z = 0
    PP.place(dr, ft + V((0.05, 0, 0)), rz=90)
    show_only([hr, dr])
    for o in bpy.data.objects:
        if o.name.startswith('prop.'): o.hide_render = True
    if ARGS.get('blanket3d', '0') == '1':
        blanket(H, PP.world_bone(hr, 'spine02').y)
        for o in bpy.data.objects:
            if o.name in ('prop.blanket', 'prop.sheet'): o.hide_render = False
    for o in objs_of(hr):
        if 'shoes' in o.name: o.hide_render = True     # the plate blanket covers his legs; feet never poke out past the bed end
    cam = K.plate_cam(m); K.sun_from_cam(cam); R('scene_er')
    # 3. kitchen: standing 3/4 idle
    m = meta['kitchen2_e']; show_only([hr])
    for o in bpy.data.objects:
        if o.name.startswith('prop.'): o.hide_render = True
    reset_pose(hr); PP.neutral(H)
    hc = PP.head_center(hr); tgt = K.plate_pt(m, 'fridgeHead'); s = tgt.z / hc.z
    cam = K.plate_cam(m); cp = cam.location; d = cp - tgt
    rz = math.degrees(math.atan2(d.x, -d.y)) + float(ARGS.get('turn', '38'))
    PP.place(hr, V((tgt.x, tgt.y, 0)), rz=rz, s=s); log(f'kitchen scale {s:.3f} rz {rz:.1f}')
    K.sun_from_cam(cam); R('scene_kitchen')


# ------------------------------------------------------------------ main
K.mpfb(); K.clear_scene(); sc = K.scene_setup(res=RES)
t0 = time.time()
if PART in ('hero', 'scenes'):
    H = PP.build(PP.HERO); PP.hoodie_extras(H); H['rig']['head_scale'] = PP.HERO['head_scale']
if PART in ('doctor', 'scenes'):
    D = PP.build(PP.DOCTOR); PP.coat_extras(D); D['rig']['head_scale'] = PP.DOCTOR['head_scale']
log(f'BUILD {time.time() - t0:.1f}s')
if PART == 'hero': turnaround(H, 'hero')
if PART == 'doctor': turnaround(D, 'doctor')
if PART == 'scenes':
    scenes(H, D)
json.dump(TIMES, open(os.path.join(K.OUT, f'times_{PART}.json'), 'w'), indent=1)
log('TIMES', TIMES)
K.done()
