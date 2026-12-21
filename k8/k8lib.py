# K8 shared helpers: MPFB2 (MakeHuman) people + cel look (Cycles CPU passes -> 2-tone cel with real cast shadows + Freestyle ink).
import bpy, bmesh, os, sys, math, time, zipfile, glob, json, importlib
import numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ARGS = dict(a.split('=', 1) for a in argv if '=' in a)
OUT = os.path.abspath('out'); os.makedirs(OUT, exist_ok=True)
MOD = 'bl_ext.user_default.mpfb'
LOG = []
INK = '#1d1622'


def log(*a):
    s = ' '.join(str(x) for x in a); print(s, flush=True); LOG.append(s)


def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


# ------------------------------------------------------------------ MPFB
M = {}


def mpfb():
    if M: return M
    if MOD not in bpy.context.preferences.addons:
        bpy.ops.preferences.addon_enable(module=MOD)
    for k, mod, cls in (('HS', 'humanservice', 'HumanService'), ('AS', 'assetservice', 'AssetService'), ('LS', 'locationservice', 'LocationService'),
                        ('OS', 'objectservice', 'ObjectService'), ('TS', 'targetservice', 'TargetService')):
        M[k] = getattr(importlib.import_module(f'{MOD}.services.{mod}'), cls)
    ud = M['LS'].get_user_data()
    mark = os.path.join(ud, '.k8_packs')
    if not os.path.exists(mark):
        t0 = time.time()
        for z in sorted(glob.glob(os.path.expanduser('~/mh/packs/*.zip'))):
            with zipfile.ZipFile(z) as zf:
                zf.extractall(ud, [n for n in zf.namelist() if not n.startswith('__MACOSX')])
        open(mark, 'w').write('ok')
        log(f'packs extracted to {ud} in {time.time() - t0:.1f}s')
    M['AS'].update_all_asset_lists()
    try: M['AS'].rescan_pack_metadata()
    except Exception as e: log('rescan_pack_metadata', e)
    return M


def clear_scene():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for c in list(bpy.data.collections): bpy.data.collections.remove(c)
    for blk in (bpy.data.meshes, bpy.data.materials, bpy.data.armatures, bpy.data.images, bpy.data.cameras, bpy.data.lights):
        for b in list(blk):
            if b.users == 0: blk.remove(b)


def human(info):
    """info: human_info overrides (phenotype, targets, clothes, eyes, eyebrows, ...). Returns (rig, body, meshes)."""
    m = mpfb(); HS = m['HS']
    base = {"phenotype": m['TS'].get_default_macro_info_dict(), "rig": "default", "eyes": "", "eyebrows": "", "eyelashes": "",
            "tongue": "", "teeth": "", "hair": "", "proxy": "", "targets": [], "clothes": [], "skin_mhmat": "",
            "skin_material_type": "NONE", "eyes_material_type": "MAKESKIN", "skin_material_settings": {}, "eyes_material_settings": {},
            "expressions": [], "name": "human"}
    base.update(info)
    st = HS.get_default_deserialization_settings(); st['subdiv_levels'] = int(ARGS.get('subdiv', '1'))
    t0 = time.time()
    body = HS.deserialize_from_dict(base, st)
    rig = body.parent
    meshes = [o for o in bpy.data.objects if o.type == 'MESH' and (o == body or o.parent in (rig, body))]
    log(f'human {base["name"]}: {time.time() - t0:.1f}s, rig={rig.name if rig else None}, meshes=' +
        ', '.join(f'{o.name}[{m["OS"].get_object_type(o)}]' for o in meshes))
    return rig, body, meshes


def asset_path(frag, sub):
    return mpfb()['AS'].find_asset_absolute_path(frag, asset_subdir=sub)


# ------------------------------------------------------------------ look
def toon_mat(name, hexcol, alpha_img=None, emit=False, cutoff=0.35):
    """Diffuse (its colour lands in the DiffCol pass; the compositor turns DiffDir into 2 tones) or pure emission."""
    mt = bpy.data.materials.new(name); mt.use_nodes = True
    nt = mt.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    if emit:
        sh = nt.nodes.new('ShaderNodeEmission'); sh.inputs[0].default_value = lin(hexcol) if isinstance(hexcol, str) else hexcol
    else:
        sh = nt.nodes.new('ShaderNodeBsdfDiffuse'); sh.inputs[0].default_value = lin(hexcol) if isinstance(hexcol, str) else hexcol
    last = sh
    if alpha_img is not None:
        tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = alpha_img
        tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader')
        gt = nt.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = cutoff
        nt.links.new(tx.outputs['Alpha'], gt.inputs[0]); nt.links.new(gt.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(sh.outputs[0], mx.inputs[2])
        last = mx
    nt.links.new(last.outputs[0], out.inputs[0])
    return mt


def set_mat(o, mt):
    o.data.materials.clear(); o.data.materials.append(mt)


def first_image(o):
    for s in o.material_slots:
        if s.material and s.material.use_nodes:
            for n in s.material.node_tree.nodes:
                if n.type == 'TEX_IMAGE' and n.image: return n.image
    return None


def mean_color(img):
    if img is None: return None
    a = np.array(img.pixels[:], dtype=np.float32).reshape(-1, 4)
    a = a[a[:, 3] > 0.5] if (a[:, 3] > 0.5).any() else a
    return a[:, :3].mean(0)


def scene_setup(res=1.0, samples=None):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
    sc.cycles.samples = int(samples or ARGS.get('samples', '24')); sc.cycles.use_adaptive_sampling = False; sc.cycles.use_denoising = False
    sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 0; sc.cycles.glossy_bounces = 0; sc.cycles.transmission_bounces = 0
    sc.cycles.volume_bounces = 0; sc.cycles.transparent_max_bounces = 12; sc.cycles.pixel_filter_width = 1.0
    sc.render.resolution_x, sc.render.resolution_y = int(1080 * res), int(1920 * res); sc.render.resolution_percentage = 100
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    if sc.world is None: sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.0
    vl = sc.view_layers[0]
    vl.use_pass_diffuse_direct = True; vl.use_pass_diffuse_color = True; vl.use_pass_emit = True
    # sun: key light from camera-left, above
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    ld = bpy.data.lights.new('sun', 'SUN'); ld.energy = math.pi; ld.angle = 0.0
    sun = bpy.data.objects.new('sun', ld); sc.collection.objects.link(sun)
    sun.rotation_euler = Euler((math.radians(52), 0, math.radians(-32)))
    sc['sun'] = sun.name
    ink_setup(sc, res)
    comp_setup(sc)
    return sc


def ink_setup(sc, res):
    sc.render.use_freestyle = True; sc.render.line_thickness_mode = 'ABSOLUTE'
    vl = sc.view_layers[0]; vl.use_freestyle = True
    fs = vl.freestyle_settings; fs.as_render_pass = True; fs.crease_angle = math.radians(float(ARGS.get('crease', '128')))
    fs.use_smoothness = True
    for ls in list(fs.linesets): fs.linesets.remove(ls)
    inkc = bpy.data.collections.get('INK') or bpy.data.collections.new('INK')
    if inkc.name not in sc.collection.children: sc.collection.children.link(inkc)
    for name, types, th in (('outer', ('external_contour',), 3.6), ('inner', ('silhouette', 'border', 'crease', 'contour'), 2.3)):
        ls = fs.linesets.new(name)
        ls.select_by_visibility = True; ls.visibility = 'VISIBLE'; ls.select_by_edge_types = True
        ls.select_by_collection = True; ls.collection = inkc
        for t in ('silhouette', 'border', 'crease', 'contour', 'external_contour', 'material_boundary', 'suggestive_contour', 'ridge_valley', 'edge_mark'):
            setattr(ls, 'select_' + t, t in types)
        st = ls.linestyle; st.color = lin(INK)[:3]; st.thickness = th * res; st.thickness_position = 'CENTER'
        st.caps = 'ROUND'; st.chaining = 'PLAIN'
        if name == 'inner':
            tm = st.thickness_modifiers.new('taper', 'ALONG_STROKE'); tm.mapping = 'CURVE'; tm.blend = 'MULTIPLY'
    return inkc


def comp_setup(sc):
    sc.use_nodes = True; nt = sc.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    rl = N('CompositorNodeRLayers')
    bw = N('CompositorNodeRGBToBW'); L(rl.outputs['DiffDir'], bw.inputs[0])
    ramp = N('CompositorNodeValToRGB'); L(bw.outputs[0], ramp.inputs[0])
    cr = ramp.color_ramp; cr.interpolation = 'CONSTANT'
    shade = [float(x) for x in ARGS.get('shade', '0.64,0.6,0.78').split(',')]
    cr.elements[0].position = 0.0; cr.elements[0].color = (*shade, 1)
    cr.elements[1].position = float(ARGS.get('term', '0.26')); cr.elements[1].color = (1, 1, 1, 1)
    mul = N('CompositorNodeMixRGB'); mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
    L(rl.outputs['DiffCol'], mul.inputs[1]); L(ramp.outputs[0], mul.inputs[2])
    add = N('CompositorNodeMixRGB'); add.blend_type = 'ADD'; add.inputs[0].default_value = 1
    L(mul.outputs[0], add.inputs[1]); L(rl.outputs['Emit'], add.inputs[2])
    sa = N('CompositorNodeSetAlpha'); sa.mode = 'APPLY'; L(add.outputs[0], sa.inputs[0]); L(rl.outputs['Alpha'], sa.inputs[1])
    ao = N('CompositorNodeAlphaOver'); L(sa.outputs[0], ao.inputs[1]); L(rl.outputs['Freestyle'], ao.inputs[2])
    co = N('CompositorNodeComposite'); L(ao.outputs[0], co.inputs[0])


def to_ink(objs):
    inkc = bpy.data.collections['INK']
    for o in objs:
        if inkc not in o.users_collection: inkc.objects.link(o)


def camera(loc, look, lens=None, fov_v=None):
    cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); bpy.context.scene.collection.objects.link(cam)
    cam.location = Vector(loc); d = Vector(look) - Vector(loc)
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 36.0
    if fov_v: cd.lens = 18.0 / math.tan(math.radians(fov_v) / 2)
    if lens: cd.lens = lens
    cd.clip_start = 0.05; cd.clip_end = 100
    bpy.context.scene.camera = cam
    return cam


def sun_from_cam(cam, right=0.55, up=0.75, fwd=0.45):
    bpy.context.view_layer.update()
    R = cam.matrix_world.to_3x3(); cr, cu, cf = R.col[0], R.col[1], -R.col[2]
    d = (cr * right - cu * up + cf * fwd).normalized()
    sun = bpy.data.objects[bpy.context.scene['sun']]
    sun.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()


def plate_cam(meta):
    c = meta['cam']; b = lambda p: (p[0], -p[2], p[1])
    return camera(b(c['pos']), b(c['look']), fov_v=c['fov'])


def plate_pt(meta, key):
    import numpy as np
    c = meta['cam']; W, H = meta['w'], meta['h']; x, y, _ = meta['points'][key]
    p = np.array(c['pos']); f = np.array(c['look']) - p; f /= np.linalg.norm(f)
    r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f)
    F = (H / 2) / math.tan(math.radians(c['fov'] / 2)); z = F / meta['ppm'][key]
    P = p + z * (f + (x - W / 2) / F * r - (y - H / 2) / F * u)
    return Vector((P[0], -P[2], P[1]))


def render(path):
    t0 = time.time(); bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    dt = time.time() - t0; log(f'RENDER {os.path.basename(path)} {dt:.1f}s'); return dt


def done():
    open(os.path.join(OUT, 'k8log.txt'), 'w').write('\n'.join(LOG))
    print('K8_DONE', flush=True)
