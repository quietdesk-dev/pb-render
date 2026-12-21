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


def clip(cid):
    return CLIPS[cid]


def wave(n):
    return [c for c, d in CLIPS.items() if d['wave'] == n]
