# K10 wave 2 acting functions. Executed inside k10.py's namespace (before ACTS is collected): a_<act>() = arms / spine / face per frame,
# PRE[act](t, u) = body moves right after the base pose (hips, feet), MAKE[act]() = baked props built on the frame-0 pose, PLACE[act](k) = props moved per frame.
PRE, MAKE, PLACE = {}, {}, {}
ONEOFF = {'splits': 1.4}            # main part (s) before the loopable tail
NOPIN = ('hang', 'stuck_window')


def slide(dz=0.0, fwd=0.0): X.rig.matrix_world = Matrix.Translation(UP * dz + X.F * fwd) @ X.rig.matrix_world; UPD()


def feet_to(off=None):
    for s in 'LR': B.foot_ik(X.rig, s, X.pin[s] + (off or {}).get(s, V((0, 0, 0))), X.fyaw[s])


def hipsz(): return (wb('upperleg01.L') + wb('upperleg01.R')) / 2


def talkjaw(a=5.0):
    if 'jaw' in X.rig.pose.bones: rotw('jaw', X.Lf, a * abs(per(X.u, 1.9)) * (0.55 + 0.45 * per(X.u, 0.45)))


def box(name, size, center, normal, long, hexc, bone=None, bev=0.006):
    """size = (across, long, thick); long axis = `long` made perpendicular to `normal`."""
    n = V(normal).normalized(); l = V(long); l = (l - n * l.dot(n)).normalized(); a = l.cross(n)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = V((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    o = PP.mesh_from_bm(bm, name); M = Matrix((a, l, n)).transposed().to_4x4(); M.translation = center; o.matrix_world = M
    b = o.modifiers.new('bv', 'BEVEL'); b.width = min(bev, size[2] * 0.45); b.segments = 3
    PP.prim_mat(o, hexc)
    if bone: PP.bone_parent(o, X.rig, bone)
    return o


# ---------------- standing
def phone_c(): return hcw() - X.Lf * (X.face_half + 0.024) + X.F * 0.022 - UP * 0.082


def a_phone_call():
    u = X.u; T = X.Tp; ch = wb('spine01')
    fd = (UP * 0.9 - X.F * 0.28 + X.Lf * 0.1).normalized()
    ik('R', palm_to_wrist(phone_c() - X.Lf * 0.022, fd), 1.0, fd, X.Lf, pole=wb('upperarm01.R') - UP * 0.4 + X.F * 0.3 - X.Lf * 0.2); fing('R', base=22, perf={1: 5}, live=1.5)
    g = win(u, 0.5, T - 0.7, 0.5, 0.5); p = ch + X.F * 0.32 + X.Lf * 0.16 - UP * 0.12 + UP * 0.03 * per(u, 0.9) + X.F * 0.02 * per(u, 0.6)
    fl = (X.F * 0.8 + X.Lf * 0.3 + UP * 0.2).normalized(); ik('L', palm_to_wrist(p, fl), g, fl, (UP * 0.7 - X.Lf * 0.6)); fing('L', base=-2, live=5)
    talkjaw()
    act([(-9, g_face()), (0.35 * T, g_left() - UP * 0.2), (0.7 * T, g_face())], w_head=0.6, blinks=(0.3 * T, 0.8 * T), raise_=0.35, tilt=2.5, nods=(0.15 * T, 0.6 * T))
    X.phone_now = (phone_c(), X.Lf.copy(), (UP * 0.86 - X.F * 0.4).normalized())


MAKE['phone_call'] = lambda: [box('prop.phone', (0.072, 0.15, 0.010), phone_c(), X.Lf, UP * 0.86 - X.F * 0.4, '#23262D', bone='head')]


def a_point():
    u = X.u; T = X.Tp; w = win(u, 0.35, T - 0.55, 0.45, 0.5); S0 = wb('upperarm01.R')
    tg = S0 + X.F * 0.52 + X.Lf * 0.10 + UP * (0.03 + 0.012 * per(u, 1.3)); fd = (X.F + UP * 0.05).normalized()
    ik('R', palm_to_wrist(tg, fd), w, fd, (-UP * 0.8 + X.Lf * 0.6)); fing('R', base=0, perf={2: -8 * w, 3: 108 * w, 4: 112 * w, 5: 112 * w, 1: 50 * w}, live=1.5); fing('L')
    far = tg + X.F * 1.5
    act([(-9, far), (0.55 * T, g_face() - UP * 0.1 - X.Lf * 0.8), (0.75 * T, far)], w_head=0.75, blinks=(0.2 * T, 0.57 * T), raise_=0.6)


def a_hold_head():
    u = X.u; T = X.Tp
    rotw('spine03', X.Lf, 6); rotw('spine01', X.F, 2.5 * per(u, 0.35))
    fd = (X.Lf * 0.95 + UP * 0.12).normalized()
    ik('R', palm_to_wrist(hcw() + X.F * (X.mouth_fwd + 0.016) + UP * 0.004 - X.Lf * 0.01, fd), 1.0, fd, -X.F, pole=wb('upperarm01.R') - UP * 0.25 + X.F * 0.3 - X.Lf * 0.35)
    fing('R', base=6, live=1.5); fing('L')
    act([(-9, g_down()), (0.5 * T, g_down() + X.F * 0.5), (0.8 * T, g_down())], w_head=0.35, blinks=(0.2 * T,), lid=0.6, worry=1.0, tilt=3.5)


def a_hands_head():
    u = X.u; T = X.Tp; rotw('spine01', X.F, 2.5 * per(u, 0.7))
    for s, sx in (('R', -1), ('L', 1)):
        fd = (UP * 0.55 - X.Lf * sx * 0.75 - X.F * 0.2).normalized()
        ik(s, palm_to_wrist(hcw() + X.Lf * sx * (X.face_half + 0.022) + UP * 0.085 + X.F * 0.005, fd), 1.0, fd, (-X.Lf * sx - UP * 0.5), pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.6 + UP * 0.1)
        fing(s, base=6, live=2.5)
    c = g_cam()
    act([(-9, c), (0.3 * T, c + X.Lf * 2.2), (0.55 * T, c - X.Lf * 2.2), (0.8 * T, c)], w_head=0.45, blinks=(0.33 * T, 0.85 * T), raise_=0.9, worry=0.7, tilt=2.5)


def a_wave():
    u = X.u; T = X.Tp; sw = per(u, 1.7)
    fd = (UP - X.Lf * 0.30 * sw - X.Lf * 0.1).normalized()
    p = wb('upperarm01.R') - X.Lf * (0.20 + 0.09 * sw) + UP * 0.42 + X.F * 0.14
    rotw('spine01', X.F, 1.5 * per(u, 0.85))
    ik('R', palm_to_wrist(p, fd), 1.0, fd, X.F, pole=wb('upperarm01.R') - X.Lf * 0.5 - UP * 0.15); fing('R', base=-10, live=2); fing('L')
    talkjaw(4)
    act([(-9, g_cam())], w_head=0.85, blinks=(0.3 * T, 0.8 * T), raise_=0.7)


def a_arms_up():
    u = X.u; T = X.Tp; b = abs(per(u, 0.8))
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); fd = (UP + X.Lf * sx * 0.25).normalized()
        ik(s, palm_to_wrist(S0 + UP * (0.50 + 0.03 * b) + X.Lf * sx * 0.20 + X.F * 0.06, fd), 1.0, fd, (X.F * 0.8 - X.Lf * sx * 0.4), pole=S0 + X.Lf * sx * 0.6 - X.F * 0.05); fing(s, base=-6, live=4)
    act([(-9, g_cam()), (0.45 * T, g_cam() + UP * 1.2), (0.75 * T, g_cam())], w_head=0.7, blinks=(0.2 * T, 0.7 * T), raise_=0.9)


def chest_pt(): return wb('spine01') + X.F * (X.belly_fwd + 0.045)


def a_clutch_chest():
    u = X.u; T = X.Tp; pu = abs(per(u, 0.7)); rotw('spine03', X.Lf, 9 + 2 * pu)
    fd = (X.Lf + UP * 0.35).normalized(); ik('R', palm_to_wrist(chest_pt() + X.Lf * 0.02 + (X.F * 0.035 if K13.ON else V()), fd), 1.0, fd, -X.F); fing('R', base=22, live=2.5)
    fl = (-X.Lf + UP * 0.2).normalized(); ik('L', palm_to_wrist(chest_pt() - UP * 0.10 + X.F * 0.01, fl), 1.0, fl, -X.F); fing('L', base=14, live=2)
    act([(-9, g_down()), (0.4 * T, g_face()), (0.7 * T, g_down())], w_head=0.55, blinks=(0.2 * T, 0.45 * T, 0.9 * T), lid=0.25, worry=1.0)


def a_cough():
    u = X.u; T = X.Tp; c = max(pulse(u, 0.55, 0.85), pulse(u, 0.95, 1.25), 0.8 * pulse(u, 1.45, 1.75)); w = win(u, 0.2, 2.2, 0.35, 0.45)
    rotw('spine03', X.Lf, 5 * w + 9 * c); rotw('spine01', X.Lf, 3 * w + 6 * c)
    fd = (X.Lf + UP * 0.3).normalized()
    ik('R', wb('upperarm01.L') + X.F * 0.15 - X.Lf * 0.04 + UP * 0.05, w, fd, (-X.F - UP * 0.3), pole=wb('upperarm01.R') + X.F * 0.8 + UP * 0.22 + X.Lf * 0.05); fing('R', base=75 * w, live=1.5); fing('L')
    act([(-9, g_face()), (0.15, g_down() + X.F * 0.5), (0.85 * T, g_face())], w_head=0.5, blinks=(0.9 * T,), lid=0.95 * win(u, 0.4, 2.0, 0.15, 0.2), worry=0.8)


def a_shrug():
    u = X.u; T = X.Tp; w = win(u, 0.4, 1.8, 0.35, 0.45); ch = wb('spine01')
    for s, sx in (('R', -1), ('L', 1)):
        if f'clavicle.{s}' in X.rig.pose.bones: rotw(f'clavicle.{s}', X.F, sx * 9 * w)
        fd = (X.Lf * sx * 0.8 + X.F * 0.55 + UP * 0.1).normalized()
        ik(s, palm_to_wrist(ch + X.F * 0.25 + X.Lf * sx * 0.36 - UP * 0.10, fd), w, fd, UP + X.F * 0.35, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.15 - UP * 0.5 - X.F * 0.15); fing(s, base=-6 * w, live=3)
    act([(-9, g_cam())], w_head=0.7, blinks=(0.25 * T, 0.85 * T), raise_=0.25 + 0.75 * w, roll=6 * w)


def a_talk():
    for s in 'LR': fing(s, live=4)
    talkjaw(); T = X.Tp
    act([(-9, g_face()), (0.4 * T, g_left()), (0.6 * T, g_face())], w_head=0.7, blinks=(0.25 * T, 0.7 * T), raise_=0.4, nods=(0.2 * T, 0.65 * T))


def a_hands_work():
    u = X.u; T = X.Tp; rotw('spine03', X.Lf, 7); rotw('spine01', X.Lf, 4)
    c = X.root_w + X.F * 0.42; c.z = 0.90 if X.c['char'] == 's' else 0.98
    for s, sx, a in (('R', -1, 1.0), ('L', 1, 0.35)):
        p = c + X.Lf * sx * 0.075 + X.F * 0.03 * a * per(u, 1.3) + UP * (0.02 * a * per(u, 1.3, 1.57) + 0.02)
        fd = (X.F * 0.7 - X.Lf * sx * 0.5 - UP * 0.3).normalized(); ik(s, palm_to_wrist(p, fd), 1.0, fd, (-UP * 0.6 - X.Lf * sx * 0.5)); fing(s, base=34, live=4)
    act([(-9, c), (0.65 * T, c + X.F * 0.5 + UP * 0.4), (0.8 * T, c)], w_head=0.75, blinks=(0.25 * T, 0.67 * T), tilt=1.5)


def a_cook():
    u = X.u; T = X.Tp; rotw('spine03', X.Lf, 5); c = X.root_w + X.F * 0.46; c.z = 0.93 if X.c['char'] == 's' else 1.02
    pr = c - X.Lf * 0.10 + X.F * 0.045 * per(u, 0.8) + X.Lf * 0.045 * per(u, 0.8, 1.57) + UP * 0.06; fr = (X.F * 0.8 + X.Lf * 0.3 - UP * 0.35).normalized()
    ik('R', palm_to_wrist(pr, fr), 1.0, fr, X.Lf - UP * 0.4); fing('R', base=48, perf={1: -15}, live=1.5)
    pl = c + X.Lf * 0.17 - X.F * 0.06; fl = (X.F * 0.9 - X.Lf * 0.2).normalized(); ik('L', palm_to_wrist(pl, fl), 1.0, fl, -X.Lf - UP * 0.5); fing('L', base=50, perf={1: -15}, live=1)
    act([(-9, c), (0.5 * T, g_face()), (0.72 * T, c)], w_head=0.7, blinks=(0.3 * T, 0.75 * T), tilt=1.8)


def a_spray():
    u = X.u; T = X.Tp; w = win(u, 0.3, T - 0.5, 0.4, 0.45); rotw('spine03', X.Lf, -5 * w); S0 = wb('upperarm01.R')
    p = S0 + X.F * 0.46 + X.Lf * (0.08 + 0.07 * per(u, 0.7)) - UP * 0.04; fd = (X.F * 0.9 + UP * 0.25).normalized()
    ik('R', palm_to_wrist(p, fd), w, fd, X.Lf); fing('R', base=82 * w, perf={2: -45 * w, 1: -35 * w}, live=1.5); fing('L')
    act([(-9, g_face()), (0.2 * T, p + X.F * 0.8), (0.85 * T, g_face())], w_head=0.75, blinks=(0.15 * T, 0.8 * T), lid=0.25 * w, raise_=0.2, worry=0.35 * w)


def a_rub_eyes():
    u = X.u; T = X.Tp; rotw('neck01', X.Lf, 6)
    act([(-9, g_cam() - UP)], w_head=0.4, lid=1.0, worry=0.7, tilt=3)      # the head first: the fists follow it
    for s, sx in (('R', -1), ('L', 1)):
        fd = (UP * 0.8 - X.Lf * sx * 0.55).normalized(); q = hcw() + X.F * (X.mouth_fwd + 0.03) + X.Lf * sx * (0.040 + 0.008 * per(u, 1.8)) + UP * 0.008 * per(u, 1.8, 1.57)
        ik(s, palm_to_wrist(q, fd, 0.085), 1.0, fd, -X.F, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.35 - UP * 0.35 + X.F * 0.2); fing(s, base=75, perf={1: -35}, live=1)


def a_catch():
    u = X.u; T = X.Tp; ch = wb('spine01'); r = win(u, 0.2, 0.95, 0.4, 0.2); h = win(u, 0.95, T - 0.45, 0.2, 0.4); w = max(r, h, win(u, 0.4, T - 0.45, 0.3, 0.4))
    c = (ch + X.F * 0.33 - UP * 0.08).lerp(ch + X.F * 0.50 + UP * 0.10, r * (1 - h)); rotw('spine03', X.Lf, 5 * r - 4 * h)
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.8 + UP * 0.45 - X.Lf * sx * 0.15).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * (0.15 - 0.03 * h), fd), w, fd, -X.Lf * sx); fing(s, base=16 * h - 6 * r, live=2)
    act([(-9, g_face() + UP * 0.5), (0.95, c), (0.7 * T, g_face())], w_head=0.65, blinks=(0.12, 0.72 * T), raise_=0.7 * r + 0.2)


def a_throw():
    u = X.u; T = X.Tp; ck = win(u, 0.35, 0.95, 0.4, 0.16); fol = win(u, 1.0, 1.7, 0.15, 0.6)
    rotw('spine03', UP, -24 * ck + 20 * fol); rotw('spine03', X.Lf, -6 * ck + 14 * fol); S0 = wb('upperarm01.R'); ch = wb('spine01')
    rest = ch + X.F * 0.26 - X.Lf * 0.12 - UP * 0.10
    e1 = ss((u - 0.93) / 0.13); e2 = ss((u - 1.06) / 0.22); a = win(u, 0.35, 1.6, 0.42, 0.5)
    q = rest.lerp(S0 - X.F * 0.20 - X.Lf * 0.20 + UP * 0.24, ss((u - 0.35) / 0.42)).lerp(S0 + X.F * 0.46 + UP * 0.26, e1).lerp(S0 + X.F * 0.36 + X.Lf * 0.16 - UP * 0.34, e2).lerp(rest, ss((u - 1.6) / 0.5))
    f0 = X.F * 0.8 + UP * 0.3; f = (UP * 0.8 - X.F * 0.5).lerp(X.F * 0.8 + UP * 0.4, e1).lerp(X.F * 0.7 - UP * 0.6, e2); f = f0.lerp(f, a).normalized()
    fwdp = X.Lf.cross(f)      # the palm faces the throw (perpendicular to the fingers)
    if fwdp.dot(X.F) - fwdp.z < 0: fwdp = -fwdp
    ik('R', palm_to_wrist(q, f), 1.0, f, X.Lf.lerp(fwdp + X.Lf * 0.3, a), pole=S0 - X.Lf * 0.5 - UP * (0.35 - 0.3 * a)); fing('R', base=26 - 26 * ss((u - 0.98) / 0.1) * (1 - ss((u - 1.7) / 0.4)), live=1.5)
    pl = ch + X.F * 0.34 + X.Lf * 0.14; ik('L', palm_to_wrist(pl, X.F), 0.8 * ck, X.F, -UP); fing('L')
    act([(-9, g_face())], w_head=0.8, blinks=(0.2, 0.75 * T), raise_=0.3)


def pre_jump(t, u):
    c = win(u, 0.3, 0.62, 0.28, 0.08); f = max(0.0, min(1.0, (u - 0.66) / 0.56)); z = 0.36 * 4 * f * (1 - f); l = pulse(u, 1.2, 1.6)
    slide(-0.17 * c - 0.13 * l + z); k = min(1.0, z / 0.1)
    feet_to({s: UP * (z * 0.93) - X.F * 0.05 * k for s in 'LR'})
    for s in 'LR': rotw(f'foot.{s}', X.Lf, 28 * k)


PRE['jump'] = pre_jump


def a_jump():
    u = X.u; T = X.Tp; c = win(u, 0.3, 0.62, 0.28, 0.1); a = win(u, 0.62, 1.15, 0.2, 0.3); rotw('spine03', X.Lf, 16 * c + 5 * pulse(u, 1.2, 1.6)); S0 = wb('upperarm01.R')
    fd = (UP + X.F * 0.15).normalized(); ik('R', palm_to_wrist(S0 + UP * 0.54 + X.F * 0.12, fd), a, fd, X.F, pole=S0 + X.F * 0.4 - X.Lf * 0.3); fing('R', base=10 * a, live=2)
    fl = (X.F * 0.5 - UP * 0.8).normalized(); ik('L', wb('upperarm01.L') - UP * 0.38 - X.F * 0.22, 0.7 * c, fl, -X.Lf); fing('L')
    act([(-9, g_face() + UP * 0.9)], w_head=0.65, blinks=(0.25, 0.8 * T), raise_=0.6)


def pre_bounce(t, u):
    T = X.Tp; c0 = 0.28; f = max(0.0, (u - c0) / (T - c0)); z = 0.62 * 4 * f * (1 - f); c = pulse(u, 0.0, c0); k = min(1.0, z / 0.15)
    slide(-0.26 * c + z); feet_to({s: UP * (z + 0.10 * k - 0.10 * c) - X.F * 0.10 * k for s in 'LR'})
    for s in 'LR': rotw(f'foot.{s}', X.Lf, 25 * k)


PRE['bounce'] = pre_bounce


def a_bounce():
    u = X.u; T = X.Tp; f = max(0.0, (u - 0.28) / (T - 0.28)); a = 4 * f * (1 - f); rotw('spine03', X.Lf, 8 * (1 - a))
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); lo = S0 + X.F * 0.20 + X.Lf * sx * 0.24 - UP * 0.24; hi = S0 + X.F * 0.14 + X.Lf * sx * 0.30 + UP * 0.34
        fd = (X.F * 0.5 + X.Lf * sx * 0.5 + UP * (a * 1.2 - 0.1)).normalized(); ik(s, palm_to_wrist(lo.lerp(hi, a), fd), 1.0, fd, (X.F * a - UP * (1.01 - a) - X.Lf * sx * 0.2)); fing(s, base=2, live=3)
    act([(-9, g_face())], w_head=0.7, blinks=(0.15,), raise_=0.8)


# ---------------- bending / low
def pre_bend(t, u): slide(-0.05, -0.17); rotw('root', X.Lf, 38); feet_to()


PRE['bend_over'] = pre_bend


def a_bend_over():
    u = X.u; T = X.Tp; rotw('spine05', X.Lf, 14); rotw('spine03', X.Lf, 20); rotw('spine01', X.Lf, 10)
    c = X.root_w + X.F * 0.42; c.z = 0.30
    for s, sx, a in (('R', -1, 1.0), ('L', 1, 0.5)):
        p = c + X.Lf * sx * 0.09 + X.F * 0.03 * a * per(u, 0.9) + UP * 0.025 * a * per(u, 0.9, 1.57); fd = (-UP * 0.9 + X.F * 0.35).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * sx - X.F * 0.2), pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.3 - X.F * 0.35 - UP * 0.2); fing(s, base=24, live=3)
    act([(-9, c)], w_head=0.35, blinks=(0.3 * T, 0.8 * T), tilt=1.2)


def pre_kneel(t, u):
    # one knee down (right), left foot flat in front
    slide(-(hipsz().z - 0.50)); hp = hipsz(); ank = X.pin['L'].z
    L = V((hp.x, hp.y, ank)) + X.F * 0.36 + X.Lf * 0.11; B.foot_ik(X.rig, 'L', L, X.want)
    R = V((hp.x, hp.y, 0.085)) - X.F * 0.40 - X.Lf * 0.10; Mi = X.rig.matrix_world.inverted()
    PP.two_bone(X.rig, *PP.LEG['R'], Mi @ R, Mi @ (hp + X.F * 0.35 - UP * 0.7 - X.Lf * 0.1)); PP.aim(X.rig, 'foot.R', d=M3i() @ (-UP * 0.9 - X.F * 0.25))


PRE['kneel'] = pre_kneel


def a_kneel():
    u = X.u; T = X.Tp; rotw('spine05', X.Lf, 12); rotw('spine03', X.Lf, 18); rotw('spine01', X.Lf, 10)
    c = X.root_w + X.F * 0.60; c.z = 0.16
    for s, sx, a in (('R', -1, 1.0), ('L', 1, 0.4)):
        p = c + X.Lf * (sx * 0.09 - 0.03) + X.F * 0.03 * a * per(u, 1.0) + UP * 0.02 * a * per(u, 1.0, 1.57); fd = (X.F * 0.6 - UP * 0.75).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * sx * 0.6 - UP * 0.5 - X.F * 0.4)); fing(s, base=28, live=3)
    act([(-9, c), (0.6 * T, g_face() - UP * 0.5), (0.8 * T, c)], w_head=0.45, blinks=(0.25 * T, 0.62 * T), tilt=1.2)


def pre_lift(t, u):
    p = win(u, 0.25, X.Tp - 0.45, 0.4, 0.4); X.lp = p; slide(-0.24 + 0.05 * p, -0.16); rotw('root', X.Lf, 26 - 6 * p); feet_to()


PRE['lift'] = pre_lift


def a_lift():
    u = X.u; T = X.Tp; p = X.lp; sh = 0.005 * per(u, 5) * p; rotw('spine05', X.Lf, 8); rotw('spine03', X.Lf, 12 - 8 * p)
    c = X.root_w + X.F * 0.36; c.z = 0.55 + 0.05 * p + sh
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.55 - UP * 0.7).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * 0.15, fd), 1.0, fd, (UP * 0.5 - X.Lf * sx * 0.6 + X.F * 0.3), pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.3 - X.F * 0.4 - UP * 0.2); fing(s, base=52, perf={1: -20}, live=1)
    act([(-9, c + X.F * 0.4), (0.5 * T, g_face() + UP * 0.2), (0.85 * T, c + X.F * 0.4)], w_head=0.5, blinks=(0.15 * T, 0.88 * T), lid=0.45 * p, worry=0.9 * p, tilt=1.5)


def pre_splits(t, u):
    k = ss(t / 1.05); h = hipsz(); L = (wb('lowerleg01.L') - wb('upperleg01.L')).length + (wb('foot.L') - wb('lowerleg01.L')).length; tz = lerp(h.z, 0.17, k); slide(-(h.z - tz))
    ank = X.pin['L'].z; hp = hipsz(); d = 0.985 * math.sqrt(max(0.0, L * L - (tz - ank) ** 2)); d0 = abs((X.pin['L'] - hp).dot(X.Lf))
    for s, sx in (('L', 1), ('R', -1)):
        q = V((hp.x, hp.y, ank)) + X.Lf * sx * lerp(d0, max(d0, d + 0.06), k) + X.F * 0.02; B.foot_ik(X.rig, s, q, X.want + sx * math.radians(62) * k)


PRE['splits'] = pre_splits


def a_splits():
    t = X.t; u = X.u; T = X.Tp; k = ss(t / 0.7); m = ss((t - 0.95) / 0.3); rotw('spine03', X.Lf, 10 * k); rotw('spine03', X.F, 5 * per(u, 0.9) * (1 - 0.6 * m)); ch = wb('spine01')
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.Lf * sx * 0.8 + X.F * 0.3 + UP * 0.1).normalized(); ik(s, palm_to_wrist(ch + X.Lf * sx * 0.50 + X.F * 0.22 + UP * (0.03 * per(u, 1.1, sx) + 0.02), fd), k, fd, -UP + X.F * 0.2); fing(s, base=-8 * k, live=4)
    act([(-9, g_cam())], w_head=0.8, blinks=(1.2,), raise_=k * 0.9, worry=0.9 * m)


# ---------------- off the ground
def pre_hang(t, u):
    zb = 2.25; S = (wb('upperarm01.L') + wb('upperarm01.R')) / 2; slide(zb - 0.605 - S.z)
    for s, sg in (('L', 1), ('R', -1)): rotw(f'lowerleg01.{s}', X.Lf, 14 + 5 * per(u, 0.6, sg)); rotw(f'foot.{s}', X.Lf, 32)
    c = V((X.root_w.x, X.root_w.y, zb)); X.rig.matrix_world = Matrix.Translation(c) @ Matrix.Rotation(math.radians(1.2 * per(u, 0.4)), 4, X.F) @ Matrix.Translation(-c) @ X.rig.matrix_world; UPD(); X.bar = c


PRE['hang'] = pre_hang


def a_hang():
    u = X.u; T = X.Tp
    for s, sx in (('R', -1), ('L', 1)):
        fd = (UP * 0.9 + X.F * 0.15).normalized(); ik(s, palm_to_wrist(X.bar + X.Lf * sx * 0.21, fd, 0.08), 1.0, fd, X.F, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.5 + UP * 0.2); fing(s, base=105, perf={1: -50}, live=0.6)
    act([(-9, g_cam()), (0.35 * T, X.bar + X.F * 0.4), (0.65 * T, g_cam() - UP * 1.5)], w_head=0.45, blinks=(0.3 * T, 0.8 * T), worry=0.7, lid=0.15)


def pre_stuck(t, u):
    h = hipsz(); R = Matrix.Rotation(math.radians(78 + 2.5 * per(u, 0.8)), 4, X.Lf); tg = V((X.root_w.x, X.root_w.y, 1.15))
    X.rig.matrix_world = Matrix.Translation(tg) @ R @ Matrix.Translation(-h) @ X.rig.matrix_world; UPD()
    for s, ph in (('L', 0.0), ('R', math.pi)):
        k = per(u, 1.3, ph); rotw(f'upperleg01.{s}', X.Lf, 8 * k); rotw(f'lowerleg01.{s}', X.Lf, 26 + 22 * k); rotw(f'foot.{s}', X.Lf, 30)


PRE['stuck_window'] = pre_stuck


def a_stuck_window():
    u = X.u; T = X.Tp; rotw('spine03', X.Lf, -10); rotw('spine01', X.Lf, -8)
    for s, sx, ph in (('R', -1, 0.0), ('L', 1, 2.0)):
        S0 = wb(f'upperarm01.{s}'); p = S0 + X.F * 0.42 + X.Lf * sx * (0.17 + 0.05 * per(u, 1.3, ph)) - UP * (0.12 - 0.08 * per(u, 1.3, ph)); fd = (X.F + UP * 0.25 * per(u, 1.3, ph)).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP, pole=S0 + X.Lf * sx * 0.5 - UP * 0.2); fing(s, base=2, live=6)
    act([(-9, g_face()), (0.35 * T, g_face() - X.Lf * 0.9), (0.7 * T, g_face())], w_head=0.9, blinks=(0.3 * T, 0.75 * T), worry=0.9, raise_=0.5)


# ---------------- seated
def a_hold_leg():
    u = X.u; T = X.Tp; B.seated_settle(X.rig, 1.0, 0.0, None); rotw('spine05', X.Lf, 10); rotw('spine03', X.Lf, 14); rotw('spine01', X.Lf, 6 + 2 * per(u, 0.5))
    kn = wb('lowerleg01.R'); r = 0.012 * per(u, 0.7)
    fd = (X.F * 0.7 + X.Lf * 0.3 - UP * 0.5).normalized(); ik('R', palm_to_wrist(kn + UP * 0.075 - X.Lf * 0.055 + X.F * (0.01 + r), fd), 1.0, fd, (-UP * 0.6 + X.Lf * 0.7)); fing('R', base=16, live=2)
    fl = (X.F * 0.5 - X.Lf * 0.7 - UP * 0.3).normalized(); ik('L', palm_to_wrist(kn + UP * 0.085 + X.Lf * 0.045 - X.F * (0.055 - r), fl), 1.0, fl, (-UP * 0.9 - X.Lf * 0.3)); fing('L', base=14, live=2)
    act([(-9, kn), (0.45 * T, g_face()), (0.7 * T, kn)], w_head=0.5, blinks=(0.25 * T, 0.6 * T), worry=1.0, lid=0.25)


def a_sit_phone():
    seat_hands(); u = X.u; T = X.Tp; rotw('spine01', X.Lf, 6); seat_hands(settle=False); ch = wb('spine01')
    p = ch + X.F * 0.31 - UP * 0.09 - X.Lf * 0.03 + UP * 0.004 * per(u, 0.6); n = (-X.F * 0.75 + UP * 0.65).normalized(); fd = (X.Lf * 0.6 + X.F * 0.35 + UP * 0.55).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, n); fing('R', base=20, perf={1: 14 * per(u, 1.4)}, live=1)
    act([(-9, p), (0.6 * T, g_face()), (0.75 * T, p)], w_head=0.7, blinks=(0.3 * T, 0.62 * T), tilt=1.5, lid=0.12)


def mk_phone_seat():
    f, pn = PP.hand_frame(X.rig, 'R'); R3 = X.rig.matrix_world.to_3x3(); f, pn = R3 @ f, R3 @ pn; c = wb('finger3-1.R') + pn * 0.032 + f * 0.012
    return [box('prop.phone', (0.074, 0.152, 0.010), c, pn, UP + X.F * 0.6, '#23262D', bone='wrist.R')]


MAKE['sit_phone'] = mk_phone_seat


def a_game():
    u = X.u; T = X.Tp; seat_hands(); rotw('spine05', X.Lf, 8); rotw('spine03', X.Lf, 10); rotw('spine03', X.F, 2.5 * per(u, 0.6))
    c = wb('spine01') + X.F * 0.32 - UP * 0.17 + UP * 0.006 * per(u, 1.1) + X.Lf * 0.012 * per(u, 0.6)
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.75 - X.Lf * sx * 0.45 + UP * 0.1).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * 0.085 - UP * 0.01, fd), 1.0, fd, (-X.Lf * sx * 0.7 + UP * 0.6)); fing(s, base=34, perf={1: -22 + 12 * per(u, 2.6, sx)}, live=2)
    act([(-9, g_face() + UP * 0.1), (0.5 * T, g_face() + X.Lf * 0.15 - UP * 0.1), (0.8 * T, g_face() + UP * 0.1)], w_head=0.8, blinks=(0.45 * T,), raise_=0.3, worry=0.35)


def mk_ctrl():
    c = (wb('finger3-1.R') + wb('finger3-1.L')) / 2 + UP * 0.018; yw = math.atan2(X.F.x, -X.F.y)
    return [PP.blob('prop.pad', c, (0.072, 0.040, 0.020), '#2B2E36', rig=X.rig, bone='wrist.R', rot=(0, 0, yw))]


MAKE['game'] = mk_ctrl


def lap_c():
    c = X.root_w + X.F * 0.35; c.z = X.seat_h + 0.205; return c


def a_laptop():
    u = X.u; T = X.Tp; seat_hands(); rotw('spine01', X.Lf, 6); c = lap_c()
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.85 - X.Lf * sx * 0.25 - UP * 0.1).normalized(); ik(s, palm_to_wrist(c - X.F * 0.045 + X.Lf * sx * 0.070 + UP * (0.040 + 0.004 * per(u, 2.4, sx)), fd), 1.0, fd, -UP); fing(s, base=16, live=8)
    sc = c + X.F * 0.15 + UP * 0.1
    act([(-9, sc), (0.55 * T, g_face()), (0.72 * T, sc)], w_head=0.65, blinks=(0.3 * T, 0.58 * T), tilt=1.2)


def mk_laptop():
    c = lap_c(); a = X.F * 0.32 + UP * 0.95
    return [box('prop.lapbase', (0.33, 0.23, 0.016), c, UP, X.F, '#A9AFB8'), box('prop.laplid', (0.33, 0.22, 0.010), c + X.F * 0.118 + a.normalized() * 0.11, (UP * -0.32 + X.F * 0.95), a, '#8E959F')]


MAKE['laptop'] = mk_laptop


def a_sleep_sit():
    u = X.u; seat_hands(); br = per(u, 0.3); rotw('spine05', X.Lf, 5); rotw('spine03', X.Lf, 8 + 1.2 * br); rotw('spine01', X.Lf, 6); rotw('neck01', X.Lf, 14); rotw('head', X.Lf, 12 + 1.0 * br); rotw('head', X.F, -7); seat_hands(settle=False)
    B.lids(X.rig, 1.0); B.brows(X.P, 0.0, 0.1)
    if 'jaw' in X.rig.pose.bones: rotw('jaw', X.Lf, 3)


def pre_bath(t, u):
    hp = hipsz()
    for s, sx in (('L', 1), ('R', -1)):
        q = V((hp.x, hp.y, X.origin_w.z + 0.10)) + X.F * 0.66 + X.Lf * sx * 0.10; B.foot_ik(X.rig, s, q, X.want); rotw(f'foot.{s}', X.Lf, -40)


PRE['sit_bath'] = pre_bath


def a_sit_bath():
    u = X.u; T = X.Tp; B.seated_settle(X.rig, 1.0, 0.0, None); rotw('spine05', X.Lf, -12); ch = wb('spine01')
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.8 - X.Lf * sx * 0.4).normalized(); ik(s, palm_to_wrist(ch + X.F * 0.32 + X.Lf * sx * 0.16 - UP * (0.13 - 0.015 * per(u, 0.6, sx)), fd), 1.0, fd, -UP); fing(s, base=6, live=4)
    act([(-9, g_face()), (0.4 * T, g_down()), (0.7 * T, g_face())], w_head=0.7, blinks=(0.35 * T, 0.8 * T), raise_=0.3)


def pre_bike(t, u):
    c = X.root_w + X.F * 0.26; c.z = 0.30; k = max(1, round(1.0 * X.Tp))
    for s, ph in (('R', 0.0), ('L', math.pi)):
        a = 2 * math.pi * k * u / X.Tp + ph; sx = 1 if s == 'L' else -1
        q = c + X.F * (0.165 * math.cos(a) - 0.09) - UP * 0.165 * math.sin(a) + X.Lf * sx * 0.11 + UP * 0.10; B.foot_ik(X.rig, s, q, X.want); rotw(f'foot.{s}', X.Lf, 10 + 8 * math.sin(a + 0.6))


PRE['ride_bike'] = pre_bike


def bars(f, z, half=0.2, base=100):
    c = V((X.root_w.x, X.root_w.y, z)) + X.F * f
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.9 - UP * 0.25).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * half + UP * 0.02, fd), 1.0, fd, -UP, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.35 - UP * 0.35 - X.F * 0.1); fing(s, base=base, perf={1: -45}, live=0.8)


def a_ride_bike():
    u = X.u; T = X.Tp; B.seated_settle(X.rig, 1.0, 0.0, None); rotw('spine05', X.Lf, 20); rotw('spine03', X.Lf, 10); rotw('spine03', X.F, 1.5 * per(u, 1.0)); bars(0.56, 1.08)
    act([(-9, g_face())], w_head=0.8, blinks=(0.35 * T,), raise_=0.3)


# ---------------- standing riders
def pre_deck(h, fL, fR, lat):
    def f(t, u): slide(h - 0.03); feet_to({'L': UP * h + X.F * fL - X.Lf * lat, 'R': UP * h + X.F * fR + X.Lf * lat})
    return f


PRE['ride_scooter'] = pre_deck(0.12, 0.14, -0.18, 0.05)
PRE['ride_cart'] = pre_deck(0.16, 0.0, -0.02, 0.02)


def a_ride_scooter():
    u = X.u; T = X.Tp; rotw('spine03', X.F, 1.8 * per(u, 0.5)); rotw('spine03', X.Lf, 4); bars(0.40, 1.08)
    act([(-9, g_face()), (0.5 * T, g_face() - X.Lf * 0.7), (0.75 * T, g_face())], w_head=0.8, blinks=(0.45 * T,), raise_=0.5)


def a_ride_cart():
    u = X.u; T = X.Tp; rotw('spine03', X.F, 2.0 * per(u, 0.6)); rotw('spine03', X.Lf, 9); bars(0.40, 1.16)
    act([(-9, g_face())], w_head=0.8, blinks=(0.45 * T,), raise_=0.85)


# ---------------- travelling
def a_run():
    for s in 'LR': fing(s, base=40, perf={1: -20}, live=1.5)
    act([(-9, g_face())], w_head=0.6, blinks=(0.3,), raise_=0.5)


def a_push_cart():
    rotw('spine03', X.Lf, 6); r = wb('root')
    for s, sx in (('R', -1), ('L', 1)):
        p = V((r.x, r.y, 1.02)) + X.F * 0.44 + X.Lf * sx * 0.19; fd = (X.F * 0.9 - UP * 0.2).normalized(); ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP); fing(s, base=100, perf={1: -45}, live=0.8)
    act([(-9, g_face() - UP * 0.15)], w_head=0.6, blinks=(0.4,), raise_=0.2)


CRUT = {}


def a_crutches():
    u = X.u; T = X.Tp; k = round(X.t * FPS); rotw('spine03', X.Lf, 9); r = wb('root'); v = X.mps; ph = (u / T + 0.15) % 1.0; st = 0.62; L = v * T * st
    if ph < st: dx, lz = L / 2 + 0.06 - v * T * ph, 0.0
    else: q = (ph - st) / (1 - st); dx, lz = 0.06 - L / 2 + L * ss(q), 0.07 * math.sin(math.pi * q)
    d = {}
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); top = S0 - UP * 0.19 + X.Lf * sx * 0.085 - X.F * 0.02; tip = V((r.x, r.y, 0.012 + lz)) + X.F * dx + X.Lf * sx * 0.30
        ax = (top - tip).normalized(); grip = top - ax * 0.36; fd = (X.F * 0.85 - UP * 0.45).normalized()
        ik(s, palm_to_wrist(grip + X.Lf * sx * 0.012, fd, 0.07), 1.0, fd, -X.Lf * sx, pole=S0 - X.F * 0.4 - UP * 0.1 + X.Lf * sx * 0.1); fing(s, base=66, perf={1: -25}, live=0.6); d[s] = (tip.copy(), top.copy())
    CRUT[k] = d
    act([(-9, g_face() - UP * 0.5)], w_head=0.6, blinks=(0.4,), worry=0.6)


def mk_crutches():
    out = []; X.crob = {}
    for s in 'LR':
        tip, top = CRUT[0][s]; ln = (top - tip).length; bm = bmesh.new()

        def cyl(a, b, rad):
            d = b - a; M = Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
            bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=rad, radius2=rad, depth=d.length, matrix=M)
        cyl(V((0, 0, 0)), V((0, 0, 0.42)), 0.013); cyl(V((0, -0.035, ln - 0.36)), V((0, 0.035, ln - 0.36)), 0.014); cyl(V((0, -0.05, ln)), V((0, 0.05, ln)), 0.017)
        for y in (0.035, -0.035): cyl(V((0, 0, 0.42)), V((0, y, 0.52)), 0.010); cyl(V((0, y, 0.52)), V((0, y, ln - 0.01)), 0.010)
        o = PP.mesh_from_bm(bm, f'prop.crutch.{s}'); PP.prim_mat(o, '#B9BEC6'); X.crob[s] = o; out.append(o)
    pl_crutches(0); return out


def pl_crutches(k):
    for s, o in X.crob.items():
        tip, top = CRUT[k][s]; z = (top - tip).normalized(); y = (X.F - z * X.F.dot(z)).normalized(); x = y.cross(z); M = Matrix((x, y, z)).transposed().to_4x4(); M.translation = tip; o.matrix_world = M


MAKE['crutches'] = mk_crutches
PLACE['crutches'] = pl_crutches


# ---------------- lying
def lie_gaze():
    hc = hcw(); ce = X.cam.matrix_world.translation.copy(); return hc + UP * 1.2 + X.axis * 0.05, ce - X.axis * (ce - hc).dot(X.axis)


def a_lie_sleep():
    u = X.u
    for s, sx in (('R', -1), ('L', 1)):
        p = X.lie_hand[s] + UP * 0.006 * per(u, 0.3); fd = X.lie_fd[s]
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.45 - X.axis * 0.15); fing(s, base=14, live=1.5)
    a, b = lie_gaze(); act([(-9, a.lerp(b, 0.22))], w_head=0.4, lid=1.0, tilt=0.4)


def a_lie_floor():
    u = X.u; T = X.Tp
    for s, sx in (('R', -1), ('L', 1)):
        p = X.lie_hand[s] + UP * 0.004 * per(u, 0.3); fd = X.lie_fd[s]
        if s == 'R': sh = wb('upperarm01.R'); p = V((sh.x - 0.13, sh.y - (0.34 if X.c.get('char') == 's' else 0.46), p.z - 0.025)); fd = V((-0.15, -1, 0)).normalized()   # far arm rests flat beside the body
        ik(s, palm_to_wrist(p, fd), 1.0, fd, -UP, pole=wb(f'upperarm01.{s}') + X.Lf * sx * 0.5 + X.axis * (0.1 if s == 'R' else -0.2)); fing(s, base=16, live=3)
    a, b = lie_gaze(); op = win(u, 0.45 * T, 0.85 * T, 0.3, 0.3)   # dazed: the eyes open for a moment, then shut again
    act([(-9, a), (0.45 * T, a.lerp(b, 0.6)), (0.85 * T, a)], w_head=0.4, lid=1.0 - 0.62 * op, worry=0.6, tilt=0.8)


# ---- K14 (12-22): boxing (VR Short): fists closed, no headset, no gloves. X.F = where he faces, right fist = the rear (power) hand.
def _bx(t):   # channels: extension of the left / right arm 0..1, chest twist (deg, + = right shoulder forward), hip drop, travel (m), lean (deg)
    a = X.c['act']; u = t % X.Tp if X.c['loop'] else t; p = lambda c, up=0.13, dn=0.24: ss((u - c) / up) * (1 - ss((u - c - up - 0.05) / dn))
    bob = 0.012 * math.sin(4 * math.pi * u / X.Tp)
    if a == 'box_side': l, r = p(0.20), p(1.00); return l, r, -16 * l + 24 * r, 0.05 + 0.015 * (l + r) + bob, 0.0, 5 + 4 * (l + r)
    if a == 'box_front': r, l = p(0.20, 0.14, 0.28), p(0.98, 0.14, 0.28); return l, r, -14 * l + 22 * r, 0.05 + 0.02 * (l + r) + bob, 0.0, 6 + 3 * (l + r)
    if a == 'box': l1, l2, r = p(0.15, 0.12, 0.2), p(0.62, 0.12, 0.2), p(1.18, 0.16, 0.34); l = max(l1, l2); return l, r, -15 * l + 32 * r - 10 * ss((u - 0.95) / 0.2) * (1 - ss((u - 1.18) / 0.12)), 0.055 + 0.012 * l + 0.035 * r + bob, 0.0, 6 + 3 * l + 8 * r
    w = ss(u / 0.42); h = ss((u - 0.5) / 0.17); return 0.0, h, -34 * w * (1 - h) + 40 * h, 0.05 * w + 0.035 * h, 0.0, -7 * w * (1 - h) + 14 * h


def _steps(t):   # box_side: front foot steps 0.25 m, the back foot follows, twice a loop -> (front, back, body) metres travelled
    n = math.floor(t / X.Tp + 1e-6); u = t - n * X.Tp; S = 0.25; f = sum(S * ss((u - c) / 0.2) for c in (0.14, 0.94)); b = sum(S * ss((u - c) / 0.22) for c in (0.40, 1.20))
    lf = max(0.045 * pulse(u, c, c + 0.2) for c in (0.14, 0.94)); lb_ = max(0.035 * pulse(u, c, c + 0.22) for c in (0.40, 1.20)); base = n * 2 * S
    return base + f, base + b, base + 0.55 * f + 0.45 * b, lf, lb_


def pre_box(t, u):
    l, r, tw, dz, _, _ = _bx(t); a = X.c['act']; ff = fb = bd = lf = lb_ = 0.0
    if a == 'box_side': ff, fb, bd, lf, lb_ = _steps(t)
    if a == 'punch_big':
        h = ss((t - 0.44) / 0.2); w = ss(t / 0.42) * (1 - ss((t - 0.44) / 0.16)); ff, lf, bd = 0.35 * h, 0.06 * pulse(t, 0.44, 0.64), -0.07 * w + 0.27 * h
    rear = 0.9 * (r if a != 'punch_big' else ss((t - 0.5) / 0.17))   # the back heel turns out with the rear hand: the foot stays flat here, the knee does the work
    slide(-dz, bd + 0.05 * r); X.k14foot = (ff, fb)
    B.foot_ik(X.rig, 'L', X.pin['L'] + X.F * (0.17 + ff) - X.Lf * 0.03 + UP * lf, X.fyaw['L']); B.foot_ik(X.rig, 'R', X.pin['R'] - X.F * (0.20 - fb) - X.Lf * 0.03 + UP * lb_, X.fyaw['R'] - 0.35)


for _a in ('box', 'box_front', 'box_side', 'punch_big'): PRE[_a] = pre_box


def fist(s, a1=78, a2=98, a3=62):   # K14: a closed fist: every finger rolls round ONE hinge axis (taken before the roll; fingers() asks for a new axis per joint, and past 180 degrees that one flips and the fist opens again)
    _, palm = B.PP.hand_frame(X.rig, s); H = {}
    for fi in range(1, 6): UPD(); H[fi] = X.rig.pose.bones[f'finger{fi}-1.{s}'].matrix.col[1].xyz.normalized().cross(palm).normalized()
    y0 = X.rig.pose.bones[f'finger3-1.{s}'].matrix.col[1].xyz.normalized(); side = (X.rig.pose.bones[f'finger5-1.{s}'].head - X.rig.pose.bones[f'finger2-1.{s}'].head).normalized()
    for fi in range(2, 6):
        for j, d in ((1, a1), (2, a2), (3, a3)):
            UPD(); y = X.rig.pose.bones[f'finger{fi}-{j}.{s}'].matrix.col[1].xyz.normalized(); c = math.degrees(math.atan2(y.dot(palm), y.dot(y0)))   # the bend it has now, counted from the straight finger
            tot = {1: a1, 2: a1 + a2, 3: a1 + a2 + a3}[j]; c = c if c > -60 else c + 360; B.PP.rot(X.rig, f'finger{fi}-{j}.{s}', H[fi], tot - c)
    for j, d in ((1, (palm * 0.75 + y0 * 0.55 + side * 0.3)), (2, (side * 0.9 + palm * 0.35 + y0 * 0.15)), (3, (side * 0.95 - y0 * 0.2 + palm * 0.1))):   # thumb across the front of the fingers
        n = f'finger1-{j}.{s}'
        if n in X.rig.pose.bones: B.PP.aim(X.rig, n, d=d.normalized())


def a_box():
    t = X.t; l, r, tw, dz, _, lean = _bx(t); a = X.c['act']
    for n, k in (('spine05', 0.2), ('spine03', 0.35), ('spine01', 0.45)): rotw(n, UP, tw * k)
    rotw('spine03', X.Lf, lean * 0.6); rotw('spine01', X.Lf, lean * 0.4); UPD(); hc = hcw()
    big = ss(t / 0.42) * (1 - ss((t - 0.5) / 0.1)) if a == 'punch_big' else 0.0
    for s, sx, e in (('L', 1, l), ('R', -1, r)):
        S0 = wb(f'upperarm01.{s}'); g = hc + X.F * (0.20 if s == 'R' else 0.25) + X.Lf * sx * 0.095 - UP * 0.17
        x = S0 + X.F * 0.62 - X.Lf * sx * (0.10 if a != 'punch_big' else 0.05) + UP * (0.05 if a != 'punch_big' else 0.02)
        if s == 'R' and big > 0: g = g.lerp(hc - X.F * 0.02 - X.Lf * 0.17 - UP * 0.10, big)
        p = g.lerp(x, e); fd = (UP * 0.75 + X.F * 0.65 - X.Lf * sx * 0.1).normalized().lerp(X.F, ss(e * 1.4)).normalized(); pm = (-X.Lf * sx).lerp((-UP * 0.85 - X.Lf * sx * 0.3), ss(e * 1.2)).normalized()
        ik(s, palm_to_wrist(p, fd, 0.06), 1.0, fd, pm, pole=S0 - UP * 0.5 + X.Lf * sx * (0.12 + 0.35 * e + 0.4 * (big if s == 'R' else 0)) - X.F * (0.05 + 0.5 * (big if s == 'R' else 0))); fist(s)
    act([(-9, g_face())], w_head=0.85, tilt=0.4, worry=0.0, raise_=0.0)


a_box_front = a_box_side = a_punch_big = a_box
