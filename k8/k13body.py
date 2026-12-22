# K13 (2026-12-22): the SLIM-ARM body, opt-in (k10.py -- body=k13 part=<clip id>; without body= nothing here runs and every clip renders as before).
# What it changes, all as parameters (key=value after --):
#   arm=0.74      sleeve / upper-arm radius (forearm eases back to 1 at the wrist, so cuff and hand still join)
#   shdist=0.6    MakeHuman target measure-shoulder-dist-decr (narrower shoulder joints; rig and clothes refit)
#   level=1       both shoulder joints at the same height under the neck, `drop` metres lower than the rest pose
#   twist=14      degrees the chest turns from the 3/4 view toward the camera (hips and legs keep the clip's angle)
#   polein=1      elbows close to the ribs (the IK pole's outward part is cut)
# body=probe = the OLD body, but with the same region pass + arm measurements (for before / after numbers).
# Region pass: r_<id>_####.png, 8 bit raw: R = region id * 20, G = depth ((z - ZN) / ZR). ids: 1 torso cloth, 2 right sleeve/arm, 3 left, 4 right hand, 5 left hand, 6 head/neck, 7 legs, 8 shoes, 9 props.
import bpy, math, os
from mathutils import Vector as V
import people as PP
import k8lib as K
from k8lib import log, ARGS

MODE = ARGS.get('body', ''); ON = MODE == 'k13'; REG = MODE in ('k13', 'probe')
ZN, ZR = 3.95, 1.02
F = lambda k, d: float(ARGS.get(k, d))
ss = lambda x: (lambda u: u * u * (3 - 2 * u))(max(0.0, min(1.0, x)))
# per act (3/4 view only): chest twist (deg toward the camera), degrees of forward lean taken away, degrees the whole body turns toward the camera.
# Why: at 40 deg the neck sits in front of the shoulder line, so on screen the near half of the body is 3-4 times as wide as the far half.
CAP = 0.12   # K14: where the slimming starts on the shoulder (cap=0.3: the round shoulder of a raised arm goes too)
ACT = {'clutch_stomach': (F('twist', 16), F('unlean', 12), F('turn', 12)), 'eat': (F('twist', 20), F('unlean', 5), F('turn', 4))}
ACT['box'] = (0.0, 0.0, 0.0)
DEF = (F('twist', 14), F('unlean', 0), F('turn', 6))


def turn(c): return math.radians(ACT.get(c['act'], DEF)[2]) if ON and c['angle'] == '34' else 0.0


def targets():
    return [('measure-shoulder-dist-decr', F('shdist', 0.6))] if ON and F('shdist', 0.6) > 0 else []


ARMG = ('upperarm', 'lowerarm'); HANDG = ('wrist', 'finger', 'metacarpal')


def weights(o, side, keys):
    ix = {g.index for g in o.vertex_groups if g.name.endswith('.' + side) and any(k in g.name.lower() for k in keys)}
    return [sum(g.weight for g in v.groups if g.group in ix) for v in o.data.vertices]


def ledge(P):
    """K15: a short sleeve is wider than the bare arm that comes out of it: on the flat body (both are painted as one long sleeve) that is a notch above the elbow. Returns {side: (where the sleeve ends, cloth / arm radius)}."""
    rig, body = P['rig'], P['body']; rs = PP.RS(rig); out = {}
    def rad(o, s):
        co = PP.rest_coords(o) if o == body else [v.co.copy() for v in o.data.vertices]
        if len(co) != len(o.data.vertices): return []
        mw, ri = o.matrix_world, rig.matrix_world; S, E, W = (ri @ rs[f'{n}.{s}'][1] for n in ('upperarm01', 'lowerarm01', 'wrist')); r = []
        for i, w in enumerate(weights(o, s, ARMG)):
            if w < 0.6: continue
            p = mw @ co[i]; b = None
            for a, e, base in ((S, E, 0.0), (E, W, 1.0)):
                d = e - a; t = max(0.0, min(1.0, (p - a).dot(d) / d.length_squared)); l = (p - a - d * t).length
                if b is None or l < b[1]: b = (base + t, l)
            r.append(b)
        return r
    for o in P['meshes']:
        if K.mpfb()['OS'].get_object_type(o) != 'Clothes' or any(k in o.name.lower() for k in ('shoe', 'boot', 'glasses', 'pants', 'casualsuit')): continue
        for s in 'LR':
            r = rad(o, s)
            if len(r) < 20: continue
            te = sorted(t for t, _ in r)[int(len(r) * 0.98)]
            if te > 1.3 or te < 0.2: continue
            c = [l for t, l in r if t > te - 0.12]; b = [l for t, l in rad(body, s) if te - 0.12 < t < te + 0.08]
            if c and b: dp = o.modifiers.get('fat'); q = (sum(c) / len(c) + (dp.strength if dp else 0.0) / F('elbow', F('arm', 0.74) + 0.04)) / (sum(b) / len(b));   # the shirt is made thicker after this ('fat')
            out[s] = (te, max(1.0, min(1.6, q))); log(f'  short sleeve {o.name} {s}: ends at {te:.2f}, {q:.2f} x the arm')
    return out


def slim(P):
    """Scale the arm cloth (and bare arms) toward the arm's bone line, in the rest shape: every shape key moves by the same offset, so targets and skinning stay as they are."""
    if not ON: return
    rig, body = P['rig'], P['body']; rs = PP.RS(rig); k0 = F('arm', 0.74); ke = F('elbow', k0 + 0.04); kf = F('fore', 0.86); LG = ledge(P) if F('ledge', 1) else {}
    for o in [body] + [m for m in P['meshes'] if K.mpfb()['OS'].get_object_type(m) == 'Clothes']:
        if any(k in o.name.lower() for k in ('shoe', 'boot', 'glasses')): continue
        co = PP.rest_coords(o) if o == body else [v.co.copy() for v in o.data.vertices]
        if len(co) != len(o.data.vertices): log('  slim: vertex count differs, skipped', o.name); continue
        mw = o.matrix_world; mi = mw.inverted(); ri = rig.matrix_world; off = {}; r0 = []; r1 = []
        for s in 'LR':
            wa = weights(o, s, ARMG); S, E, W = (ri @ rs[f'upperarm01.{s}'][1], ri @ rs[f'lowerarm01.{s}'][1], ri @ rs[f'wrist.{s}'][1])
            jobs = []
            for i, w in enumerate(wa):
                if w < 0.02: continue
                p = mw @ co[i]; best = None
                for a, b, base in ((S, E, 0.0), (E, W, 1.0)):
                    d = b - a; t = max(0.0, min(1.0, (p - a).dot(d) / d.length_squared)); q = a + d * t; r = (p - q).length
                    if best is None or r < best[0]: best = (r, base + t, q)
                r, t, q = best
                if t < 1: k = 1 + (k0 - 1) * ss((t + F('cap', CAP)) / 0.34) if t < 0.5 else k0 + (ke - k0) * ss((t - 0.5) / 0.5)
                else: k = ke + (kf - ke) * ss((t - 1) / 0.5) if t < 1.5 else kf + (1 - kf) * ss((t - 1.5) / 0.4)
                if o == body and s in LG and t > LG[s][0] - 0.12: k *= 1 + (LG[s][1] - 1) * (1 - ss((t - LG[s][0]) / 0.65))   # K15: the bare arm leaves the short sleeve at the sleeve's own width
                k = 1 + (k - 1) * ss(w / 0.8)
                jobs.append((i, p, q, t, k, w))
                if 0.4 < t < 0.6 and w > 0.8: r0.append(r); r1.append(r * k)
            # the sleeve's cross-section is a flat oval beside the bone (it shows its broad side on the near arm): make it a round tube around its own middle
            NB = 40; cen = [V() for _ in range(NB + 1)]; rad = [0.0] * (NB + 1); cnt = [0.0] * (NB + 1); bins = lambda t: min(NB, int(t / 2 * NB + 0.5))
            for i, p, q, t, k, w in jobs:
                if w > 0.6: b = bins(t); cen[b] += p - q; cnt[b] += 1
            def sm(a, zero):   # fill + smooth over the length (weights = vertex counts)
                out = []
                for b in range(NB + 1):
                    tot = zero.copy() if hasattr(zero, 'copy') else 0.0; n = 0.0
                    for d in range(-3, 4):
                        if 0 <= b + d <= NB: g = 4 - abs(d); tot += a[b + d] * g; n += cnt[b + d] * g
                    out.append(tot * (1 / n) if n else (zero.copy() if hasattr(zero, 'copy') else 0.0))
                return out
            cen = sm(cen, V())
            for i, p, q, t, k, w in jobs:
                if w > 0.6: b = bins(t); rad[b] += (p - q - cen[b]).length
            rad = sm(rad, 0.0); rd = F('round', 0.85)
            for i, p, q, t, k, w in jobs:
                b = bins(t); c = cen[b]; v = p - q - c; l = v.length; g = rd * ss(w / 0.9) * ss((t - 0.12) / 0.25) * (1 - ss((t - 1.6) / 0.3))
                if l > 1e-5 and rad[b] > 0: v = v * (1 + (rad[b] / l - 1) * g)
                off[i] = mi @ (q + (c + v) * k) - co[i]
        if not off: continue
        blocks = [kb.data for kb in o.data.shape_keys.key_blocks] if o.data.shape_keys else [o.data.vertices]
        for d in blocks:
            for i, q in off.items(): d[i].co = d[i].co + q
        log(f'  slim {o.name}: {len(off)} verts, mid upper arm radius {sum(r0) / max(1, len(r0)) * 100:.1f} -> {sum(r1) / max(1, len(r1)) * 100:.1f} cm')


def pre(X, rotw):
    """Small pose corrections on top of the motion, before the act's own IK (so hands still reach their targets)."""
    if not ON: return
    rig = X.rig; UP = V((0, 0, 1)); tw, un, _ = ACT.get(X.c['act'], DEF)
    if X.c['angle'] != '34': tw = 0
    if tw:   # X.want turns the body to screen right (+z rotation); the chest turns back toward the camera
        for n, k in (('spine04', 0.3), ('spine03', 0.35), ('spine01', 0.35)): rotw(n, UP, -tw * k)
    if un:
        for n, k in (('spine03', 0.6), ('spine01', 0.4)): rotw(n, X.Lf, -un * k)
    if F('level', 1) and X.c['act'] not in ('yanked', 'faint', 'fall_air', 'dive', 'sink', 'sit_fall', 'air_flail', 'edge_fall', 'doorhit', 'flying_elbow', 'roll_drop'):   # K15: a body in the air / on the floor has no level shoulders
        w = lambda n, tail=False: PP.world_bone(rig, n, tail); rs = PP.RS(rig); nz = rs['neck01'][1].z
        up = (w('neck01') - w('spine01')).normalized(); L, R = w('upperarm01.L'), w('upperarm01.R'); ax = (L - R); ax.z = 0; ax.normalize(); fw = ax.cross(UP) * -1
        for s, sx in (('L', 1), ('R', -1)):
            want = w('neck01').z + (rs[f'upperarm01.{s}'][1].z - nz) - F('drop', 0.015); c, sh = w(f'clavicle.{s}'), w(f'upperarm01.{s}'); l = (sh - c); hl = math.hypot(l.x, l.y)
            a = math.degrees(math.atan2(want - c.z, hl) - math.atan2(l.z, hl)); a = max(-16, min(16, a))
            axis = V((l.x, l.y, 0)).normalized().cross(UP); rotw(f'clavicle.{s}', axis, a)
            if getattr(X, 'k13log', 0) < 2: X.k13log = getattr(X, 'k13log', 0) + 1; log(f'  shoulder {s}: {sh.z:.3f} -> want {want:.3f}, clavicle {a:.1f} deg, now {w(f"upperarm01.{s}").z:.3f}')


def pole(X, s, S0, p):
    """Elbow in: keep the pole's back / down parts, cut what points away from the body."""
    if not ON or not F('polein', 1): return p
    sx = 1 if s == 'L' else -1; d = p - S0; o = d.dot(X.Lf) * sx
    k = F('out', {'eat': 0.15, 'clutch_chest': 1.0, 'clutch_stomach': 0.8, 'box': 1.0, 'box_front': 1.0, 'box_side': 1.0, 'punch_big': 1.0, 'yanked': 1.0, 'faint': 1.0, 'fall_air': 1.0, 'dive': 1.0, 'sink': 1.0, 'sit_fall': 1.0, 'air_flail': 1.0, 'flying_elbow': 1.0, 'roll_drop': 1.0, 'edge_fall': 1.0, 'doorhit': 1.0, 'duck_walk': 1.0, 'rake_hit': 0.8, 'climb': 0.8, 'sit_blast': 1.0, 'shake_machine': 0.6, 'drive_front': 0.8, 'yank_front': 0.8}.get(X.c['act'], 0.3)) if s == 'R' or X.c['angle'] != '34' else F('outfar', 1.0)   # 3/4 view: the far arm keeps its elbow out, else it disappears behind the chest
    if o > 0: d -= X.Lf * sx * o * (1 - k)
    return S0 + d


# ------------------------------------------------------------------ region pass
def paint(P, extra=()):
    """Face attribute 'rg' (region id) on every mesh of the person."""
    if not REG: return
    OS = K.mpfb()['OS']; body = P['body']
    def put(o, ids):
        at = o.data.attributes.get('rg') or o.data.attributes.new('rg', 'FLOAT', 'FACE'); at.data.foreach_set('value', [float(i) for i in ids])
    for o in bpy.data.objects:
        if o.type != 'MESH' or not len(o.data.polygons): continue
        nm = o.name.lower(); n = len(o.data.polygons)
        if 'pocket' in nm: put(o, [1] * n); continue
        if o in P['meshes'] and 'flats' in nm: put(o, [8] * n); continue
        lowm = set()   # K14: the doctor's suit is one mesh: the material whose faces reach the ankles = the trousers
        if 'suit_with' in nm:
            zm = {}
            for p in o.data.polygons: zm[p.material_index] = min(zm.get(p.material_index, 9), min((o.matrix_world @ o.data.vertices[i].co).z for i in p.vertices))
            lowm = {k for k, z in zm.items() if z < 0.3}; log('  trousers materials', lowm, {k: round(z, 2) for k, z in zm.items()})
        if o in extra or nm.startswith('prop'): put(o, [9] * n); continue
        if o == body or (o in P['meshes'] and OS.get_object_type(o) == 'Clothes' and not any(k in nm for k in ('shoe', 'boot', 'glasses'))):
            wr = {(s, t): weights(o, s, g) for s in 'LR' for t, g in (('a', ARMG), ('h', HANDG))}; ids = []
            legs = any(k in nm for k in ('pants', 'casualsuit')) and o != body
            for p in o.data.polygons:
                m = lambda key: sum(wr[key][i] for i in p.vertices) / len(p.vertices)
                if p.material_index in lowm: ids.append(7)
                elif m(('R', 'h')) > 0.5: ids.append(4 if o == body else 2)
                elif m(('L', 'h')) > 0.5: ids.append(5 if o == body else 3)
                elif m(('R', 'a')) > 0.5: ids.append(2)
                elif m(('L', 'a')) > 0.5: ids.append(3)
                else: ids.append(6 if o == body else 7 if legs else 1)
            put(o, ids)
        elif 'shoe' in nm or 'boot' in nm or 'flats' in nm: put(o, [8] * n)
        else: put(o, [6] * n)


def keep(objs):
    """K15: things worn on top (cast, brace, sling, backpack, boot) keep their own rendered colors: region 8, like the shoes (a copy of the sleeve would be painted as sleeve)."""
    if not REG: return
    for o in objs:
        if o.type != 'MESH' or not len(o.data.polygons): continue
        at = o.data.attributes.get('rg') or o.data.attributes.new('rg', 'FLOAT', 'FACE'); at.data.foreach_set('value', [8.0] * len(o.data.polygons))


_M = {}


def mat():
    if 'm' in _M: return _M['m']
    mt = bpy.data.materials.new('k13_region'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    at = N('ShaderNodeAttribute'); at.attribute_name = 'rg'; cd = N('ShaderNodeCameraData')
    m1 = N('ShaderNodeMath'); m1.operation = 'MULTIPLY'; m1.inputs[1].default_value = 20 / 255; L(at.outputs['Fac'], m1.inputs[0])
    m2 = N('ShaderNodeMath'); m2.operation = 'SUBTRACT'; m2.inputs[1].default_value = ZN; L(cd.outputs['View Z Depth'], m2.inputs[0])
    m3 = N('ShaderNodeMath'); m3.operation = 'DIVIDE'; m3.inputs[1].default_value = ZR; m3.use_clamp = True; L(m2.outputs[0], m3.inputs[0])
    cb = N('ShaderNodeCombineColor'); L(m1.outputs[0], cb.inputs[0]); L(m3.outputs[0], cb.inputs[1])
    em = N('ShaderNodeEmission'); L(cb.outputs[0], em.inputs[0]); out = N('ShaderNodeOutputMaterial'); L(em.outputs[0], out.inputs[0])
    _M['m'] = mt; return mt


def regions(path):
    if not REG: return
    sc = bpy.context.scene; vl = sc.view_layers[0]
    old = (sc.use_nodes, sc.render.use_freestyle, sc.view_settings.view_transform, sc.cycles.samples, sc.cycles.filter_width, sc.render.dither_intensity, vl.material_override)
    sc.use_nodes = False; sc.render.use_freestyle = False; sc.view_settings.view_transform = 'Raw'; sc.cycles.samples = 1; sc.cycles.filter_width = 0.01; sc.render.dither_intensity = 0; vl.material_override = mat()
    try: K.render(path)
    finally: sc.use_nodes, sc.render.use_freestyle, sc.view_settings.view_transform, sc.cycles.samples, sc.cycles.filter_width, sc.render.dither_intensity, vl.material_override = old


# ------------------------------------------------------------------ measurements on the posed cloth
def arms(X, proj):
    """Projected joints + the sleeve's real and on-screen thickness at the middle of each upper arm and forearm (posed, evaluated cloth)."""
    P, rig = X.P, X.rig; out = {}; w = lambda n: PP.world_bone(rig, n)
    out['neck'] = [round(v, 1) for v in proj(w('neck01'))]
    for s in 'LR': out[s] = [[round(v, 1) for v in proj(w(n))] for n in (f'clavicle.{s}', f'upperarm01.{s}', f'lowerarm01.{s}', f'wrist.{s}')]
    return out


def thick(X, proj, tag):
    P, rig = X.P, X.rig; w = lambda n: PP.world_bone(rig, n); dg = bpy.context.evaluated_depsgraph_get()
    top = next((o for o in P['meshes'] if any(k in o.name.lower() for k in ('sweater', 't-shirt', 'suit_with'))), None)
    if top is None: return
    ev = top.evaluated_get(dg); me = ev.to_mesh(); co = [ev.matrix_world @ v.co for v in me.vertices]; g = {s + k: {q.index for q in top.vertex_groups if q.name.endswith('.' + s) and k in q.name.lower()} for s in 'LR' for k in ARMG}
    wt = {s: [sum(q.weight for q in v.groups if q.group in g[s]) for v in me.vertices] for s in g}; ev.to_mesh_clear(); r = []
    for s in 'LR':
        S, E, W = w(f'upperarm01.{s}'), w(f'lowerarm01.{s}'), w(f'wrist.{s}'); bend = 180 - math.degrees((S - E).angle(W - E))
        for nm, a, b, gk in (('upper', S, E, 'upperarm'), ('fore', E, W, 'lowerarm')):
            d = b - a; pa, pb = V((*proj(a), 0)), V((*proj(b), 0)); u = (pb - pa).normalized(); n = V((-u.y, u.x, 0)); rad = []; scr = []
            for p, wq in zip(co, wt[s + gk]):
                t = (p - a).dot(d) / d.length_squared
                if wq < 0.7 or not 0.42 < t < 0.58: continue
                rad.append((p - a - d * t).length); q = V((*proj(p), 0)); scr.append((q - pa).dot(n))
            if rad: r.append(f'{s} {nm}: radius mean {100 * sum(rad) / len(rad):.1f} max {100 * max(rad):.1f} cm, on screen {max(scr) - min(scr):.0f} px, bone {(pb - pa).length:.0f} px, elbow bend {bend:.0f}')
    log(f'THICK {tag} | ' + ' | '.join(r))
