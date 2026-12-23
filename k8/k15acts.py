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
def mouth_w(out=0.07):
    """Where the CARTOON mouth is (the same spot as in the approved drink clips): the drawn head does not tip with the 3D head."""
    return hcw() + X.F * (X.mouth_fwd + out) - UP * 0.11 - X.Lf * 0.02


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
        S0 = wb(f'upperarm01.{s}'); up_p = S0 + X.Lf * sx * (0.17 + 0.03 * o) + UP * (0.23 + 0.05 * o + 0.006 * tr) + X.F * 0.14; fu = (UP * 0.9 + X.Lf * sx * 0.45 + X.F * 0.1).normalized()
        if s == 'R': m = hc + X.F * (X.mouth_fwd + 0.05) - UP * 0.10; f0 = (X.F * 0.6 + X.Lf * 0.5 + UP * 0.35).normalized(); p0 = (X.Lf + UP * 0.4).normalized(); w = 1.0
        else: m = wb('finger3-1.L'); f0 = X.F; p0 = -UP; w = k
        ik(s, palm_to_wrist(m.lerp(up_p, k), f0.lerp(fu, k).normalized()), w, f0.lerp(fu, k).normalized(), (p0.lerp(X.F, k) + X.Lf * sx * 0.2 * math.sin(math.pi * k)).normalized(), pole=S0 - UP * 0.5 + X.Lf * sx * (0.15 + 0.35 * k) + X.F * 0.1)
        fing(s, base=(40 if s == 'R' else 0) * (1 - k) - 14 * k, perf={1: -15 * (1 - k) - 12 * k, 2: -6 * k, 5: 5 * k}, live=2)


# ---------------- s327
def a_dry_scoop():
    """Right hand: a scoop to the open mouth, the head tips back, down again (scoop at hands.R, not baked)."""
    t = X.t; w = win(t, 0.12, 1.02, 0.36, 0.42); b = win(t, 0.46, 0.98, 0.18, 0.28); ch = wb('spine01')
    act_t([(-9, g_face()), (0.1, g_hand()), (0.45, g_face() + UP * 0.9), (1.25, g_face() + UP * 0.12)], w_head=0.35, blinks=(1.3,), lid=0.55 * b, raise_=0.35, tilt=0.5)
    rotw('spine01', X.Lf, -5 * b); rotw('neck01', X.Lf, -9 * b); rotw('head', X.Lf, -8 * b - 2 * w)
    if 'jaw' in X.rig.pose.bones: rotw('jaw', X.Lf, 12 * b)
    UPD(); rest = ch + X.F * 0.27 - X.Lf * 0.09 - UP * 0.15; p = rest.lerp(mouth_w(0.07) + UP * 0.02 * b, w)
    fd = (X.F * 0.7 + X.Lf * 0.45 + UP * 0.1).lerp(X.Lf * 0.75 + UP * 0.30 - X.F * 0.35, w).normalized(); pm = (X.Lf * 0.5 + UP * 0.6).lerp(-X.F * 0.75 + UP * 0.35 - X.Lf * 0.2, w).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, pm, pole=wb('upperarm01.R') - UP * 0.55 + X.F * 0.15 - X.Lf * (0.2 + 0.1 * w)); fing('R', base=44, perf={1: -15}, live=1); fing('L')


def pre_cough_fist(t, u): slide(-0.07, -0.10); rotw('root', X.Lf, 14); feet_to()


PRE['cough_fist'] = pre_cough_fist


def a_cough_fist():
    """Two hard coughs a loop into the right fist, left hand on the knee."""
    u = X.u; T = X.Tp; c = max(pulse(u, 0.10, 0.48), pulse(u, 0.70, 1.08)); rotw('spine05', X.Lf, 5); rotw('spine03', X.Lf, 9 + 9 * c); rotw('spine01', X.Lf, 5 + 7 * c)
    act([(-9, g_down() + X.F * 0.45)], w_head=0.35, blinks=(), lid=0.35 + 0.6 * c, worry=0.9, tilt=0.8); rotw('head', X.Lf, 5 * c); UPD()
    fd = (X.Lf * 0.8 + UP * 0.45 + X.F * 0.1).normalized(); ik('R', palm_to_wrist(mouth_w(0.06), fd, 0.06), 1.0, fd, (-X.F * 0.8 - UP * 0.2).normalized(), pole=wb('upperarm01.R') - UP * 0.5 + X.F * 0.1 - X.Lf * 0.15); fist('R')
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
    if not hasattr(X, 'hub'): X.hub = wb('spine01') + X.F * 0.36 - UP * 0.14
    U = (UP * 0.90 + X.F * 0.43).normalized(); X.hubU = U
    for s, a0 in (('R', 30.0), ('L', 150.0)):
        a = math.radians(a0 + turn); rad = (-X.Lf * math.cos(a) + U * math.sin(a)).normalized(); p = X.hub + rad * 0.180; fd = (X.F * 0.95 + UP * 0.18).normalized(); sx = 1 if s == 'L' else -1
        ik(s, palm_to_wrist(p + rad * 0.006, fd, 0.07), 1.0, fd, -rad, pole=wb(f'upperarm01.{s}') - UP * 0.55 + X.Lf * sx * 0.22); fing(s, base=92, perf={1: -42}, live=0.6)


def a_drive_front():
    u = X.u; T = X.Tp; seat_hands(); wheel(6 * per(u, 0.5) + 2.5 * per(u, 1.0, 0.8)); rotw('spine03', X.F, 0.8 * per(u, 0.5))
    act([(-9, g_cam()), (0.40 * T, g_cam() + X.Lf * 1.6), (0.65 * T, g_cam())], w_head=0.7, blinks=(0.25 * T, 0.8 * T), raise_=0.25, tilt=1.0)


def a_yank_front():
    t = X.t; seat_hands(); wheel(0.0); k = ss((t - 0.15) / 0.28); o = pulse(t, 0.36, 0.62); tr = 1.2 * per(X.u, 4.0) * k
    rotw('spine05', X.F, -3 * k); rotw('spine03', X.F, -6 * k - 2 * o); rotw('spine01', X.F, -3 * k)
    for s, sx in (('R', -1), ('L', 1)): rotw(f'clavicle.{s}', X.F, sx * -7 * k)
    UPD(); wheel(90 * k + 5 * o + tr); act_t([(-9, g_cam())], w_head=0.8, blinks=(), raise_=k, worry=0.7 * k, tilt=0.4)


# ---------------- s343: shakes a machine
def pre_shake(t, u): r = per(u, 1.0); X.rock = r; slide(-0.07 - 0.012 * abs(r), 0.04 + 0.10 * r); rotw('root', X.Lf, 4 + 2 * r); feet_to({'L': X.F * 0.20, 'R': -X.F * 0.24 - X.Lf * 0.03})


PRE['shake_machine'] = pre_shake


def a_shake_machine():
    u = X.u; r = X.rock; c = X.root_w + X.F * (0.60 + 0.045 * per(u, 1.0, -0.6)); c.z = 1.00; rotw('spine03', X.Lf, 5 + 3 * r)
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
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * sx).lerp(UP, ld).normalized() if ld < 0.98 else UP, pole=S0 + X.Lf * sx * (0.3 + 0.15 * f) - (X.F * 0.3 + UP * 0.3) * (1 - f) + (X.F * 0.2 + UP * 0.12) * f); fing(s, base=14, live=1.0)
    B.lids(X.rig, ss((t - 0.05) / 0.3)); B.brows(X.P, 0.2, 0.2)


# ================================================================ 12-22 afternoon: s333 s413 s388 s406 s329
STILLBASE += ('fall_air', 'climb', 'lean_reach', 'dive', 'sink', 'sit_fall', 'rake_hit', 'pull_chair')
NOHANG = ('yanked', 'faint', 'fall_air', 'climb', 'dive', 'sink', 'sit_fall')   # hang_arms() makes no sense here (k10.py)
ONEOFF.update({'fall_air': 0.6, 'lean_reach': 0.8, 'dive': 14 / 15, 'sit_fall': 17 / 15, 'rake_hit': 16 / 15, 'pull_chair': 14 / 15})


def axes(ang):
    """The body's own up / forward after tilt_to(ang)."""
    a = math.radians(ang); return UP * math.cos(a) + X.F * math.sin(a), X.F * math.cos(a) - UP * math.sin(a)
def leg(s, ank, knee, toe, raw=False):
    """Ankle at a world point, the knee toward `knee` (a direction from the hip joint), the SOLE along `toe` (raw: the foot bone itself; it slants down from the ankle to the ball)."""
    Mi = X.rig.matrix_world.inverted(); h = wb(f'upperleg01.{s}'); PP.two_bone(X.rig, *PP.LEG[s], Mi @ ank, Mi @ (h + V(knee))); UPD(); d = V(toe).normalized()
    if not raw: r = PP.RS(X.rig)[f'foot.{s}']; r = r[2] - r[1]; d = Matrix.Rotation(math.atan2(-r.z, math.hypot(r.x, r.y)), 3, getattr(X, 'side_ax', None) or X.Lf) @ d
    PP.aim(X.rig, f'foot.{s}', d=(M3i() @ d).normalized())


# ---------------- s333: falls backwards off a ladder (in the air, on the spot)
def pre_fall_air(t, u):
    k = ss((t - 0.14) / 0.42); a = -44 * k + 3 * per(u, 1.8) * k; tilt_to(a, hipsz() + UP * 0.30); U, W = axes(a)
    for s, sx in (('L', 1), ('R', -1)):
        h = wb(f'upperleg01.{s}'); p = per(u, 1.8, 0.0 if s == 'L' else math.pi); q = per(u, 1.8, 1.57 if s == 'L' else 1.57 + math.pi)
        an = h - U * lerp(0.76, 0.52 + 0.11 * q, k) + W * lerp(0.03, 0.27 + 0.20 * p, k) + X.Lf * sx * 0.05 * k; leg(s, an, W * 0.9 + U * 0.25 + X.Lf * sx * 0.12, W * (0.9 - 0.4 * k) - U * (0.2 + 0.6 * k))


PRE['fall_air'] = pre_fall_air


def a_fall_air():
    t = X.t; u = X.u; k = ss((t - 0.14) / 0.42); w = ss((t - 0.22) / 0.26); U, W = axes(-44 * k); rotw('spine03', X.Lf, -9 * k); rotw('spine01', X.Lf, -7 * k); rotw('neck01', X.Lf, 12 * k); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); ph = per(u, 1.8, 0.0 if s == 'R' else 2.4); qh = per(u, 1.8, 1.57 if s == 'R' else 1.57 + 2.4)
        g0 = S0 + X.F * 0.50 + UP * (0.08 + 0.05 * pulse(t, 0.0, 0.2)) - X.Lf * sx * 0.02; g1 = S0 + X.Lf * sx * 0.30 + U * (0.26 + 0.17 * qh) + W * (0.12 + 0.24 * ph)
        d = (g1 - S0).normalized(); fd = (X.F + UP * 0.2).lerp(d, w).normalized(); ik(s, palm_to_wrist(g0.lerp(g1, w), fd), 1.0, fd, (-UP).lerp(W, w).normalized(), pole=S0 + X.Lf * sx * 0.40 - W * 0.25 - U * 0.15); fing(s, base=20 * (1 - w) - 14 * w, perf={1: -14 * w, 2: -6 * w, 5: 5 * w}, live=2)
    act_t([(-9, g_face()), (0.2, g_face() + UP * 0.6)], w_head=0.4, blinks=(), raise_=1.0, worry=0.7, tilt=1.0)


# ---------------- s333: climbs a ladder on the spot (75 degrees, rungs 0.30 m apart, 0.6 m a loop)
LAD = 0.268
def _rung(ph, lo, hi):   # limb phase 0..1: holds a rung (it sinks at the climbing speed), then swings up to the next -> (height, swing 0..1)
    ph %= 1.0; H = 0.65
    if ph < H: return lerp(hi, lo, ph / H), 0.0
    k = (ph - H) / (1 - H); return lerp(lo, hi, ss(k)), math.sin(math.pi * k)
def ladder(z): return X.root_w + X.F * (0.17 + LAD * z) + UP * z


def pre_climb(t, u):
    ph = u / X.Tp; rotw('root', X.Lf, 9); slide(-0.02 + 0.010 * per(u, 1.7), -0.02)
    for s, o in (('L', 0.0), ('R', 0.5)):
        sx = 1 if s == 'L' else -1; z, k = _rung(ph + o, 0.09, 0.48); a = ladder(z) - X.F * (0.115 + 0.10 * k) + X.Lf * sx * 0.10; leg(s, a, X.F * 0.9 + UP * 0.1 + X.Lf * sx * 0.30, X.F - UP * (0.12 + 0.5 * k))


PRE['climb'] = pre_climb


def a_climb():
    u = X.u; ph = u / X.Tp; rotw('spine03', UP, 4 * per(u, 0.83)); rotw('neck01', X.Lf, -10); UPD()
    for s, o in (('R', 0.0), ('L', 0.5)):
        sx = 1 if s == 'L' else -1; z, k = _rung(ph + o + 0.06, 1.16, 1.55); p = ladder(z) - X.F * 0.11 * k + X.Lf * sx * 0.15; fd = (X.F * 0.75 + UP * 0.60).normalized()
        ik(s, palm_to_wrist(p, fd, 0.08), 1.0, fd, (X.F * 0.60 - UP * 0.75).normalized(), pole=wb(f'upperarm01.{s}') - UP * 0.5 + X.Lf * sx * 0.25 - X.F * 0.05); fing(s, base=92 - 62 * k, perf={1: -42}, live=0.5)
    act([(-9, g_face() + UP * 0.9)], w_head=0.6, blinks=(0.5,), raise_=0.2, tilt=0.8)


# ---------------- s333: leans far out to the side of the ladder
def pre_lean(t, u):
    k = ss((t - 0.10) / 0.62); tr = 0.5 * per(u, 6.0) * k; rotw('root', X.Lf, 3 + 27 * k + 0.4 * tr); slide(-0.03 - 0.05 * k, 0.14 * k)
    B.foot_ik(X.rig, 'L', X.pin['L'] + X.F * 0.10, X.fyaw['L']); r = X.pin['R'] - X.F * (0.08 + 0.34 * k) + UP * (0.20 * k + 0.004 * tr); leg('R', r, X.F * 0.8 - UP * 0.7, X.F * (1 - 0.75 * k) - UP * (0.12 + 0.9 * k)) if k > 0.02 else B.foot_ik(X.rig, 'R', r, X.fyaw['R'])


PRE['lean_reach'] = pre_lean


def a_lean_reach():
    t = X.t; k = ss((t - 0.10) / 0.62); tr = per(X.u, 6.0) * k; rotw('spine05', X.Lf, 5 * k); rotw('spine03', X.Lf, 10 * k); rotw('spine01', X.Lf, 5 * k); rotw('neck01', X.Lf, -12 * k); rotw('head', X.Lf, -8 * k); UPD()
    S0 = wb('upperarm01.R'); d = (X.F * 0.95 + UP * 0.26).normalized(); q0 = S0 + X.F * 0.26 - UP * 0.24; p = q0.lerp(S0 + d * 0.63, k) + UP * 0.006 * tr; fd = (X.F + UP * 0.1).lerp(d, k).normalized()
    ik('R', palm_to_wrist(p, fd), 1.0, fd, (X.Lf * 0.7 - UP * 0.7).normalized(), pole=S0 - UP * 0.5 - X.Lf * 0.1); fing('R', base=14 - 18 * k, perf={1: -10}, live=2.5)
    r = X.root_w + X.F * 0.40 + X.Lf * 0.13; r.z = 1.08; fl = (X.F * 0.9 + UP * 0.15).normalized(); ik('L', palm_to_wrist(r, fl, 0.07), 1.0, fl, (-UP + X.F * 0.15).normalized(), pole=wb('upperarm01.L') - UP * 0.45 + X.Lf * 0.3 - X.F * 0.2); fing('L', base=85, perf={1: -40}, live=0.5)
    act_t([(-9, g_hand()), (0.3, g_hand() + X.F * 0.7)], w_head=0.5, blinks=(), worry=0.5 * k, raise_=0.4, tilt=0.6)


# ---------------- s413: runs up and dives head first
def _dive(t): return key(t, [(0.0, 8.0), (0.20, 26.0), (0.47, 82.0), (14 / 15, 124.0)])


def pre_dive(t, u):
    h = hipsz(); z0 = h.z; f = min(t, 14 / 15); x = 0.36 * f / 0.20 if f < 0.20 else 0.36 + 2.1 * (f - 0.20); z = key(f, [(0.0, z0 - 0.03), (0.12, z0 - 0.09), (0.20, z0 - 0.02)]) if f < 0.20 else z0 - 0.02 + 1.75 * (f - 0.20) - 2.75 * (f - 0.20) ** 2
    a = _dive(f); tilt_to(a, V((h.x, h.y, 0)) + X.F * x + UP * z); U, W = axes(a); k = ss((f - 0.18) / 0.20); j = ss((f - 0.10) / 0.24)
    for s, sx in (('L', 1), ('R', -1)):
        hj = wb(f'upperleg01.{s}'); air = hj - U * 0.80 - W * 0.02 - X.Lf * sx * 0.045
        if s == 'L': g = X.pin['L'] + X.F * 0.24 + UP * 0.03 * ss((f - 0.12) / 0.08); w = k; toe = X.F.lerp(-U, k)   # the last push-off foot
        else: g = hj - X.F * 0.40 - UP * 0.50; w = j; toe = (-UP * 0.8 - X.F * 0.4).lerp(-U, j)
        leg(s, g.lerp(air, w), (X.F * 0.6 - UP * 0.4).lerp(W * 0.5 - U * 0.5, w), toe)


PRE['dive'] = pre_dive


def a_dive():
    t = min(X.t, 14 / 15); U, W = axes(_dive(t)); k = ss((t - 0.10) / 0.24); rotw('spine03', X.Lf, 6 * (1 - k) - 3 * k); rotw('neck01', X.Lf, -8 * (1 - k) + 4 * k); UPD(); M = (wb('upperarm01.L') + wb('upperarm01.R')) / 2
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 + (X.F * 0.30 - UP * 0.02 if s == 'R' else -X.F * 0.20 - UP * 0.30) + X.Lf * sx * 0.03; q1 = M + U * 0.70 + W * 0.10 + X.Lf * sx * 0.055; p = q0.lerp(q1, k) + W * 0.22 * math.sin(math.pi * k)
        d = (q1 - S0).normalized(); fd = (X.F * 0.8 + UP * 0.4 if s == 'R' else -UP * 0.8 + X.F * 0.2).normalized().lerp(d, k).normalized(); ik(s, palm_to_wrist(p, fd), 1.0, fd, (-X.Lf * sx).lerp(-W, k).normalized(), pole=S0 + X.Lf * sx * 0.35 * k - UP * 0.4 * (1 - k) - W * 0.1 + U * 0.2 * k); fing(s, base=50 * (1 - k), live=0.6)
    act_t([(-9, wb('head') + U * 1.5 + W * 0.6)], w_head=0.25, blinks=(), lid=0.5 * k, tilt=0.4)


# ---------------- s413: hangs in the water, seen from the front
def pre_sink(t, u):
    slide(0.35 + 0.025 * per(u, 0.5), 0.0); rotw('root', X.F, 2.5 * per(u, 0.5, 0.7))
    for s, sx in (('L', 1), ('R', -1)):
        h = wb(f'upperleg01.{s}'); p = per(u, 1.0, 0.0 if s == 'L' else math.pi); q = per(u, 1.0, 1.57 if s == 'L' else 1.57 + math.pi); leg(s, h - UP * (0.62 + 0.09 * q) + X.F * (-0.10 + 0.20 * p) + X.Lf * sx * 0.07, X.F * 0.9 - UP * 0.35 + X.Lf * sx * 0.22, X.F * 0.35 - UP * 0.9)


PRE['sink'] = pre_sink


def a_sink():
    u = X.u; T = X.Tp
    for s, sx in (('R', -1), ('L', 1)): rotw(f'clavicle.{s}', X.F, sx * -7)
    rotw('spine03', X.F, 2.5 * per(u, 0.5, 2.0)); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); o = 0.0 if s == 'R' else 0.7; p = S0 + X.Lf * sx * (0.45 + 0.05 * per(u, 1.0, 1.2 + o)) - UP * (0.04 - 0.16 * per(u, 1.0, o)) + X.F * (0.16 + 0.06 * per(u, 1.0, 1.57 + o))
        fd = (X.Lf * sx * 0.9 + X.F * 0.25 - UP * 0.30 * per(u, 1.0, 1.57 + o)).normalized(); ik(s, palm_to_wrist(p, fd), 1.0, fd, (-UP + X.F * 0.3).normalized(), pole=S0 + X.Lf * sx * 0.35 - UP * 0.35 - X.F * 0.15); fing(s, base=-4, perf={1: -10, 5: 4}, live=3)
    act([(-9, g_cam() + UP * 0.6), (0.5 * T, g_cam() + UP * 0.2)], w_head=0.6, blinks=(0.4 * T,), raise_=0.9, worry=0.9, tilt=2.0)


# ---------------- s388: sits down and there is no chair
def _sitfall(t): return key(t, [(0.0, 0.0), (0.38, 22.0), (0.50, 16.0), (0.70, -30.0), (1.05, -14.0)])


def pre_sit_fall(t, u):
    h = hipsz(); z0 = h.z; z = key(t, [(0.0, z0), (0.42, 0.47)]) if t < 0.42 else key(t, [(0.60, 0.13), (0.66, 0.13), (0.74, 0.17), (0.84, 0.13)]) if t >= 0.60 else lerp(0.47, 0.13, ((t - 0.42) / 0.18) ** 1.4)
    b = key(t, [(0.0, 0.0), (0.42, 0.30), (0.66, 0.42)]); rk = 1.5 * per(u, 1.0) * ss((t - 1.0) / 0.2); tilt_to(_sitfall(t) + rk, V((h.x, h.y, 0)) - X.F * b + UP * z); hp = hipsz(); fl = ss((t - 0.44) / 0.14); st = ss((t - 0.78) / 0.24)
    for s, sx in (('L', 1), ('R', -1)):
        g = X.pin[s] + X.F * 0.02; up_ = V((hp.x, hp.y, 0)) + X.F * (0.66 if s == 'R' else 0.60) + X.Lf * sx * 0.12 + UP * (0.40 if s == 'R' else 0.32); dn = V((hp.x, hp.y, X.pin[s].z)) + X.F * (0.56 if s == 'R' else 0.46) + X.Lf * sx * 0.13
        leg(s, g.lerp(up_, fl).lerp(dn, st), X.F * 0.7 + UP * (0.25 + 0.5 * fl) + X.Lf * sx * 0.12, X.F + UP * (0.7 * fl * (1 - st) - 0.12 * (1 - fl)) - UP * 0.10 * st)


PRE['sit_fall'] = pre_sit_fall


def a_sit_fall():
    t = X.t; fl = ss((t - 0.42) / 0.14); st = ss((t - 0.76) / 0.22); sd = ss((t - 0.05) / 0.3); hp = hipsz(); r = per(X.u, 1.0) * st; rotw('spine03', X.Lf, 5 * sd * (1 - fl) + 6 * st); rotw('neck01', X.Lf, -10 * st - 6 * fl); rotw('head', X.Lf, -12 * st - 1.5 * r); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 - UP * 0.50 + X.F * 0.06 + X.Lf * sx * 0.05; q1 = S0 - UP * 0.40 + X.F * 0.24 + X.Lf * sx * 0.03; q2 = S0 + X.F * 0.40 + UP * 0.30 + X.Lf * sx * 0.10
        if s == 'R': q3 = hp - X.F * 0.13 - X.Lf * 0.13 + UP * 0.10; f3 = (-UP * 0.75 - X.F * 0.25 + X.Lf * 0.45).normalized(); p3 = (X.F * 0.9 + X.Lf * 0.3).normalized()
        else: q3 = V((hp.x, hp.y, 0.035)) - X.F * 0.36 + X.Lf * 0.20; f3 = (-X.F * 0.9 + X.Lf * 0.3).normalized(); p3 = -UP
        p = q0.lerp(q1, sd).lerp(q2, fl).lerp(q3, st); f0 = (-UP * 0.9 + X.F * 0.3).lerp(X.F * 0.5 + UP * 0.8, fl).normalized().lerp(f3, st).normalized(); pm = (-X.Lf * sx).lerp(-UP + X.F * 0.4, fl).lerp(p3, st).normalized()
        ik(s, palm_to_wrist(p, f0), 1.0, f0, pm, pole=S0 - X.F * (0.45 * st + 0.1) - UP * 0.4 + X.Lf * sx * (0.15 + 0.15 * st)); fing(s, base=10 * (1 - fl) - 10 * fl * (1 - st) + 4 * st, live=2)
    act_t([(-9, g_face()), (0.45, g_face() + UP * 0.6)], w_head=0.35, blinks=(), lid=0.75 * st, raise_=0.9 * fl * (1 - st), worry=st, tilt=0.8)


def pre_pull_chair(t, u):
    k = ss((t - 0.34) / 0.30); sn = ss(t / 0.25); X.pk = k; slide(-0.05 * sn - 0.03 * pulse(t, 0.3, 0.7), -0.27 * k); rotw('root', X.Lf, 9 * sn + 3 * k)
    st = ss((t - 0.32) / 0.26); feet_to({'R': -X.F * 0.42 * st + UP * 0.05 * pulse(t, 0.32, 0.58), 'L': X.F * 0.03})


PRE['pull_chair'] = pre_pull_chair


def a_pull_chair():
    t = X.t; k = X.pk; rotw('spine05', X.Lf, 5); rotw('spine03', X.Lf, 9); rotw('spine01', X.Lf, 5); rotw('neck01', X.Lf, -4); UPD(); c = X.root_w + X.F * (0.47 - 0.50 * k); c.z = 0.88
    for s, sx in (('R', -1), ('L', 1)):
        fd = (X.F * 0.85 - UP * 0.45).normalized(); ik(s, palm_to_wrist(c + X.Lf * sx * 0.16, fd, 0.07), 1.0, fd, (-UP * 0.85 - X.F * 0.45).normalized(), pole=wb(f'upperarm01.{s}') - X.F * 0.45 - UP * 0.35 + X.Lf * sx * 0.12); fing(s, base=78, perf={1: -35}, live=0.5)
    act_t([(-9, g_face() - UP * 0.35)], w_head=0.6, blinks=(0.9,), lid=0.25, raise_=0.3, tilt=0.8)


# ---------------- s406: steps on a rake
def pre_rake_hit(t, u):
    st = ss(t / 0.33); hit = ss((t - 0.52) / 0.11); b = ss((t - 0.84) / 0.22); bk = ss((t - 0.58) / 0.24); r = per(u, 1.0) * b; X.rk = (hit, b, r)
    slide(-0.03 * st - 0.05 * b, 0.15 * st - 0.17 * hit); rotw('root', X.Lf, 3 * st - 9 * hit + 21 * b + 1.2 * r)
    B.foot_ik(X.rig, 'R', X.pin['R'] + X.F * lerp(-0.20, 0.35, st) + UP * 0.075 * pulse(t, 0.0, 0.33), X.fyaw['R']); B.foot_ik(X.rig, 'L', X.pin['L'] + X.F * (0.02 - 0.24 * bk) + UP * 0.05 * pulse(t, 0.58, 0.82), X.fyaw['L'])


PRE['rake_hit'] = pre_rake_hit


def a_rake_hit():
    t = X.t; hit, b, r = X.rk; w = hit * (1 - b); rotw('spine05', X.Lf, -4 * w + 3 * b); rotw('spine03', X.Lf, -8 * w + 6 * b); rotw('spine01', X.Lf, -5 * w + 3 * b); rotw('neck01', X.Lf, -17 * w + 5 * b); rotw('head', X.Lf, -18 * w + 4 * b + 1.5 * r)
    act_t([(-9, g_face())], w_head=0.12, blinks=(), lid=0.9 * hit, worry=hit, tilt=0.8); UPD(); hc = hcw(); sw = math.sin(min(1.0, t / 0.40) * math.pi)
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 - UP * 0.47 + X.F * (0.05 - sx * -0.16 * sw) + X.Lf * sx * 0.05; q1 = S0 + X.F * 0.22 + UP * 0.20 + X.Lf * sx * 0.36; q2 = hc + X.F * (X.mouth_fwd + 0.035) + UP * 0.10 + X.Lf * sx * 0.045
        p = q0.lerp(q1, hit).lerp(q2, b); f1 = (-UP + X.F * 0.15).lerp(X.Lf * sx * 0.6 + UP * 0.7 + X.F * 0.2, hit).normalized(); f2 = (UP * 0.75 - X.Lf * sx * 0.55).normalized(); fd = f1.lerp(f2, b).normalized(); pm = (-X.Lf * sx).lerp(X.F, hit).lerp(-X.F, b); pm = pm.normalized() if pm.length > 0.05 else -X.Lf * sx
        ik(s, palm_to_wrist(p, fd), 1.0, fd, pm, pole=S0 - UP * 0.45 + X.F * 0.25 * b + X.Lf * sx * (0.15 + 0.25 * hit)); fing(s, base=16 * (1 - hit) - 12 * w + 10 * b, live=1.5)


def pre_rake(t, u): p = per(u, 0.6); X.rp = p; rotw('root', X.Lf, 9 + 5 * p); slide(-0.05, -0.03 + 0.05 * p); feet_to({'L': X.F * 0.20, 'R': -X.F * 0.16})


PRE['rake'] = pre_rake


def a_rake():
    p = X.rp; T = X.Tp; rotw('spine05', X.Lf, 4); rotw('spine03', X.Lf, 9 + 5 * p); rotw('spine01', X.Lf, 4); UPD(); G = X.root_w + X.F * (1.28 + 0.15 * p); G.z = 0.0; d = (X.F * 0.62 - UP * 0.785).normalized(); n = (X.F * 0.785 + UP * 0.62).normalized()
    for s, sx, l in (('R', -1, 0.98), ('L', 1, 1.34)):
        ik(s, palm_to_wrist(G - d * l - X.Lf * 0.02, n, 0.07), 1.0, n, -X.Lf * sx, pole=wb(f'upperarm01.{s}') - UP * 0.45 + X.Lf * sx * 0.25 - X.F * 0.25); fing(s, base=88, perf={1: -40}, live=0.5)
    act([(-9, G)], w_head=0.45, blinks=(0.4 * T,), tilt=0.8)


# ---------------- s355: both hands round his own throat
def a_hold_throat():
    u = X.u; T = X.Tp; sw = pulse(u, 0.9, 1.4); rotw('spine03', X.Lf, 3); act([(-9, g_face() + UP * 0.35), (0.5 * T, g_face())], w_head=0.45, blinks=(0.55 * T,), lid=0.15, worry=1.0, raise_=0.3, tilt=1.0); rotw('neck01', X.Lf, -4 + 5 * sw); UPD(); nk = wb('neck01').lerp(wb('head'), 0.45)
    for s, sx in (('R', -1), ('L', 1)):
        fd = (-X.Lf * sx * 0.62 + UP * 0.62 + X.F * 0.10).normalized(); ik(s, palm_to_wrist(nk + X.F * 0.085 + X.Lf * sx * 0.055 - UP * (0.01 + 0.006 * sw), fd), 1.0, fd, (-X.F * 0.85 - X.Lf * sx * 0.35).normalized(), pole=wb(f'upperarm01.{s}') - UP * 0.55 + X.F * 0.22 + X.Lf * sx * 0.12); fing(s, base=24, perf={1: -14}, live=1)


# ================================================================ s374 s369: trampoline, doorway
STILLBASE += ('air_flail', 'edge_fall', 'doorhit'); NOHANG += ('air_flail', 'edge_fall', 'doorhit'); NOPLANT = ('fall_air', 'climb', 'dive', 'sink', 'air_flail')   # k10.py: no planted-foot flags in the air
ONEOFF.update({'edge_fall': 1.0, 'doorhit': 1.0})


def pre_air_flail(t, u):
    slide(0.45 + 0.02 * per(u, 0.8), 0.0); rotw('root', X.F, 3 * per(u, 0.8, 0.5))
    for s, sx in (('L', 1), ('R', -1)):
        h = wb(f'upperleg01.{s}'); o = 0.0 if s == 'L' else math.pi; leg(s, h - UP * (0.56 + 0.13 * per(u, 1.7, 1.57 + o)) + X.F * (0.08 + 0.24 * per(u, 1.7, o)) + X.Lf * sx * 0.08, X.F * 0.9 + UP * 0.1 + X.Lf * sx * 0.25, X.F * 0.6 - UP * 0.7)


PRE['air_flail'] = pre_air_flail


def a_air_flail():
    u = X.u
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); o = 0.0 if s == 'R' else 2.2; p = S0 + X.Lf * sx * (0.40 + 0.06 * per(u, 1.7, o)) + UP * (0.20 + 0.24 * per(u, 1.7, 1.57 + o)) + X.F * (0.10 + 0.16 * per(u, 1.7, o)); fd = (p - S0).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (X.F * 0.9 - UP * 0.3).normalized(), pole=S0 + X.Lf * sx * 0.35 - UP * 0.35 - X.F * 0.2); fing(s, base=-14, perf={1: -14, 2: -6, 5: 5}, live=2)
    act([(-9, g_cam()), (0.6, g_cam() - UP * 0.8)], w_head=0.5, blinks=(), raise_=1.0, worry=0.7, tilt=2.0)


# lands with one foot on a hard edge 0.90 m up, tips over it, lies on his left side holding the right shin
RAIL = 0.90
def _edge(t): return key(t, [(0.0, -4.0), (0.25, 6.0), (0.42, 26.0), (0.70, 92.0)]), -78 * ss((t - 0.46) / 0.26)


def pre_edge_fall(t, u):
    h = hipsz(); z0 = h.z; H0 = V((h.x, h.y, 0)); a, roll = _edge(t); c = ss((t - 0.76) / 0.22); br = per(u, 1.2) * c
    z = RAIL + z0 - 0.06 + 0.42 * (1 - (t / 0.25) ** 2) if t < 0.25 else key(t, [(0.25, RAIL + z0 - 0.06), (0.42, RAIL + z0 - 0.28)]) if t < 0.42 else max(0.17, RAIL + z0 - 0.28 - 0.9 * (t - 0.42) - 9.0 * (t - 0.42) ** 2); x = key(t, [(0.0, -0.10), (0.25, 0.0), (0.42, 0.14)]) if t < 0.42 else 0.14 + 0.80 * ss((t - 0.40) / 0.36)
    hip = H0 + X.F * x + UP * (z + 0.03 * pulse(t, 0.74, 0.88)); tilt_to(a, hip); U, W = axes(a)
    X.rig.matrix_world = Matrix.Translation(hip) @ Matrix.Rotation(math.radians(roll), 4, U) @ Matrix.Translation(-hip) @ X.rig.matrix_world; UPD(); Rm = Matrix.Rotation(math.radians(roll), 3, U); W = Rm @ W; S = Rm @ X.Lf; X.ax = (U, W, S, c, br); X.side_ax = S
    rail = H0 + X.F * 0.05 - X.Lf * 0.09 + UP * (RAIL + 0.08); k = ss((t - 0.36) / 0.20)
    for s, sx in (('L', 1), ('R', -1)):
        hj = wb(f'upperleg01.{s}'); up_ = hj - U * 0.72 + W * (0.10 if s == 'L' else 0.02) + S * sx * 0.03; air = hj - U * 0.64 - W * (0.24 if s == 'L' else 0.10); curl = hj + W * (0.33 if s == 'R' else 0.20) - U * ((0.26 + 0.01 * br) if s == 'R' else 0.50) + S * sx * 0.02
        an = up_.lerp(rail, ss((t - 0.12) / 0.12)).lerp(air, k) if s == 'R' else up_.lerp(air, ss((t - 0.22) / 0.2)); an = an.lerp(curl, c); leg(s, an, (W * 0.9 - U * 0.3 + S * sx * (0.10 - (0.55 * pulse(t, 0.25, 0.55) if s == 'R' else 0.0))).lerp(W * 0.9 + U * 0.5, c), (W * 0.9 - U * 0.2).lerp(W * 0.5 - U * 0.7, max(k, c)))


PRE['edge_fall'] = pre_edge_fall


def a_edge_fall():
    t = X.t; U, W, S, c, br = X.ax; f = ss((t - 0.28) / 0.22); rotw('spine05', S, 7 * c); rotw('spine03', S, 12 * c + br); rotw('spine01', S, 9 * c); rotw('neck01', S, -10 * f * (1 - c) + 6 * c); UPD(); kn, an = wb('lowerleg01.R'), wb('foot.R'); sh = (an - kn).normalized()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 + UP * 0.30 + X.Lf * sx * 0.32 + X.F * 0.10; q1 = S0 + X.F * 0.46 - UP * (0.18 - 0.1 * f) + X.Lf * sx * 0.12; q1.z = max(q1.z, 0.06); q2 = kn.lerp(an, 0.42 if s == 'R' else 0.66) + W * 0.055 + S * sx * 0.03
        fd = (UP * 0.6 + X.Lf * sx * 0.6).lerp(X.F * 0.9 - UP * 0.2, f).normalized(); f2 = (W * 0.45 - S * sx * 0.7 - U * 0.3).normalized(); pm = X.F.lerp(-UP, f).lerp(-W - U * 0.2, c).normalized()
        fd = fd.lerp(f2, c).normalized(); ik(s, palm_to_wrist(q0.lerp(q1, f).lerp(q2, c), fd), 1.0, fd, pm, pole=S0 - UP * 0.35 * (1 - c) + S * sx * 0.35 - W * 0.2 * c - U * 0.25 * c); fing(s, base=-10 * (1 - c) + 48 * c, live=1.5)
    act_t([(-9, g_face() - UP * 0.6)], w_head=0.2 * (1 - c), blinks=(), lid=0.85 * c, worry=max(f, c), raise_=0.6 * (1 - c), tilt=0.6)


# runs, leaps, the forehead stops at a door header, flat on the back
def _door(t): return key(t, [(0.0, 10.0), (0.20, 12.0), (0.45, 2.0), (0.62, -34.0), (0.90, -88.0)])


def pre_doorhit(t, u):
    h = hipsz(); z0 = h.z; x = key(t, [(0.0, 0.0), (0.20, 0.30)]) if t < 0.20 else lerp(0.30, 0.80, (t - 0.20) / 0.25) if t < 0.45 else 0.80 + 0.32 * (1 - (1 - min(1.0, (t - 0.45) / 0.40)) ** 2)
    z = key(t, [(0.0, z0 - 0.03), (0.13, z0 - 0.15), (0.20, z0 - 0.06)]) if t < 0.20 else z0 - 0.06 + 0.46 * math.sin(math.pi / 2 * (t - 0.20) / 0.25) if t < 0.45 else max(0.135, z0 + 0.40 - 0.2 * (t - 0.45) - 4.6 * (t - 0.45) ** 2) + 0.04 * pulse(t, 0.88, 1.0)
    a = _door(t); tilt_to(a, V((h.x, h.y, 0)) + X.F * x + UP * z); hp = hipsz(); U, W = axes(a); X.ax = (U, W); ar = ss((t - 0.20) / 0.12); sw = ss((t - 0.45) / 0.20); ld = ss((t - 0.84) / 0.16)
    for s, sx in (('L', 1), ('R', -1)):
        hj = wb(f'upperleg01.{s}'); g = X.pin['L'] + X.F * 0.26 if s == 'L' else hj - UP * 0.42 - X.F * (0.34 - 1.0 * min(t, 0.25)); air = hj - UP * (0.70 if s == 'L' else 0.42) + X.F * (-0.26 if s == 'L' else 0.10); fly = hj + X.F * (0.62 if s == 'R' else 0.54) + UP * (0.18 if s == 'R' else 0.02)
        dn = V((hp.x, hp.y, X.pin[s].z)) + X.F * (0.46 if s == 'R' else 0.60) + X.Lf * sx * 0.13; an = g.lerp(air, ar).lerp(fly, sw).lerp(dn, ld); toe = (X.F * (1 - 0.6 * ar) - UP * 0.8 * ar).lerp(X.F * 0.3 + UP * 0.9, sw).lerp(X.F - UP * 0.1, ld)
        leg(s, an, (X.F * 0.9 - UP * 0.4).lerp(X.F * 0.6 + UP * 0.7, max(sw, ld)) + X.Lf * sx * 0.12, toe)


PRE['doorhit'] = pre_doorhit


def a_doorhit():
    t = X.t; U, W = X.ax; r = ss((t - 0.18) / 0.20); hit = ss((t - 0.45) / 0.07) * (1 - ss((t - 0.70) / 0.2)); ld = ss((t - 0.86) / 0.24); br = per(X.u, 1.2) * ld; rotw('spine03', X.Lf, 5 * (1 - r) - 5 * hit + 0.5 * br); rotw('neck01', X.Lf, -4 * r * (1 - hit) - 17 * hit + 6 * ld); rotw('head', X.Lf, -18 * hit); UPD(); hc = hcw()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 + (-X.F * 0.24 - UP * 0.28 if s == 'R' else X.F * 0.28 - UP * 0.14) + X.Lf * sx * 0.05
        q1 = S0 + UP * 0.63 + X.F * 0.08 if s == 'R' else S0 + X.F * 0.22 + X.Lf * 0.28 - UP * 0.10; q2 = S0 + UP * (0.34 if s == 'R' else 0.18) + X.F * 0.30 + X.Lf * sx * 0.20
        fh = hc + W * (X.mouth_fwd + 0.035) + U * 0.10 + X.Lf * sx * 0.045; fl = S0 + X.Lf * 0.36 - U * 0.12; fl.z = 0.055; q3 = fh if s == 'R' else fl; p = q0.lerp(q1, r).lerp(q2, ss((t - 0.45) / 0.15)).lerp(q3, ld)
        f0 = (X.F * 0.5 - UP * 0.6).lerp(UP if s == 'R' else X.Lf * 0.7 + X.F * 0.5, r).lerp(X.F * 0.5 + UP * 0.7, ss((t - 0.45) / 0.15)).normalized(); f3 = (U * 0.55 - X.Lf * sx * 0.75).normalized() if s == 'R' else (X.Lf * 0.9 - U * 0.3).normalized(); fd = f0.lerp(f3, ld).normalized()
        pm = (X.F if s == 'R' else -UP + X.F * 0.2).lerp(-W if s == 'R' else UP * 0.4 + X.F * 0.2, ld); pm = pm.normalized() if pm.length > 0.05 else X.F
        ik(s, palm_to_wrist(p, fd), 1.0, fd, pm, pole=S0 + X.Lf * sx * 0.30 - UP * 0.35 * (1 - ld) + (UP * 0.15 - U * 0.35) * ld); fing(s, base=30 * (1 - r) - 6 * r * (1 - ld) + 8 * ld, live=1.5)
    act_t([(-9, g_face() + UP * 0.8 * r)], w_head=0.25 * (1 - hit) * (1 - ld), blinks=(), lid=max(hit, 0.9 * ld), raise_=r * (1 - hit), worry=ld, tilt=0.6)


def a_pull_walk():
    """Walks leaning forward, the left arm stretched back round somebody's wrist (not baked)."""
    rotw('spine05', X.Lf, 4); rotw('spine03', X.Lf, 7); rotw('spine01', X.Lf, 4); rotw('neck01', X.Lf, -8); UPD(); r = wb('root'); S0 = wb('upperarm01.L'); p = S0.copy(); p.z = 0.93 + 0.008 * per(X.u, 1.9); p -= X.F * 0.45; fd = (p - S0).normalized()
    ik('L', palm_to_wrist(p, fd, 0.06), 1.0, fd, (X.Lf * -0.9 - UP * 0.2), pole=S0 - UP * 0.4 - X.F * 0.1 + X.Lf * 0.25); fist('L'); fing('R'); act([(-9, g_face())], w_head=0.7, blinks=(0.4,), raise_=0.2)


def a_duck_walk():
    """The walk cycle ducked low, the right palm flat on top of the head."""
    a = {s: (wb(f'foot.{s}'), wt(f'foot.{s}') - wb(f'foot.{s}')) for s in 'LR'}; slide(-0.17, -0.10); rotw('root', X.Lf, 26); UPD()
    for s, sx in (('L', 1), ('R', -1)): leg(s, a[s][0], X.F * 0.9 - UP * 0.2 + X.Lf * sx * 0.12, a[s][1], raw=True)
    rotw('spine05', X.Lf, 8); rotw('spine03', X.Lf, 14); rotw('spine01', X.Lf, 6); rotw('neck01', X.Lf, -16); UPD(); act([(-9, g_face())], w_head=0.35, blinks=(0.4,), worry=0.5); UPD(); hc = hcw(); S0 = wb('upperarm01.R'); fd = (X.F * 0.55 + X.Lf * 0.60 + UP * 0.10).normalized()
    ik('R', palm_to_wrist(hc + UP * 0.215 - X.F * 0.01, fd), 1.0, fd, -UP, pole=S0 - X.Lf * 0.45 + X.F * 0.15 + UP * 0.10); fing('R', base=6, live=1); fing('L')


# ---------------- s367: jumps off the couch arm, elbow first
STILLBASE += ('flying_elbow',); NOHANG += ('flying_elbow',); ONEOFF['flying_elbow'] = 1.2


def pre_flying_elbow(t, u):
    h = hipsz(); z0 = h.z; g = min(t, 1.2); x = 0.34 * g / 0.2 if g < 0.2 else 0.34 + 1.42 * (g - 0.2) if g < 0.87 else 1.29 + 0.20 * (1 - (1 - min(1.0, (g - 0.87) / 0.3)) ** 2)
    z = key(g, [(0.0, 0.60 + z0 - 0.22), (0.2, 0.60 + z0 + 0.02)]) if g < 0.2 else 0.60 + z0 + 0.02 + 1.1 * (g - 0.2) - 3.65 * (g - 0.2) ** 2 if g < 0.87 else key(g, [(0.87, 0.60), (1.10, 0.17)]); z = max(0.16, z)
    a = key(g, [(0.0, 22.0), (0.30, 82.0), (0.70, 96.0), (0.87, 112.0), (1.12, 90.0)]); roll = -76 * ss((g - 0.92) / 0.26); hip = V((h.x, h.y, 0)) + X.F * x + UP * z
    tilt_to(a, hip); U, W = axes(a); X.rig.matrix_world = Matrix.Translation(hip) @ Matrix.Rotation(math.radians(roll), 4, U) @ Matrix.Translation(-hip) @ X.rig.matrix_world; UPD(); Rm = Matrix.Rotation(math.radians(roll), 3, U); W = Rm @ W; S = Rm @ X.Lf; ld = ss((g - 0.95) / 0.22); X.side_ax = S; X.ax = (U, W, S, ld); k = ss((g - 0.14) / 0.2)
    for s, sx in (('L', 1), ('R', -1)):
        hj = wb(f'upperleg01.{s}'); g0 = V((h.x, h.y, 0)) + X.F * (0.14 if s == 'L' else -0.16) + UP * (0.60 + X.pin[s].z) + X.Lf * sx * 0.10; g0 = hj + (g0 - hj) * min(1.0, 0.83 / max(0.01, (g0 - hj).length)); air = hj - U * (0.76 if s == 'L' else 0.66) - W * (0.06 if s == 'L' else 0.24); dn = hj - U * (0.66 if s == 'L' else 0.52) + W * (0.10 if s == 'L' else 0.22)
        leg(s, g0.lerp(air, k).lerp(dn, ld), (X.F * 0.9 - UP * 0.3).lerp(W * 0.7 - U * 0.5, k), (X.F - UP * 0.1).lerp(-U * 0.9 + W * 0.2, k))


PRE['flying_elbow'] = pre_flying_elbow


def a_flying_elbow():
    t = min(X.t, 1.2); U, W, S, ld = X.ax; k = ss((t - 0.10) / 0.24); rotw('neck01', S, -14 * k * (1 - ld)); rotw('spine03', S, -6 * k * (1 - ld) + 8 * ld + 0.6 * per(X.u, 1.6) * ld); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 + (X.F * 0.24 + UP * 0.10 if s == 'R' else -X.F * 0.26 - UP * 0.28) + X.Lf * sx * 0.08
        if s == 'R': q1 = S0 + W * 0.10 + U * 0.02 + S * 0.10; pl = S0 + W * 0.40 + U * 0.16; f1 = (S * 0.6 - W * 0.6 + U * 0.3).normalized(); q2 = S0 + W * 0.26 + U * 0.16 + S * 0.10; f2 = (U * 0.7 + W * 0.5).normalized()
        else: q1 = S0 - U * 0.42 - W * 0.16 + S * 0.20; pl = S0 - W * 0.3 + S * 0.35; f1 = (-U * 0.8 + S * 0.3 - W * 0.2).normalized(); q2 = S0 + W * 0.34 - U * 0.16; f2 = (W * 0.7 - U * 0.4 - S * 0.4).normalized()
        fd = X.F.lerp(f1, k).lerp(f2, ld).normalized(); pm = (-X.Lf * sx).lerp(W if s == 'L' else -S * sx, k); pm = pm.normalized() if pm.length > 0.05 else W; ik(s, palm_to_wrist(q0.lerp(q1, k).lerp(q2, ld), fd), 1.0, fd, pm, pole=pl.lerp(S0 + W * 0.2 - U * 0.4, ld))
        if s == 'R' and ld < 0.5: fist('R')
        else: fing(s, base=10, live=1.5)
    act_t([(-9, g_face())], w_head=0.1, blinks=(), lid=0.9 * ld, worry=ld, raise_=0.5 * (1 - ld), tilt=0.5)


# ================================================================ hands at the CARTOON head (much bigger than the 3D head: about 0.174 m to each side, 0.20 m up and down, same centre). Checked with heads on, 12-22.
def face_pt(dx, dy, out=0.17):
    """A point on the drawn face: dx = screen right, dy = up, out = toward the camera (m)."""
    r, f = cam_axes(); return hcw() + r * dx + UP * dy - f * out


if K13.ON:
    def phone_c(): return face_pt(-0.180, -0.045, 0.10)
    def _phone_ax(): r, f = cam_axes(); return (f * 0.92 + r * 0.39).normalized(), (UP * 0.95 - r * 0.22).normalized()
    MAKE['phone_call'] = lambda: [box('prop.phone', (0.076, 0.155, 0.012), phone_c(), _phone_ax()[0], _phone_ax()[1], '#23262D', bone='head')]
    def a_phone_call():   # as in k10acts2, but the phone and the hand sit at the drawn ear
        u = X.u; T = X.Tp; ch = wb('spine01'); r, f = cam_axes()
        g = win(u, 0.5, T - 0.7, 0.5, 0.5); p = ch + X.F * 0.32 + X.Lf * 0.16 - UP * 0.12 + UP * 0.03 * per(u, 0.9) + X.F * 0.02 * per(u, 0.6)
        fl = (X.F * 0.8 + X.Lf * 0.3 + UP * 0.2).normalized(); ik('L', palm_to_wrist(p, fl), g, fl, (UP * 0.7 - X.Lf * 0.6)); fing('L', base=-2, live=5); talkjaw()
        act([(-9, g_face()), (0.35 * T, g_left() - UP * 0.2), (0.7 * T, g_face())], w_head=0.6, blinks=(0.3 * T, 0.8 * T), raise_=0.35, tilt=2.5, nods=(0.15 * T, 0.6 * T)); UPD()
        n, l = _phone_ax(); fd = (l * 0.95 + r * 0.25).normalized(); ik('R', palm_to_wrist(phone_c() - n * 0.024 - l * 0.035, fd), 1.0, fd, n, pole=wb('upperarm01.R') - UP * 0.35 - r * 0.30 - f * 0.10); fing('R', base=22, perf={1: 5}, live=1.2); X.phone_now = (phone_c(), n, l)
    def a_hold_head():
        u = X.u; T = X.Tp; r, f = cam_axes(); rotw('spine03', X.Lf, 6); rotw('spine01', X.F, 2.5 * per(u, 0.35)); fing('L')
        act([(-9, g_down()), (0.5 * T, g_down() + X.F * 0.5), (0.8 * T, g_down())], w_head=0.35, blinks=(0.2 * T,), lid=0.6, worry=1.0, tilt=3.5); UPD()
        fd = (r * 0.90 + UP * 0.30).normalized(); ik('R', palm_to_wrist(face_pt(0.015, 0.095, 0.16), fd), 1.0, fd, f, pole=wb('upperarm01.R') - r * 0.45 + UP * 0.12 - f * 0.15); fing('R', base=6, live=1.5)
    def a_hands_head():
        u = X.u; T = X.Tp; rotw('spine01', X.F, 2.5 * per(u, 0.7)); c = g_cam(); act([(-9, c), (0.3 * T, c + X.Lf * 2.2), (0.55 * T, c - X.Lf * 2.2), (0.8 * T, c)], w_head=0.45, blinks=(0.33 * T, 0.85 * T), raise_=0.9, worry=0.7, tilt=2.5); UPD(); r, f = cam_axes()
        for s, sx in (('R', -1), ('L', 1)):
            fd = (UP * 0.75 - r * sx * 0.62).normalized(); ik(s, palm_to_wrist(face_pt(sx * 0.150, 0.135, 0.07), fd), 1.0, fd, (-r * sx * 0.75 - UP * 0.6 + f * 0.2).normalized(), pole=wb(f'upperarm01.{s}') + r * sx * 0.6 + UP * 0.05); fing(s, base=6, live=2.5)
    def a_rub_eyes():
        u = X.u; T = X.Tp; rotw('neck01', X.Lf, 6); act([(-9, g_cam() - UP)], w_head=0.4, lid=1.0, worry=0.7, tilt=3); UPD(); r, f = cam_axes()
        for s, sx in (('R', -1), ('L', 1)):
            fd = (UP * 0.8 - r * sx * 0.45).normalized(); ik(s, palm_to_wrist(face_pt(sx * (0.070 + 0.008 * per(u, 1.8)), 0.005 + 0.008 * per(u, 1.8, 1.57), 0.16), fd, 0.085), 1.0, fd, f, pole=wb(f'upperarm01.{s}') + r * sx * 0.35 - UP * 0.35 - f * 0.15); fing(s, base=75, perf={1: -35}, live=1)


# ---------------- s339: rolls out of bed (0.55 m up), head on screen left
STILLBASE += ('roll_drop',); NOHANG += ('roll_drop',); ONEOFF['roll_drop'] = 1.0


def pre_roll_drop(t, u):
    h = hipsz(); g = min(t, 1.0); r = key(g, [(0.0, 0.0), (0.42, 62.0), (0.70, 100.0), (0.78, 88.0), (0.92, 94.0)]); z = 0.68 if g < 0.36 else max(0.17, 0.68 - 4.9 * (g - 0.36) ** 2) + 0.03 * pulse(g, 0.70, 0.84); out = 0.50 * ss(g / 0.55); hip = V((h.x, h.y, 0)) - X.Lf * out + UP * z
    tilt_to(-90, hip); U, W = axes(-90); Rm3 = Matrix.Rotation(math.radians(r), 3, U)
    if (Rm3 @ W).dot(X.Lf) > 0: r = -r; Rm3 = Matrix.Rotation(math.radians(r), 3, U)   # toward the camera
    X.rig.matrix_world = Matrix.Translation(hip) @ Rm3.to_4x4() @ Matrix.Translation(-hip) @ X.rig.matrix_world; UPD(); W = Rm3 @ W; S = Rm3 @ X.Lf; X.side_ax = S; ld = ss((g - 0.62) / 0.24); fl = pulse(g, 0.34, 0.74); X.ax = (U, W, S, ld, fl)
    for s, sx in (('L', 1), ('R', -1)):
        hj = wb(f'upperleg01.{s}'); dn = -1 if (S * sx).z < 0 else 1; an = hj - U * lerp(0.80, 0.60 if dn > 0 else 0.68, ld) + W * lerp(0.03, 0.30 if dn > 0 else 0.10, ld) + W * 0.22 * fl * (1 if dn > 0 else 0.4); leg(s, an, W * 0.8 - U * 0.5, W * 0.6 - U * 0.6)


PRE['roll_drop'] = pre_roll_drop


def a_roll_drop():
    t = X.t; U, W, S, ld, fl = X.ax; rotw('neck01', S, 6 * ld); rotw('spine03', S, 7 * ld + 0.6 * per(X.u, 1.2) * ld); UPD()
    for s, sx in (('R', -1), ('L', 1)):
        S0 = wb(f'upperarm01.{s}'); q0 = S0 - U * 0.40 + W * 0.16 - S * sx * 0.10; q1 = S0 + W * 0.42 + U * 0.10 + S * sx * 0.12; low = (S * sx).z < 0; q2 = S0 + W * (0.40 if low else 0.30) + U * (0.20 if low else -0.22); q2.z = max(0.05, q2.z if not low else 0.06); p = q0.lerp(q1, max(fl, ss((t - 0.3) / 0.2))).lerp(q2, ld); fd = (p - S0).normalized()
        ik(s, palm_to_wrist(p, fd), 1.0, fd, (-S * sx * 0.8 - W * 0.2).lerp(-UP, ld).normalized(), pole=S0 + S * sx * 0.25 - U * 0.30 + W * 0.05); fing(s, base=8 - 14 * fl, live=1.5)
    act_t([(-9, wb('head') + W * 1.2)], w_head=0.1, blinks=(), lid=1.0 - 0.9 * ss((t - 0.35) / 0.1) + 0.7 * ld, raise_=fl, worry=ld, tilt=0.5)


if K13.ON:
    def a_hold_leg():   # as in k10acts2, but on the LEFT knee: it sticks out on the screen (hands on the near knee read as hands in the lap), and less lean (the collar tore)
        u = X.u; T = X.Tp; B.seated_settle(X.rig, 1.0, 0.0, None); rotw('spine05', X.Lf, 5); rotw('spine03', X.Lf, 8); rotw('spine01', X.Lf, 5 + 2 * per(u, 0.5)); rotw('spine03', UP, 8); UPD()
        kn = wb('lowerleg01.L'); th = (kn - wb('upperleg01.L')).normalized(); r = 0.012 * per(u, 0.7)
        fd = (X.F * 0.6 + X.Lf * 0.75 - UP * 0.25).normalized(); ik('R', palm_to_wrist(kn + UP * 0.082 - X.Lf * 0.030 - th * (0.075 - r), fd), 1.0, fd, -UP, pole=wb('upperarm01.R') - X.Lf * 0.25 - UP * 0.35 + X.F * 0.15); fing('R', base=14, live=2)
        fl = (X.F * 0.75 - X.Lf * 0.35 - UP * 0.45).normalized(); ik('L', palm_to_wrist(kn + UP * 0.040 + X.Lf * 0.068 + th * (0.015 + r), fl), 1.0, fl, (-X.Lf * 0.75 - UP * 0.55), pole=wb('upperarm01.L') + X.Lf * 0.30 - UP * 0.35); fing('L', base=16, live=2)
        act([(-9, kn), (0.45 * T, g_face()), (0.7 * T, kn)], w_head=0.45, blinks=(0.25 * T, 0.6 * T), worry=1.0, lid=0.25)
