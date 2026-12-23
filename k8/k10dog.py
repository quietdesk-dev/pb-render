# K10 dog clips: Quaternius Shiba Inu (CC0, k8/assets/dog_shiba.glb) recoloured into a golden mixed breed, same toon look + anchors contract as k10.py.
# part = dog_walk_side | dog_run_side | dog_lunge_34 | dog_idle_34.  Dog anchors: hands.L = the MOUTH (leash / leash-in-mouth), hands.R = the COLLAR.
import os, sys, math, json, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy
from mathutils import Vector as V, Matrix
from bpy_extras.object_utils import world_to_camera_view as w2c
import k8lib as K
import k8b as B
from k8lib import log, ARGS

FPS = 15; PART = ARGS.get('part', 'dog_walk_side'); UP = V((0, 0, 1)); TIMES = {}
SPEC = {'dog_walk_side': ('Walk', 90, True, 'walk'), 'dog_run_side': ('Gallop', 90, True, 'run'), 'dog_lunge_34': ('Attack', 40, True, 'lunge'),
        'dog_idle_34': ('Idle', 40, True, 'idle'),
        'dog_sniff_34': ('Idle', 40, True, 'sniff'), 'dog_sleep_34': ('Death', 40, True, 'sleep'), 'dog_up_34': ('Idle', 40, True, 'up')}   # K15
ACT, ANGD, LOOP, ACTION = SPEC[PART]
PPM = float(ARGS.get('ppm', '1100')); H_TARGET = float(ARGS.get('dog_h', '0.74'))   # head-top height of a medium mixed breed
COL = {'Main': '#C98B42', 'Main_Light': '#F2DFBF', 'Black': '#2A1E18', 'Eyes_White': '#F3F2EE', 'Eyes_Pupil': '#3A2414', 'Eyes_Black': '#0E0B0B'}
if ACTION == 'sleep': COL.update({k: COL['Main'] for k in COL if k.startswith('Eyes')})   # eyes shut

K.clear_scene(); sc = K.scene_setup(res=PPM / 650, samples=int(ARGS.get('samples', '12'))); B.RES = PPM / 650
fo = B.comp_extras(sc); fo.mute = True
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=os.path.join(HERE, 'assets', 'dog_shiba.glb'))
new = [o for o in bpy.data.objects if o not in before]
arm = next(o for o in new if o.type == 'ARMATURE')
mesh = [o for o in new if o.type == 'MESH' and any(m.type == 'ARMATURE' for m in o.modifiers)]
for o in [o for o in new if o.type == 'MESH' and o not in mesh]: log('drop extra mesh', o.name); bpy.data.objects.remove(o, do_unlink=True)
for o in mesh:
    for i, s in enumerate(o.material_slots):
        nm = s.material.name.split('.')[0] if s.material else 'Main'
        s.material = K.toon_mat('dog_' + nm, COL.get(nm, '#C98B42'), emit=nm.startswith('Eyes'))
    for p in o.data.polygons: p.use_smooth = True
    o.visible_shadow = False
K.to_ink(mesh)
acts = {a.name: a for a in bpy.data.actions}
act = acts.get(ACT) or next(a for n, a in acts.items() if n.endswith('|' + ACT))
arm.animation_data.action = act
f0, f1 = act.frame_range; fpsi = sc.render.fps / sc.render.fps_base
TA = (f1 - f0) / fpsi
log(f'dog action {act.name}: {f0}-{f1} @ {fpsi} fps = {TA:.2f}s')


ASLEEP = False; SLEEP_T = 3.0


def turn(n, deg):   # K15: a bone about the dog's left-right axis on top of the motion (+ = nose down)
    pb = arm.pose.bones[n]; M = arm.matrix_world @ pb.matrix; q = M.translation.copy(); pb.matrix = arm.matrix_world.inverted() @ (Matrix.Translation(q) @ Matrix.Rotation(math.radians(deg), 4, Lf) @ Matrix.Translation(-q) @ M); bpy.context.view_layer.update()


def swing(n, deg, ax):
    pb = arm.pose.bones[n]; M = arm.matrix_world @ pb.matrix; q = M.translation.copy(); pb.matrix = arm.matrix_world.inverted() @ (Matrix.Translation(q) @ Matrix.Rotation(math.radians(deg), 4, ax) @ Matrix.Translation(-q) @ M); bpy.context.view_layer.update()


def stand_up(t):   # K15 dog_up: on the hind legs, front paws forward, the head level and nodding, the tail wagging
    P = arm.pose.bones; k = 2 * math.pi * t / TA; n = max(1, round(TA / 0.5)); pair = [(f'IKFrontLeg.{x}', f'FrontLowerLeg.{x}') for x in 'LR'] + [(f'IKBackLeg.{x}', f'BackLowerLeg.{x}') for x in 'LR']; rel = [P[b].matrix.inverted() @ P[a].matrix for a, b in pair]
    pitch = 60 + 2.0 * math.sin(k * n); turn('Body', -pitch)
    for x, d in (('L', 6), ('R', -6)): turn(f'BackShoulder.{x}', pitch - 8 + d)
    for x, d in (('L', 1), ('R', -1)): turn(f'FrontUpperLeg.{x}', -14 + 8 * d * math.sin(k * n))
    nod = max(0.0, math.sin(k * n)); turn('Neck1', 18); turn('Neck2', 12); turn('Head', 16 + 9 * nod)
    swing('Tail1', 24 * math.sin(k * n * 2), UP); swing('Tail2', 14 * math.sin(k * n * 2 - 0.6), UP)
    for (a, b), r in zip(pair, rel): P[a].matrix = P[b].matrix @ r
    bpy.context.view_layer.update()


def at(t):
    if ASLEEP:
        sc.frame_set(int(f1)); bpy.context.view_layer.update(); br = 0.5 - 0.5 * math.cos(2 * math.pi * t / SLEEP_T); ROOT.scale.z = SZ * (1 + 0.035 * br); bpy.context.view_layer.update(); return
    if ACTION == 'up':
        for pb in arm.pose.bones: pb.matrix_basis = Matrix()
    f = f0 + (t % TA) * fpsi if LOOP else f0 + min(t, TA) * fpsi
    sc.frame_set(int(f), subframe=f - int(f)); bpy.context.view_layer.update()
    if ACTION == 'up' and 'Lf' in globals(): stand_up(t)
    if ACTION == 'sniff' and 'Lf' in globals():
        k = 2 * math.pi * t / TA; b = max(0.0, math.sin(k * 6)) * (0.5 + 0.5 * math.sin(k)); turn('Neck1', -14); turn('Neck2', -7); turn('Head', 8 - 7 * b)


def bw(n, tail=False):
    pb = arm.pose.bones[n]; return arm.matrix_world @ (pb.tail if tail else pb.head)


def verts():
    dg = bpy.context.evaluated_depsgraph_get(); out = []
    for o in mesh:
        e = o.evaluated_get(dg); me = e.to_mesh(); out += [o.matrix_world @ v.co for v in me.vertices]; e.to_mesh_clear()
    return out


# scale + facing (forward = body -> head)
at(0.0); vs = verts(); hz = max(v.z for v in vs) - min(v.z for v in vs)
ROOT = arm
while ROOT.parent: ROOT = ROOT.parent
ROOT.rotation_mode = 'XYZ'
s = H_TARGET / hz; ROOT.scale = tuple(x * s for x in ROOT.scale); bpy.context.view_layer.update(); at(0.0)
vs = verts(); log(f'dog scaled x{s:.3f}: height {max(v.z for v in vs) - min(v.z for v in vs):.2f} m (root {ROOT.name})')
fw = bw('Head') - bw('Body'); fw.z = 0; fw.normalize()
want = math.radians(ANGD); cur = math.atan2(fw.x, -fw.y)
ROOT.rotation_euler.z += want - cur; bpy.context.view_layer.update(); at(0.0)
vs = verts(); zmin = min(v.z for v in vs); ROOT.location.z -= zmin; bpy.context.view_layer.update()
F = V((math.sin(want), -math.cos(want), 0)); Lf = V((math.cos(want), math.sin(want), 0))
if ACTION == 'sleep': SZ = ROOT.scale.z; ASLEEP = True; at(0.0); ROOT.location.z -= min(v.z for v in verts()); bpy.context.view_layer.update()
if ACTION == 'up': at(0.0); ROOT.location.z -= min(v.z for v in verts()); bpy.context.view_layer.update()
N = round(SLEEP_T * FPS) if ACTION == 'sleep' else max(8, round(TA * FPS)) if LOOP else round(TA * FPS)
foot = {'L': 'FrontLowerLeg.L', 'R': 'FrontLowerLeg.R'}


PAW = {}


def paws(vs=None):
    """The same paw vertex per front leg (picked once: the lowest vertex of that leg's region at time 0), tracked over time."""
    vs = vs or verts()
    if not PAW:
        bd = bw('Body'); lo = min(p.z for p in vs)
        for s_, sg in (('L', 1), ('R', -1)):
            c = [(k, p) for k, p in enumerate(vs) if p.z < lo + 0.25 and (p - bd).dot(F) > 0 and sg * (p - bd).dot(Lf) > 0.005]
            if not c: c = [(k, p) for k, p in enumerate(vs) if (p - bd).dot(F) > 0]
            PAW[s_] = min(c, key=lambda kp: kp[1].z)[0]
        log(f'paw vertices {PAW}')
    return {s_: vs[PAW[s_]].copy() for s_ in 'LR'}


# in-place gait -> travel speed from the planted front paw vertex (walk / run only)
v = 0.0
if ACTION in ('walk', 'run'):
    smp = []
    for k in range(0, 61):
        at(k * TA / 60); smp.append(paws())
    lo = min(min(p['L'].z, p['R'].z) for p in smp); segs = []
    for s_ in 'LR':   # stance windows: the paw within 2 cm of its lowest point; speed = its whole backward slide / time
        zl = min(p[s_].z for p in smp); run = []
        for k in range(0, 61):
            if smp[k][s_].z < zl + 0.02: run.append(k)
            elif run: segs.append((s_, run)); run = []
        if run: segs.append((s_, run))
    sp = []
    for s_, run in segs:
        if len(run) < 10: continue   # real stance only (short dips are swing grazes)
        d = -(smp[run[-1]][s_] - smp[run[0]][s_]).dot(F); sp.append((d / ((run[-1] - run[0]) * TA / 60), len(run)))
    sp = [(a, w) for a, w in sp if a > 0]   # a paw moving forward near the floor is a swing, not a stance
    v = sum(a * w for a, w in sp) / max(1, sum(w for a, w in sp)) if sp else 0.0
    log(f'gait speed {v:.2f} m/s from stance windows {[(round(a, 2), w) for a, w in sp]}')

# camera like k10 (D 4.5 m, camera height 1.0 m, look at 0.4 m), ppm at the body floor point
D = 4.5; cam = K.camera((0, -D, 1.0), (0, 0, 0.4), lens=50); W, Hh = 2400, 2400; bpy.context.view_layer.update()
fdir = -(cam.matrix_world.to_3x3().col[2]); depth = (V((0, 0, 0)) - cam.location).dot(fdir)
cam.data.lens = 18.0 / ((Hh / 2) / (PPM * depth)); sc.camera = cam; sc.render.resolution_x, sc.render.resolution_y = W, Hh; K.sun_from_cam(cam)
proj = lambda P: (lambda q: [q.x * W, (1 - q.y) * Hh])(w2c(sc, cam, P))
ppm0 = (Hh / 2) / math.tan(cam.data.angle_y / 2) / depth


def travel(t): return F * v * t


def mouth():
    vs = verts(); hd = bw('Head'); cand = [p for p in vs if (p - hd).length < 0.35]
    tip = max(cand, key=lambda p: p.dot(F)); return tip - F * 0.035 - UP * 0.035


A = []; ext = [1e9] * 2 + [-1e9] * 2; prev = None; toes = []
for i in range(N):
    at(i / FPS); pw = paws(); toes.append({s_: pw[s_] + travel(i / FPS) for s_ in 'LR'})
tfl = min(min(d['L'].z, d['R'].z) for d in toes)
for i in range(N):
    t = i / FPS; at(t); tr = travel(t)
    for p in verts()[::7]:
        x, y = proj(p); ext = [min(ext[0], x), min(ext[1], y), max(ext[2], x), max(ext[3], y)]
    body = bw('Body'); hd = (bw('Head') + bw('Head', True)) / 2; hp = proj(hd); r = abs(proj(hd + cam.matrix_world.to_3x3().col[0] * 0.09)[0] - hp[0])
    fe = {}
    pv = toes[i - 1] if i else toes[1]
    for s_ in 'LR':
        mv = toes[i][s_] - pv[s_]; mv.z = 0
        fe[s_] = [round(c, 1) for c in proj(toes[i][s_] - tr)] + [1 if (toes[i][s_].z - tfl < 0.02 and mv.length < 0.01) else 0]
    org = V((body.x, body.y, 0)); a = {'org': [round(c, 1) for c in proj(org)], 'root': [round(tr.dot(V((1, 0, 0))), 4), round(-tr.dot(V((0, 1, 0))), 4)],
                                       'head': [round(hp[0], 1), round(hp[1], 1), round(r, 1)],
                                       'hands': {'L': [round(c, 1) for c in proj(mouth())], 'R': [round(c, 1) for c in proj(bw('Neck1'))]}, 'feet': fe}
    pl = [toes[i][s_] - tr for s_ in 'LR' if fe[s_][2]]; m = (sum(pl, V()) / len(pl)) if pl else org; m.z = 0
    a['base'] = [round(c, 1) for c in proj(m)]; A.append(a)
mg = 0.15 * ppm0
x0, y0 = max(0, int(ext[0] - mg)), max(0, int(ext[1] - mg)); x1, y1 = min(W, int(ext[2] + mg)), min(Hh, int(ext[3] + mg * 0.5))
sc.render.use_border = True; sc.render.use_crop_to_border = True
sc.render.border_min_x = x0 / W + 1e-6; sc.render.border_max_x = x1 / W - 1e-6; sc.render.border_min_y = (Hh - y1) / Hh + 1e-6; sc.render.border_max_y = (Hh - y0) / Hh - 1e-6
meta = {'id': PART, 'char': 'dog', 'action': ACTION, 'angle': 'side' if ANGD == 90 else '34', 'fps': FPS, 'camera': 'inplace', 'plate': None, 'pxPerM': round(ppm0, 1),
        'mps': round(v, 4) if v else None, 'facing': 'right', 'loop': LOOP, 'kind': 'feet', 'gaze': 'facing',
        'note': 'dog: hands.L = mouth (leash / leash in the mouth), hands.R = collar; feet = the front paws', 'origin': A[0]['org'], 'full': [W, Hh], 'offset': [x0, y0], 'frames': A}
json.dump(meta, open(os.path.join(K.OUT, f'anchors_{PART}.json'), 'w'), indent=0)
log(f'CLIP {PART}: {N} frames, ppm {ppm0:.0f}, border {x1 - x0}x{y1 - y0}, mps {v:.2f}')
for i in range(N)[::int(ARGS.get('step', '1'))]:
    at(i / FPS)
    TIMES[f'{i:04d}'] = round(K.render(os.path.join(K.OUT, f'{PART}_{i:04d}.png')), 2)
json.dump(TIMES, open(os.path.join(K.OUT, f'times_{PART}.json'), 'w'), indent=0)
vv = list(TIMES.values()); log('TIMES n=%d mean=%.1fs' % (len(vv), sum(vv) / max(1, len(vv))))
K.done()
