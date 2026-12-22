# K10: the clip-library exporter (Blender 4.5, Cycles CPU, look A). part = a clip id from k10specs.CLIPS, or 'still:<char>' (turnaround stills).
# Writes out/<id>_0000.png ... (RGBA, cropped to a render border) + out/anchors_<id>.json (the K8 -> K9 contract, FULL-frame px; "offset" = where the
# PNG's top-left sits in the full frame). Motion: Mixamo clips decrypted by the workflow into $MX_DIR (never written to out/).
import os, sys, math, json, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy, bmesh
from mathutils import Vector as V, Matrix, Quaternion
from bpy_extras.object_utils import world_to_camera_view as w2c
import k8lib as K
import people as PP
import k8b as B
import k10specs as SP
import k13body as K13   # K13: the slim-arm body, opt-in with body=k13 (nothing changes without it)
from k8lib import log, ARGS

B.LOOK = 'A'
PART = ARGS.get('part', 'g_stand_34'); FPS = 15; MX = os.environ.get('MX_DIR', '')
ss, lerp, UPD = B.ss, B.lerp, PP.UPD
UP = V((0, 0, 1)); TIMES = {}

# ------------------------------------------------------------------ the new people (look A rules: crew-neck tops, eyes +20%, flat heads)
AFR = {"asian": 0.0, "caucasian": 0.0, "african": 1.0}; CAU = {"asian": 0.0, "caucasian": 1.0, "african": 0.0}
NEW = {
    's': dict(name='sister', skin='#5E3A22', lips='#5A3220', hair='#141011', brow='#120d0b', top='#1FA39B', jeans='#86A9D6', shoe='#F4F4F2', sole='#DADADA',
              iris='#6E4628', phen={"gender": 0.0, "age": 0.3, "muscle": 0.45, "weight": 0.42, "proportions": 0.5, "height": 0.38, "cupsize": 0.4, "firmness": 0.5, "race": AFR},
              clothes=["toigo_basic_tucked_t-shirt", "male_casualsuit02/male_casualsuit02.mhclo", "shoes05/shoes05.mhclo"], brows="eyebrow009/eyebrow009.mhclo",
              jeans_only=True, targets=[("mouth-lowerlip-volume-decr", 0.2), ("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)],
              head_scale=1.0, curls=True, hair_th=0.022, hair_min=0.3, hair_gamma=0.7, recolor=[('t-shirt', 'top')], fat=('t-shirt',), longer=0.055, hairdo='puff'),
    'm': dict(name='mom', skin='#5A3720', lips='#4E2C1A', hair='#17120F', streak='#77726E', brow='#120d0b', top='#D9A23C', inner='#F4F1EA', pants='#2A2C35',
              shoe='#3B2A22', sole='#3B2A22', iris='#5E3C22',
              phen={"gender": 0.0, "age": 0.62, "muscle": 0.4, "weight": 0.62, "proportions": 0.5, "height": 0.45, "cupsize": 0.55, "firmness": 0.45, "race": AFR},
              clothes=["toigo_fisherman_sweater", "toigo_wool_pants", "toigo_flats"], brows="eyebrow001/eyebrow001.mhclo",
              targets=[("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)], head_scale=1.0, curls=False, hair_th=0.02, hair_min=0.1, hair_gamma=1.2,
              recolor=[('wool_pants', 'pants'), ('flats', 'shoe')], fat=('sweater',), fat_amt=0.008, hairdo='bun'),
    # K10 wave 2: friend (light skin, red-brown hair), man (light-tan, gray hair + mustache), responder (medium-brown, navy uniform + cap)
    'f': dict(name='friend', skin='#E8BE9C', lips='#C98C78', hair='#7A3B1F', brow='#5E2E18', top='#3E9B4F', jeans='#8C9198', shoe='#1E1F23', sole='#1E1F23',
              iris='#4E7A52', phen={"gender": 1.0, "age": 0.3, "muscle": 0.45, "weight": 0.45, "proportions": 0.5, "height": 0.48, "cupsize": 0.5, "firmness": 0.5, "race": CAU},
              clothes=["toigo_basic_tucked_t-shirt", "male_casualsuit02/male_casualsuit02.mhclo", "shoes05/shoes05.mhclo"], brows="eyebrow009/eyebrow009.mhclo",
              jeans_only=True, targets=[("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)],
              head_scale=1.0, curls=False, hair_th=0.03, hair_min=0.25, hair_gamma=0.8, recolor=[('t-shirt', 'top')], fat=('t-shirt',), longer=0.055, hairdo='short'),
    't': dict(name='man', skin='#D3A07A', lips='#B27A62', hair='#8E8F92', brow='#6E6F73', top='#C23B35', jeans='#B79F74', shoe='#5B3A24', sole='#5B3A24',
              iris='#4A5A6A', phen={"gender": 1.0, "age": 0.72, "muscle": 0.5, "weight": 0.62, "proportions": 0.5, "height": 0.52, "cupsize": 0.5, "firmness": 0.5, "race": CAU},
              clothes=["toigo_basic_tucked_t-shirt", "male_casualsuit02/male_casualsuit02.mhclo", "shoes05/shoes05.mhclo"], brows="eyebrow001/eyebrow001.mhclo",
              jeans_only=True, targets=[("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)],
              head_scale=1.0, curls=False, hair_th=0.018, hair_min=0.12, hair_gamma=1.2, recolor=[('t-shirt', 'top')], fat=('t-shirt',), longer=0.055, hairdo='short', mustache=True),
    'u': dict(name='responder', skin='#8A5A3A', lips='#71442E', hair='#15120F', brow='#120E0C', top='#26324F', jeans='#1F2840', shoe='#141416', sole='#141416', stripe='#D9DE57',
              iris='#4A3020', phen={"gender": 1.0, "age": 0.55, "muscle": 0.72, "weight": 0.52, "proportions": 0.5, "height": 0.56, "cupsize": 0.5, "firmness": 0.5, "race": {"asian": 0.0, "caucasian": 0.4, "african": 0.6}},
              clothes=["toigo_basic_tucked_t-shirt", "male_casualsuit02/male_casualsuit02.mhclo", "shoes05/shoes05.mhclo"], brows="eyebrow001/eyebrow001.mhclo",
              jeans_only=True, targets=[("l-eye-scale-incr", 1.0), ("r-eye-scale-incr", 1.0)],
              head_scale=1.0, curls=False, hair_th=0.010, hair_min=0.1, hair_gamma=1.0, recolor=[('t-shirt', 'top')], fat=('t-shirt',), longer=0.055, hairdo='short', cap='#1B2440'),
}


def tuck(P, topkey, botkey):
    top = next((o for o in P['meshes'] if topkey in o.name.lower()), None); jn = next((o for o in P['meshes'] if botkey in o.name.lower()), None)
    if not top or not jn: log('tuck: missing', topkey, botkey); return
    hem = min((top.matrix_world @ v.co).z for v in top.data.vertices)
    bm = bmesh.new(); bm.from_mesh(jn.data)
    dead = [v for v in bm.verts if (jn.matrix_world @ v.co).z > hem + 0.03]
    bmesh.ops.delete(bm, geom=dead, context='VERTS'); bm.to_mesh(jn.data); bm.free()
    for o in (top, jn):
        dp = o.modifiers.new('fat', 'DISPLACE'); dp.strength = 0.004; dp.mid_level = 0.0
    log(f'  tuck {botkey} under {topkey}: hem {hem:.2f}, {len(dead)} verts')


def curly(o, size=0.016, amp=0.008):
    tx = bpy.data.textures.new('curls_' + o.name, 'VORONOI'); tx.noise_scale = size; tx.distance_metric = 'DISTANCE'; tx.color_mode = 'INTENSITY'
    dp = o.modifiers.new('curl', 'DISPLACE'); dp.texture = tx; dp.texture_coords = 'LOCAL'; dp.strength = amp; dp.mid_level = 0.6


def streak_mat(name, base, streak):
    mt = bpy.data.materials.new(name); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); df = nt.nodes.new('ShaderNodeBsdfDiffuse')
    tc = nt.nodes.new('ShaderNodeTexCoord'); wv = nt.nodes.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'X'
    wv.inputs['Scale'].default_value = 9.0; wv.inputs['Distortion'].default_value = 3.0
    rp = nt.nodes.new('ShaderNodeValToRGB'); cr = rp.color_ramp; cr.interpolation = 'CONSTANT'
    cr.elements[0].position = 0.0; cr.elements[0].color = K.lin(base); cr.elements[1].position = 0.975; cr.elements[1].color = K.lin(streak)
    nt.links.new(tc.outputs['Object'], wv.inputs['Vector']); nt.links.new(wv.outputs['Fac'], rp.inputs[0]); nt.links.new(rp.outputs[0], df.inputs[0])
    nt.links.new(df.outputs[0], out.inputs[0]); return mt


def unmask_arms(P):
    """The jeans-only suit keeps its long-sleeve delete group on the body, so short sleeves showed no forearms:
    drop every body vertex above the waist from the suit's mask group (the top's own mask still hides the torso)."""
    body = P['body']; rs = PP.RS(P['rig']); waist = rs['spine03'][1].z if 'spine03' in rs else 0.95
    log('  body modifiers', [(m.name, m.type, getattr(m, 'vertex_group', '')) for m in body.modifiers], 'groups', [g.name for g in body.vertex_groups if 'lips' not in g.name][:0] or len(body.vertex_groups))
    if not P.get('jeans_only'): return
    for md in body.modifiers:
        if md.type != 'MASK' or not md.vertex_group: continue
        if 'casualsuit' not in md.vertex_group.lower(): continue
        vg = body.vertex_groups.get(md.vertex_group)
        if vg is None: continue
        armg = {g.index for g in body.vertex_groups if any(k in g.name.lower() for k in ('upperarm', 'lowerarm', 'wrist', 'hand', 'finger', 'metacarpal'))}
        up = [v.index for v in body.data.vertices if sum(g.weight for g in v.groups if g.group in armg) > 0.5]
        vg.remove(up); log(f'  unmask {md.vertex_group}: {len(up)} arm verts')


def tuck_in(P, top):
    """Push the top's lower band (hem up to 14 cm) out a little more so the bottoms' waistband never pokes through it
    (removing or pulling in the waistband opened skin gaps instead)."""
    hem = min((top.matrix_world @ v.co).z for v in top.data.vertices)
    vg = top.vertex_groups.new(name='hemband')
    for v in top.data.vertices:
        z = (top.matrix_world @ v.co).z
        if z < hem + 0.14: vg.add([v.index], max(0.0, min(1.0, (hem + 0.14 - z) / 0.06)), 'REPLACE')
    dp = top.modifiers.new('hemfat', 'DISPLACE'); dp.strength = 0.010; dp.mid_level = 0.0; dp.vertex_group = 'hemband'
    log(f'  hem band out on {top.name}: hem {hem:.2f}')


def lengthen(P, top, L_):
    """Hang the top's hem lower and slim the waistband under it, so no gap opens at the back when the hips tilt."""
    h0 = min((top.matrix_world @ v.co).z for v in top.data.vertices)
    for v in top.data.vertices:
        z = (top.matrix_world @ v.co).z
        if z < h0 + 0.12: v.co.z -= L_ * (1 - (z - h0) / 0.12)
    for o in P['meshes']:
        if 'casualsuit' not in o.name.lower(): continue
        vg = o.vertex_groups.new(name='waistband')
        for v in o.data.vertices:
            z = (o.matrix_world @ v.co).z
            if z > h0 - L_ + 0.02: vg.add([v.index], min(1.0, (z - h0 + L_ - 0.02) / 0.03), 'REPLACE')
        dp = o.modifiers.new('waistin', 'DISPLACE'); dp.strength = -0.014; dp.mid_level = 0.0; dp.vertex_group = 'waistband'


def build_new(code):
    D = NEW[code]; P = dict(D); P['flat_skin'] = True; P['facemix'] = 1.0
    P = PP.build(P); rig = P['rig']; rig['head_scale'] = P['head_scale']
    for o in P['meshes']:
        nm = o.name.lower()
        for key, col in P.get('recolor', ()):
            if key in nm: K.set_mat(o, K.toon_mat(o.name + '_rc', P[col]))
    B.flat_head(P)
    if P.get('tuck'): tuck(P, *P['tuck'])
    top = None
    for o in P['meshes']:
        if any(k in o.name.lower() for k in P.get('fat', ())):
            dp = o.modifiers.new('fat', 'DISPLACE'); dp.strength = float(P.get('fat_amt', 0.006)); dp.mid_level = 0.0; top = o
    for o in P['meshes']:
        if 'wool_pants' in o.name.lower(): 
            dp = o.modifiers.new('pantsfat', 'DISPLACE'); dp.strength = 0.010; dp.mid_level = 0.0   # the bent knee poked through
            hz = PP.RS(rig)['upperleg01.L'][1].z; g = o.vertex_groups.new(name='legsonly'); dp.vertex_group = 'legsonly'   # legs only: at the waist it came through the sweater
            for v in o.data.vertices: g.add([v.index], min(1.0, max(0.0, (hz - 0.10 - (o.matrix_world @ v.co).z) / 0.12)), 'REPLACE')
    unmask_arms(P)
    if top is not None and P.get('longer'): lengthen(P, top, P['longer'])
    if top is not None: tuck_in(P, top)
    hs = PP.RS(rig)['head']; h0, h1 = hs[1], hs[2]; hc = (h0 + h1) / 2; L = (h1 - h0).length
    hairs = [P['hairobj']]
    if P['hairdo'] == 'puff':
        o = PP.blob(P['name'] + '.puff', h1 + V((0, 0.045, 0.02)), (0.085, 0.078, 0.07), P['hair'], rig=rig, bone='head'); curly(o, 0.014, 0.010); hairs.append(o)
    if P['hairdo'] == 'bun':
        o = PP.blob(P['name'] + '.bun', hc + V((0, 0.105, -0.045)), (0.055, 0.045, 0.048), P['hair'], rig=rig, bone='head'); hairs.append(o)
    if P.get('mustache'):
        gi = P['body'].vertex_groups['lips'].index; UPD(); ev = P['body'].evaluated_get(bpy.context.evaluated_depsgraph_get()); em = ev.to_mesh()   # the shaped body, not the base mesh
        lp = [P['body'].matrix_world @ v.co for v in em.vertices if any(g.group == gi and g.weight > 0.5 for g in v.groups)]; ev.to_mesh_clear()
        yf = min(q.y for q in lp); zt = max(q.z for q in lp); xc = sum(q.x for q in lp) / len(lp)
        for sx in (-1, 1): hairs.append(PP.blob(f'{P["name"]}.mst{sx}', V((xc + sx * 0.013, yf + 0.004, zt + 0.004)), (0.018, 0.009, 0.0065), P['hair'], rig=rig, bone='head', rot=(0, sx * math.radians(14), sx * math.radians(18))))
    if P.get('cap'):
        z0 = h1.z - 0.075; hv = [P['hairobj'].matrix_world @ v.co for v in P['hairobj'].data.vertices]; up_ = [q for q in hv if q.z > z0]
        cx = (min(q.x for q in up_) + max(q.x for q in up_)) / 2; cy = (min(q.y for q in up_) + max(q.y for q in up_)) / 2
        rx = (max(q.x for q in up_) - min(q.x for q in up_)) / 2 + 0.008; ry = (max(q.y for q in up_) - min(q.y for q in up_)) / 2 + 0.008; top_z = max(q.z for q in hv)
        hairs.append(PP.blob(P['name'] + '.cap', V((cx, cy, z0)), (rx + 0.004, ry + 0.004, top_z - z0 + 0.014), P['cap'], rig=rig, bone='head')); dome = hairs[-1]
        sz_ = top_z - z0 + 0.014
        for v in dome.data.vertices:   # a fuller crown than an ellipsoid
            q = max(0.0, min(0.999, v.co.z / sz_)); k = (1 - q ** 3) ** (1 / 3) / max(0.05, math.sqrt(1 - q * q)); v.co.x *= k; v.co.y *= k
        ho = P['hairobj']; bm = bmesh.new(); bm.from_mesh(ho.data)   # no hair above the cap's edge
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if (ho.matrix_world @ v.co).z > z0 + 0.006], context='VERTS'); bm.to_mesh(ho.data); bm.free()
        hairs.append(PP.blob(P['name'] + '.brim', V((cx, cy - ry - 0.012, z0 + 0.004)), (rx * 0.82, 0.055, 0.007), P['cap'], rig=rig, bone='head', rot=(math.radians(10), 0, 0)))
    if P.get('stripe') and top is not None:   # a reflective band around the chest and each sleeve
        top.data.materials.append(K.toon_mat(P['name'] + '_stripe', P['stripe'])); mi = len(top.data.materials) - 1
        zs = [(top.matrix_world @ v.co).z for v in top.data.vertices]; zb = min(zs) + 0.52 * (max(zs) - min(zs))
        bm = bmesh.new(); bm.from_mesh(top.data); mi4 = top.matrix_world.inverted()
        for zc in (zb - 0.022, zb + 0.022):   # cut clean band edges into the mesh
            bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=mi4 @ V((0, 0, zc)), plane_no=(mi4.to_3x3() @ UP).normalized(), dist=1e-5)
        bm.to_mesh(top.data); bm.free()
        ag = {g.index for g in top.vertex_groups if any(k in g.name.lower() for k in ('upperarm', 'lowerarm'))}
        slv = {v.index for v in top.data.vertices if sum(g.weight for g in v.groups if g.group in ag) > 0.5}
        for f in top.data.polygons:
            if abs((top.matrix_world @ f.center).z - zb) < 0.022 and not all(i in slv for i in f.vertices): f.material_index = mi
    for h in hairs: h.visible_shadow = False
    P['browobj'] = B.brow_keys(P)
    log(f'built {P["name"]} (head length {L:.3f})')
    return P


def bake_pockets(P):
    """The pocket patches were shrink-wrapped live, so a corner snapped onto the sleeve / hand as soon as it came near: freeze the wrap in the rest pose."""
    rig = P['rig']; old = rig.data.pose_position; rig.data.pose_position = 'REST'; UPD(); n = 0
    for o in B.objs_of(rig):
        wr = o.modifiers.get('wrap') if o.type == 'MESH' else None
        if wr is None: continue
        wr.offset = 0.007
        for m in o.modifiers: m.show_viewport = (m == wr)
        UPD(); ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); em = ev.to_mesh(); co = [v.co.copy() for v in em.vertices]; ev.to_mesh_clear()
        assert len(co) == len(o.data.vertices)
        for v, q in zip(o.data.vertices, co): v.co = q
        o.modifiers.remove(wr); n += 1
        for m in o.modifiers: m.show_viewport = True
    rig.data.pose_position = old; UPD(); log(f'  baked {n} pocket wraps')


def build_char(code):
    if not PART.startswith('still:') and SP.clip(PART)['act'] == 'laugh': PP.EXTRA_T[:] = [('mouth-angles-up', 1.0), ('mouth-scale-horiz-incr', 0.6)]
    PP.EXTRA_T.extend(K13.targets())
    P = B.build('hero') if code == 'g' else B.build('doctor') if code == 'dr' else build_new(code)
    if code == 'dr': bake_pockets(P)
    if code == 'g':
        top = next(o for o in P['meshes'] if 'sweater' in o.name.lower()); lengthen(P, top, 0.05); tuck_in(P, top)
    # heads are flat emission, so the smoothed face normals only made false ink lines (cheek / forehead): ink the real shape
    md = P['body'].modifiers.get('facenorm')
    if md: P['body'].modifiers.remove(md); log('  facenorm removed')
    K13.slim(P); K13.paint(P)
    return P


# ------------------------------------------------------------------ small helpers (world space; the rig's armature space only inside ik/rot)
class Ctx:
    pass


X = Ctx()


def WS(a): return X.rig.matrix_world @ a
def wb(n): return WS(PP.H(X.rig, n))
def wt(n): return WS(PP.T(X.rig, n))
def hcw(): return (wb('head') + wt('head')) / 2
def M3i(): return X.rig.matrix_world.inverted().to_3x3()
def rotw(n, axis_w, deg): PP.rot(X.rig, n, (M3i() @ V(axis_w)).normalized(), deg)
def per(u, hz, ph=0.0):   # periodic over the loop period (seamless)
    k = max(1, round(hz * X.Tp)); return math.sin(2 * math.pi * k * u / X.Tp + ph)
def pulse(u, a, b): return math.sin(math.pi * (u - a) / (b - a)) if a <= u <= b else 0.0
def win(u, a, b, ea=0.3, eb=0.3): return ss((u - a) / ea) * (1 - ss((u - b) / eb))


def ik(s, tgt, w=1.0, fdir=None, palm=None, pole=None):
    if w <= 0: return
    rig = X.rig; Mi = rig.matrix_world.inverted(); sx = 1 if s == 'L' else -1
    S0 = wb(f'upperarm01.{s}')
    if pole is None: pole = S0 + X.Lf * sx * 0.35 - X.F * 0.3 - UP * 0.25
    pole = K13.pole(X, s, S0, pole)
    elb = wb(f'lowerarm01.{s}')
    PP.two_bone(rig, *PP.ARM[s], PP.H(rig, f'wrist.{s}').lerp(Mi @ tgt, w), Mi @ elb.lerp(pole, w))
    if fdir is not None:
        f0, p0 = PP.hand_frame(rig, s); m = M3i()
        PP.orient_hand(rig, s, f0.lerp((m @ V(fdir)).normalized(), w), p0.lerp((m @ V(palm)).normalized(), w))


def palm_to_wrist(p, fdir, d=0.075): return p - V(fdir).normalized() * d


def fing(s, base=0.0, perf=None, live=3.5):
    k = max(1, round(1.7 * X.Tp / (2 * math.pi)))
    B.fingers(X.rig, s, base=base, per=perf, t=(2 * math.pi * k * X.u / X.Tp) / 1.7 + (0.7 if s == 'L' else 0), live=live)


def act(keys, w_head=0.7, lag=0.15, blinks=(), lid=0.0, worry=0.0, raise_=0.0, tilt=2.0, nods=(), roll=0.0):
    """Gaze keys [(t, world point)] (eyes lead, head follows), blinks, lids, brows, small periodic tilt / sway, nods, head roll toward the right (+)."""
    rig = X.rig; u = X.u
    pe = B.key_pt(keys, u, 0.08); ph = B.key_pt(keys, u - lag, 0.35)
    B.look_at(rig, ph, w=w_head, parts=(('neck01', 0.35), ('head', 0.65)), maxdeg=70, eyes=False)
    fv = B.face_vec(rig, 'head')
    PP.rot(rig, 'head', fv, tilt * per(u, 0.18, 0.6) + roll)
    side = fv.cross(V((0, 0, 1)))
    if side.length > 1e-3:
        nd = sum(4.0 * math.sin(math.pi * max(0, min(1, (u - n0) / 0.32))) for n0 in nods) + 1.2 * per(u, 0.13)
        PP.rot(rig, 'head', side.normalized(), nd)
    B.look_at(rig, pe, w=1.0, parts=(), eyes=True)
    B.lids(rig, min(1.0, lid + B.blink_amt(u, blinks)))
    B.brows(X.P, worry, raise_)


# gaze targets (world, from the current head)
def g_face(): return hcw() + X.F * 1.5 - UP * 0.1
def g_cam(): return X.cam.matrix_world.translation.copy()
def g_down(): return hcw() + X.F * 0.7 - UP * 0.9
def g_hand(s='R'): return wb(f'finger3-1.{s}')
def g_left(): return hcw() + X.F * 1.2 + X.Lf * 0.9 - UP * 0.05


# ------------------------------------------------------------------ actions: arm / spine overrides + acting, per frame (after the base pose)
def a_plain():
    for s in 'LR': fing(s)
    if X.kind == 'seat' and X.base == 'seat': pass
    act([(-9, g_face()), (0.9 * X.Tp / 3, g_face() + X.Lf * 0.25), (1.9 * X.Tp / 3, g_face())] if X.c['gaze'] == 'facing' else [(-9, g_cam())],
        blinks=(0.7, X.Tp * 0.72), raise_=0.25)


def a_laugh():
    """Belly laugh: hand on the stomach, bent forward with quick shakes, one throw-back of the head, eyes squeezed, mouth open."""
    u = X.u; T = X.Tp; back = win(u, 0.5 * T, 0.85 * T, 0.3, 0.3); sh = abs(per(u, 2.7))
    rotw('spine03', X.Lf, 13 - 15 * back + 2.0 * sh); rotw('spine01', X.Lf, 7 - 9 * back + 2.5 * sh)
    bl = wb('spine04'); pr = bl + X.F * (X.belly_fwd + 0.03) - X.Lf * 0.02 + UP * 0.02; fr = (X.Lf + X.F * 0.15 - UP * 0.2).normalized()
    ik('R', palm_to_wrist(pr, fr), 1.0, fr, -X.F, pole=wb('upperarm01.R') - X.Lf * 0.5 - UP * 0.3 - X.F * 0.1); fing('R', base=12, live=2); fing('L', base=8, live=5)
    if 'jaw' in X.rig.pose.bones: rotw('jaw', X.Lf, 13 + 5 * sh)
    act([(-9, g_face() - UP * 0.35), (0.5 * T, g_face() + UP * 0.55), (0.85 * T, g_face() - UP * 0.35)], w_head=0.7, lid=0.85, raise_=0.8, tilt=3.0)


def a_stand():
    for s in 'LR': fing(s)
    T = X.Tp
    act([(-9, g_face()), (0.25 * T, g_left()), (0.5 * T, g_down()), (0.7 * T, g_face())], blinks=(0.6, 0.27 * T + 0.1, 0.72 * T), tilt=2.2)


THIGH_A = 0.62


def measure_thighs():
    """How far the cloth stands above the hip-knee line where the palm rests (ray casts on the seated pose, meshes visible)."""
    X.thigh = {}
    for s in 'LR':
        a, b = wb(f'upperleg01.{s}'), wb(f'lowerleg01.{s}'); best = 0.05
        for t in (THIGH_A - 0.03, THIGH_A, THIGH_A + 0.06):
            q = a.lerp(b, t)
            for o in X.P['meshes']:
                if not any(k in o.name.lower() for k in ('casualsuit', 'pants', 'suit')): continue   # the legs' cloth only, never a sleeve or the chest
                h = PP.surf(o, q + UP * 0.4, -UP)
                if h is not None and 0 < (h - q).z < 0.2: best = max(best, (h - q).z)
        X.thigh[s] = best
    log(f'thigh tops {[(k, round(v, 3)) for k, v in X.thigh.items()]}')


def seat_hands(th=None, settle=True):
    """Upright seat, palms resting ON the thighs (never sunk into the cloth). settle=False: only the hands (after the act bent the spine)."""
    if settle: B.seated_settle(X.rig, 1.0, 0.0, th)
    for s, sx in (('L', 1), ('R', -1)):
        a, b = wb(f'upperleg01.{s}'), wb(f'lowerleg01.{s}'); d = (b - a).normalized(); n = (UP - d * d.z).normalized()
        off = getattr(X, 'thigh', {}).get(s, 0.09)
        palm = a.lerp(b, THIGH_A) + UP * (off + 0.022) + d * 0.006 * per(X.u, 0.3, sx)
        fd = (d - X.Lf * sx * 0.18).normalized()
        ik(s, palm_to_wrist(palm, fd) + n * 0.012, 1.0, fd, -n, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.35 - X.F * 0.25 - UP * 0.2)
        fing(s, base=-4, live=3.0)


def a_sit():
    seat_hands(); T = X.Tp
    up = hcw() + X.F * 1.4 + UP * 0.25
    act([(-9, up), (0.45 * T, up + X.Lf * 0.15 - UP * 0.5), (0.62 * T, up)], blinks=(0.5, 0.6 * T), nods=(0.2 * T, 0.8 * T), tilt=1.6, raise_=0.2)


def cheek_palm(s='R', fwd=0.03):
    sx = 1 if s == 'L' else -1
    return hcw() + X.Lf * sx * (X.face_half + 0.012) + X.F * fwd - UP * 0.075


def hand_on_cheek(s='R', w=1.0, fwd=0.03, press=0.0):
    sx = 1 if s == 'L' else -1
    fd = (UP * 1.0 - X.Lf * sx * 0.25 + X.F * 0.12).normalized(); pm = (-X.Lf * sx).normalized()
    p = cheek_palm(s, fwd) - X.Lf * sx * press
    S0 = wb(f'upperarm01.{s}')
    ik(s, palm_to_wrist(p, fd), w, fd, pm, pole=S0 - UP * 0.35 + X.F * 0.2 + X.Lf * sx * 0.25)
    fing(s, base=6, live=2.0)


def a_hold_face():
    seat_hands(); u = X.u
    rotw('spine01', X.Lf, 3 + 1.5 * per(u, 0.3))
    hand_on_cheek('R', 1.0, press=0.004 * (1 + per(u, 0.6)))
    T = X.Tp; dn = hcw() + X.F * 1.0 - UP * 0.8
    act([(-9, dn), (0.4 * T, g_cam()), (0.7 * T, dn)], w_head=0.6, blinks=(0.3 * T, 0.85 * T), lid=0.22, worry=0.9, roll=5, tilt=1.2)


def a_mirror():
    u = X.u
    rotw('spine03', X.Lf, 7); rotw('spine01', X.Lf, 5); rotw('neck01', X.Lf, 3)
    for s in 'L': fing(s)
    hand_on_cheek('R', 1.0, fwd=0.04, press=0.006 * (1 + per(u, 0.55)))
    c = g_cam(); T = X.Tp
    act([(-9, c - X.Lf * 0.25), (0.45 * T, c + X.Lf * 0.1), (0.8 * T, c - X.Lf * 0.25)], w_head=0.85, blinks=(0.2 * T, 0.62 * T), worry=0.55, roll=-3)


def a_hold_up():
    u = X.u; ch = wb('spine01')
    p = ch + X.F * 0.36 - X.Lf * 0.12 + UP * (0.06 + 0.012 * per(u, 0.6))
    fd = (X.F * 0.65 + UP * 0.55 - X.Lf * 0.1).normalized(); pm = X.Lf
    ik('R', palm_to_wrist(p, fd), 1.0, fd, pm); fing('R', base=38, perf={1: -20}, live=2.0); fing('L')
    T = X.Tp
    act([(-9, g_cam()), (0.35 * T, g_hand()), (0.55 * T, g_cam())], blinks=(0.15 * T, 0.75 * T), raise_=0.55)


def a_drink():
    u = X.u; ch = wb('spine01'); T = X.Tp
    w = win(u, 0.5, 2.3, 0.5, 0.5); sip = win(u, 1.0, 2.0, 0.3, 0.3)
    rest = ch + X.F * 0.24 - X.Lf * 0.08 - UP * 0.14
    mouth = hcw() + X.F * (X.mouth_fwd + 0.07) - UP * 0.11 - X.Lf * 0.02
    p = rest.lerp(mouth, w)
    fd = (X.F * 0.7 + X.Lf * 0.5 + UP * 0.25 * w).normalized(); pm = X.Lf
    ik('R', palm_to_wrist(p, fd), 1.0, fd, pm, pole=wb('upperarm01.R') - UP * 0.6 + X.F * 0.1 - X.Lf * 0.3); fing('R', base=42, perf={1: -18}, live=1.5); fing('L')
    rotw('neck01', X.Lf, -9 * sip)
    act([(-9, g_face()), (0.3 * T, g_hand()), (0.55 * T, g_face())], w_head=0.5, blinks=(0.2 * T,), lid=0.45 * sip)


def a_eat():
    seat_hands(); u = X.u; T = X.Tp; ch = wb('spine01')
    w = win(u, 0.35, 1.0, 0.45, 0.5); bite = pulse(u, 0.7, 1.1)
    rest = ch + X.F * 0.26 - X.Lf * 0.06 - UP * 0.2
    mouth = hcw() + X.F * (X.mouth_fwd + 0.05) - UP * 0.1
    p = rest.lerp(mouth, w)
    fd = (X.F * 0.6 + X.Lf * 0.5 + UP * 0.35 * w).normalized(); pm = (X.Lf + UP * 0.4).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, pm, pole=wb('upperarm01.R') - UP * 0.6 + X.F * 0.15 - X.Lf * 0.2); fing('R', base=40, perf={1: -15}, live=1.5)
    if 'jaw' in X.rig.pose.bones:
        chew = (0.5 + 0.5 * per(u, 3.2)) * win(u, 1.0, T - 0.3, 0.2, 0.25) + 0.6 * bite
        rotw('jaw', X.Lf, 7 * chew)
    rotw('neck01', X.Lf, 5 * w)
    act([(-9, g_hand()), (0.45 * T, g_face()), (0.8 * T, g_hand())], w_head=0.45, blinks=(0.4 * T, 0.9 * T), raise_=0.2)


def car_sway():
    u = X.u; rotw('spine05', X.F, 1.4 * per(u, 0.45)); rotw('spine03', X.F, 0.8 * per(u, 0.9, 1.0))


def a_ride():
    seat_hands(); car_sway(); T = X.Tp
    act([(-9, g_face()), (0.4 * T, g_face() - X.F * 0.4 - X.Lf * 1.3), (0.7 * T, g_face())], w_head=0.8, blinks=(0.3 * T, 0.8 * T), tilt=1.5)


def a_ride_cheek():
    seat_hands(); car_sway(); hand_on_cheek('R', 1.0, fwd=0.035)
    T = X.Tp
    act([(-9, g_face()), (0.5 * T, g_face() - UP * 0.5), (0.8 * T, g_face())], w_head=0.7, blinks=(0.35 * T, 0.85 * T), worry=0.6, lid=0.15, roll=4)


def a_clutch_stomach():
    u = X.u; T = X.Tp
    rotw('spine03', X.Lf, 10); rotw('spine01', X.Lf, 6 + 2 * per(u, 0.6))
    bl = wb('spine04'); df = X.belly_fwd
    pr = bl + X.F * (df + 0.03) - X.Lf * 0.03 + UP * 0.03; fr = (X.Lf + X.F * 0.15 - UP * 0.25).normalized()
    pl = bl + X.F * (df + 0.025) + X.Lf * 0.07 - UP * 0.06; fl = (-X.Lf + X.F * 0.15 + UP * 0.1).normalized()
    if K13.ON: pr += UP * -K13.F('hdn', 0.0) - X.Lf * K13.F('hside', 0.05); pl += UP * -0.01   # K13: the hand on his own side, a little lower = the elbow stays in
    if K13.ON and K13.F('side', 1):   # K14: the right hand GRIPS his own right side (palm on the flank, thumb behind, fingers round to the front); the left hand presses the belly
        hw = K13.F('flank', 0.150); pr = bl - X.Lf * hw + X.F * 0.045 + UP * 0.045; fr = (X.F * 0.85 - UP * 0.35 + X.Lf * 0.25).normalized()
        ik('R', palm_to_wrist(pr, fr), 1.0, fr, (X.Lf - X.F * 0.15).normalized(), pole=wb('upperarm01.R') - X.Lf * 0.42 - X.F * 0.40 - UP * 0.55); ik('L', palm_to_wrist(pl - X.Lf * 0.02, fl), 1.0, fl, -X.F)
        fing('R', base=20, live=2); fing('L', base=16, live=2)
        act([(-9, g_down()), (0.5 * T, g_down() + X.F * 0.6 + UP * 0.4), (0.75 * T, g_down())], w_head=0.6, blinks=(0.3 * T, 0.9 * T), lid=0.35, worry=1.0); return
    ik('R', palm_to_wrist(pr, fr), 1.0, fr, -X.F); ik('L', palm_to_wrist(pl, fl), 1.0, fl, -X.F)
    fing('R', base=12, live=2); fing('L', base=16, live=2)
    act([(-9, g_down()), (0.5 * T, g_down() + X.F * 0.6 + UP * 0.4), (0.75 * T, g_down())], w_head=0.6, blinks=(0.3 * T, 0.9 * T), lid=0.35, worry=1.0)


def a_hold_hand():
    u = X.u; T = X.Tp; ch = wb('spine01')
    pr = ch + X.F * 0.30 - X.Lf * 0.02 - UP * 0.10 + UP * 0.003 * per(u, 6.0)
    fr = (X.Lf * 0.8 + X.F * 0.45).normalized()
    ik('R', palm_to_wrist(pr, fr), 1.0, fr, -UP)
    pl = pr - UP * 0.055 + X.Lf * 0.03; fl = (-X.Lf * 0.45 + X.F * 0.8).normalized()
    ik('L', palm_to_wrist(pl, fl), 1.0, fl, UP)
    fing('R', base=22, live=4); fing('L', base=18, live=1.5)
    act([(-9, g_hand()), (0.45 * T, g_face()), (0.7 * T, g_hand())], w_head=0.65, blinks=(0.25 * T, 0.6 * T), worry=0.85, lid=0.2)


def a_vr():
    u = X.u; T = X.Tp; hc = hcw()
    gR = hc + X.F * 0.25 - X.Lf * 0.12 - UP * 0.16; gL = hc + X.F * 0.27 + X.Lf * 0.11 - UP * 0.13
    jR = hc + X.F * 0.62 - X.Lf * 0.04 - UP * 0.12; jL = hc + X.F * 0.62 + X.Lf * 0.02 - UP * 0.1; hk = hc + X.F * 0.45 + X.Lf * 0.12 - UP * 0.1
    pR = pulse(u, 0.15, 0.5); pL = pulse(u, 0.85, 1.2); pH = pulse(u, 1.5, 2.0)
    tR = gR.lerp(jR, pR).lerp(hk, pH); tL = gL.lerp(jL, pL)
    rotw('spine03', UP, 9 * pR - 9 * pL + 6 * pH)
    fd = X.F; ik('R', palm_to_wrist(tR, fd, 0.06), 1.0, fd, X.Lf); ik('L', palm_to_wrist(tL, fd, 0.06), 1.0, fd, -X.Lf)
    for s in 'LR': fing(s, base=80, perf={1: -40}, live=1.0)
    act([(-9, g_face())], w_head=0.4, blinks=(0.6, 1.7), raise_=0.3)


def a_reach():
    u = X.u; T = X.Tp; ch = wb('spine01')
    w = win(u, 0.35, 2.2, 0.6, 0.6)
    tg = X.reach_pt + X.F * 0.01 * per(u, 0.9)
    rotw('spine03', X.Lf, 8 * w)
    fd = (X.F * 0.9 - UP * 0.15).normalized()
    ik('R', palm_to_wrist(tg, fd), w, fd, -UP); fing('R', base=8 + 30 * w, perf={1: -15 * w}, live=2.5); fing('L')
    act([(-9, g_face()), (0.25 * T, X.reach_pt), (0.75 * T, g_face())], w_head=0.75, blinks=(0.15 * T, 0.8 * T))


def a_carry():
    ch = wb('spine01')
    rotw('spine03', X.Lf, -4)
    for s, sx in (('R', -1), ('L', 1)):
        p = ch + X.F * 0.36 + X.Lf * sx * 0.20 - UP * 0.2; fd = X.F
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -X.Lf * sx); fing(s, base=30, perf={1: -15}, live=1.5)
    act([(-9, g_face() - UP * 0.4)], w_head=0.5, blinks=(0.4,), worry=0.3)


def a_doc_explain():
    u = X.u; T = X.Tp; ch = wb('spine01')
    pat = hcw() + X.F * 1.2 - UP * 0.45
    G1 = ch + X.F * 0.36 - X.Lf * 0.12 - UP * 0.04; G2 = G1 + X.F * 0.04 - UP * 0.03; G3 = G1 + X.F * 0.03 - UP * 0.07
    gp = B.key_pt([(-9, G1), (1.3, G2), (2.4, G3), (T - 0.55, G1)], u, 0.35) + X.F * 0.02 * per(u, 0.75) + UP * 0.015 * per(u, 1.0)
    u2 = win(u, 1.3, 2.4, 0.3, 0.3); u3 = win(u, 2.4, T - 0.55, 0.3, 0.35)
    to_pat = (pat - gp).normalized()
    f1, p1 = to_pat, UP; f2, p2 = (to_pat - UP * 0.15).normalized(), -UP
    sideh = to_pat.cross(UP).normalized(); f3, p3 = (to_pat + sideh * 0.25).normalized(), (UP + to_pat * 0.35).normalized()
    fd = f1.lerp(f2, u2).lerp(f3, u3)
    # the palm turns over through the side (a plain lerp UP -> -UP passes through zero and collapsed the hand frame = stretched fingers)
    pv = (p1.lerp(p2, u2) + sideh * math.sin(math.pi * u2)).lerp(p3, u3)
    ik('R', palm_to_wrist(gp, fd), 1.0, fd, pv)
    fing('R', base=-6 * (1 - u2) - 6 * u3, perf={2: -26 * u2, 3: 75 * u2, 4: 80 * u2, 5: 80 * u2, 1: 35 * u2}, live=3.0); fing('L')
    act([(-9, pat), (0.55 * T, pat + X.Lf * 0.1 + UP * 0.1), (0.7 * T, pat)], w_head=0.9, blinks=(0.9, 0.58 * T), raise_=0.45, tilt=1.8, nods=(0.75, 0.75 * T))


def a_doc_exam():
    u = X.u; T = X.Tp
    rotw('spine03', X.Lf, 10); rotw('spine01', X.Lf, 5)
    p = X.root_w + X.F * 0.56 - X.Lf * 0.05 + X.Lf * 0.03 * per(u, 0.6); p.z = 1.18
    fd = (X.F + UP * 0.1).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * 0.7 - UP * 0.3).normalized()); fing('R', base=50, perf={2: -40, 1: -20}, live=1.5); fing('L')
    act([(-9, p + X.F * 0.12), (0.5 * T, p + X.F * 0.12 + UP * 0.05), (0.9 * T, p + X.F * 0.12)], w_head=0.85, blinks=(0.2 * T, 0.7 * T), raise_=0.3, tilt=1.0)


def doc_treat(z):
    u = X.u; T = X.Tp
    rotw('spine03', X.Lf, 13); rotw('spine01', X.Lf, 6)
    c = X.root_w + X.F * 0.5; c.z = z
    for s, sx, ph in (('R', -1, 0.0), ('L', 1, 2.2)):
        p = c + X.Lf * sx * (0.07 if s == 'R' else 0.09) + X.F * 0.02 * per(u, 0.6, ph) + UP * 0.018 * per(u, 0.6, ph + 1.57)
        if K13.ON: p = c + X.Lf * sx * (0.12 if s == 'R' else 0.17) + (X.F * 0.02 + UP * 0.03 if s == 'R' else X.F * 0.05 - UP * 0.05) + X.F * 0.015 * per(u, 0.6, ph) + UP * 0.012 * per(u, 0.6, ph + 1.57)   # K15: a clear gap between the hands: the right one can hold a tool, the left one steadies
        fd = (X.F * 0.6 - X.Lf * sx * 0.6 - UP * 0.2).normalized(); pm = (-UP * 0.5 - X.Lf * sx * 0.5).normalized()
        if K13.ON: fd = (X.F * 0.85 - X.Lf * sx * 0.3 - UP * 0.1).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, pm); fing(s, base=(48 if s == 'R' else 22) if K13.ON else 28, live=1.5 if K13.ON else 3)
    act([(-9, c), (0.6 * T, c + X.Lf * 0.05 + UP * 0.12), (0.8 * T, c)], w_head=0.85, blinks=(0.3 * T, 0.75 * T), tilt=1.0)


def a_doc_treat(): doc_treat(1.0)
def a_doc_treat_hi(): doc_treat(1.22)


def a_hand_over():
    u = X.u; T = X.Tp; ch = wb('spine01')
    w = win(u, 0.3, 1.9, 0.5, 0.5)
    p = ch + X.F * 0.52 - X.Lf * 0.04 - UP * 0.06
    fd = (X.F + UP * 0.1).normalized(); pm = (X.Lf * 0.3 + UP * 0.7).normalized()
    ik('R', palm_to_wrist(p, fd), w, fd, pm); fing('R', base=10 + 25 * w, perf={1: -12}, live=2); fing('L')
    other = hcw() + X.F * 1.0 - UP * 0.1
    act([(-9, other), (0.2 * T, g_hand()), (0.5 * T, other)], w_head=0.8, blinks=(0.15 * T, 0.75 * T), raise_=0.3)


def a_drive():
    for s in 'LR': fing(s, base=10, live=1.5)
    T = X.Tp
    act([(-9, g_face()), (0.45 * T, g_face() - X.Lf * 1.0 + X.F * 0.2), (0.62 * T, g_face())], w_head=0.85, blinks=(0.25 * T, 0.8 * T), tilt=1.2)


def a_shocked():
    t = X.t; u = X.u; ch = wb('spine01'); hc = hcw()
    s = ss((t - 0.03) / 0.22); m = ss((t - 0.85) / 0.35)
    rotw('spine03', X.Lf, -6 * s * (1 - 0.5 * m))
    for sd, sx in (('R', -1), ('L', 1)):
        up_p = ch + X.F * 0.22 + X.Lf * sx * 0.17 + UP * 0.12; fu = (UP + X.Lf * sx * 0.15).normalized()
        mo_p = hc + X.F * (X.mouth_fwd + 0.03) + X.Lf * sx * 0.05 - UP * (0.075 if X.c.get('char') in ('s', 'sister') else 0.125); fm = (UP * 0.8 + X.Lf * -sx * 0.6).normalized()
        p = up_p.lerp(mo_p, m) + UP * 0.003 * per(u, 7.0, sx)
        fd = fu.lerp(fm, m).normalized(); pm = X.F.lerp(-X.F, m).normalized() if m < 0.5 else -X.F
        ik(sd, palm_to_wrist(p, fd), s, fd, pm); fing(sd, base=-8 * (1 - m) + 8 * m, live=3.0)
    T = X.Tp
    act([(-9, g_cam())], w_head=0.9, blinks=(1.6, 1.2 + 0.8 * T), raise_=1.0 * s, worry=0.4 * m, tilt=1.0)


def a_lie():
    u = X.u; T = X.Tp
    rotw('spine01', X.Lf, -1.5 * per(u, 0.3))
    for s, sx in (('R', -1), ('L', 1)):
        if X.lie_hand.get(s) is None: continue
        p = X.lie_hand[s] + UP * 0.004 * per(u, 0.3); fd = X.lie_fd[s]
        S0 = wb(f'upperarm01.{s}')
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP, pole=S0 + X.Lf * sx * 0.45 - X.axis * 0.15)
        fing(s, base=14, live=2.5)
    # lying: the head may only roll on the pillow (turn about the body axis), never lift off it -> gaze points flattened onto the plane across the body
    hc = hcw(); ce = X.cam.matrix_world.translation.copy(); ce = ce - X.axis * (ce - hc).dot(X.axis)
    up_ = hc + UP * 1.2 + X.axis * 0.05
    act([(-9, up_), (0.35 * T, ce), (0.75 * T, up_)], w_head=0.4, lag=0.18, blinks=(0.2 * T, 0.6 * T), lid=0.12, worry=0.55, tilt=0.6)


def a_bedsit():
    u = X.u; T = X.Tp; rotw('spine01', X.Lf, -1.5 * per(u, 0.3))
    for s, sx in (('R', -1), ('L', 1)):
        p = X.lie_hand[s] + UP * 0.006 * per(u, 0.3, 0.5 * sx); fd = X.lie_fd[s]
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.45 - UP * 0.35)
        fing(s, base=14, live=4)
    fw = hcw() + V((0, -1.5, -0.15)); hd = hcw() + V((0, -0.8, -0.65)); cm = g_cam(); near = hcw() + (cm - hcw()).normalized() * 1.5
    act([(-9, near), (0.35 * T, hd), (0.6 * T, fw), (0.8 * T, near)], w_head=0.8, lag=0.18, blinks=(0.2 * T, 0.62 * T), lid=0.12, worry=0.6, tilt=1.8)


def a_fall():
    for s in 'LR': fing(s, base=10, live=2.5)
    act([(-9, g_face())], w_head=0.0, blinks=(0.3, X.Tp * 0.75), worry=0.6, lid=0.2)


exec(compile(open(os.path.join(HERE, 'k10acts2.py'), encoding='utf8').read(), 'k10acts2.py', 'exec'), globals())
exec(compile(open(os.path.join(HERE, 'k15acts.py'), encoding='utf8').read(), 'k15acts.py', 'exec'), globals())
exec(compile(open(os.path.join(HERE, 'k10wear.py'), encoding='utf8').read(), 'k10wear.py', 'exec'), globals())
ACTS = {k[2:]: v for k, v in list(globals().items()) if k.startswith('a_')}


# ------------------------------------------------------------------ base poses
def lb(S, u, Tp, Tb=0.6):
    if X.loopblend and u < Tb: return B.blend(B.sample(S, Tp + u), B.sample(S, u), ss(u / Tb))
    return B.sample(S, u)


def facing_yaw_of(rig):
    L, R = B.wpos(rig, 'upperleg01.L'), B.wpos(rig, 'upperleg01.R'); f = (L - R).cross(UP); f.z = 0
    return math.atan2(f.x, -f.y)


def setup_stand(S, seat=False):
    rig = X.rig; ank = B.rig_data(rig)['rest']['foot.L'].translation.z
    p0 = lb(S, 0.0, X.Tbase); B.set_pose(rig, p0, p0['hip'].z, (0, 0), 0)
    X.yaw = X.want - facing_yaw_of(rig); X.ref = p0['hip'].copy()
    if not seat:
        zs = []
        for k in range(0, int(X.Tbase * 30) + 1, 3):
            p = B.sample(S, k / 30); B.set_pose(rig, p, p['hip'].z, (0, 0), X.yaw)
            zs.append(min(B.wpos(rig, 'foot.L').z, B.wpos(rig, 'foot.R').z))
        X.dz = ank - min(zs)
        B.set_pose(rig, p0, p0['hip'].z + X.dz, (0, 0), X.yaw)
        X.pin = {s: B.wpos(rig, f'foot.{s}') for s in 'LR'}
        for s in 'LR': X.pin[s].z = ank
        X.fyaw = {}
        for s in 'LR':
            d = B.wpos(rig, f'foot.{s}') - WS(PP.T(rig, f'foot.{s}')); d = -d; d.z = 0
            X.fyaw[s] = math.atan2(d.x, -d.y)
        X.root_w = V((0, 0, 0)); X.origin_w = V((0, 0, 0))
        log(f'stand: floor fix {X.dz * 100:.1f} cm, yaw {math.degrees(X.yaw):.0f}')
        return
    # seated: buttocks on the seat top (seat_h); feet on the floor with near-vertical shins (or the source legs)
    SH = X.seat_h
    hipj = min(B.wpos(rig, 'upperleg01.L').z, B.wpos(rig, 'upperleg01.R').z); butt = hipj - 0.09
    X.dz = SH - 0.03 + 0.012 - butt
    B.set_pose(rig, p0, p0['hip'].z + X.dz, (0, 0), X.yaw)
    hc = (B.wpos(rig, 'upperleg01.L') + B.wpos(rig, 'upperleg01.R')) / 2
    X.origin_w = V((hc.x, hc.y, SH)); X.root_w = V((hc.x, hc.y, 0))
    X.F = V((math.sin(X.want), -math.cos(X.want), 0)); X.Lf = V((math.cos(X.want), math.sin(X.want), 0))
    if X.c.get('legs') == 'src':
        X.pin = None; log(f'seat: source legs, raise {X.dz * 100:.1f} cm'); return
    Fp = {}
    for s in 'LR':
        hj = B.wpos(rig, f'upperleg01.{s}'); kn = B.wpos(rig, f'lowerleg01.{s}'); ft = B.wpos(rig, f'foot.{s}')
        Lt, Ls = (kn - hj).length, (ft - kn).length
        dzk = hj.z - (ank + Ls * 0.97); reach = math.sqrt(max(0.0, Lt * Lt - dzk * dzk))
        sd = hj - hc; sd.z = 0
        q = hj + X.F * reach + sd * 0.6; q.z = ank; Fp[s] = q
    X.pin = Fp; X.fyaw = {'L': X.want, 'R': X.want}
    log(f'seat: seat {SH:.2f} m, raise {X.dz * 100:.1f} cm')


def pose_stand(S, u, extra_z=0.0):
    rig = X.rig; p = lb(S, u, X.Tbase)
    d = p['hip'] - X.ref; d.z = 0; d = Matrix.Rotation(X.yaw, 3, 'Z') @ d
    B.set_pose(rig, p, p['hip'].z + X.dz + extra_z, (d.x, d.y), X.yaw)
    if X.pin:
        for s in 'LR': B.foot_ik(rig, s, X.pin[s], X.fyaw[s])


def setup_walk(W):
    rig = X.rig; ank = B.rig_data(rig)['rest']['foot.L'].translation.z
    TW = (len(W) - 1) / 30; dW = W[-1]['hip'] - W[0]['hip']; dW.z = 0
    X.TW, X.dW = TW, dW; X.yaw = -math.atan2(dW.y, dW.x) + math.atan2(0, 1)
    zs = []
    for p in W:
        B.set_pose(rig, p, p['hip'].z, (0, 0), 0); zs.append(min(B.wpos(rig, 'foot.L').z, B.wpos(rig, 'foot.R').z))
    X.dz = ank - min(zs); X.N = max(8, round(TW * FPS)); X.mps = dW.length / TW
    B.set_pose(rig, W[0], W[0]['hip'].z, (0, 0), X.yaw); X.yaw += X.want - facing_yaw_of(rig) if abs(X.want - facing_yaw_of(rig)) > 2.5 else 0.0
    X.ref = W[0]['hip'].copy()
    log(f'walk: {TW:.2f}s cycle -> {X.N} frames, {X.mps:.2f} m/s, floor fix {X.dz * 100:.1f} cm')


def pose_walk(W, t):
    rig = X.rig; tt = t * X.TW / (X.N / FPS); p = B.sample(W, tt)
    d = p['hip'] - X.ref; d.z = 0; d = Matrix.Rotation(X.yaw, 3, 'Z') @ d
    B.set_pose(rig, p, p['hip'].z + X.dz, (d.x, d.y), X.yaw)


# ------------------------------------------------------------------ lying / sitting up in bed (canonical frame: body along +y, head at +y, face up)
def lie_pose(inc, MZ):
    rig = X.rig; B.reset_pose(rig); PP.legs_stand(rig, 0.09); PP.arms_down(rig, out=0.02, fwd=-0.03)
    for sd in 'LR': PP.rot(rig, f'upperleg01.{sd}', (1, 0, 0), -inc)
    PP.rot(rig, 'neck01', (1, 0, 0), 6 if inc < 45 else 2)
    for sd in 'LR':   # arms up out of the way while the blanket is built
        PP.two_bone(rig, *PP.ARM[sd], PP.H(rig, f'upperarm01.{sd}') + V(((0.15 if sd == 'L' else -0.15), 0.1, 0.55)), PP.H(rig, f'upperarm01.{sd}') + V((0, 0.4, 0)))
    PP.place(rig, V((0, 0, 0)), rx=-90 + inc)
    B.meshes(True); UPD(); dg = bpy.context.evaluated_depsgraph_get(); bo = X.P['body']; me = bo.evaluated_get(dg).to_mesh()
    pts = [(bo.matrix_world @ v.co) for v in me.vertices]; bo.evaluated_get(dg).to_mesh_clear()
    hy = PP.head_center(rig).y; low = min(p.z for p in pts if p.y < hy - 0.45)
    PP.place(rig, V((0, 0, MZ - low)), rx=-90 + inc)
    log(f'lie pose: incline {inc}, mattress {MZ:.2f}')


def setup_lie(inc):
    rig = X.rig; MZ = 0.6; X.MZ = MZ
    B.ARGS['incline'] = str(inc)
    lie_pose(inc, MZ)
    neck_y = PP.world_bone(rig, 'neck01').y; hipc = (PP.world_bone(rig, 'upperleg01.L') + PP.world_bone(rig, 'upperleg01.R')) / 2
    top_y = (neck_y - 0.42) if inc < 45 else (hipc.y - 0.08)
    B.ARGS['blanket_neck'] = str(neck_y - top_y); B.ARGS['blanket_half'] = '0.5'
    floor = bool(X.c.get('floor'))
    hide = [] if floor else [o for o in B.objs_of(rig) if o.type == 'MESH' and ('shoe' in o.name.lower())]
    for o in hide: o.hide_render = True
    B.ARGS['blanket_drop'] = '0' if X.c.get('plate') else '1'
    X.props = [] if floor else B.blanket(X.P, X.c.get('blanket', '#DDE3EA')) + [B.pillow(X.P)]
    if inc >= 45 and not X.c.get('plate'):   # the turned-down fold would stick out past the hanging sides
        for o in [o for o in X.props if o.name.startswith('prop.fold')]: X.props.remove(o); bpy.data.objects.remove(o, do_unlink=True)
    for o in X.props: o.pass_index = 0
    # hands rest ON the blanket (bedsit: on the thighs) / on the chest above the blanket line (lying)
    dg = bpy.context.evaluated_depsgraph_get(); blk = X.props[0] if X.props else X.P['body']
    def top_at(x, y):
        best = None
        for o in [blk, X.P['body']] + [o for o in B.objs_of(rig) if o.type == 'MESH' and 'faceball' not in o.name and o != X.P['body'] and not o.hide_render]:
            mi = o.matrix_world.inverted(); hit, loc, n, i = o.ray_cast(mi @ V((x, y, 3.0)), (mi.to_3x3() @ V((0, 0, -1))).normalized(), depsgraph=dg)
            if hit:
                z = (o.matrix_world @ loc).z; best = z if best is None else max(best, z)
        return best if best is not None else MZ + 0.2
    X.lie_hand = {}; X.lie_fd = {}
    for s, sx in (('R', -1), ('L', 1)):
        if inc < 45: x, y = sx * 0.07, neck_y - 0.33 + (0.02 if s == 'R' else -0.04)
        else: x, y = sx * 0.13, hipc.y - 0.22
        X.lie_hand[s] = V((x, y, top_at(x, y) + 0.03)); X.lie_fd[s] = (V((-sx * 0.8, -0.5, 0))).normalized()
    if floor:   # sprawled: right arm out on the floor, left hand on the belly
        sh = PP.world_bone(rig, 'upperarm01.R'); X.lie_hand['R'] = V((sh.x - 0.42, sh.y - 0.16, MZ + 0.05)); X.lie_fd['R'] = V((-0.9, -0.35, 0)).normalized()
    X.base_lie = {pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones}; X.mw_lie = rig.matrix_world.copy()
    X.axis = V((0, 1, 0)); X.F = V((0, 0, 1)); X.Lf = V((1, 0, 0))
    X.origin_w = V((hipc.x, hipc.y, MZ)); X.root_w = X.origin_w.copy()
    X.head_c = PP.head_center(rig).copy(); X.hip_c = hipc.copy()
    B.meshes(False)


def pose_lie():
    rig = X.rig
    for n, mb in X.base_lie.items(): rig.pose.bones[n].matrix_basis = mb
    rig.matrix_world = X.mw_lie; UPD()


# ------------------------------------------------------------------ camera + projection
def make_cam():
    sc = bpy.context.scene
    if X.c.get('plate'):
        meta = json.load(open(os.path.join(HERE, 'plates', X.c['plate'] + '.json')))
        pc = K.plate_cam(meta); W, H = meta['w'], meta['h']
        UPD()
        if X.base in ('lie', 'bedsit'):
            phi_of = lambda a: math.atan2(-a.x, a.y)
            if X.base == 'lie':
                hd = K.plate_pt(meta, 'lieHead'); ch = K.plate_pt(meta, 'lieChest'); ax = hd - ch; ax.z = 0; ax.normalize()
                Mw = Matrix.Translation(hd) @ Matrix.Rotation(phi_of(ax), 4, 'Z') @ Matrix.Translation(-X.head_c)
            else:
                hd = K.plate_pt(meta, 'head'); ch = K.plate_pt(meta, 'chest'); ax = hd - ch; ax.z = 0; ax.normalize()
                # where a lying patient's hips would be: 0.62 m from the head along the bed axis, the mattress under the plate head point
                hipw = hd - ax * 0.62; hipw.z = hd.z - 0.16
                Mw = Matrix.Translation(hipw) @ Matrix.Rotation(phi_of(ax), 4, 'Z') @ Matrix.Translation(-V((X.hip_c.x, X.hip_c.y, X.MZ)))
            pc.matrix_world = Mw.inverted() @ pc.matrix_world
        X.cam = pc; X.W, X.H = W, H; X.camera = 'plate'
    else:
        D = 4.5; lh = {'stand': 0.95, 'seat': 0.72, 'walk': 0.95, 'once': 0.8, 'lie': 0.65, 'bedsit': 0.8}[X.base]
        CH = 1.25 if X.base != 'seat' else 1.1
        if X.base in ('lie', 'bedsit'):
            az = math.radians(55 if X.c['angle'] == '34' else 0); c0 = X.origin_w + V((0, 0.25, 0))
            loc = c0 + V((math.sin(az), -math.cos(az), 0)) * D; loc.z = CH; look = V((c0.x, c0.y, lh))
        else:
            loc = V((X.cam_x, -D, CH)); look = V((X.cam_x, 0, lh))
        X.cam = K.camera(loc, look, lens=50); UPD(); X.W, X.H = (4400 if X.c.get('wide') or X.base in ('lie', 'once') else 3000 if X.base == 'bedsit' or X.c.get('action') == 'drive' else 2400), 3600
        X.camera = 'inplace' if X.base == 'walk' else ('fixed' if X.base == 'once' else 'inplace')
        f = -(X.cam.matrix_world.to_3x3().col[2]); depth = (X.origin_w - loc).dot(f)
        tanh = (X.H / 2) / (X.c['ppm'] * depth); X.cam.data.lens = 18.0 / tanh
    sc.camera = X.cam; sc.render.resolution_x, sc.render.resolution_y = X.W, X.H
    K.sun_from_cam(X.cam)


def proj(P):
    q = w2c(bpy.context.scene, X.cam, P); return [q.x * X.W, (1 - q.y) * X.H]


def cam_axes():
    R = X.cam.matrix_world.to_3x3(); r = R.col[0].copy(); r.z = 0; r.normalize(); f = -R.col[2]; f.z = 0; f.normalize(); return r, f


def ppm_at(P):
    f = -(X.cam.matrix_world.to_3x3().col[2]); d = (P - X.cam.matrix_world.translation).dot(f)
    return (X.H / 2) / math.tan(X.cam.data.angle_y / 2) / d


# ------------------------------------------------------------------ one frame
POSES = {}


def frame(t):
    """Pose frame t; the solved pose (bones, rig, brows, camera) is kept, so each frame is solved only once."""
    k = round(t * FPS); rig = X.rig
    keys = [kb for o in bpy.data.objects if o.type == 'MESH' and o.data.shape_keys for kb in o.data.shape_keys.key_blocks]
    if k in POSES:
        X.t = t; X.u = (t - X.lf) % X.Tp; mw, bones, kv, cl = POSES[k]
        rig.matrix_world = mw
        for pb in rig.pose.bones: pb.matrix_basis = bones[pb.name]
        for kb, v in zip(keys, kv): kb.value = v
        X.cam.location = cl; UPD()
        if X.props and X.c['act'] in PLACE: PLACE[X.c['act']](k); UPD()
        return
    solve_frame(t); UPD()
    POSES[k] = (rig.matrix_world.copy(), {pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones}, [kb.value for kb in keys], X.cam.location.copy())


def solve_frame(t):
    X.t = t; X.u = (t - X.lf) % X.Tp
    rig = X.rig
    if X.base == 'walk':
        pose_walk(X.S, t)
        if X.c['base'] == 'walk' and X.cam_follow: X.cam.location.x = X.cam_x0 + X.v * t
    elif X.base in ('lie', 'bedsit'):
        pose_lie()
    elif X.base == 'once':
        if t < X.Tm:
            p = B.sample(X.S, t); d = p['hip'] - X.ref; d.z = 0; d = Matrix.Rotation(X.yaw, 3, 'Z') @ d
            B.set_pose(rig, p, p['hip'].z + X.dz, (d.x, d.y), X.yaw)
            if X.pin_once:
                for s in 'LR': B.foot_ik(rig, s, X.pin[s], X.fyaw[s])
        else:
            pe = B.sample(X.S, X.Tm); de = pe['hip'] - X.ref; de.z = 0; de = Matrix.Rotation(X.yaw, 3, 'Z') @ de
            if X.Stail is not None:
                v = t - X.Tm; pt = lb(X.Stail, max(0.0, v - X.Tbl) % X.Tp, X.Tp) if v >= X.Tbl else lb(X.Stail, 0.0, X.Tp)
                p = B.blend(pe, pt, ss(v / X.Tbl)) if v < X.Tbl else pt
                dd = p['hip'] - pt['hip']; dd.z = 0
                B.set_pose(rig, p, lerp(pe['hip'].z + X.dz, pt['hip'].z + X.dz_tail, ss(v / X.Tbl)), (de.x, de.y), X.yaw)
                for s in 'LR': B.foot_ik(rig, s, X.pin[s], X.fyaw[s])
            else:
                B.set_pose(rig, pe, pe['hip'].z + X.dz, (de.x, de.y), X.yaw)
    else:
        ez = 0.0
        if X.c['act'] == 'clutch_stomach': ez = -0.025
        if X.c['act'] == 'vr': ez = -0.012 * (1 + per(X.u, 0.85))
        if X.c['act'] == 'shocked':
            hop = ss((t - 0.12) / 0.3); lift = 0.035 * pulse(t, 0.12, 0.42)
            for s in 'LR':
                X.pin[s] = X.pin0[s] - X.F * 0.07 * hop + UP * lift
            X.ref_shift = -X.F * 0.08 * hop
            ez += lift - 0.02 * pulse(t, 0.4, 0.7)
        pose_stand(X.S, 0.0 if X.c['act'] in STILLBASE else X.u if t >= X.lf else (t - X.lf) % X.Tp, ez)
        if getattr(X, 'ref_shift', None) is not None:
            rig.matrix_world = Matrix.Translation(X.ref_shift) @ rig.matrix_world
            for s in 'LR': B.foot_ik(rig, s, X.pin[s], X.fyaw[s])
        if X.c['act'] in PRE: UPD(); PRE[X.c['act']](t, X.u)
    UPD()
    if X.base in ('lie', 'bedsit'): pass
    else: X.F = V((math.sin(X.want), -math.cos(X.want), 0)); X.Lf = V((math.cos(X.want), math.sin(X.want), 0))
    if K13.ON: K13.pre(X, rotw)
    if K13.ON and K13.F('hang', 1) and X.c.get('base') == 'stand' and X.c['act'] not in NOHANG: hang_arms()
    if K13.ON and K13.F('hang', 1) and X.c.get('action') == 'stand_up' and t > X.Tm - 0.9: hang_arms(ss((t - X.Tm + 0.9) / 0.9))   # the arms sink to the sides while he straightens up
    ACTS[X.c['act']]()
    if X.c.get('wear') in WPOSE: WPOSE[X.c['wear']]()


def anchors_of(i, prev_toe):
    rig = X.rig; r_ax, f_ax = cam_axes()
    root = wb('root'); rf = V((root.x, root.y, X.origin_w.z if X.kind == 'seat' else 0.0))
    hc = hcw(); hp = proj(hc); rr = abs(proj(hc + X.cam.matrix_world.to_3x3().col[0] * 0.12)[0] - hp[0])
    tr = rf - X.rf0; tr.z = 0
    a = {'org': [round(v, 1) for v in proj(rf)], 'root': [round(tr.dot(r_ax), 4), round(-tr.dot(f_ax), 4)], 'head': [round(hp[0], 1), round(hp[1], 1), round(rr, 1)],
         'hands': {s: [round(v, 1) for v in proj(wb(f'finger3-1.{s}'))] for s in 'LR'}}
    toes = {s: wt(f'foot.{s}') for s in 'LR'}
    feet = {}
    for s in 'LR':
        pt = toes[s]; pv = prev_toe.get(s, pt); mv = (pt - pv); mv.z = 0
        pl = 1 if (pt.z - X.toe_floor < 0.02 and mv.length < 0.01 and X.c.get('act') not in NOPLANT) else 0
        feet[s] = [round(v, 1) for v in proj(V((pt.x, pt.y, pt.z)))] + [pl]
    a['feet'] = feet
    pls = [toes[s] for s in 'LR' if feet[s][2]]
    if X.kind == 'seat': a['base'] = a['org']
    else:
        m = (sum(pls, V()) / len(pls)) if pls else (toes['L'] + toes['R']) / 2; m.z = 0; a['base'] = [round(v, 1) for v in proj(m)]
    return a, toes


def bone_pts(named=False):
    rig = X.rig; pts = []
    for pb in rig.pose.bones:
        if pb.name.startswith(('orbicularis', 'levator', 'oris', 'risorius', 'temporalis', 'jaw', 'tongue', 'special', 'eye')): continue
        for q in (rig.matrix_world @ pb.head, rig.matrix_world @ pb.tail): pts.append((pb.name, q) if named else q)
    return pts


# ------------------------------------------------------------------ main
K.mpfb(); K.clear_scene()
if PART.startswith('still:'):
    code = PART.split(':', 1)[1]; c = {'id': f'still_{code}', 'char': code, 'ppm': 1100, 'base': 'stand', 'angle': 'front'}
else:
    c = SP.clip(PART)
X.c = c
inkres = c['ppm'] / 650.0
sc = K.scene_setup(res=inkres, samples=int(ARGS.get('samples', '12'))); sc.render.use_persistent_data = True
B.RES = inkres; fo = B.comp_extras(sc); fo.mute = True
t0 = time.time()
P = build_char(c['char']); X.P = P; X.rig = rig = P['rig']
for o in B.objs_of(rig):
    if o.type == 'MESH' and o.name.endswith('.faceball'): o.hide_render = True
log(f'BUILD {time.time() - t0:.1f}s')
X.props = []; X.wprops = []
if c.get('wear') in WEAR: _b4 = set(bpy.data.objects); B.reset_pose(rig); B.meshes(True); WEAR[c['wear']](); X.props += X.wprops; K13.keep([o for o in bpy.data.objects if o not in _b4])

if PART.startswith('still:'):
    B.reset_pose(rig); PP.neutral(P); UPD()
    X.base = 'stand'; X.origin_w = V((0, 0, 0)); X.cam_x = 0.0; X.c['act'] = 'plain'
    make_cam(); hc = PP.head_center(rig)
    for a in (0, 45, 90, 135, 180):
        PP.place(rig, V((0, 0, 0)), rz=a)
        TIMES[f'turn_{a}'] = round(K.render(os.path.join(K.OUT, f'{c["id"]}_{a:03d}.png')), 2)
    PP.place(rig, V((0, 0, 0)), rz=20); c2 = K.camera(hc + V((0, -1.3, -0.04)), hc + V((0, 0, -0.06)), lens=85); K.sun_from_cam(c2)
    sc.render.resolution_x, sc.render.resolution_y = 1080, 1350
    TIMES['face'] = round(K.render(os.path.join(K.OUT, f'{c["id"]}_face.png')), 2)
else:
    X.base = c['base']; X.kind = c.get('kind', 'seat' if c['base'] in ('seat', 'lie', 'bedsit') else 'feet'); X.seat_h = c.get('seat_h', 0.41 if c.get('char') in ('s', 'sister') else 0.46)
    X.want = math.radians(SP.ANG[c['angle']]) - K13.turn(c); X.F = V((math.sin(X.want), -math.cos(X.want), 0)); X.Lf = V((math.cos(X.want), math.sin(X.want), 0))
    X.lf = 0.0; X.loopblend = c['loop']; X.cam_x = c.get('cam_x', 0.0); X.cam_follow = False; X.mps = None; X.pin_once = False; X.Stail = None
    names = [n for n in (c.get('mx'), c.get('tail')) if n]
    clips = {}
    if names:
        assert MX and os.path.isdir(MX), 'motion pack missing'
        t1 = time.time(); B.meshes(False); B.hand_rest(rig)
        for nm in names:
            src = B.load_fbx(nm); O = B.offsets(rig, src); clips[nm] = B.bake(rig, src, O); bpy.data.objects.remove(src['arm'], do_unlink=True)
        for a in list(bpy.data.actions): bpy.data.actions.remove(a)
        log(f'RETARGET {time.time() - t1:.1f}s')
    B.meshes(False)
    if X.base in ('stand', 'seat'):
        X.S = clips[c['mx']]; L = (len(X.S) - 1) / 30
        X.Tp = X.Tbase = min(c['T'] if c['act'] != 'shocked' else 2.0, L - 0.7)
        if c['act'] == 'shocked': X.lf = 1.2; X.loopblend = True
        setup_stand(X.S, seat=(X.base == 'seat'))
        if c['act'] == 'shocked': X.pin0 = {s: X.pin[s].copy() for s in 'LR'}
        X.T = c['T'] if c['act'] != 'shocked' else X.lf + X.Tp
        if c['act'] in ONEOFF: X.lf = ONEOFF[c['act']]; X.Tp = c['T'] - X.lf
        if c['act'] in NOPIN: X.pin = None
    elif X.base == 'walk':
        X.S = clips[c['mx']]; setup_walk(X.S); X.Tp = X.N / FPS; X.T = X.Tp; X.cam_follow = True
        X.v = X.mps; X.cam_x0 = 0.0; X.root_w = V((0, 0, 0)); X.origin_w = V((0, 0, 0))
    elif X.base == 'once':
        X.S = clips[c['mx']]; X.Tm = (len(X.S) - 1) / 30; X.loopblend = True
        rig_ank = B.rig_data(rig)['rest']['foot.L'].translation.z
        p0 = B.sample(X.S, 0.0); B.set_pose(rig, p0, p0['hip'].z, (0, 0), 0)
        pe = B.sample(X.S, X.Tm); tv = pe['hip'] - p0['hip']; tv.z = 0
        if c['action'] == 'fall' and tv.length > 0.3: X.yaw = X.want - math.atan2(tv.x, -tv.y)
        else: X.yaw = X.want - facing_yaw_of(rig)
        X.ref = p0['hip'].copy()
        zs = []
        for k in range(0, 7):
            p = B.sample(X.S, k / 30); B.set_pose(rig, p, p['hip'].z, (0, 0), X.yaw); zs.append(min(B.wpos(rig, 'foot.L').z, B.wpos(rig, 'foot.R').z))
        X.dz = rig_ank - min(zs) if c['action'] != 'stand_up' else 0.0
        if c['action'] == 'stand_up':
            zs = []
            for k in range(0, int(X.Tm * 30) + 1, 3):
                p = B.sample(X.S, k / 30); B.set_pose(rig, p, p['hip'].z, (0, 0), X.yaw); zs.append(min(B.wpos(rig, 'foot.L').z, B.wpos(rig, 'foot.R').z))
            X.dz = rig_ank - min(zs)
        B.set_pose(rig, p0, p0['hip'].z + X.dz, (0, 0), X.yaw)
        X.pin = {s: B.wpos(rig, f'foot.{s}') for s in 'LR'}
        for s in 'LR': X.pin[s].z = rig_ank
        X.fyaw = {}
        for s in 'LR':
            d = WS(PP.T(rig, f'foot.{s}')) - B.wpos(rig, f'foot.{s}'); d.z = 0; X.fyaw[s] = math.atan2(d.x, -d.y)
        hcp = (B.wpos(rig, 'upperleg01.L') + B.wpos(rig, 'upperleg01.R')) / 2
        if X.kind == 'seat':
            X.seat_h = min(B.wpos(rig, 'upperleg01.L').z, B.wpos(rig, 'upperleg01.R').z) - 0.09
            X.origin_w = V((hcp.x, hcp.y, X.seat_h))
        else:
            X.origin_w = V((hcp.x, hcp.y, 0.0))
        X.root_w = V((hcp.x, hcp.y, 0.0))
        if c.get('tail'):
            X.Stail = clips[c['tail']]; X.Tbl = 0.4; X.Tp = 1.6; X.pin_once = True
            pt = B.sample(X.Stail, X.Tp); B.set_pose(rig, pt, pt['hip'].z, (0, 0), X.yaw); zt = min(B.wpos(rig, 'foot.L').z, B.wpos(rig, 'foot.R').z)
            X.dz_tail = rig_ank - zt; X.lf = X.Tm + X.Tbl
        else:
            X.Tp = 1.2; X.lf = X.Tm
        X.T = X.lf + X.Tp
        # the fixed camera centres on the travel
        pe = B.sample(X.S, X.Tm); de = pe['hip'] - X.ref; de.z = 0; de = Matrix.Rotation(X.yaw, 3, 'Z') @ de
        X.cam_x = de.x / 2
        log(f'once: main {X.Tm:.2f}s, tail {X.Tp:.2f}s from {X.lf:.2f}s, travel {de.length:.2f} m, floor fix {X.dz * 100:.1f} cm')
    elif X.base in ('lie', 'bedsit'):
        X.Tp = X.T = c['T']; B.meshes(True); setup_lie(c.get('incline', 24) if X.base == 'lie' else 62); B.meshes(False)
    # per-character measurements in the frame-0 pose (meshes visible for the ray casts)
    X.u = 0.0; X.t = 0.0
    B.meshes(True); UPD()
    hc = PP.head_center(rig); body = P['body']
    side = (X.rig.matrix_world.to_3x3() @ V((1, 0, 0))).normalized(); fw = (X.rig.matrix_world.to_3x3() @ V((0, -1, 0))).normalized()
    s1 = PP.surf(body, hc - side * 0.2, side); X.face_half = (hc - s1).length if s1 else 0.075
    s2 = PP.surf(body, hc + fw * 0.25 - V((0, 0, 0.05)), -fw); X.mouth_fwd = (s2 - hc).dot(fw) if s2 else 0.09
    bl = PP.world_bone(rig, 'spine04'); s3 = PP.surf(body, bl + fw * 0.4, -fw); X.belly_fwd = (s3 - bl).dot(fw) if s3 else 0.14
    log(f'measures: face half {X.face_half:.3f}, mouth fwd {X.mouth_fwd:.3f}, belly fwd {X.belly_fwd:.3f}')
    if c['act'] == 'laugh':   # a dark mouth + upper teeth just inside the lips (hidden while the mouth is shut)
        gi = body.vertex_groups['lips'].index; ev = body.evaluated_get(bpy.context.evaluated_depsgraph_get()); em = ev.to_mesh()
        lp = [body.matrix_world @ v.co for v in em.vertices if any(g.group == gi and g.weight > 0.5 for g in v.groups)]; ev.to_mesh_clear()
        lc = sum(lp, V()) / len(lp); lf = max(p.dot(fw) for p in lp); lc += fw * (lf - lc.dot(fw)); yw = math.atan2(fw.x, -fw.y)
        mc = PP.blob('prop.mouth', lc - fw * 0.032 - UP * 0.008, (0.026, 0.014, 0.022), '#3A1512', rig=rig, bone='jaw', rot=(0, 0, yw))
        th = PP.blob('prop.teeth', lc - fw * 0.022 + UP * 0.003, (0.021, 0.010, 0.006), '#F4F2EC', rig=rig, bone='head', rot=(0, 0, yw))
        for o in (mc, th):
            for col in list(o.users_collection):
                if 'ink' in col.name.lower(): col.objects.unlink(o)
            if not o.users_collection: bpy.context.scene.collection.objects.link(o)
        X.props += [mc, th]; log(f'mouth at {[round(x, 3) for x in lc]}')
    if c['act'] == 'vr':
        hb_ = PP.world_bone(rig, 'head'); ht = PP.world_bone(rig, 'head', True); hcc = (hb_ + ht) / 2
        eo = next(o for o in P['meshes'] if any(k in o.name.lower() for k in ('high-poly', 'low-poly', 'eyes')) and 'brow' not in o.name.lower())
        ev = eo.evaluated_get(bpy.context.evaluated_depsgraph_get()); em = ev.to_mesh(); ec = sum((eo.matrix_world @ v.co for v in em.vertices), V()) / len(em.vertices); ev.to_mesh_clear()
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
        for v in bm.verts: v.co = V((v.co.x * 0.175, v.co.y * 0.085, v.co.z * 0.095))
        vr = PP.mesh_from_bm(bm, 'prop.vr'); yw = math.atan2(fw.x, -fw.y)
        vr.matrix_world = Matrix.Translation(ec + fw * 0.05 + V((0, 0, 0.004))) @ Matrix.Rotation(yw, 4, 'Z')
        bv = vr.modifiers.new('bv', 'BEVEL'); bv.width = 0.026; bv.segments = 4
        PP.prim_mat(vr, '#3A3F48'); PP.bone_parent(vr, rig, 'head')
        strap = PP.torus('prop.vrstrap', V((hcc.x, hcc.y, ec.z + 0.012)) - fw * 0.005, 0.098, 0.012, '#1E2024', scale=(0.95, 1.12, 1.0), rot=(math.radians(6), 0, yw), rig=rig, bone='head')
        log(f'vr: eyes at {[round(x, 3) for x in ec]}, head centre {[round(x, 3) for x in hcc]}')
        X.props += [vr, strap]
    if c['act'] == 'reach':
        ch = PP.world_bone(rig, 'spine01'); X.reach_pt = ch + X.F * 0.62 - X.Lf * 0.12 - UP * 0.02
    B.meshes(False)
    X.N = round(X.T * FPS) if X.base != 'walk' else X.N
    make_cam()
    if X.base == 'seat' and c['act'] != 'ride_bike': solve_frame(0.0); B.meshes(True); measure_thighs(); B.meshes(False)   # on the final leg pose
    if c['act'] in MAKE:
        solve_frame(0.0); UPD(); X.props += MAKE[c['act']](); log('props', [o.name for o in X.props])
    if c.get('wear') in WLATE: _b4 = set(bpy.data.objects); solve_frame(0.0); B.meshes(True); UPD(); WLATE[c['wear']](); K13.keep([o for o in bpy.data.objects if o not in _b4]); B.meshes(False)
    # pre-pass: framing (render border), anchors, foot slide
    frames = list(range(X.N)); ext = [1e9, 1e9, -1e9, -1e9]; A = []; prev = {}
    X.rf0 = None; toes_all = []
    for i in frames:
        frame(i / FPS)
        if X.rf0 is None:
            r0 = wb('root'); X.rf0 = V((r0.x, r0.y, 0))
        toes_all.append({s: wt(f'foot.{s}') for s in 'LR'})
        if i % 10 == 0 or i == X.N - 1:
            bad = [(pb.name, round((pb.tail - pb.head).length / max(1e-6, rig.data.bones[pb.name].length), 2)) for pb in rig.pose.bones
                   if (pb.tail - pb.head).length > 1.25 * rig.data.bones[pb.name].length + 1e-4]
            if bad: log(f'::error:: STRETCH frame {i}: {bad[:8]}'); sys.exit(4)
    X.toe_floor = min(min(d['L'].z, d['R'].z) for d in toes_all)
    log(f'posed {len(POSES)} frames')
    if X.base == 'walk': X.cam.location.x = X.cam_x0
    pp0 = ppm_at(X.origin_w)
    mg = 0.2 * pp0; far = set()
    for i in frames:
        frame(i / FPS)
        for nm_, q in bone_pts(named=True):
            x, y = proj(q)
            if i == 0 and not (-0.1 * X.W < x < 1.1 * X.W and -0.1 * X.H < y < 1.1 * X.H): far.add(nm_)
            ext = [min(ext[0], x), min(ext[1], y), max(ext[2], x), max(ext[3], y)]
        a, prev = anchors_of(i, prev if i else toes_all[1 % len(toes_all)]); A.append(a)
        if K13.REG: a['arms'] = K13.arms(X, proj)
        if i == 0: org = a['org'] if X.kind == 'feet' else [round(v, 1) for v in proj(X.origin_w)]
    for o in X.props:
        for cc in o.bound_box:
            x, y = proj(o.matrix_world @ V(cc)); ext = [min(ext[0], x), min(ext[1], y), max(ext[2], x), max(ext[3], y)]
    x0 = max(0, int(ext[0] - mg)); y0 = max(0, int(ext[1] - mg)); x1 = min(X.W, int(ext[2] + mg)); y1 = min(X.H, int(ext[3] + mg * 0.6))
    if X.camera != 'plate' and (x0 == 0 or y0 == 0 or x1 == X.W or y1 == X.H):
        log('::error:: border hits the full frame edge', x0, y0, x1, y1, 'far bones at frame 0:', sorted(far)[:12],
            'props:', [(o.name, [round(v, 2) for v in o.matrix_world.translation]) for o in X.props], 'cam', [round(v, 2) for v in X.cam.location], 'ppm', round(pp0))
        sys.exit(3)   # fail fast: a full-frame clip means something is off-camera (never spend hours rendering it)
    sc.render.use_border = True; sc.render.use_crop_to_border = True
    sc.render.border_min_x = x0 / X.W + 1e-6; sc.render.border_max_x = x1 / X.W - 1e-6
    sc.render.border_min_y = (X.H - y1) / X.H + 1e-6; sc.render.border_max_y = (X.H - y0) / X.H - 1e-6
    meta = {'id': c['id'], 'char': SP.CHARS[c['char']], 'action': c['action'], 'angle': c['angle'], 'fps': FPS, 'camera': X.camera, 'plate': c.get('plate'),
            'pxPerM': round(pp0, 1), 'mps': round(X.mps, 4) if X.mps else None, 'facing': 'front' if c['angle'] == 'front' else 'right', 'loop': bool(c['loop']),
            'loopFrom': (int(round(X.lf * FPS)) if X.lf > 0 else None), 'kind': X.kind, 'seatH': 0.0 if c.get('floor') else round(X.origin_w.z, 3) if X.kind == 'seat' else None,
            'gaze': c['gaze'], 'note': c.get('note', ''), 'origin': [round(v, 1) for v in org], 'full': [X.W, X.H], 'offset': [x0, y0], 'frames': A}
    json.dump(meta, open(os.path.join(K.OUT, f'anchors_{c["id"]}.json'), 'w'), indent=0)
    sl = 0.0
    for i in range(1, len(A)):
        for s in 'LR':
            if A[i]['feet'][s][2] and A[i - 1]['feet'][s][2]:
                d = math.hypot(A[i]['feet'][s][0] - A[i - 1]['feet'][s][0], A[i]['feet'][s][1] - A[i - 1]['feet'][s][1]) / pp0; sl = max(sl, d)
    log(f'CLIP {c["id"]}: {X.N} frames, T {X.T:.2f}s, ppm {pp0:.0f}, border {x1 - x0}x{y1 - y0} at {x0},{y0} of {X.W}x{X.H}, loopFrom {meta["loopFrom"]}, max planted slide {sl * 100:.1f} cm')
    B.meshes(True)
    if ARGS.get('only'): frames = [int(v) for v in ARGS['only'].split('_')]
    for i in frames[::int(ARGS.get('step', '1'))]:
        B.meshes(False); frame(i / FPS); B.meshes(True)
        for o in B.objs_of(rig):
            if o.type == 'MESH' and o.name.endswith('.faceball'): o.hide_render = True
        sc.frame_current = i
        TIMES[f'{i:04d}'] = round(K.render(os.path.join(K.OUT, f'{c["id"]}_{i:04d}.png')), 2)
        if K13.REG: K13.regions(os.path.join(K.OUT, f'r_{c["id"]}_{i:04d}.png'))
        if K13.REG and i % 12 == 0 or ARGS.get('only'): K13.thick(X, proj, f'{c["id"]} {i}')
json.dump(TIMES, open(os.path.join(K.OUT, f'times_{c["id"]}.json'), 'w'), indent=0)
v = list(TIMES.values()); log('TIMES n=%d mean=%.1fs' % (len(v), sum(v) / max(1, len(v))))
K.done()
