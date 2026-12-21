# K8 probe: MPFB API check, asset lists, bones/vertex groups, one cel test render + timing.
import os, sys, time, glob, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import k8lib as K
from k8lib import log, ARGS

m = K.mpfb()
ud = m['LS'].get_user_data(); log('USERDATA', ud, os.listdir(ud))
for sub in ('clothes', 'hair', 'eyes', 'eyebrows', 'eyelashes', 'proxymeshes'):
    lst = m['AS'].list_mhclo_assets(sub) if hasattr(m['AS'], 'list_mhclo_assets') else []
    log(f'ASSETS {sub}:', ' '.join(sorted(os.path.basename(str(p)) for p in lst)))
log('HEAD TARGETS', m['TS'].target_full_path('head-scale-vert-incr'), m['TS'].target_full_path('l-eye-scale-incr'))

K.clear_scene()
info = {"name": "hero",
        "phenotype": {"gender": 1.0, "age": 0.33, "muscle": 0.5, "weight": 0.45, "proportions": 0.5, "height": 0.45, "cupsize": 0.5, "firmness": 0.5,
                      "race": {"asian": 0.0, "caucasian": 0.0, "african": 1.0}},
        "eyes": "high-poly/high-poly.mhclo", "eyebrows": "eyebrow001/eyebrow001.mhclo",
        "targets": [{"target": "head-scale-vert-incr", "value": 0.3}, {"target": "l-eye-scale-incr", "value": 0.6}, {"target": "r-eye-scale-incr", "value": 0.6}],
        "clothes": [ARGS.get('top', 'male_casualsuit02/male_casualsuit02.mhclo'), "shoes01/shoes01.mhclo"]}
rig, body, meshes = K.human(info)
log('BONES', ' '.join(f'{b.name}' for b in rig.data.bones))
for b in rig.data.bones:
    if b.name in ('root', 'pelvis.L', 'spine05', 'neck01', 'head', 'upperarm01.L', 'lowerarm01.L', 'wrist.L', 'upperleg01.L', 'foot.L'):
        log('BONE', b.name, tuple(round(x, 3) for x in b.head_local), tuple(round(x, 3) for x in b.tail_local), 'parent', b.parent.name if b.parent else None)
log('VGROUPS body', ' '.join(g.name for g in body.vertex_groups if g.name.startswith(('helper', 'joint')) is False)[:3000])
log('HELPERS', ' '.join(g.name for g in body.vertex_groups if g.name.startswith('helper')))
for o in meshes:
    log('OBJ', o.name, m['OS'].get_object_type(o), 'verts', len(o.data.vertices), 'mods', [(md.type, md.name) for md in o.modifiers],
        'mats', [s.material.name if s.material else None for s in o.material_slots], 'img', getattr(K.first_image(o), 'name', None))
lo = min((body.matrix_world @ v.co).z for v in body.data.vertices); hi = max((body.matrix_world @ v.co).z for v in body.data.vertices)
log('BODY z range', round(lo, 3), round(hi, 3))

sc = K.scene_setup(res=float(ARGS.get('res', '0.5')))
skin = K.toon_mat('skin', '#6B4128')
for o in meshes:
    t = m['OS'].get_object_type(o)
    if o == body: K.set_mat(o, skin); K.to_ink([o])
    elif t == 'Eyes': pass
    elif t == 'Eyebrows': K.set_mat(o, K.toon_mat('brow', '#1a1210', alpha_img=K.first_image(o)))
    else:
        c = K.mean_color(K.first_image(o)); log('MEANCOL', o.name, c)
        col = tuple(float(x) for x in c) + (1.0,) if c is not None else K.lin('#888888')
        K.set_mat(o, K.toon_mat(o.name + '_m', col)); K.to_ink([o])
zc = hi * 0.55
cam = K.camera((0, -6.0, zc), (0, 0, zc), lens=float(ARGS.get('lens', '60')))
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 36
# frame whole body: fov from lens; ensure fits
times = []
for ang in (0, 40):
    rig.rotation_euler = (0, 0, math.radians(ang))
    times.append(K.render(os.path.join(K.OUT, f'probe_{ang}.png')))
log('TIMES', times)
K.done()
