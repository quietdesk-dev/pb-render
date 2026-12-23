# K10 clip specs (plain Python: read by k10.py in Blender and by the local packer). One clip = one person x action x angle (+ variant).
# id = <char>_<action>_<angle>[_<variant>]   char: g s m dr f t u   angle: front | 34 | side   (3/4 and side clips face screen RIGHT; the engine flips)
# base: stand (Mixamo idle, feet pinned) | seat (Mixamo seated, seat top at seat_h, feet pinned) | walk (cycle, camera follows) |
#       once (one Mixamo action then a living tail; camera fixed) | lie (in bed under our blanket, plate or generic) | bedsit (sitting up in bed)
# T: seconds (loop clips loop seamlessly; one-shot clips: main part, then a loopable tail from loopFrom)
# gaze: where the eyes go by default (baked): facing (toward the person on the facing side) | camera | down | hand | mirror
CHARS = {'g': 'hero', 's': 'sister', 'm': 'mom', 'dr': 'doctor', 'f': 'friend', 't': 'man', 'u': 'responder'}
ANG = {'front': 0.0, '34': 40.0, 'side': 90.0}
CLIPS = {}


def C(char, action, angle, base, T=3.0, var='', **kw):
    cid = f'{char}_{action}_{angle}' + (f'_{var}' if var else '')
    d = dict(id=cid, char=char, action=action, angle=angle, base=base, T=T, loop=kw.pop('loop', base not in ('once',)), var=var)
    d.update(kw)
    d.setdefault('gaze', 'camera' if angle == 'front' else 'facing')
    d.setdefault('ppm', 1100)
    d.setdefault('wave', 1)
    CLIPS[cid] = d
    return d


# ---------------- wave 1: the clips s325 s326 s360 s362 s380 use
C('g', 'hold_face', 'front', 'seat', T=3.2, mx='Sitting Idle', act='hold_face', ppm=1250, note='seated on a bed edge / couch, right hand on the cheek, pain')
C('g', 'mirror', 'front', 'stand', T=3.6, mx='Breathing Idle', act='mirror', gaze='mirror', ppm=1250, note='leans toward the camera (= the mirror), presses the cheek')
C('g', 'hold_up', 'front', 'stand', T=3.2, mx='Breathing Idle', act='hold_up', note='right hand holds a prop up toward the camera (prop at hands.R)')
C('g', 'sit_up_bed', 'front', 'bedsit', T=3.6, act='bedsit', ppm=1200, note='sits up in bed, pillow + blanket over the legs baked in (blanket #DDE3EA)')
C('g', 'drink', '34', 'stand', T=3.6, mx='Breathing Idle', act='drink', note='right hand: cup/glass to the mouth and down (prop at hands.R)')
C('g', 'lie_awake', '34', 'lie', T=3.6, act='lie', ppm=1100, note='awake in bed, arms on our baked blanket (#DDE3EA); seat kind: origin = the hip contact on the mattress')
C('g', 'ride', '34', 'seat', T=3.2, mx='Sitting Idle', act='ride', note='passenger: hands on the thighs, car sway, looks ahead')
C('g', 'ride', '34', 'seat', T=3.2, var='cheek', mx='Sitting Idle', act='ride_cheek', note='passenger holding an ice pack to the right cheek (prop at hands.R)')
C('g', 'sit', '34', 'seat', T=3.6, mx='Sitting Idle', act='sit', note='seated, hands on the thighs, looks at the person he faces, nods')
C('g', 'stand', '34', 'stand', T=3.6, mx='Breathing Idle', act='stand', note='standing idle, looks around')
C('g', 'clutch_stomach', '34', 'stand', T=3.2, mx='Breathing Idle', act='clutch_stomach', gaze='down', note='bent a little, both hands on the belly')
C('g', 'eat', '34', 'seat', T=3.2, mx='Sitting Idle', act='eat', note='seated: right hand food to the mouth, bite, chew (prop at hands.R)')
C('g', 'hold_hand', '34', 'stand', T=3.2, mx='Breathing Idle', act='hold_hand', gaze='hand', note='cradles the hurt right hand at the chest with the left')
C('g', 'laugh', '34', 'stand', T=3.0, mx='Breathing Idle', act='laugh', note='belly laugh, hand on the stomach')
C('g', 'vr', '34', 'stand', T=2.4, mx='Breathing Idle', act='vr', note='VR headset baked on; swings / punches at nothing')
C('g', 'stand_up', '34', 'once', T=4.2, mx='Sit To Stand', tail='Breathing Idle', act='plain', kind='seat', note='rises from a seat; loopFrom = standing tail')
C('g', 'reach', '34', 'stand', T=3.2, mx='Breathing Idle', act='reach', gaze='hand', note='right arm reaches forward ~0.6 m at chest height and back (hands.R)')
C('g', 'walk', 'side', 'walk', mx='Walking', act='plain', note='walk cycle, mps, plays by distance')
C('g', 'fall', 'side', 'once', T=3.6, mx='Fall Flat', act='fall', ppm=800, note='falls forward flat; loopFrom = lying tail')
C('g', 'carry', 'side', 'walk', mx='Walking', act='carry', note='walks carrying something big in both hands (prop between hands.L/R)')
C('g', 'lie_awake', '34', 'lie', T=3.6, var='p_bed_teen_b', act='lie', plate='bed_teen_b', blanket='#747CA8', note='PLATE-LOCKED to bed_teen_b (lieHead); our blanket in the plate colour: skip the plate blanket layer')
C('g', 'sit_up_bed', '34', 'bedsit', T=3.6, var='p_er_adult_a', act='bedsit', plate='er_adult_a', blanket='#92C2A6', note='PLATE-LOCKED to er_adult_a; our blanket in the plate colour: skip the plate blanket layer')
C('m', 'drive', 'side', 'seat', T=3.2, mx='Driving', act='drive', legs='src', note='drives, hands on the wheel (Mixamo Driving)')
C('m', 'stand', '34', 'stand', T=3.6, mx='Breathing Idle', act='stand')
C('m', 'shocked', 'front', 'once', T=3.2, mx='Breathing Idle', act='shocked', note='startled jump back, hands up; loopFrom = hands-at-mouth tail')
C('s', 'drive', 'side', 'seat', T=3.2, mx='Driving', act='drive', legs='src')
C('s', 'hold_up', 'front', 'stand', T=3.2, mx='Breathing Idle', act='hold_up')
C('dr', 'doc_explain', '34', 'stand', T=4.0, mx='Breathing Idle', act='doc_explain', note='palm-up present, points, palm-up; looks at a seated patient on his facing side')
C('dr', 'doc_exam', '34', 'stand', T=3.2, mx='Breathing Idle', act='doc_exam', gaze='hand', note='leans in, right hand at a seated patient head height (penlight at hands.R)')
C('dr', 'doc_treat', '34', 'stand', T=3.2, mx='Breathing Idle', act='doc_treat', gaze='hand', note='both hands working low (hand / arm height of a seated patient)')
C('dr', 'doc_treat', '34', 'stand', T=3.2, var='hi', mx='Breathing Idle', act='doc_treat_hi', gaze='hand', note='both hands working at a seated patient face height (dentist, burn cream)')
C('dr', 'hand_over', 'side', 'stand', T=3.0, mx='Breathing Idle', act='hand_over', note='right arm extends forward with an object and back (prop at hands.R)')


# ---------------- wave 2: the rest of CLIP-NEEDS.md. A(action, angle, chars, base, **kw): one line per action, one clip per person
def A(action, angle, chars, base, **kw):
    for ch in chars.split():
        if f'{ch}_{action}_{angle}' not in CLIPS: C(ch, action, angle, base, wave=2, **dict(kw))


BI, SI = 'Breathing Idle', 'Sitting Idle'
# actions that already exist, for the other people
for _a, _g, _ch in (('sit', '34', 's m'), ('hold_up', 'front', 'm dr f'), ('laugh', '34', 's f'), ('shocked', 'front', 'g s'), ('ride', '34', 's'), ('stand', '34', 's t'), ('lie_awake', '34', 's f'),
                    ('reach', '34', 's m f t'), ('sit_up_bed', 'front', 's'), ('hold_face', 'front', 's'), ('fall', 'side', 's'), ('hold_hand', '34', 's'), ('eat', '34', 's'), ('mirror', 'front', 's'),
                    ('drink', '34', 's'), ('carry', 'side', 's'), ('walk', 'side', 's m f u'), ('drive', 'side', 'g f'), ('hand_over', 'side', 's m f t'), ('doc_treat', '34', 'u')):
    _src = next(d for d in list(CLIPS.values()) if d['action'] == _a and d['angle'] == _g and not d['var'])
    A(_a, _g, _ch, _src['base'], **{k: v for k, v in _src.items() if k not in ('id', 'char', 'action', 'angle', 'base', 'var', 'wave')})
# new actions
A('run', 'side', 'g s f', 'walk', mx='Running', act='run', ppm=1000, note='run cycle, mps, plays by distance')
A('phone_call', '34', 'g m f t', 'stand', T=4.0, mx=BI, act='phone_call', note='phone baked in the right hand at the ear; talks')
A('point', '34', 'g s m f', 'stand', T=3.2, mx=BI, act='point', note='right arm points ahead (screen right), glances at the viewer side')
A('hold_leg', '34', 'g s', 'seat', T=3.2, mx=SI, act='hold_leg', note='both hands on the right knee, pain')
A('sit_phone', '34', 'g', 'seat', T=3.6, mx=SI, act='sit_phone', gaze='hand', note='phone baked in the right hand, thumb scrolls')
A('hold_head', '34', 'g s', 'stand', T=3.2, mx=BI, act='hold_head', gaze='down', note='right palm on the forehead, dizzy sway')
A('bend_over', 'side', 'g s', 'stand', T=3.0, mx=BI, act='bend_over', gaze='down', wide=True, note='bent at the hips, both hands working ~0.3 m off the floor')
A('hands_work', '34', 'g s', 'stand', T=3.2, mx=BI, act='hands_work', gaze='hand', note='both hands working at counter height (~0.98 m)')
A('lie_bed', '34', 'g s', 'lie', T=3.6, act='lie_sleep', note='asleep in bed under our baked blanket (#DDE3EA); same frame + origin as lie_awake')
A('lie_floor', '34', 'g s f', 'lie', T=3.6, act='lie_floor', floor=True, incline=0, note='flat on the back on the floor, dazed (eyes open for a moment); origin = the hip contact on the floor')
A('shrug', 'front', 'g s', 'stand', T=2.6, mx=BI, act='shrug')
A('game', '34', 'g', 'seat', T=3.2, mx=SI, act='game', note='controller baked in both hands (do not draw one), leans in')
A('hands_head', 'front', 'g s m', 'stand', T=3.0, mx=BI, act='hands_head', note='both hands on the head, panic')
A('wave', 'front', 's f', 'stand', T=2.4, mx=BI, act='wave')
A('arms_up', 'front', 'g s f', 'stand', T=3.0, mx=BI, act='arms_up', ppm=1000)
A('jump', 'side', 'g s', 'stand', T=2.4, mx=BI, act='jump', ppm=900, note='crouch, straight jump (~0.35 m) with the right arm up, land')
A('talk', '34', 'f t u', 'stand', T=4.0, mx='Talking (1)', act='talk')
A('clutch_chest', '34', 'g s', 'stand', T=3.0, mx=BI, act='clutch_chest', gaze='down')
A('cough', '34', 'g s', 'stand', T=3.0, mx=BI, act='cough', note='three coughs into the right elbow')
A('kneel', '34', 'g s', 'stand', T=3.2, mx=BI, act='kneel', gaze='down', note='on the right knee, both hands working ~0.15 m off the floor')
A('spray', '34', 'g s m', 'stand', T=3.0, mx=BI, act='spray', note='right arm sprays ahead, sweeping (can at hands.R)')
A('throw', 'side', 'g f', 'stand', T=2.6, mx=BI, act='throw', wide=True, note='overhand throw: the ball leaves hands.R at frame 15 (1.0 s)')
A('crutches', 'side', 'g', 'walk', mx='Sad Walk', act='crutches', note='both crutches baked; mps, plays by distance')
A('cook', '34', 'g s', 'stand', T=3.0, mx=BI, act='cook', gaze='hand', note='left hand holds the pan handle (hands.L), right hand stirs (hands.R)')
A('lift', '34', 'g f u', 'stand', T=2.8, mx=BI, act='lift', gaze='down', note='knees bent, both hands pull up something heavy (load between hands.L/R)')
A('push_cart', 'side', 'g', 'walk', mx='Walking', act='push_cart', note='hands on a bar 1.02 m high, 0.44 m ahead')
A('rub_eyes', 'front', 'g s', 'stand', T=2.8, mx=BI, act='rub_eyes')
A('sleep_sit', '34', 'g', 'seat', T=3.6, mx=SI, act='sleep_sit', gaze='down', note='asleep, slumped, eyes closed')
A('bounce', 'side', 'g s f', 'stand', T=1.2, mx=BI, act='bounce', ppm=800, note='trampoline bounce, contact in the first 0.28 s of the loop, ~0.6 m high')
A('catch', '34', 'g f', 'stand', T=2.6, mx=BI, act='catch', note='the ball arrives between the hands at frame 14 (0.95 s), then held at the chest')
A('hang', 'front', 'g', 'stand', T=3.0, mx=BI, act='hang', ppm=900, note='hangs from a bar 2.25 m high (hands.L/R)')
A('laptop', '34', 'g', 'seat', T=3.2, mx=SI, act='laptop', gaze='hand', note='laptop baked on the lap (do not draw one)')
A('ride_bike', 'side', 'g', 'seat', T=2.0, mx=SI, act='ride_bike', seat_h=0.92, ppm=1000, note='pedals (1 turn / s); saddle 0.92 m, crank centre 0.26 m ahead + 0.30 m up, bar 0.56 m ahead + 1.08 m up; draw the bike')
A('sit_bath', '34', 'g', 'seat', T=3.6, mx=SI, act='sit_bath', seat_h=0.12, note='sits low, legs forward; the tub + foam cover him to the chest')
A('ride_cart', 'side', 'g', 'stand', T=2.8, mx=BI, act='ride_cart', note='stands on the cart rack (0.16 m up), bar 0.40 m ahead + 1.16 m up')
A('ride_scooter', 'side', 'g', 'stand', T=2.8, mx=BI, act='ride_scooter', note='stands on the deck (0.12 m up), bar 0.40 m ahead + 1.08 m up; draw the scooter')
A('splits', 'front', 'g s', 'stand', T=3.4, mx=BI, act='splits', wide=True, ppm=1000, note='slides down into the splits; loopFrom = stuck at the bottom')
A('stuck_window', '34', 'g', 'stand', T=3.0, mx=BI, act='stuck_window', wide=True, note='horizontal, hips at 1.15 m; the wall hides what is behind the hips, legs kick')
# K14 12-22: boxing for the VR Short (fists closed, headset NOT baked, gloves drawn in 2D)
A('box', '34', 'g', 'stand', T=2.0, mx=BI, act='box', wide=True, note='on the spot: guard, jab, jab, big right cross')
A('box', 'front', 'g', 'stand', T=1.6, mx=BI, act='box_front', wide=True, note='guard, right straight at the camera, left straight')
A('box', 'side', 'g', 'stand', T=1.6, mx=BI, act='box_side', wide=True, note='guard, steps 0.25 m per punch (root travel 0.5 m per loop), left then right straight')
A('punch_big', 'side', 'g', 'stand', T=1.4, mx=BI, act='punch_big', wide=True, loop=False, note='one-shot: wind-up 0-0.45 s, steps 0.35 m and throws the huge right 0.5-0.67 s, holds it out')
# K15 12-22: the K15 builders' new moves (k15acts.py). Nothing is baked in the hands.
A('yanked', 'side', 'g', 'stand', T=1.95, mx=BI, act='yanked', wide=True, loop=False, ppm=800, cam_x=0.95, note='one-shot: stands with the right fist forward at belt height 0-0.2 s, ripped off his feet 0.25-0.5, flies flat, lands on the belly at 0.92 s, slides; loopFrom = lying tail, right arm stretched out. Travel baked in frames[].root (about 1.95 m)')
A('walk_phone', 'side', 'g', 'walk', mx='Walking', act='walk_phone', note='walk cycle, mps, plays by distance; left hand holds a phone (not baked) in front of the chest, right fist at belt height in front')
A('sit_blast', '34', 'g', 'seat', T=1.55, mx=SI, act='sit_blast', loop=False, wide=True, note='one-shot: right hand at the mouth 0-0.2 s, thrown back 0.2-0.45, both hands up beside the head; loopFrom = trembling tail')
A('dry_scoop', '34', 'g', 'stand', T=2.4, mx=BI, act='dry_scoop', loop=False, note='one-shot: scoop (not baked, hands.R) at the mouth about 0.48-1.0 s, head tips back 0.6-1.0, down by 1.45; loopFrom = standing tail')
A('drive', 'front', 'g s m', 'seat', T=2.0, mx=SI, act='drive_front', ppm=1200, note='driver seen through the windshield, both hands on a wheel (not baked) at 10 and 2, 0.34 m apart, small steering moves')
A('yank', 'front', 'g s m', 'seat', T=1.5, mx=SI, act='yank_front', ppm=1200, loop=False, note='same start pose as drive_front; one-shot: 0.15-0.45 s the wheel goes 90 degrees to the DRIVER\'S left; loopFrom = holds it there')
A('shake_machine', '34', 'g', 'stand', T=1.0, mx=BI, act='shake_machine', wide=True, note='grips something at 1.00 m, hands 0.50 m apart (hands.L/R), rocks it back and forth')
A('faint', 'side', 's g', 'stand', T=2.3, mx=BI, act='faint', wide=True, loop=False, ppm=900, cam_x=-0.45, note='one-shot: knees buckle, tips backward, flat on the back at 0.92 s, arms out, limp, eyes closed; loopFrom = lying tail')
C('g', 'cough', '34', 'stand', T=1.3, var='fist', mx=BI, act='cough_fist', wave=4, note='bent forward, two coughs a loop into the right fist, left hand on the knee')
C('dr', 'doc_explain', '34', 'stand', T=3.2, var='screen', mx=BI, act='doc_screen', wave=4, wide=True, note='left arm points at a screen up ahead, right hand palm-up, talking')
A('run', 'side', 'm t', 'walk', mx='Running', act='run', ppm=1000, note='run cycle, mps, plays by distance')
# 12-22 afternoon: s333 s413 s388 s406 s355
A('fall_air', '34', 'g', 'stand', T=0.6 + 8 / 15, mx=BI, act='fall_air', wide=True, loop=False, ppm=900, note='one-shot, in the air, on the spot: grabs at nothing 0-0.2 s, tips back 45 degrees; loopFrom = flailing arms + legs')
A('climb', 'side', 'g', 'stand', T=1.2, mx=BI, act='climb', wide=True, note='climbs on the spot, 0.6 m a loop (move the ladder down 0.50 m/s); ladder 75 degrees, rungs 0.30 m apart, hands at hands.L/R')
A('lean_reach', 'side', 'g', 'stand', T=1.8, mx=BI, act='lean_reach', wide=True, loop=False, note='one-shot: leans far out ahead, right arm stretched, left hand on a rail 0.40 m ahead + 1.08 m up, back foot lifts; loopFrom = trembling tail')
A('dive', 'side', 'g', 'stand', T=20 / 15, mx=BI, act='dive', wide=True, loop=False, ppm=800, cam_x=0.95, note='one-shot: last step 0-0.2 s, head-first dive, travel baked in frames[].root (about 1.9 m); loopFrom = holds the dive pose, 35 degrees down')
A('sink', 'front', 'g', 'stand', T=2.0, mx=BI, act='sink', wide=True, note='hangs in water: arms paddle, slow kicks, nothing under the feet')
A('sit_fall', 'side', 'g', 'stand', T=17 / 15 + 1.0, mx=BI, act='sit_fall', wide=True, loop=False, note='one-shot: sits down, no chair, lands on the floor at 0.60 s, legs fly up; loopFrom = sits on the floor, right hand on the tailbone')
A('pull_chair', 'side', 'g', 'stand', T=14 / 15 + 1.0, mx=BI, act='pull_chair', wide=True, loop=False, note='one-shot: both hands on a rail 0.88 m up, pulls it 0.50 m toward himself 0.34-0.64 s with one step back; loopFrom = holds')
A('rake_hit', 'side', 'g', 'stand', T=16 / 15 + 1.0, mx=BI, act='rake_hit', wide=True, loop=False, note='one-shot: the right foot lands at 0.33 s and stays, smacked at 0.53 s, both hands on the forehead from 1.0 s; loopFrom = holds the forehead')
A('rake', 'side', 'g', 'stand', T=1.6, mx=BI, act='rake', wide=True, note='rakes: one handle through hands.R (low) and hands.L (high), 0.45 m apart, its end about 1.3 m ahead on the ground')
A('hold_throat', '34', 'g', 'stand', T=2.0, mx=BI, act='hold_throat', note='both hands round his own throat, one hard swallow a loop')
A('air_flail', 'front', 'g', 'stand', T=1.2, mx=BI, act='air_flail', wide=True, note='in the air, upright: arms windmill, legs pedal; nothing under the feet')
A('edge_fall', 'side', 'g', 'stand', T=1.0 + 10 / 12, mx=BI, act='edge_fall', wide=True, loop=False, ppm=700, cam_x=0.45, note='one-shot: the right foot lands on an edge 0.90 m up at 0.25 s, buckles, he tips over it, on the ground at 0.72 s (0.9 m ahead); loopFrom = lies on his side holding the right shin')
A('doorhit', 'side', 'g', 'stand', T=1.0 + 10 / 12, mx=BI, act='doorhit', wide=True, loop=False, ppm=800, cam_x=0.6, note='one-shot: leaps 0.20 s, right arm up, the forehead stops at 0.45 s, on the back at 0.88 s; loopFrom = lies there, right hand on the forehead')
A('doorhit', 'front', 'g', 'stand', T=1.0 + 10 / 12, mx=BI, act='doorhit', wide=True, loop=False, ppm=800, note='the same motion, seen from the front (same frame numbers)')
A('pull_walk', 'side', 's g', 'walk', mx='Walking', act='pull_walk', note='walk cycle, mps; leans forward, left arm stretched back (somebody wrist at hands.L)')
A('duck_walk', 'side', 'g', 'walk', mx='Walking', act='duck_walk', note='walk cycle, mps; ducked low, right palm on top of the head')
A('flying_elbow', 'side', 'g', 'stand', T=1.8, mx=BI, act='flying_elbow', wide=True, loop=False, ppm=800, cam_x=0.75, note='one-shot: off a ledge 0.60 m up at 0-0.2 s, flat in the air, right elbow first, lands 0.87-1.1 s (1.5 m ahead), rolls on his side; loopFrom = lies there')
A('throw', '34', 'g', 'stand', T=2.6, mx=BI, act='throw', wide=True, note='g_throw_side seen from 3/4: the ball leaves hands.R at frame 15')
A('roll_drop', 'side', 'g', 'stand', T=1.0 + 10 / 12, mx=BI, act='roll_drop', wide=True, loop=False, ppm=900, cam_x=-0.1, note='one-shot: asleep on his back 0.55 m up (draw the bed), rolls toward the camera, drops 0.36-0.70 s, lies on his side; head on screen LEFT')
# s_treadmill_side = the same frames as s_run_side (in place); the packer writes it as a copy


def clip(cid):
    return CLIPS[cid]


def wave(n):
    return [c for c, d in CLIPS.items() if d['wave'] == n]

# costume variants (WEARABLES in CLIP-NEEDS.md): same id + _<wear>; the item is worn in the frames (do not draw it)
for _id, _w in (('g_sit_34', 'sling neckbrace wristbrace boot cast_r'), ('g_sit_phone_34', 'sling legcast handbandage fingersplint'), ('g_sit_up_bed_front', 'sling'), ('s_sit_up_bed_front', 'sling'),
                ('g_lie_awake_34', 'splint'), ('g_eat_34', 'cast'), ('g_hold_hand_34', 'cast bandage cast_r'), ('s_walk_side', 'cast_r backpack boot'), ('s_sit_34', 'backpack'), ('g_carry_side', 'backpacks2'),
                ('g_stand_34', 'clock bell'), ('g_crutches_side', 'boot'), ('s_hold_hand_34', 'cast_r'), ('s_stand_34', 'cast_r'), ('g_laptop_34', 'handbandage'), ('g_walk_side', 'fingersplint')):
    for _v in _w.split():
        _d = dict(CLIPS[_id]); _vn = _v.replace('_', ''); _d.update(id=f'{_id}_{_vn}', var=_vn, wear=_v, wave=3, note=(_d.get('note', '') + f' | wears: {_vn} (baked, do not draw)').strip(' |')); CLIPS[_d['id']] = _d
