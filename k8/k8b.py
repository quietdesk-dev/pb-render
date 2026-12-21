# K8b: the same ~8 s moving test in two looks (A realistic / B cartoony), people rendered transparent for our 2D plates.
#   part = "<A|B>:<f0>-<f1>"  frames f0..f1-1 (15 fps)   |  "<A|B>:stills"  turnaround + face/neck/blink checks
#   args: res=1 step=1 samples=16
# Motion: Mixamo clips decrypted by the workflow into $MX_DIR (never written to out/). Retarget by bone direction onto the MPFB rig.
import os, sys, math, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector as V, Matrix, Quaternion
from mathutils.kdtree import KDTree
import k8lib as K
import people as PP
from k8lib import log, ARGS

PART = ARGS.get('part', 'A:stills'); LOOK, WHAT = PART.split(':', 1) if ':' in PART else ('A', PART)   # K10 imports this module
RES = float(ARGS.get('res', '1.0')); STEP = int(ARGS.get('step', '1'))
HERE = os.path.dirname(os.path.abspath(__file__)); MX = os.environ.get('MX_DIR', '')
FPS = 15; NF = int(ARGS.get('frames', '120'))
TIMES = {}; UPD = PP.UPD


def R(name):
    TIMES[name] = round(K.render(os.path.join(K.OUT, name + '.png')), 2)


# ------------------------------------------------------------------ the two looks
def look_params(base, look, who):
    P = dict(base); P['flat_skin'] = True; P['facemix'] = 1.0; P['iris'] = '#6E4628' if who == 'hero' else '#4E3422'
    lips = [t for t in base['targets'] if t[0].startswith('mouth-')]
    if who == 'hero':
        P['clothes'] = ["male_casualsuit02/male_casualsuit02.mhclo", "toigo_fisherman_sweater", "shoes05/shoes05.mhclo"]; P['jeans_only'] = True
        if look == 'A':
            P['targets'] = lips + [("measure-neck-circ-incr", 0.1), ("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)]; P['head_scale'] = 1.0
        else:
            P['targets'] = lips + [("head-scale-vert-incr", 0.12), ("head-round", 0.35), ("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0),
                                   ("measure-neck-circ-incr", 0.2)]
            P['head_scale'] = 1.2
    else:
        if look == 'A':
            P['targets'] = lips + [("head-square", 0.3), ("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)]; P['head_scale'] = 1.0
        else:
            P['targets'] = lips + [("head-square", 0.2), ("head-scale-vert-incr", 0.08), ("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)]
            P['head_scale'] = 1.18
    return P


def skin_like(o, src, rig):
    """Give a rigid extra (pocket patch) the clothing's bone weights so it deforms with the coat."""
    sv = src.data.vertices; kd = KDTree(len(sv)); mw = src.matrix_world
    for v in sv: kd.insert(mw @ v.co, v.index)
    kd.balance(); names = {g.index: g.name for g in src.vertex_groups}
    for v in o.data.vertices:
        _, idx, _ = kd.find(o.matrix_world @ v.co)
        gs = [(names[g.group], g.weight) for g in sv[idx].groups if not any(k in names[g.group] for k in ('arm', 'wrist', 'finger', 'clavicle', 'shoulder', 'hand'))]
        tot = sum(w for _, w in gs)
        if tot < 1e-4: gs, tot = [('spine03', 1.0)], 1.0
        for nm, wgt in gs:
            vg = o.vertex_groups.get(nm) or o.vertex_groups.new(name=nm); vg.add([v.index], wgt / tot, 'REPLACE')
    am = o.modifiers.new('arm', 'ARMATURE'); am.object = rig
    o.modifiers.move(len(o.modifiers) - 1, 0)


def flat_head(P):
    """The whole head in flat skin (emission = exactly the lit skin tone): no shadow shapes on faces, only the ink lines."""
    body, rig = P['body'], P['rig']; co = PP.rest_coords(body); hz = PP.RS(rig)['head'][1].z
    cut = hz - float(ARGS.get('flat_below', '0.11')); mats = body.data.materials
    mats.append(K.toon_mat(P['name'] + '_skinflat', P['skin'], emit=True)); i_s = len(mats) - 1
    mats.append(K.toon_mat(P['name'] + '_lipsflat', P['lips'], emit=True)); i_l = len(mats) - 1
    n = 0
    for p in body.data.polygons:
        if all(co[v].z > cut for v in p.vertices):
            p.material_index = i_l if p.material_index == 1 else i_s; n += 1
    for o in P['meshes']:
        if K.mpfb()['OS'].get_object_type(o) == 'Eyebrows':
            K.set_mat(o, K.toon_mat(o.name + '_mf', P['brow'], alpha_img=K.first_image(o), emit=True))
    log(f'  flat head: {n} faces')


def trim_jeans(P):
    top = next((o for o in P['meshes'] if 'sweater' in o.name), None); jn = next((o for o in P['meshes'] if 'casualsuit' in o.name), None)
    if not top or not jn: return
    hem = min((top.matrix_world @ v.co).z for v in top.data.vertices)
    bm = bmesh.new(); bm.from_mesh(jn.data)
    dead = [v for v in bm.verts if (jn.matrix_world @ v.co).z > hem + float(ARGS.get('jeans_over', '0.02'))]
    bmesh.ops.delete(bm, geom=dead, context='VERTS'); bm.to_mesh(jn.data); bm.free()
    for o in (top, jn):
        dp = o.modifiers.new('fat', 'DISPLACE'); dp.strength = float(ARGS.get('cloth_fat', '0.004')); dp.mid_level = 0.0
    log(f'  jeans trimmed above {hem + 0.02:.2f} m ({len(dead)} verts)')


def hide_pants_under_coat(P):
    o = next(o for o in P['meshes'] if 'suit' in o.name and 'boots' not in o.name)
    names = [m.name for m in o.data.materials]
    ic = next(i for i, n in enumerate(names) if n.endswith(P['coat'])); ip = next(i for i, n in enumerate(names) if n.endswith(P['pants']))
    co = [(o.matrix_world @ v.co) for v in o.data.vertices]
    hem = min(co[v].z for p in o.data.polygons if p.material_index == ic for v in p.vertices)
    n = 0
    for p in o.data.polygons:
        if p.material_index == ip and all(co[v].z > hem + 0.03 for v in p.vertices): p.material_index = ic; n += 1
    log(f'  pants under the coat -> coat colour: {n} faces (hem {hem:.2f})')


def build(who):
    P = look_params(PP.HERO if who == 'hero' else PP.DOCTOR, LOOK, who)
    P = PP.build(P); P['rig']['head_scale'] = P['head_scale']
    flat_head(P)
    if who == 'hero': trim_jeans(P)
    if who == 'doctor': hide_pants_under_coat(P)
    if who == 'doctor':
        PP.coat_extras(P); suit = next(o for o in P['meshes'] if 'suit' in o.name and 'boots' not in o.name)
        for o in list(bpy.data.objects):
            if o.name.startswith('doctor.pocket') or o.name.startswith('doctor.chestpocket'): skin_like(o, suit, P['rig'])
        for o in list(bpy.data.objects):
            if o.name.startswith('doctor.pen'): bpy.data.objects.remove(o, do_unlink=True)
    P['browobj'] = brow_keys(P)
    return P


def brow_keys(P):
    """Shape keys on the brow strip: 'worry' (inner ends up) and 'raise' (both up)."""
    o = next((o for o in P['meshes'] if K.mpfb()['OS'].get_object_type(o) == 'Eyebrows'), None)
    if o is None: log('  no brow mesh'); return None
    o.shape_key_add(name='Basis'); ax = [abs(v.co.x) for v in o.data.vertices]; a0, a1 = min(ax), max(ax)
    kw = o.shape_key_add(name='worry'); kr = o.shape_key_add(name='raise')
    for v in o.data.vertices:
        k = 1 - (abs(v.co.x) - a0) / max(1e-4, a1 - a0); sg = 1 if v.co.x > 0 else -1
        kw.data[v.index].co = v.co + V((-sg * 0.002 * k, 0, 0.008 * k * k - 0.0015 * (1 - k)))
        kr.data[v.index].co = v.co + V((0, 0, 0.006))
    log(f'  brow keys on {o.name}')
    return o


def brows(P, worry=0.0, raise_=0.0):
    o = P.get('browobj')
    if o is None or not o.data.shape_keys: return
    kb = o.data.shape_keys.key_blocks; kb['worry'].value = max(0, min(1, worry)); kb['raise'].value = max(0, min(1, raise_))


def objs_of(rig):
    out = [rig]
    for o in bpy.data.objects:
        p = o.parent
        while p is not None:
            if p == rig: out.append(o); break
            p = p.parent
    return out


def meshes(flag):
    for o in bpy.data.objects:
        if o.type == 'MESH': o.hide_viewport = not flag
    UPD()


def reset_pose(rig):
    for pb in rig.pose.bones:
        pb.rotation_mode = 'QUATERNION'; pb.matrix_basis = Matrix.Identity(4)
    rig.pose.bones['head'].scale = (rig.get('head_scale', 1.0),) * 3
    rig.matrix_world = Matrix.Identity(4); UPD()


# ------------------------------------------------------------------ Mixamo import + retarget (by bone direction, T-pose offsets)
MAP = {'Hips': 'root', 'Spine': 'spine04', 'Spine1': 'spine03', 'Spine2': 'spine01', 'Neck': 'neck01', 'Head': 'head'}
for _s, _S in (('Left', 'L'), ('Right', 'R')):
    MAP.update({f'{_s}Shoulder': f'clavicle.{_S}', f'{_s}Arm': f'upperarm01.{_S}', f'{_s}ForeArm': f'lowerarm01.{_S}', f'{_s}Hand': f'wrist.{_S}',
                f'{_s}UpLeg': f'upperleg01.{_S}', f'{_s}Leg': f'lowerleg01.{_S}', f'{_s}Foot': f'foot.{_S}', f'{_s}ToeBase': f'toes.{_S}'})
RIGD = {}


def rig_data(rig):
    if rig.name in RIGD: return RIGD[rig.name]
    topo = []

    def rec(b):
        topo.append(b.name)
        for c in b.children: rec(c)
    for b in rig.data.bones:
        if b.parent is None: rec(b)
    rest = {b.name: b.matrix_local.copy() for b in rig.data.bones}
    d = dict(topo=topo, rest=rest, inv={k: m.inverted() for k, m in rest.items()})
    lids = sorted(b.name for b in rig.data.bones if 'orbicularis' in b.name)
    d['lids'] = lids
    RIGD[rig.name] = d; return d


def load_fbx(name):
    path = os.path.join(MX, name + '.fbx')
    before = set(bpy.data.objects)
    bpy.context.scene.render.fps = 30; bpy.context.scene.render.fps_base = 1
    bpy.ops.import_scene.fbx(filepath=path, ignore_leaf_bones=False, automatic_bone_orientation=False, use_anim=True)
    new = [o for o in bpy.data.objects if o not in before]
    arm = next(o for o in new if o.type == 'ARMATURE')
    for o in new:
        if o != arm: bpy.data.objects.remove(o, do_unlink=True)
    arm.hide_render = True; arm.hide_viewport = False
    S = {b.name.split(':')[-1]: b.name for b in arm.data.bones}
    f0, f1 = arm.animation_data.action.frame_range
    return dict(arm=arm, S=S, f0=int(f0), f1=int(f1))


def offsets(rig, src):
    """Pose the target into the source's rest (T-pose) by swinging limb directions; O[b] = source-rest^-1 @ target-T."""
    reset_pose(rig); arm, S = src['arm'], src['S']; Wm = arm.matrix_world; R3 = Wm.to_3x3().normalized()
    hw = lambda n: Wm @ arm.data.bones[S[n]].head_local
    for side, sd in (('Left', 'L'), ('Right', 'R')):
        chain = [(f'clavicle.{sd}', f'upperarm01.{sd}', f'{side}Shoulder', f'{side}Arm'),
                 (f'upperarm01.{sd}', f'lowerarm01.{sd}', f'{side}Arm', f'{side}ForeArm'),
                 (f'lowerarm01.{sd}', f'wrist.{sd}', f'{side}ForeArm', f'{side}Hand'),
                 (f'wrist.{sd}', f'finger3-1.{sd}', f'{side}Hand', f'{side}HandMiddle1'),
                 (f'upperleg01.{sd}', f'lowerleg01.{sd}', f'{side}UpLeg', f'{side}Leg'),
                 (f'lowerleg01.{sd}', f'foot.{sd}', f'{side}Leg', f'{side}Foot'),
                 (f'foot.{sd}', next((t for t in (f'toes.{sd}', f'toe3-1.{sd}', f'toe1-1.{sd}') if t in rig.pose.bones), ''), f'{side}Foot', f'{side}ToeBase')]
        for tb, tc, sa, sb in chain:
            if sa not in S or sb not in S or tb not in rig.pose.bones or tc not in rig.pose.bones: continue
            cur = (PP.H(rig, tc) - PP.H(rig, tb)).normalized(); want = (hw(sb) - hw(sa)).normalized()
            q = cur.rotation_difference(want); Rb = rig.pose.bones[tb].matrix.to_3x3().normalized()
            PP.set_rot(rig, tb, q.to_matrix() @ Rb)
    O = {}
    for sn, tn in MAP.items():
        if sn not in S or tn not in rig.pose.bones: continue
        Rs = (R3 @ arm.data.bones[S[sn]].matrix_local.to_3x3()).normalized().to_quaternion()
        Tt = rig.pose.bones[tn].matrix.to_3x3().normalized().to_quaternion()
        O[tn] = (sn, Rs.inverted() @ Tt)
    reset_pose(rig)
    return O


def bake(rig, src, O, max_s=None):
    """-> list of poses (30 fps): {'loc': {bone: local quat}, 'root': world quat, 'hip': Vector (scaled)}"""
    d = rig_data(rig); arm, S = src['arm'], src['S']; Wm = arm.matrix_world; R3 = Wm.to_3x3().normalized()
    ratio = d['rest']['root'].translation.z / (Wm @ arm.data.bones[S['Hips']].head_local).z
    sc = bpy.context.scene; out = []
    f1 = src['f1'] if max_s is None else min(src['f1'], src['f0'] + int(max_s * 30))
    for f in range(src['f0'], f1 + 1):
        sc.frame_set(f)
        rec = {tn: (R3 @ arm.pose.bones[S[sn]].matrix.to_3x3()).normalized().to_quaternion() @ o for tn, (sn, o) in O.items()}
        M = {}; loc = {}
        for n in d['topo']:
            b = rig.data.bones[n]; Rb = d['rest'][n]
            base = (M[b.parent.name] @ d['inv'][b.parent.name] @ Rb) if b.parent else Rb
            if n in rec:
                Mb = Matrix.LocRotScale(base.translation, rec[n], V((1, 1, 1))); M[n] = Mb
                if b.parent: loc[n] = (base.inverted() @ Mb).to_quaternion()
            else: M[n] = base
        hip = (Wm @ arm.pose.bones[S['Hips']].head) * ratio
        out.append({'loc': loc, 'root': rec['root'], 'hip': hip})
    return out


def sample(clip, t):
    x = max(0.0, min(len(clip) - 1.0, t * 30)); i = int(x); a = x - i; j = min(i + 1, len(clip) - 1)
    A, B = clip[i], clip[j]
    return {'loc': {n: A['loc'][n].slerp(B['loc'][n], a) for n in A['loc']}, 'root': A['root'].slerp(B['root'], a), 'hip': A['hip'].lerp(B['hip'], a)}


def blend(A, B, e):
    ks = set(A['loc']) | set(B['loc']); I = Quaternion()
    return {'loc': {n: A['loc'].get(n, I).slerp(B['loc'].get(n, I), e) for n in ks}, 'root': A['root'].slerp(B['root'], e), 'hip': A['hip'].lerp(B['hip'], e)}


HANDS = {}


def hand_rest(rig):
    reset_pose(rig)
    for s in 'LR': PP.curl(rig, s, 16, thumb=[0, 8, 8])
    HANDS[rig.name] = {pb.name: pb.rotation_quaternion.copy() for pb in rig.pose.bones if pb.name.startswith('finger')}
    reset_pose(rig)


def set_pose(rig, pose, zr, xy, yaw):
    d = rig_data(rig)
    for pb in rig.pose.bones:
        pb.rotation_mode = 'QUATERNION'; pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)
        pb.scale = (rig.get('head_scale', 1.0),) * 3 if pb.name == 'head' else (1, 1, 1)   # scale drift must never carry over to the next frame
    for n, q in pose['loc'].items(): rig.pose.bones[n].rotation_quaternion = q
    for n, q in HANDS.get(rig.name, {}).items(): rig.pose.bones[n].rotation_quaternion = q
    Lr = d['inv']['root'] @ Matrix.LocRotScale(V((0, 0, zr)), pose['root'], V((1, 1, 1)))
    pr = rig.pose.bones['root']; pr.location = Lr.translation; pr.rotation_quaternion = Lr.to_quaternion()
    rig.matrix_world = Matrix.Translation(V((xy[0], xy[1], 0))) @ Matrix.Rotation(yaw, 4, 'Z')


def wpos(rig, n):
    UPD(); return rig.matrix_world @ rig.pose.bones[n].head


def foot_ik(rig, s, target_w, foot_yaw):
    """Pin the ankle (foot bone head) at a world point, foot flat with a world yaw."""
    Mi = rig.matrix_world.inverted(); ta = Mi @ target_w
    Hp = PP.H(rig, f'upperleg01.{s}')
    fdir = Mi.to_3x3() @ V((math.sin(foot_yaw), -math.cos(foot_yaw), 0))
    PP.two_bone(rig, *PP.LEG[s], ta, Hp + fdir * 1.0 + V((0, 0, -0.2)))
    rest3 = rig_data(rig)['rest'][f'foot.{s}'].to_3x3()
    yaw_rig = math.atan2(rig.matrix_world[1][0], rig.matrix_world[0][0])
    PP.set_rot(rig, f'foot.{s}', Matrix.Rotation(foot_yaw - yaw_rig, 3, 'Z') @ rest3)


FACE = {}


def face_vec(rig, n):
    k = (rig.name, n)
    if k not in FACE: FACE[k] = rig_data(rig)['rest'][n].to_3x3().inverted() @ V((0, -1, 0))
    UPD(); return (rig.pose.bones[n].matrix.to_3x3().normalized() @ FACE[k]).normalized()


def look_at(rig, target_w, w=1.0, parts=(('neck01', 0.35), ('head', 0.65)), maxdeg=65, eyes=True):
    if w <= 0: return
    ta = rig.matrix_world.inverted() @ target_w
    for n, amt in parts:
        F = face_vec(rig, 'head'); Dd = (ta - PP.H(rig, 'head')).normalized()
        q = F.rotation_difference(Dd); ang = min(q.angle, math.radians(maxdeg))
        q = Quaternion(q.axis, ang * amt * w) if q.angle > 1e-4 else Quaternion()
        Rb = rig.pose.bones[n].matrix.to_3x3().normalized(); PP.set_rot(rig, n, q.to_matrix() @ Rb)
    if eyes:
        for s in 'LR':
            n = f'eye.{s}'
            if n not in rig.pose.bones: continue
            F = face_vec(rig, n); Dd = (ta - PP.H(rig, n)).normalized(); q = F.rotation_difference(Dd)
            ang = min(q.angle, math.radians(28)) * w
            if q.angle > 1e-4:
                Rb = rig.pose.bones[n].matrix.to_3x3().normalized(); PP.set_rot(rig, n, Quaternion(q.axis, ang).to_matrix() @ Rb)


def lids(rig, amount):
    """Close the upper eyelids (orbicularis03) by amount 0..1."""
    if amount <= 0: return
    deg = float(ARGS.get('lid_deg', '-38'))
    for n in rig_data(rig)['lids']:
        if n.startswith('orbicularis03'):
            pb = rig.pose.bones[n]; pb.rotation_quaternion = Quaternion((1, 0, 0), math.radians(deg * amount)) @ pb.rotation_quaternion


def blink_amt(t, times):
    a = 0.0
    for b in times:
        dt = abs(t - b)
        if dt < 0.04: a = max(a, 1.0)
        elif dt < 0.1: a = max(a, 0.5)
    return a


ss = lambda u: (lambda x: x * x * (3 - 2 * x))(max(0.0, min(1.0, u)))
lerp = lambda a, b, u: a + (b - a) * u


# ------------------------------------------------------------------ blocking
class Plan:
    pass


def plan_shots(Hr, Dr, clips, metas):
    pl = Plan(); hr = Hr['rig']; dh = rig_data(hr)
    W, S, I, T = clips['walk'], clips['sit'], clips.get('idle'), clips['talk']
    ankle0 = dh['rest']['foot.L'].translation.z
    # --- walk: cycle, heading, floor offset, double-support time
    TW = (len(W) - 1) / 30; dW = W[-1]['hip'] - W[0]['hip']; dW.z = 0
    pl.TW, pl.dW = TW, dW
    meshes(False)
    zs = []
    for i, p in enumerate(W):
        set_pose(hr, p, p['hip'].z, (0, 0), 0); zs.append((wpos(hr, 'foot.L').z, wpos(hr, 'foot.R').z))
    minz = min(min(a, b) for a, b in zs); pl.dzw = ankle0 - minz
    ids = min(range(len(zs)), key=lambda i: max(zs[i]))
    pl.tds = ids / 30
    pl.yaw_w = math.atan2(0, 1) - math.atan2(dW.y, dW.x)
    pl.wdir = float(ARGS.get('walk_dir', '-1'))
    if pl.wdir < 0: pl.yaw_w += math.pi
    pl.yaw_w = math.atan2(math.sin(pl.yaw_w), math.cos(pl.yaw_w))
    log(f'walk: {len(W)} fr, {TW:.2f}s, stride {dW.length:.2f} m/cycle ({dW.length / TW:.2f} m/s), floor fix {pl.dzw * 100:.1f} cm, double support at {pl.tds:.2f}s')
    # --- sit: trim, hip heights, seat target
    hz = [p['hip'].z for p in S]; h0 = hz[0]; hend = min(hz)
    i0 = next((i for i, z in enumerate(hz) if z < h0 - 0.01), 0); i0 = max(0, i0 - 8)
    i1 = next((i for i, z in enumerate(hz) if z <= hend + 0.006), len(hz) - 1); i1 = min(len(hz) - 1, i1 + 8)
    pl.s0, pl.s1 = i0 / 30, i1 / 30; pl.h0, pl.hend = S[i0]['hip'].z, S[i1]['hip'].z
    m1 = metas['bed']; seat = K.plate_pt(m1, 'seat')
    pl.Hs = V((float(ARGS.get('seat_x', '-0.33')), seat.y + float(ARGS.get('seat_back', '0.24')), 0.0))
    pl.yaw_s = math.radians(float(ARGS.get('sit_yaw', '-45')))
    dS = S[i1]['hip'] - S[i0]['hip']; dS.z = 0
    pl.R0 = pl.Hs.copy(); pl.R0.z = 0; pl.R0 -= Matrix.Rotation(pl.yaw_s, 3, 'Z') @ dS
    pe = sample(S, pl.s1); set_pose(hr, pe, pe['hip'].z, (0, 0), 0)
    hipj = min(wpos(hr, 'upperleg01.L').z, wpos(hr, 'upperleg01.R').z)
    butt = hipj - float(ARGS.get('butt_below_hip', '0.09'))
    pl.dz = seat.z - float(ARGS.get('sink', '0.09')) + 0.012 - butt; pl.Hs.z = pl.hend + pl.dz
    log(f'seat: hip joints {hipj:.2f}, buttocks ~{butt:.2f} m in the clip -> raise {pl.dz * 100:.1f} cm; hip target {pl.Hs.z:.2f} m')
    log(f'sit: {pl.s1 - pl.s0:.2f}s used of {(len(S) - 1) / 30:.2f}s, hip {pl.h0:.2f}->{pl.hend:.2f} m, backward {dS.length:.2f} m')
    # --- timing
    pl.Tw = float(ARGS.get('walk_s', '0.55')); pl.Ttr = float(ARGS.get('turn_s', '0.6')); pl.Thold = float(ARGS.get('hold_s', '1.8'))
    k = math.ceil((pl.Tw - pl.tds) / TW); pl.tc_end = pl.tds + max(0, k) * TW
    pl.WE = pl.R0 - V((float(ARGS.get('turn_slide', '0.12')) * pl.wdir, 0, 0))
    pl.T1 = pl.Tw + pl.Ttr + (pl.s1 - pl.s0) + pl.Thold
    pl.N1 = int(round(pl.T1 * FPS))
    # pins
    set_pose(hr, walk_pose(pl, W, pl.Tw), *walk_place(pl, W, pl.Tw))
    pl.pinW = {s: wpos(hr, f'foot.{s}') for s in 'LR'}
    sp = sample(S, pl.s0); set_pose(hr, sp, sp['hip'].z + pl.dzw, (pl.R0.x, pl.R0.y), pl.yaw_s)
    pl.pinS = {s: wpos(hr, f'foot.{s}') for s in 'LR'}
    for s in 'LR': pl.pinW[s].z = ankle0; pl.pinS[s].z = ankle0
    # seated feet: shins near vertical under the knees; the stand spot moves so the feet never slide
    Pend = sample(S, pl.s1); set_pose(hr, Pend, pl.Hs.z, (pl.Hs.x, pl.Hs.y), pl.yaw_s)
    fw = V((math.sin(pl.yaw_s), -math.cos(pl.yaw_s), 0)); hc = (wpos(hr, 'upperleg01.L') + wpos(hr, 'upperleg01.R')) / 2
    F = {}
    for s in 'LR':
        hj = wpos(hr, f'upperleg01.{s}'); kn = wpos(hr, f'lowerleg01.{s}'); ft = wpos(hr, f'foot.{s}')
        Lt, Ls = (kn - hj).length, (ft - kn).length
        dzk = hj.z - (ankle0 + Ls * 0.97); reach = math.sqrt(max(0.0, Lt * Lt - dzk * dzk)) + float(ARGS.get('shin_fwd', '0.0'))
        sd = hj - hc; sd.z = 0
        q = hj + fw * reach + sd * 0.6; q.z = ankle0; F[s] = q
        log(f'  seated leg {s}: thigh {Lt:.2f} shin {Ls:.2f}, hip joint z {hj.z:.2f}, thigh slope {math.degrees(math.asin(max(-1, min(1, dzk / Lt)))):.0f} deg, feet {reach:.2f} m ahead')
    dl = (F['L'] + F['R'] - pl.pinS['L'] - pl.pinS['R']) / 2; dl.z = 0
    pl.R0 = pl.R0 + dl; pl.delta = dl; pl.pinS = F
    pl.WE = pl.R0 - V((float(ARGS.get('turn_slide', '0.12')) * pl.wdir, 0, 0))
    set_pose(hr, walk_pose(pl, W, pl.Tw), *walk_place(pl, W, pl.Tw))
    pl.pinW = {s: wpos(hr, f'foot.{s}') for s in 'LR'}
    for s in 'LR': pl.pinW[s].z = ankle0
    log(f'stand spot {pl.R0.x:.2f},{pl.R0.y:.2f} (moved {dl.length * 100:.0f} cm for the seated feet); walk end {pl.WE.x:.2f}; seat hip {pl.Hs.x:.2f},{pl.Hs.y:.2f},{pl.Hs.z:.2f}')
    back = (min if pl.wdir > 0 else max)('LR', key=lambda s: pl.pinW[s].x)     # the trailing foot steps first
    pl.order = [back, 'R' if back == 'L' else 'L']
    log(f'shot1: walk {pl.Tw:.2f}s + turn {pl.Ttr:.2f}s + sit {pl.s1 - pl.s0:.2f}s + hold {pl.Thold:.2f}s = {pl.T1:.2f}s ({pl.N1} frames)')
    # --- shot 2 (ER)
    m2 = metas['er']; pl.T2 = NF / FPS - pl.T1
    pl.doc_feet = K.plate_pt(m2, 'docFeet'); pl.doc_feet.z = 0; pl.doc_feet.x += float(ARGS.get('doc_dx', '0.05'))
    pl.pat_head = K.plate_pt(m2, 'head'); pl.pat_chest = K.plate_pt(m2, 'chest'); pl.monitor = K.plate_pt(m2, 'monitor')
    c = m2['cam']['pos']; pl.cam2 = V((c[0], -c[2], c[1]))
    to = pl.pat_head - pl.doc_feet; pl.yaw_d = math.atan2(to.y, to.x) - math.atan2(-1, 0) + math.radians(float(ARGS.get('doc_turn', '-12')))
    pl.tc0 = float(ARGS.get('talk_t0', '0.4'))
    dr = Dr['rig']; ank_d = rig_data(dr)['rest']['foot.L'].translation.z
    fz = []; fxy = {'L': [], 'R': []}
    for i in range(int(pl.tc0 * 30), min(len(T), int((pl.tc0 + pl.T2) * 30) + 2)):
        p = T[i]; set_pose(dr, p, p['hip'].z, (0, 0), 0)
        for s in 'LR':
            q = wpos(dr, f'foot.{s}'); fxy[s].append(q.copy()); fz.append(q.z)
    pl.dzd = ank_d - min(fz)
    drift = max((max((a - fxy[s][0]).xy.length for a in fxy[s])) for s in 'LR')
    pl.pin_doc = drift < 0.06
    p0 = T[int(pl.tc0 * 30)]; set_pose(dr, p0, p0['hip'].z, (pl.doc_feet.x, pl.doc_feet.y), pl.yaw_d)
    pl.gside = min('LR', key=lambda s: (wpos(dr, f'upperarm01.{s}') - pl.pat_head).length)
    pl.gest = V(tuple(float(x) for x in ARGS.get('gest', '-0.38,1.88,1.04').split(',')))
    log(f'doctor gesture arm {pl.gside}, hand at {tuple(round(x, 2) for x in pl.gest)}')
    log(f'talk: {len(T) / 30:.2f}s clip, foot drift {drift * 100:.1f} cm -> pin feet {pl.pin_doc}, floor fix {pl.dzd * 100:.1f} cm')
    meshes(True)
    log(f'shot2: {pl.T2:.2f}s; lids bones: {rig_data(hr)["lids"]}')
    return pl


def walk_pose(pl, W, t):
    c = pl.tc_end - pl.Tw + t; k = math.floor(c / pl.TW); cm = c - k * pl.TW
    return sample(W, cm)


def walk_place(pl, W, t):
    c = pl.tc_end - pl.Tw + t; k = math.floor(c / pl.TW); cm = c - k * pl.TW
    ke = math.floor(pl.tc_end / pl.TW); cme = pl.tc_end - ke * pl.TW
    hip = sample(W, cm)['hip'] + pl.dW * k; hip_e = sample(W, cme)['hip'] + pl.dW * ke
    d = hip - hip_e; d.z = 0; d = Matrix.Rotation(pl.yaw_w, 3, 'Z') @ d
    return sample(W, cm)['hip'].z + pl.dzw, (pl.WE.x + d.x, pl.WE.y + d.y), pl.yaw_w


def pose_shot1(pl, Hr, clips, t):
    hr = Hr['rig']; W, S, I = clips['walk'], clips['sit'], clips.get('idle')
    if t <= pl.Tw:
        p = walk_pose(pl, W, t); zr, xy, yaw = walk_place(pl, W, t); set_pose(hr, p, zr, xy, yaw); return 'walk'
    if t <= pl.Tw + pl.Ttr:
        u = (t - pl.Tw) / pl.Ttr; e = ss(u)
        A = walk_pose(pl, W, pl.Tw); B = sample(S, pl.s0); p = blend(A, B, e)
        zA = walk_place(pl, W, pl.Tw)[0]; zB = B['hip'].z + pl.dzw
        ep = 1 - (1 - u) ** 2; xy = (lerp(pl.WE.x, pl.R0.x, ep), lerp(pl.WE.y, pl.R0.y, ep))
        yaw = lerp(pl.yaw_w, pl.yaw_s, e)
        set_pose(hr, p, lerp(zA, zB, e), xy, yaw)
        for k, s in enumerate(pl.order):
            a, b = (0.0, 0.55) if k == 0 else (0.42, 0.97)
            v = (u - a) / (b - a); vv = ss(v)
            tgt = pl.pinW[s].lerp(pl.pinS[s], vv) + V((0, 0, 0.055 * math.sin(math.pi * max(0, min(1, v)))))
            foot_ik(hr, s, tgt, lerp(pl.yaw_w, pl.yaw_s, vv))
        return 'turn'
    ts = t - pl.Tw - pl.Ttr; c = pl.s0 + ts
    if c <= pl.s1:
        p = sample(S, c)
        prog = max(0.0, min(1.0, (pl.h0 - p['hip'].z) / max(1e-3, pl.h0 - pl.hend)))
        d = p['hip'] - sample(S, pl.s0)['hip']; d.z = 0; d = Matrix.Rotation(pl.yaw_s, 3, 'Z') @ d
        set_pose(hr, p, p['hip'].z + pl.dzw * (1 - prog) + pl.dz * prog, (pl.R0.x + d.x - pl.delta.x * prog, pl.R0.y + d.y - pl.delta.y * prog), pl.yaw_s)
        for s in 'LR': foot_ik(hr, s, pl.pinS[s], pl.yaw_s)
        seated_settle(hr, 0.0, ss((prog - 0.3) / 0.6), None)
        return 'sit'
    th = c - pl.s1; Pend = sample(S, pl.s1)
    set_pose(hr, Pend, pl.Hs.z + 0.004 * math.sin(2 * math.pi * th / 1.6), (pl.Hs.x, pl.Hs.y), pl.yaw_s)
    for s in 'LR': foot_ik(hr, s, pl.pinS[s], pl.yaw_s)
    seated_settle(hr, ss(th / float(ARGS.get('settle_s', '0.55'))), 1.0, th)
    return 'hold'


def seated_settle(hr, w, wh, th):
    """Clip end pose -> relaxed upright seat (w), hands resting on the thighs (wh); in the hold the right hand rubs the knee, then a small sigh."""
    Mi3 = hr.matrix_world.inverted().to_3x3(); up = (Mi3 @ V((0, 0, 1))).normalized()
    if w > 0:
        lean = (PP.H(hr, 'neck01') - PP.H(hr, 'spine05')).normalized(); q = lean.rotation_difference(up)
        q = Quaternion(q.axis, q.angle * w * float(ARGS.get('upright', '0.8'))) if q.angle > 1e-4 else Quaternion()
        Rb = hr.pose.bones['spine05'].matrix.to_3x3().normalized(); PP.set_rot(hr, 'spine05', q.to_matrix() @ Rb)
    if th is not None:          # the sigh: shoulders drop a little
        sg = ss((th - 1.25) / 0.3) * (1 - 0.4 * ss((th - 1.65) / 0.3))
        if sg > 0:
            side = (PP.H(hr, 'upperarm01.L') - PP.H(hr, 'upperarm01.R')).normalized(); PP.rot(hr, 'spine01', side, 5 * sg)
    if wh <= 0: return
    for sd in 'LR':
        sx = 1 if sd == 'L' else -1
        hj, kn = PP.H(hr, f'upperleg01.{sd}'), PP.H(hr, f'lowerleg01.{sd}')
        a = 0.66
        if th is not None and sd == 'R':
            r = ss((th - 0.55) / 0.2) * (1 - ss((th - 1.25) / 0.2)); a = 0.66 + r * 0.16 * math.sin(2 * math.pi * (th - 0.55) / 0.35) ** 2
        if th is not None and sd == 'L':
            a = 0.66 - 0.05 * ss((th - 0.9) / 0.4)          # a small adjust
        tg = hj.lerp(kn, a) + up * 0.095
        S0 = PP.H(hr, f'upperarm01.{sd}')
        PP.two_bone(hr, *PP.ARM[sd], PP.H(hr, f'wrist.{sd}').lerp(tg, wh), S0 + V((sx * 0.35, 0.25, -0.2)))
        PP.orient_hand(hr, sd, (kn - hj).normalized().lerp(-up, 0.3), -up)
        fingers(hr, sd, base=8 * wh, t=(th or 0) + (0.7 if sd == 'L' else 0))


FPN = {1: 'thumb', 2: 'index', 3: 'middle', 4: 'ring', 5: 'pinky'}


def fingers(rig, s, base=0.0, per=None, t=0.0, live=3.0):
    """Extra curl per finger on top of the relaxed preset: base + per[finger] + a small living drift (degrees)."""
    per = per or {}; _, palm = PP.hand_frame(rig, s)   # the knuckles don't move while the fingers curl
    for fi in range(1, 6):
        d = base + per.get(fi, 0.0) + live * math.sin(1.7 * t + fi * 1.3)
        if abs(d) < 0.3: continue
        for j in range(1, 4):
            n = f'finger{fi}-{j}.{s}'
            if n not in rig.pose.bones: continue
            UPD(); y = rig.pose.bones[n].matrix.col[1].xyz.normalized()
            ax = y.cross(palm)
            if ax.length < 1e-4: continue
            PP.rot(rig, n, ax, d * (0.5 if fi == 1 else (0.8 if j != 2 else 1.0)))


# ------------------------------------------------------------------ acting layer: gaze keys (eyes lead, head follows), blinks, tilts, brows
def key_pt(keys, t, ease):
    p = keys[0][1]
    for tk, pk in keys[1:]: p = p.lerp(pk, ss((t - tk) / ease))
    return p


def key_val(keys, t, ease=0.25):
    v = keys[0][1]
    for tk, vk in keys[1:]: v = v + (vk - v) * ss((t - tk) / ease)
    return v


def act(rig, P, keys_eye, t, w_head=0.7, lag=0.15, head_bias=None, bias_w=0.0, blinks=(), lid_keys=None, brow_w=None, brow_r=None,
        tilt=2.5, nods=()):
    pe = key_pt(keys_eye, t, 0.08); ph = key_pt(keys_eye, t - lag, 0.35)
    if head_bias is not None: ph = ph.lerp(head_bias, bias_w)
    look_at(rig, ph, w=w_head, parts=(('neck01', 0.35), ('head', 0.65)), maxdeg=70, eyes=False)
    fv = face_vec(rig, 'head'); PP.rot(rig, 'head', fv, tilt * math.sin(1.1 * t + 0.6))
    side = fv.cross(V((0, 0, 1)))
    if side.length > 1e-3:
        nd = sum(4.0 * math.sin(math.pi * max(0, min(1, (t - n0) / 0.32))) for n0 in nods) + 1.2 * math.sin(0.8 * t)
        PP.rot(rig, 'head', side.normalized(), nd)
    look_at(rig, pe, w=1.0, parts=(), eyes=True)
    lb = key_val(lid_keys, t) if lid_keys else 0.0
    lids(rig, min(1.0, lb + blink_amt(t, blinks)))
    brows(P, key_val(brow_w, t) if brow_w else 0.0, key_val(brow_r, t) if brow_r else 0.0)


def act_hero1(pl, Hr, t):
    hr = Hr['rig']; hd = wpos(hr, 'head'); fw = V((math.sin(pl.yaw_w), -math.cos(pl.yaw_w), 0))
    fs = V((math.sin(pl.yaw_s), -math.cos(pl.yaw_s), 0)); seat = V((pl.Hs.x, pl.Hs.y, pl.Hs.z - 0.05))
    t0 = pl.Tw + pl.Ttr + (pl.s1 - pl.s0)          # seated from here
    ahead = V((pl.WE.x, pl.WE.y, 0)) + fw * 2.5 + V((0, 0, 1.2))
    floor = V((pl.Hs.x, pl.Hs.y, 0)) + fs * 1.3
    keys = [(-9, ahead), (pl.Tw - 0.32, seat + V((0.25, -0.25, 0))), (pl.Tw - 0.02, floor), (t0 - 0.2, floor + V((0, 0, 0.9))),
            (t0 + 0.45, V((pl.Hs.x + 1.1, pl.Hs.y - 1.6, 1.25))), (t0 + 0.85, V((pl.Hs.x - 1.5, pl.Hs.y - 0.9, 1.15))), (t0 + 1.25, floor + V((0, 0, -0.2)))]
    act(hr, Hr, keys, t, w_head=0.75, blinks=(pl.Tw - 0.32, pl.Tw + 0.25, t0 + 0.47, t0 + 0.87, t0 + 1.3),
        lid_keys=[(-9, 0.0), (pl.Tw - 0.3, 0.25), (pl.Tw + 0.4, 0.1), (t0 + 0.4, 0.0), (t0 + 1.25, 0.35)],
        brow_w=[(-9, 0.15), (t0 + 1.2, 0.7)], brow_r=[(-9, 0.0), (t0 + 0.4, 0.35), (t0 + 1.2, 0.0)], tilt=2.0, nods=(t0 + 1.3,))


def pose_shot2(pl, Hr, Dr, clips, t, LIE):
    hr, dr = Hr['rig'], Dr['rig']; T = clips['talk']
    c = pl.tc0 + t; p = sample(T, c); p0 = sample(T, pl.tc0)
    d = p['hip'] - p0['hip']; d.z = 0; d = Matrix.Rotation(pl.yaw_d, 3, 'Z') @ d
    set_pose(dr, p, p['hip'].z + pl.dzd, (pl.doc_feet.x + d.x, pl.doc_feet.y + d.y), pl.yaw_d)
    if pl.pin_doc:
        if not hasattr(pl, 'pinD'):
            set_pose(dr, p0, p0['hip'].z + pl.dzd, (pl.doc_feet.x, pl.doc_feet.y), pl.yaw_d)
            pl.pinD = {s: wpos(dr, f'foot.{s}') for s in 'LR'}
            for s in 'LR': pl.pinD[s].z = rig_data(dr)['rest']['foot.L'].translation.z
            set_pose(dr, p, p['hip'].z + pl.dzd, (pl.doc_feet.x + d.x, pl.doc_feet.y + d.y), pl.yaw_d)
        for s in 'LR': foot_ik(dr, s, pl.pinD[s], pl.yaw_d)
    mon = pl.monitor; ph = pl.pat_head + V((0, 0, 0.05))
    # doctor acting: looks at him, one glance at the monitor (eyes first), calm explaining brows, nods on the beats
    act(dr, Dr, [(-9, ph), (1.55, mon), (2.25, ph)], t, w_head=0.95, lag=0.15, blinks=(0.9, 1.53, 2.27, 3.6),
        brow_r=[(-9, 0.2), (0.5, 0.55), (1.1, 0.2), (2.9, 0.6), (3.4, 0.25)], brow_w=[(-9, 0.0)], tilt=1.8, nods=(0.75, 1.3, 3.0, 3.55))
    # doctor hands: 3 explaining gestures with the near hand (present palm-up -> index points at the monitor -> open palm toward him)
    sd = pl.gside; Mi = dr.matrix_world.inverted(); S0 = PP.H(dr, f'upperarm01.{sd}'); sx = 1 if sd == 'L' else -1
    G1 = pl.gest; G2 = pl.gest + V((0.04, -0.02, -0.05)); G3 = pl.gest + V((0.05, -0.04, -0.07))
    gp = key_pt([(-9, G1), (1.55, G2), (2.55, G3)], t, 0.35) + V((0.025 * math.sin(2 * math.pi * t / 1.3), 0.0, 0.02 * math.sin(2 * math.pi * t / 0.95) - 0.01))
    gw = ss((t - 0.1) / 0.45)
    if gw > 0:
        PP.two_bone(dr, *PP.ARM[sd], PP.H(dr, f'wrist.{sd}').lerp(Mi @ gp, gw), S0 + V((sx * 0.3, 0.3, -0.3)))
        to_pat = (pl.pat_chest + V((0, 0, 0.08)) - gp).normalized(); to_mon = (mon - gp).normalized()
        f1, p1 = to_pat, V((0, 0, 1))
        f2, p2 = (to_pat + V((0, 0, -0.15))).normalized(), V((0, 0, -1))
        sideh = to_pat.cross(V((0, 0, 1))).normalized()
        f3, p3 = (to_pat + sideh * 0.25).normalized(), (V((0, 0, 1)) + to_pat * 0.35).normalized()
        u2, u3 = ss((t - 1.55) / 0.3) * (1 - ss((t - 2.55) / 0.3)), ss((t - 2.55) / 0.3)
        fd = f1.lerp(f2, u2).lerp(f3, u3); pv = p1.lerp(p2, u2).lerp(p3, u3)
        tw = 0.15 * math.sin(2 * math.pi * t / 1.1); fd = (fd + pv * tw).normalized()
        PP.orient_hand(dr, sd, Mi.to_3x3() @ fd, Mi.to_3x3() @ pv)
        fingers(dr, sd, base=-6 * (1 - u2) - 6 * u3, per={2: -26 * u2, 3: 75 * u2, 4: 80 * u2, 5: 80 * u2, 1: 35 * u2}, t=t, live=3.0)
    # patient: propped on the pillow, worried brows; eyes to the doctor first, head follows; follows the pointing to the monitor
    for n, mb in LIE['basis'].items(): hr.pose.bones[n].matrix_basis = mb
    hr.matrix_world = LIE['mw']; UPD()
    dh = PP.world_bone(dr, 'head') + V((0, 0, 0.04)); low = pl.pat_chest + V((0.3, -0.5, -0.1))
    act(hr, Hr, [(-9, low), (0.3, dh), (1.85, mon), (2.4, dh)], t, w_head=0.85, lag=0.18, head_bias=pl.cam2, bias_w=float(ARGS.get('face_cam', '0.35')),
        blinks=(0.28, 1.83, 2.42, 3.9), lid_keys=[(-9, 0.3), (0.3, 0.05)], brow_w=[(-9, 0.75), (2.0, 0.5), (2.6, 0.8)], tilt=1.5, nods=(3.2,))


# ------------------------------------------------------------------ ER: lying pose + draped blanket
def pose_lie(Hr, m2):
    hr = Hr['rig']; reset_pose(hr); PP.legs_stand(hr, 0.09); PP.arms_down(hr, out=0.02, fwd=-0.03)
    for sd in 'LR': PP.rot(hr, f'upperleg01.{sd}', (1, 0, 0), -float(ARGS.get('incline', '24')))   # legs flat on the bed, back propped up
    PP.rot(hr, 'neck01', (1, 0, 0), 6)
    ls = float(ARGS.get('lie_scale', '0.95')); inc = -90 + float(ARGS.get('incline', '24'))
    PP.place(hr, V((0, 0, 0)), rx=inc, s=ls); hc = PP.head_center(hr)
    loc = K.plate_pt(m2, 'head') - hc + V((0, 0.05, -0.01)); PP.place(hr, loc, rx=inc, s=ls)
    meshes(True); UPD(); dg = bpy.context.evaluated_depsgraph_get(); bo = Hr['body']; me = bo.evaluated_get(dg).to_mesh()
    hy = PP.head_center(hr).y; pts = [(bo.matrix_world @ v.co).z for v in me.vertices if (bo.matrix_world @ v.co).y < hy - 0.45]
    bo.evaluated_get(dg).to_mesh_clear(); meshes(False)
    if pts:
        sh = float(ARGS.get('lie_bed_z', '0.65')) - min(pts); loc.z += sh; PP.place(hr, loc, rx=inc, s=ls)
        log(f'lying: incline {inc + 90:.0f} deg, body lowest {min(pts):.2f} -> shift {sh * 100:.1f} cm, head z {PP.head_center(hr).z:.2f}')
    return {'basis': {pb.name: pb.matrix_basis.copy() for pb in hr.pose.bones}, 'mw': hr.matrix_world.copy()}


def pillow(Hr):
    hr = Hr['rig']; I = math.radians(float(ARGS.get('incline', '24'))); th = float(ARGS.get('pillow_th', '0.2'))
    n = V((0, math.sin(I), -math.cos(I))); c = PP.head_center(hr) + n * (0.1 + th / 2)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = V((v.co.x * 0.46, v.co.y * 0.30, v.co.z * th))
    o = PP.mesh_from_bm(bm, 'prop.pillow')
    o.rotation_euler = (I, 0, 0); o.location = c
    bv = o.modifiers.new('bv', 'BEVEL'); bv.width = 0.05; bv.segments = 3
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
    PP.prim_mat(o, ARGS.get('pillow_col', '#EEF2F6')); o.pass_index = 1
    log(f'pillow at {tuple(round(x, 2) for x in c)}')
    return o


def blanket(Hr, hexc, y_foot=None):
    rig = Hr['rig']; dg = bpy.context.evaluated_depsgraph_get()
    body = Hr['body']; me = body.evaluated_get(dg).to_mesh(); pts = [body.matrix_world @ v.co for v in me.vertices]; body.evaluated_get(dg).to_mesh_clear()
    xc = sum(p.x for p in pts) / len(pts); ymin = min(p.y for p in pts); zbed = min(p.z for p in pts) + 0.02
    top_y = PP.world_bone(rig, 'neck01').y - float(ARGS.get('blanket_neck', '0.14'))
    hits = [o for o in objs_of(rig) if o.type == 'MESH' and not o.hide_render and 'faceball' not in o.name]
    nx, ny = 30, 60; half = float(ARGS.get('blanket_half', '0.52')); x0, x1 = xc - half, xc + half; y0, y1 = (y_foot if y_foot is not None else ymin - 0.16), top_y
    Z = [[zbed] * nx for _ in range(ny)]
    for j in range(ny):
        for i in range(nx):
            x = x0 + (x1 - x0) * i / (nx - 1); y = y0 + (y1 - y0) * j / (ny - 1); best = zbed
            for o in hits:
                mi = o.matrix_world.inverted(); org = mi @ V((x, y, 3.0)); dv = (mi.to_3x3() @ V((0, 0, -1))).normalized()
                hit, loc, n, idx = o.ray_cast(org, dv, depsgraph=dg)
                if hit: best = max(best, (o.matrix_world @ loc).z)
            Z[j][i] = best + 0.09
    for it in range(34):
        Z = [[(Z[j][i] * 2 + Z[max(0, j - 1)][i] + Z[min(ny - 1, j + 1)][i] + Z[j][max(0, i - 1)] + Z[j][min(nx - 1, i + 1)]) / 6
              for i in range(nx)] for j in range(ny)]
    HB = {}
    # re-lift over the body after smoothing (smoothing must never sink the cloth into him)
    for j in range(ny):
        for i in range(nx):
            x = x0 + (x1 - x0) * i / (nx - 1); y = y0 + (y1 - y0) * j / (ny - 1)
            for o in hits:
                mi = o.matrix_world.inverted(); org = mi @ V((x, y, 3.0)); dv = (mi.to_3x3() @ V((0, 0, -1))).normalized()
                hit, loc, n, idx = o.ray_cast(org, dv, depsgraph=dg)
                if hit: Z[j][i] = max(Z[j][i], (o.matrix_world @ loc).z + 0.03); HB[(j, i)] = max(HB.get((j, i), 0.0), (o.matrix_world @ loc).z + 0.03)
    bm = bmesh.new(); vs = []; E = 5
    for j in range(ny):
        row = []
        for i in range(nx):
            x = x0 + (x1 - x0) * i / (nx - 1); y = y0 + (y1 - y0) * j / (ny - 1); z = Z[j][i]
            e = min(i, nx - 1 - i)
            if e < E:
                k = (E - e) / E; z -= 0.08 * k ** 1.3; x += (0.025 * k) * (1 if i > nx / 2 else -1)
            if j < 3: z -= 0.06 * ((3 - j) / 3) ** 1.3
            if ARGS.get('blanket_drop') == '1':   # no plate mattress underneath: hang the sides and the foot end down like a made bed
                ks = max(0.0, (5 - e) / 5) if e < 5 else 0.0; kf = max(0.0, (5 - j) / 5) if j < 5 else 0.0
                z = z + (zbed - 0.22 - z) * max(ks, kf) ** 0.8
            z = max([z] + [HB.get((j + a, i + b), -9.0) + 0.015 - 0.006 * (abs(a) + abs(b)) for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2)])   # never dips into him, even between rays
            row.append(bm.verts.new((x, y, z)))
        vs.append(row)
    for j in range(ny - 1):
        for i in range(nx - 1): bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    o = PP.mesh_from_bm(bm, 'prop.blanket')
    sol = o.modifiers.new('th', 'SOLIDIFY'); sol.thickness = 0.018; sol.offset = 1
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
    PP.prim_mat(o, hexc)
    # folded-over top edge (turned-down band, same cloth, lighter) so the edge reads as fabric, not a slab
    bm = bmesh.new(); rows = []
    for k, (dy, dz) in enumerate(((-0.11, 0.006), (-0.03, 0.016), (0.0, 0.012))):
        y = y1 + dy; j = min(ny - 1, max(0, int(round((y - y0) / (y1 - y0) * (ny - 1)))))
        r = []
        for i in range(nx):
            e = min(i, nx - 1 - i); kk = (E - e) / E if e < E else 0
            r.append(bm.verts.new((x0 + (x1 - x0) * i / (nx - 1) + (0.025 * kk) * (1 if i > nx / 2 else -1), y, Z[j][i] + dz - 0.08 * kk ** 1.3)))
        rows.append(r)
    for a in range(len(rows) - 1):
        for i in range(nx - 1): bm.faces.new((rows[a][i], rows[a][i + 1], rows[a + 1][i + 1], rows[a + 1][i]))
    b = PP.mesh_from_bm(bm, 'prop.fold')
    sol = b.modifiers.new('th', 'SOLIDIFY'); sol.thickness = 0.014; sol.offset = 1
    sub = b.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
    PP.prim_mat(b, ARGS.get('fold_col', '#E8EEF4'))
    for q, hx in ((o, hexc), (b, ARGS.get('fold_col', '#E8EEF4'))):
        q.pass_index = 1
        if ARGS.get('blanket_flat', '1') == '1': K.set_mat(q, K.toon_mat(q.name + '_flat', hx, emit=True))
    log(f'blanket: x {x0:.2f}..{x1:.2f} y {y0:.2f}..{y1:.2f} bed z {zbed:.2f}')
    return [o, b]


# ------------------------------------------------------------------ render setup extras: soft-edged DiffDir blur + patient mask output
def comp_extras(sc):
    nt = sc.node_tree; rl = next(n for n in nt.nodes if n.type == 'R_LAYERS'); bw = next(n for n in nt.nodes if n.type == 'RGBTOBW')
    bl = nt.nodes.new('CompositorNodeBlur'); px = float(ARGS.get('shade_blur', '5')) * RES
    ok = False
    for a, v in (('filter_type', 'GAUSS'), ('size_x', int(px)), ('size_y', int(px))):
        try: setattr(bl, a, v); ok = True
        except Exception: pass
    for inp in bl.inputs:
        if inp.name.lower() == 'size':
            try: inp.default_value = (px, px) if hasattr(inp.default_value, '__len__') else px; ok = True
            except Exception: pass
    for l in list(nt.links):
        if l.to_node == bw: nt.links.remove(l)
    nt.links.new(rl.outputs['DiffDir'], bl.inputs[0]); nt.links.new(bl.outputs[0], bw.inputs[0])
    log(f'shade blur {px:.0f}px set={ok}')
    sc.view_layers[0].use_pass_object_index = True
    idm = nt.nodes.new('CompositorNodeIDMask'); idm.index = 1; idm.use_antialiasing = True
    nt.links.new(rl.outputs['IndexOB'], idm.inputs[0])
    dl = nt.nodes.new('CompositorNodeDilateErode'); dl.distance = int(3 * RES) or 1
    nt.links.new(idm.outputs[0], dl.inputs[0])
    fo = nt.nodes.new('CompositorNodeOutputFile'); fo.base_path = K.OUT; fo.format.file_format = 'PNG'; fo.format.color_mode = 'BW'
    fo.file_slots[0].path = f'mask_{LOOK}_'
    nt.links.new(dl.outputs[0], fo.inputs[0])
    return fo


def visible(objs):
    keep = set(objs)
    for o in bpy.data.objects:
        if o.type in ('MESH', 'ARMATURE'): o.hide_render = o not in keep or o.name.endswith('.faceball')


# ------------------------------------------------------------------ main
if __name__ == '__main__':   # K10: importable (k10.py reuses the helpers)
    K.mpfb(); K.clear_scene(); sc = K.scene_setup(res=RES, samples=int(ARGS.get('samples', '16')))
    sc.render.use_persistent_data = True
    fo = comp_extras(sc)
    t0 = time.time()
    Hr = build('hero'); Dr = build('doctor')
    for P in (Hr, Dr):
        for o in objs_of(P['rig']):
            if o.type == 'MESH' and o.name.endswith('.faceball'): o.hide_render = True
    log(f'BUILD {time.time() - t0:.1f}s')
    hr, dr = Hr['rig'], Dr['rig']
    metas = {'bed': json.load(open(os.path.join(HERE, 'plates', 'bed_teen_s.json'))), 'er': json.load(open(os.path.join(HERE, 'plates', 'er_adult_b.json')))}

    if WHAT == 'stills':
        fo.mute = True
        for P, tag, angs in ((Hr, 'hero', (0, 45, 90, 180)), (Dr, 'doctor', (0, 45, 180))):
            rig = P['rig']; visible(objs_of(rig)); reset_pose(rig); PP.neutral(P)
            cam = K.camera((0, -6.2, 0.92), (0, 0, 0.86), lens=95)
            K.sun_from_cam(cam)
            for a in angs:
                PP.place(rig, V((0, 0, 0)), rz=a); R(f'{LOOK}_still_{tag}_{a}')
            for a in (0, 35, 180):
                PP.place(rig, V((0, 0, 0)), rz=a); hc = PP.head_center(rig)
                c2 = K.camera(hc + V((0, -1.25, -0.04)), hc + V((0, 0, -0.06)), lens=85); K.sun_from_cam(c2); R(f'{LOOK}_still_{tag}_face_{a}')
            if tag == 'hero':
                PP.place(rig, V((0, 0, 0)), rz=0); rig_data(rig)
                lids(rig, 1.0); hc = PP.head_center(rig)
                c2 = K.camera(hc + V((0, -1.25, -0.04)), hc + V((0, 0, -0.06)), lens=85); K.sun_from_cam(c2); R(f'{LOOK}_still_{tag}_blink')
            P['rig'].matrix_world = Matrix.Translation(V((30, 0, 0)))
    else:
        # motion parts
        assert MX and os.path.isdir(MX), 'motion pack missing'
        t1 = time.time(); meshes(False)
        src = {k: load_fbx(f) for k, f in (('walk', 'Walking'), ('sit', 'Stand To Sit'), ('idle', 'Sitting Idle'), ('talk', ARGS.get('talk', 'Talking (1)')))}
        hand_rest(hr); hand_rest(dr)
        clips = {}
        for k, s in src.items():
            rig = dr if k == 'talk' else hr
            O = offsets(rig, s); clips[k] = bake(rig, s, O, max_s=6.0 if k in ('idle', 'talk') else None)
        for s in src.values(): bpy.data.objects.remove(s['arm'], do_unlink=True)
        for a in list(bpy.data.actions): bpy.data.actions.remove(a)
        meshes(True)
        log(f'RETARGET {time.time() - t1:.1f}s')
        pl = plan_shots(Hr, Dr, clips, metas)
        m2 = metas['er']; meshes(False); LIE = pose_lie(Hr, m2); meshes(True)
        pl.pat_head = PP.head_center(hr); PIL = pillow(Hr)
        for o in objs_of(hr):
            if o.type == 'MESH': o.pass_index = 1
        bed_end = K.plate_pt(m2, 'bedEdge'); blk = blanket(Hr, ARGS.get('blanket_col', '#2C6FA8'), y_foot=bed_end.y + 0.06)
        cam1 = K.plate_cam(metas['bed']); cam2 = K.plate_cam(m2); sc.camera = cam1
        a, b = (int(x) for x in WHAT.split('-'))
        frames = list(range(a, min(b, NF), STEP))
        # skate / contact summary over the whole shot 1 (feet on the floor)
        meshes(False); prev = {}; slide = {'walk': 0, 'turn': 0, 'sit': 0, 'hold': 0}; lowz = 9
        ank = rig_data(hr)['rest']['foot.L'].translation.z
        for f in range(0, pl.N1):
            ph = pose_shot1(pl, Hr, clips, f / FPS)
            for s in 'LR':
                q = wpos(hr, f'foot.{s}'); lowz = min(lowz, q.z - ank)
                if q.z < ank + 0.02 and s in prev and prev[s][0].z < ank + 0.02 and prev[s][1] == ph:
                    slide[ph] = max(slide[ph], (q - prev[s][0]).xy.length)
                prev[s] = (q, ph)
        from bpy_extras.object_utils import world_to_camera_view as w2c
        ux, uy = [], []
        for f in range(0, pl.N1, 2):
            pose_shot1(pl, Hr, clips, f / FPS)
            for n in ('head', 'wrist.L', 'wrist.R', 'finger3-3.L', 'finger3-3.R', 'foot.L', 'foot.R', 'lowerarm01.L', 'lowerarm01.R'):
                q = w2c(sc, cam1, hr.matrix_world @ hr.pose.bones[n].tail); ux.append(q.x); uy.append(q.y)
        log(f'shot1 framing (bones, 0..1): x {min(ux):.3f}..{max(ux):.3f}, y {min(uy):.3f}..{max(uy):.3f}')
        log('planted-foot max slide per frame (cm): ' + ', '.join(f'{k} {v * 100:.1f}' for k, v in slide.items()) + f'; lowest ankle vs floor {lowz * 100:.1f} cm')
        meshes(True)
        for f in frames:
            meshes(False)
            if f < pl.N1:
                ph = pose_shot1(pl, Hr, clips, f / FPS); act_hero1(pl, Hr, f / FPS); meshes(True)
                visible(objs_of(hr)); sc.camera = cam1; K.sun_from_cam(cam1); fo.mute = True
                for o in objs_of(hr):
                    if o.type == 'MESH' and o.name.endswith('.faceball'): o.hide_render = True
            else:
                pose_shot2(pl, Hr, Dr, clips, (f - pl.N1) / FPS, LIE); meshes(True)
                vis = [o for o in objs_of(hr) + objs_of(dr) if not ('shoe' in o.name.lower() and o in objs_of(hr))] + blk + [PIL]
                visible(vis); sc.camera = cam2; K.sun_from_cam(cam2); fo.mute = False
            sc.frame_current = f
            R(f'{LOOK}_{f:04d}')
        json.dump({'N1': pl.N1, 'NF': NF}, open(os.path.join(K.OUT, f'shots_{LOOK}.json'), 'w'))
    json.dump(TIMES, open(os.path.join(K.OUT, f'times_{LOOK}_{WHAT}.json'), 'w'), indent=1)
    v = [x for k, x in TIMES.items()]
    log('TIMES n=%d mean=%.1fs' % (len(v), sum(v) / max(1, len(v))))
    K.done()
