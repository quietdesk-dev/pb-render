# K15 (12-22): new moves the K15 builders asked for (cliplib-k13/NEEDS-*.txt). Executed inside k10.py's namespace after k10acts2.py. All opt-in: only the new act names use this file.
# One-shots: ONEOFF[act] = seconds of the main part, then a loopable tail (loopFrom).
STILLBASE = ('yanked', 'sit_blast', 'dry_scoop', 'yank_front', 'faint')   # one-shots on a frozen idle pose (the idle clip would jump where its short loop wraps)
# k13body.pre: shoulders are levelled against the WORLD, which is wrong for a body in the air / on the floor
def M3w(): return X.rig.matrix_world.to_3x3()
def hang_arms(w=1.0):
    """Resting arms hang at the side of the thigh, palm in (the idle motion carries both hands in front of the crotch). Runs BEFORE the act, so an act's own hands are not touched; 15 % of the idle's movement stays."""
    for s, sx in (('L', 1), ('R', -1)):
        S0 = wb(f'upperarm01.{s}'); W = wb(f'wrist.{s}'); L = min(0.985 * ((wb(f'lowerarm01.{s}') - S0).length + (W - wb(f'lowerarm01.{s}')).length), (W - S0).length * 1.02)
        o = X.Lf * sx * 0.075 + X.F * 0.015; g = S0 + o - UP * math.sqrt(max(0.01, L * L - o.length_squared)); fd = (-UP + X.F * 0.12 + X.Lf * sx * 0.02).normalized()
        ik(s, g.lerp(W, 0.15), w, fd, (-X.Lf * sx + X.F * 0.05).normalized(), pole=S0 - UP * 0.28 - X.F * 0.30 + X.Lf * sx * 0.10)
def act_t(*a, **k):   # act() with its keys / blinks in seconds from the START of a one-shot (X.u only runs inside the tail)
    u = X.u; X.u = X.t
    try: act(*a, **k)
    finally: X.u = u
def key(t, ks):
    """Smooth keys [(t, v), ...]."""
    if t <= ks[0][0]: return ks[0][1]
    for (a, x), (b, y) in zip(ks, ks[1:]):
        if t < b: return lerp(x, y, ss((t - a) / (b - a)))
    return ks[-1][1]
def tilt_to(ang, hip):
    """The whole body turned about its left-right axis (+ = forward, face down), hips at the world point `hip`."""
    h = hipsz(); X.rig.matrix_world = Matrix.Translation(hip) @ Matrix.Rotation(math.radians(ang), 4, X.Lf) @ Matrix.Translation(-h) @ X.rig.matrix_world; UPD()
def mouth_w(out=0.05):
    """The mouth of the head as it is posed NOW (call act() first)."""
    fv = (M3w() @ B.face_vec(X.rig, 'head')).normalized(); hu = (wt('head') - wb('head')).normalized(); return hcw() + fv * (X.mouth_fwd + out) - hu * 0.085


# ---------------- s360: a dog rips the leash
ONEOFF.update({'yanked': 1.35, 'sit_blast': 0.75, 'dry_scoop': 1.6, 'yank_front': 0.5, 'faint': 1.3})


def pre_yanked(t, u):
    h = hipsz(); z0 = h.z; g = ss((t - 0.22) / 0.33)
    x = key(t, [(0.22, 0.0), (0.42, 0.30)]) if t < 0.42 else 0.30 + 1.25 * min(1.0, (t - 0.42) / 0.50) if t < 0.92 else 1.55 + 0.40 * (1 - (1 - min(1.0, (t - 0.92) / 0.42)) ** 2)
    z = key(t, [(0.22, z0), (0.40, z0 - 0.02), (0.60, 0.72), (0.92, 0.145), (0.99, 0.175), (1.08, 0.145)])
    a = key(t, [(0.22, 0.0), (0.60, 74.0), (0.92, 90.0)])
    if t < 0.22: return
    tilt_to(a, V((h.x, h.y, 0)) + X.F * x + UP * z)
    fl = pulse(t, 0.30, 0.95); ld = pulse(t, 0.92, 1.25)
    for s, k in (('L', 1.0), ('R', 0.55)): rotw(f'upperleg01.{s}', X.Lf, -14 * fl * k + 3 * g); rotw(f'lowerleg01.{s}', X.Lf, 34 * fl * k + 30 * ld * (1.4 - k) + 4 * g); rotw(f'foot.{s}', X.Lf, 58 * g)


PRE['yanked'] = pre_yanked


def a_yanked():
    t = X.t; ch = wb('spine01'); y = ss((t - 0.20) / 0.12); fl = ss((t - 0.35) / 0.2); ly = ss((t - 0.82) / 0.14); k = win(t, 0.18, 0.40, 0.06, 0.2); tr = 0.004 * per(X.u, 5.0) * ly
    rotw('spine03', X.Lf, -7 * fl - 5 * k); rotw('spine01', X.Lf, -6 * fl - 5 * k); rotw('neck01', X.Lf, -16 * k - 10 * fl); rotw('head', X.Lf, -14 * k - 8 * fl); UPD()
    S0 = wb('upperarm01.R'); rest = ch + X.F * 0.33 - X.Lf * 0.10 - UP * 0.27; d = (X.F * 0.98 - UP * lerp(0.22, 0.12, fl)).normalized()
    out = S0 + d * 0.62; out = out.lerp(V((out.x, out.y, 0.075 + tr)), ly); fd = X.F.lerp(d, y).normalized()
    ik('R', palm_to_wrist(rest.lerp(out, y), fd, 0.06), 1.0, fd, (X.Lf * (1 - 0.6 * y) - UP * 0.8 * y).normalized(), pole=S0 - UP * 0.5 - X.Lf * 0.12); fist('R')
    S1 = wb('upperarm01.L'); q0 = S1 - UP * 0.50 + X.F * 0.06 + X.Lf * 0.05; q1 = S1 - X.F * 0.34 + UP * 0.22 + X.Lf * 0.22; q2 = S1 - X.F * 0.30 + X.Lf * 0.30; q2.z = 0.075
    p = q0.lerp(q1, ss((t - 0.24) / 0.22)).lerp(q2, ly); f1 = (-UP + X.F * 0.1).lerp(-X.F + X.Lf * 0.5, fl).normalized(); ik('L', palm_to_wrist(p, f1), 1.0, f1, (-X.Lf).lerp(-UP, fl).normalized(), pole=S1 - UP * (0.4 - 0.7 * fl) + X.Lf * 0.4 - X.F * 0.1); fing('L', base=4 + 6 * ly, live=5 * (1 - ly) + 1)


def a_walk_phone():
    """Left hand: a phone in front of the chest (not baked). Right fist at belt height in front (the leash)."""
    ch = wb('spine01'); u = X.u; rotw('neck01', X.Lf, 10)
    p = ch + X.F * 0.30 + X.Lf * 0.03 - UP * 0.05; n = (-X.F * 0.75 + UP * 0.65).normalized(); fd = (-X.Lf * 0.45 + X.F * 0.35 + UP * 0.70).normalized()
    ik('L', palm_to_wrist(p, fd), 1.0, fd, n, pole=wb('upperarm01.L') - UP * 0.6 - X.F * 0.15 + X.Lf * 0.2); fing('L', base=26, perf={1: 10}, live=1)
    q = ch + X.F * 0.33 - X.Lf * 0.13 - UP * (0.27 + 0.008 * per(u, 1.9)); fr = (X.F * 0.95 + UP * 0.12).normalized(); ik('R', palm_to_wrist(q, fr, 0.06), 1.0, fr, X.Lf, pole=wb('upperarm01.R') - UP * 0.6 - X.F * 0.25 - X.Lf * 0.05); fist('R')
    act([(-9, p)], w_head=0.85, blinks=(0.4,), lid=0.15, tilt=0.8)


# ---------------- s380: something bursts in his face
def pre_blast(t, u):
    k = ss((t - 0.22) / 0.16) * (1 - 0.35 * ss((t - 0.45) / 0.3)); feet_to({s: UP * 0.075 * k * (1.0 if s == 'R' else 0.6) + X.F * 0.05 * k for s in 'LR'})


PRE['sit_blast'] = pre_blast


def a_sit_blast():
    t = X.t; k = ss((t - 0.20) / 0.18); o = pulse(t, 0.30, 0.62); tr = per(X.u, 6.5) * ss((t - 0.4) / 0.2); seat_hands()
    act_t([(-9, g_hand()), (0.2, g_face() + UP * 0.3)], w_head=0.4, lid=0.2 + 0.8 * k, raise_=0.9 * k, worry=0.6 * k, tilt=0.8 * (1 - k) + 0.6)
    for n, a in (('spine05', 9), ('spine03', 13), ('spine01', 8)): rotw(n, X.Lf, -(a * k + 0.35 * a * o) + 0.5 * tr)
    rotw('neck01', X.Lf, 5 * (1 - k) - 9 * k - 5 * o); rotw('head', X.Lf, -7 * k - 4 * o + 0.8 * tr); UPD(); hc = hcw()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); up_p = S0 + X.Lf * sx * (0.27 + 0.03 * o) + UP * (0.31 + 0.05 * o + 0.006 * tr) + X.F * 0.20; fu = (UP * 0.9 + X.Lf * sx * 0.45 + X.F * 0.1).normalized()
        if s == 'R': m = hc + X.F * (X.mouth_fwd + 0.05) - UP * 0.10; f0 = (X.F * 0.6 + X.Lf * 0.5 + UP * 0.35).normalized(); p0 = (X.Lf + UP * 0.4).normalized(); w = 1.0
        else: m = wb('finger3-1.L'); f0 = X.F; p0 = -UP; w = k
        ik(s, palm_to_wrist(m.lerp(up_p, k), f0.lerp(fu, k).normalized()), w, f0.lerp(fu, k).normalized(), (p0.lerp(X.F, k) + X.Lf * sx * 0.2 * math.sin(math.pi * k)).normalized(), pole=S0 - UP * 0.5 + X.Lf * sx * (0.15 + 0.35 * k) + X.F * 0.1)
        fing(s, base=(40 if s == 'R' else 0) * (1 - k) - 14 * k, perf={1: -15 * (1 - k) - 12 * k, 2: -6 * k, 5: 5 * k}, live=2)


# ---------------- s327
def a_dry_scoop():
    """Right hand: a scoop to the open mouth, the head tips back, down again (scoop at hands.R, not baked)."""
    t = X.t; w = win(t, 0.12, 1.02, 0.36, 0.42); b = win(t, 0.46, 0.98, 0.18, 0.28); ch = wb('spine01')
    act_t([(-9, g_face()), (0.1, g_hand()), (0.45, g_face() + UP * 0.9), (1.25, g_face() + UP * 0.12)], w_head=0.35, blinks=(1.3,), lid=0.55 * b, raise_=0.35, tilt=0.5)
    rotw('spine01', X.Lf, -5 * b); rotw('neck01', X.Lf, -13 * b); rotw('head', X.Lf, -13 * b - 3 * w)
    if 'jaw' in X.rig.pose.bones: rotw('jaw', X.Lf, 12 * b)
    UPD(); rest = ch + X.F * 0.27 - X.Lf * 0.09 - UP * 0.15; p = rest.lerp(mouth_w(0.045) + UP * 0.012, w)
    fd = (X.F * 0.7 + X.Lf * 0.45 + UP * 0.1).lerp(X.Lf * 0.75 + UP * 0.30 - X.F * 0.35, w).normalized(); pm = (X.Lf * 0.5 + UP * 0.6).lerp(-X.F * 0.75 + UP * 0.35 - X.Lf * 0.2, w).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, pm, pole=wb('upperarm01.R') - UP * 0.55 + X.F * 0.15 - X.Lf * (0.2 + 0.1 * w)); fing('R', base=44, perf={1: -15}, live=1); fing('L')


def pre_cough_fist(t, u): slide(-0.07, -0.10); rotw('root', X.Lf, 14); feet_to()


PRE['cough_fist'] = pre_cough_fist


def a_cough_fist():
    """Two hard coughs a loop into the right fist, left hand on the knee."""
    u = X.u; T = X.Tp; c = max(pulse(u, 0.10, 0.48), pulse(u, 0.70, 1.08)); rotw('spine05', X.Lf, 5); rotw('spine03', X.Lf, 9 + 9 * c); rotw('spine01', X.Lf, 5 + 7 * c)
    act([(-9, g_down() + X.F * 0.45)], w_head=0.35, blinks=(), lid=0.35 + 0.6 * c, worry=0.9, tilt=0.8); rotw('head', X.Lf, 5 * c); UPD()
    fd = (X.Lf * 0.8 + UP * 0.45 + X.F * 0.1).normalized(); ik('R', palm_to_wrist(mouth_w(0.035) - UP * 0.02, fd, 0.06), 1.0, fd, (-X.F * 0.8 - UP * 0.2).normalized(), pole=wb('upperarm01.R') - UP * 0.5 + X.F * 0.1 - X.Lf * 0.15); fist('R')
    a, b = wb('upperleg01.L'), wb('lowerleg01.L'); d = (b - a).normalized(); n = (X.F - d * X.F.dot(d)).normalized(); fl = (d + X.Lf * -0.25).normalized(); ik('L', palm_to_wrist(a.lerp(b, 0.80) + n * 0.10, fl), 1.0, fl, -n, pole=wb('upperarm01.L') + X.Lf * 0.35 - X.F * 0.3); fing('L', base=18, live=1.5)


def a_doc_screen():
    """The left arm points at a screen (up, ahead), the right hand lies open: he explains it."""
    u = X.u; T = X.Tp; ch = wb('spine01'); S1 = wb('upperarm01.L'); d = (X.F * 0.80 + UP * 0.46 + X.Lf * 0.10).normalized(); tg = S1 + d * (0.55 + 0.012 * per(u, 1.0)) + UP * 0.012 * per(u, 0.6)
    ik('L', palm_to_wrist(tg, d), 1.0, d, (-UP * 0.8 - X.Lf * 0.5), pole=S1 - UP * 0.5 + X.Lf * 0.2); fing('L', base=0, perf={2: -8, 3: 104, 4: 108, 5: 108, 1: 46}, live=1.2)
    p = ch + X.F * (0.34 + 0.02 * per(u, 0.8)) - X.Lf * 0.13 - UP * (0.08 - 0.02 * per(u, 0.8, 1.2)); fd = (X.F * 0.9 + X.Lf * 0.1 + UP * 0.12).normalized(); ik('R', palm_to_wrist(p, fd), 1.0, fd, (UP + X.F * 0.1 + X.Lf * 0.25), pole=wb('upperarm01.R') - UP * 0.6 - X.F * 0.2); fing('R', base=-4, live=4); talkjaw()
    scr = hcw() + X.F * 1.4 + UP * 0.55 + X.Lf * 0.2; pat = hcw() + X.F * 1.2 - UP * 0.35 - X.Lf * 0.3; act([(-9, scr), (0.35 * T, pat), (0.70 * T, scr)], w_head=0.75, blinks=(0.33 * T, 0.72 * T), raise_=0.45, tilt=1.5, nods=(0.5 * T,))


# ---------------- s330 / s334: the driver seen through the windshield
def wheel(turn):
    """Both hands on a rim (0.196 m radius, tilted) at 10 and 2; turn = degrees to the DRIVER'S left. The hub stays put (the first pose fixes it)."""
    if not hasattr(X, 'hub'): X.hub = wb('spine01') + X.F * 0.36 - UP * 0.10
    U = (UP * 0.90 + X.F * 0.43).normalized(); X.hubU = U
    for s, a0 in (('R', 30.0), ('L', 150.0)):
        a = math.radians(a0 + turn); rad = (-X.Lf * math.cos(a) + U * math.sin(a)).normalized(); p = X.hub + rad * 0.196; fd = (X.F * 0.95 + UP * 0.18).normalized(); sx = 1 if s == 'L' else -1
        ik(s, palm_to_wrist(p + rad * 0.022, fd, 0.07), 1.0, fd, -rad, pole=wb(f'upperarm01.{s}') - UP * 0.55 + X.Lf * sx * 0.22); fing(s, base=92, perf={1: -42}, live=0.6)


def a_drive_front():
    u = X.u; T = X.Tp; seat_hands(); wheel(6 * per(u, 0.5) + 2.5 * per(u, 1.0, 0.8)); rotw('spine03', X.F, 0.8 * per(u, 0.5))
    act([(-9, g_cam()), (0.40 * T, g_cam() + X.Lf * 1.6), (0.65 * T, g_cam())], w_head=0.7, blinks=(0.25 * T, 0.8 * T), raise_=0.25, tilt=1.0)


def a_yank_front():
    t = X.t; seat_hands(); wheel(0.0); k = ss((t - 0.15) / 0.28); o = pulse(t, 0.36, 0.62); tr = 1.2 * per(X.u, 4.0) * k
    rotw('spine05', X.F, -3 * k); rotw('spine03', X.F, -6 * k - 2 * o); rotw('spine01', X.F, -3 * k)
    for s, sx in (('R', -1), ('L', 1)): rotw(f'clavicle.{s}', X.F, sx * -7 * k)
    UPD(); wheel(90 * k + 5 * o + tr); act_t([(-9, g_cam())], w_head=0.8, blinks=(), raise_=k, worry=0.7 * k, tilt=0.4)


# ---------------- s343: shakes a machine
def pre_shake(t, u): r = per(u, 1.0); X.rock = r; slide(-0.07 - 0.012 * abs(r), 0.04 + 0.10 * r); rotw('root', X.Lf, 9 + 3 * r); feet_to({'L': X.F * 0.20, 'R': -X.F * 0.24 - X.Lf * 0.03})


PRE['shake_machine'] = pre_shake


def a_shake_machine():
    u = X.u; r = X.rock; c = X.root_w + X.F * (0.62 + 0.045 * per(u, 1.0, -0.6)); c.z = 1.20; rotw('spine03', X.Lf, 5 + 3 * r)
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.75 + UP * 0.55).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * 0.25, fd), 1.0, fd, (-X.Lf * sx * 0.75 + X.F * 0.45).normalized(), pole=wb(f'upperarm01.{s}') - UP * 0.5 + X.Lf * sx * 0.2); fing(s, base=62, perf={1: -20}, live=0.8)
    act([(-9, c + X.F * 0.6 + UP * 0.1)], w_head=0.6, blinks=(), lid=0.35, worry=1.0, tilt=1.0)


# ---------------- s335: faints backwards
def pre_faint(t, u):
    h = hipsz(); z0 = h.z; bk = ss(t / 0.42); f = ss((t - 0.30) / 0.62); z = key(t, [(0.0, z0), (0.42, z0 - 0.20), (0.90, 0.125), (0.97, 0.15), (1.06, 0.125)]); a = 6 * bk * (1 - f) - 90 * f
    tilt_to(a, V((h.x, h.y, 0)) - X.F * (0.02 * bk + 0.56 * f) + UP * z); hp = hipsz(); Mi = X.rig.matrix_world.inverted()
    for s, sx in (('L', 1), ('R', -1)):
        L = PP.LEG[s]; an = X.pin[s] + X.F * (0.10 * f) + X.Lf * sx * 0.06 * f; an.z = lerp(X.pin[s].z, 0.065, f); q = V((hp.x, hp.y, 0)) + X.Lf * sx * 0.12
        PP.two_bone(X.rig, *L, Mi @ an, Mi @ (hp + X.F * (1.0 - 0.4 * f) + UP * (0.9 * f) + X.Lf * sx * (0.1 + 0.25 * f)))
        rest3 = B.rig_data(X.rig)['rest'][f'foot.{s}'].to_3x3(); w = X.rig.matrix_world; PP.set_rot(X.rig, f'foot.{s}', Matrix.Rotation(sx * math.radians(-22 * f) * -1, 3, 'Z') @ rest3)


PRE['faint'] = pre_faint


def a_faint():
    t = X.t; bk = ss(t / 0.42); f = ss((t - 0.30) / 0.62); ld = ss((t - 0.80) / 0.16); br = per(X.u, 1.0) * ld; rotw('spine03', X.Lf, 10 * bk * (1 - f)); rotw('neck01', X.Lf, 12 * bk * (1 - f) - 5 * pulse(t, 0.5, 0.95)); rotw('spine01', X.Lf, -0.5 * br); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 - UP * 0.50 + X.F * 0.05 + X.Lf * sx * 0.06; q1 = S0 + X.F * 0.38 + UP * 0.12 + X.Lf * sx * 0.16; q2 = S0 + X.Lf * sx * 0.42 + X.F * (0.18 if s == 'R' else -0.10); q2.z = 0.055
        p = q0.lerp(q1, win(t, 0.34, 0.72, 0.28, 0.24)).lerp(q2, ld); fd = (-UP + X.F * 0.15).lerp(X.F + UP * 0.3, win(t, 0.34, 0.72, 0.28, 0.24)).lerp(X.Lf * sx + X.F * (0.3 if s == 'R' else -0.2), ld).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * sx).lerp(UP, ld).normalized() if ld < 0.98 else UP, pole=S0 + X.Lf * sx * 0.3 - X.F * 0.3 * (1 - ld) - UP * 0.3 * (1 - ld) + X.F * 0.35 * ld); fing(s, base=14, live=1.0)
    B.lids(X.rig, ss((t - 0.05) / 0.3)); B.brows(X.P, 0.2, 0.2)
