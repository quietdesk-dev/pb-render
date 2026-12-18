"""framing_check.py (2026-11-26, creator on the hot tub: "zoomed in too much, you can't see anything" + "the pictures were not flowing";
pb-visual-formula "Framing" + "Graphics stay inside the story").

  python -X utf8 tools/framing_check.py <frames.json> [--quiet] [--json out.json]

<frames.json> = the film engine's per-frame log: the render's `silent.frames.json` or a dry's `dry.frames.json` (filmc.mjs from 2026-11-26 logs
`hd` heads [x, y, r, id], `pb` person boxes [x0, y0, x1, y1, id] and `kp` key props [x0, y0, x1, y1, name], screen px, 1080x1920) + `scenes`.
The MAIN PERSON of a scene = the one with the biggest head in it (on average). Frames inside a portal / zoom-through (zt) are skipped.
FAIL if:
  CUT       the main person's head (or the side of the body) or a key prop is cut by the frame edge for > 0.5 s;
  CLOSE     a close-up (main head wider than CLOSE_W of the frame width, or a key prop over 70% of the frame) lasts > 1.2 s;
  OPENING   a new place (a plate set whose base name differs from the last people place) opens on a close shot: the main head over OPEN_W
            of the frame width once it settles (the smallest size in its first 0.7 s: a match cut may open on the matched head
            and pull back; no people = a wide establishing shot = fine). A head leaving the frame fast (> 400 px/s, a camera move off it) is not a CUT.
  BOARDS    2+ different board styles in a row (board scenes back to back with different labels; a gag/twist board = a literal scene,
            not a diagram style), or boards > 50% of the runtime.
WARN: a board run > 3 s without the people (back to the people within ~3 s);
      SMALL: the main person's head under SMALL_PX (200 px) wide for > 1.5 s (boss 11-26: target MEDIUM-WIDE, heads ~280-470 px; a wide
      establishing beat under 1.5 s is fine); GOLD tally outside its bands (>= 4 people angles, >= 3 boards, boards 20-40%).
IN-SCENE CUTAWAYS COUNT AS BOARDS (boss 11-26): an X-ray / cutaway drawn INSIDE a people shot is tagged in its beat label with
  `[cutaway]` (the whole scene) or `[cutaway 10.20-12.40]` (that time span); it counts toward the board share, the board tally and the
  board-row rule (style 'cutaway'), while the people framing rules still apply to the people in it.
Calibration in the docstring footer / NEXT-BUILD-library.md (READY-D energy drinks PASS, READY-NEXT hot tub FAIL on close-ups)."""
import json
import re
import sys

SW, SH = 1080, 1920
CLOSE_W = 0.55      # head width / frame width that counts as a close-up
OPEN_W = 0.50       # head width / frame width a new place may open on (medium = head to waist)
CUT_S, CLOSE_S = 0.5, 1.2
PROP_FILL = 0.70
EXIT_V = 400       # px/s: a head leaving the frame this fast = a camera move off it (a transition), not a cut framing
OPEN_WIN = 0.7     # s: a new place must SETTLE wide/medium within this (a match cut / pull-back may start closer)
SMALL_PX, SMALL_S = 200, 1.5
CUTAWAY = re.compile(r'\[cutaway(?:\s+([\d.]+)\s*-\s*([\d.]+))?\]', re.I)
LITERAL = re.compile(r'twist|gag', re.I)   # gag / ending boards = literal scenes away from the story set (template rule 6), not a diagram style
SUFFIX = re.compile(r'(_(a|b|c|d|e|s|w|p|q|lit|dark|day|night|n|v2|v3))+$')


def place(set_name):
    return SUFFIX.sub('', set_name or '')


def main():
    a = sys.argv[1:]
    quiet = '--quiet' in a
    jout = a[a.index('--json') + 1] if '--json' in a else None
    D = json.load(open(a[0], encoding='utf-8'))
    fps = D.get('fps', 30)
    F = D['frames']
    if not F or 'hd' not in F[0]:
        print('FRAMING: FAIL (no head boxes in this frames.json: render/dry it with filmc.mjs from 2026-11-26)')
        sys.exit(2)
    scenes = D.get('scenes') or []
    beats = {b.get('n'): b for b in D.get('beats') or []}
    dur = max(len(F) / fps, (F[-1].get('t', 0) + 1 / fps) if F else 0)   # U1: a stepped dry has fewer frames than the Short (dur was halved)
    cuts_t = []   # in-scene cutaway spans (boards inside a people shot)
    for si, s in enumerate(scenes):
        if s.get('set') == 'board':
            continue
        for n in range(s.get('n0', -1), s.get('n1', -2) + 1):
            for m_ in CUTAWAY.finditer((beats.get(n) or {}).get('label') or ''):
                a0, a1 = (float(m_.group(1)), float(m_.group(2))) if m_.group(1) else (s['t0'], s['t1'])
                cuts_t.append((max(a0, s['t0']), min(a1, s['t1'])))
    if not cuts_t:
        for s in scenes:
            for m_ in CUTAWAY.finditer(s.get('label') or ''):
                a0, a1 = (float(m_.group(1)), float(m_.group(2))) if m_.group(1) else (s['t0'], s['t1'])
                cuts_t.append((a0, a1))
    cuts_t = sorted(set(c for c in cuts_t if c[1] > c[0]))

    def scene_at(t):
        for i, s in enumerate(scenes):
            if s['t0'] <= t < s['t1']:
                return i
        return len(scenes) - 1 if scenes and t >= scenes[-1]['t0'] else None

    # main person per scene = the id with the biggest mean head radius (on screen frames only)
    acc = {}
    sc_of = [scene_at(f['t']) for f in F]
    for f, si in zip(F, sc_of):
        for x, y, r, i in f['hd']:
            if -r < x < SW + r and -r < y < SH + r:
                d = acc.setdefault(si, {}).setdefault(i, [0, 0])
                d[0] += r
                d[1] += 1
    main_of = {si: max(d.items(), key=lambda kv: kv[1][0] / kv[1][1] * min(1, kv[1][1] / 10))[0] for si, d in acc.items()}

    fails, warns, stats = [], [], {}
    # ---- per frame: cut / close (a run = the same condition on consecutive frames) ----
    runs = {}
    bad_cut, bad_close, bad_small = [], [], []
    widest = (0, 0)
    prev_head = {}

    def close_run(key, t):
        r0, what = runs.pop(key)
        lim, out = (CUT_S, bad_cut) if key[0] in ('cut', 'kcut') else (SMALL_S, bad_small) if key[0] == 'small' else (CLOSE_S, bad_close)
        if t - r0 > lim:
            out.append(f'{r0:.1f}-{t:.1f} s ({what})')

    for f, si in zip(F, sc_of):
        t = f['t']
        s = scenes[si] if si is not None else {}
        board = s.get('set') == 'board'
        zt = bool(f.get('zt'))
        m = main_of.get(si)
        active = {}
        H = [h for h in f['hd'] if h[3] == m] if m is not None else []
        B = [b for b in f.get('pb', []) if b[4] == m] if m is not None else []
        if H and not zt and not board:
            x, y, r, _ = H[0]
            if -r < x < SW + r and -r < y < SH + r:
                hw = 2 * r / SW
                if hw > widest[0]:
                    widest = (hw, t)
                head_cut = (y - r * 1.2 < 0) or (x - r < 0) or (x + r > SW) or (y + r > SH)
                # an EXIT move (the camera tilts/pans off the person to the next subject, e.g. down into a clipboard): the head centre
                # moving away from the frame centre faster than EXIT_V is a transition, not a framing
                ph = prev_head.get(m)
                if head_cut and ph and t - ph[2] < 0.1:
                    d0 = abs(ph[0] - SW / 2) + abs(ph[1] - SH / 2)
                    d1 = abs(x - SW / 2) + abs(y - SH / 2)
                    if (d1 - d0) / (t - ph[2]) > EXIT_V:
                        head_cut = False
                prev_head[m] = (x, y, t)
                side_cut = False
                if B and hw <= CLOSE_W:   # a close-up crops the body anyway; that is the CLOSE rule's job
                    b = B[0]
                    side_cut = (min(b[2], SW) - max(b[0], 0)) / max(1, b[2] - b[0]) < 0.75
                if head_cut or side_cut:
                    active[('cut', m)] = f'{m} cut by the frame edge'
                if hw > CLOSE_W:
                    active[('close', m)] = f'{m} head up to {hw * 100:.0f}% of the width'
                if 2 * r < SMALL_PX:
                    active[('small', m)] = f'{m} head {2 * r:.0f} px'
        if not zt and not board:
            for x0, y0, x1, y1, n in f.get('kp', []):
                A = max(1, (x1 - x0) * (y1 - y0))
                inside = max(0, min(x1, SW) - max(x0, 0)) * max(0, min(y1, SH) - max(y0, 0))
                if 0.05 < inside / A < 0.9:
                    active[('kcut', n)] = f'key prop {n} cut by the frame edge'
                if inside / (SW * SH) > PROP_FILL:
                    active[('kfill', n)] = f'key prop {n} fills > 70% of the frame'
        for key in [k for k in runs if k not in active]:
            close_run(key, t)
        for key, what in active.items():
            if key in runs:
                runs[key] = (runs[key][0], what if 'up to' not in what or float(what.split('up to ')[1].split('%')[0]) > float(runs[key][1].split('up to ')[1].split('%')[0]) else runs[key][1])
            else:
                runs[key] = (t, what)
    for key in list(runs):
        close_run(key, F[-1]['t'] + 1 / fps)
    if bad_cut:
        fails.append(f'CUT (main person / key prop cut by the frame edge > {CUT_S} s): {len(bad_cut)}: ' + '; '.join(bad_cut[:12]))
    if bad_small:
        warns.append(f'SMALL (main head < {SMALL_PX} px for > {SMALL_S} s: frame medium-wide, heads ~280-470 px): {len(bad_small)}: ' + '; '.join(bad_small[:12]))
    if bad_close:
        fails.append(f'CLOSE (close-up > {CLOSE_S} s: head > {CLOSE_W * 100:.0f}% of the width or a prop > 70%): {len(bad_close)}: ' + '; '.join(bad_close[:12]))

    # ---- new places open wide / medium ----
    last_place, bad_open, opens = None, [], []
    for si, s in enumerate(scenes):
        if s.get('set') == 'board':
            continue
        pl = place(s.get('set'))
        if pl == last_place:
            continue
        last_place = pl
        m = main_of.get(si)
        ws = []
        t_start = None
        for f, sj in zip(F, sc_of):
            if sj != si or f.get('zt'):
                continue
            if t_start is None:
                t_start = f['t']
            if f['t'] - t_start > OPEN_WIN:
                break
            for x, y, r, i in f['hd']:
                if i == m and -r < x < SW + r and -r < y < SH + r:
                    ws.append(2 * r / SW)
        w = min(ws) if ws else 0   # the settled size: a match cut may open on the matched head and pull back
        opens.append((round(s['t0'], 2), s.get('set'), round(w * 100)))
        if w > OPEN_W:
            bad_open.append(f'{s["t0"]:.1f} s {s.get("set")} opens with the head {w * 100:.0f}% wide')
    if bad_open:
        fails.append(f'OPENING (a new place opens wide/medium: head <= {OPEN_W * 100:.0f}% of the width): {len(bad_open)}: ' + '; '.join(bad_open))

    # ---- boards ----
    def blabel(s):
        b = beats.get(s.get('n0'))
        return (b or {}).get('label') or s.get('label') or '?'
    bt, prev, bad_row, run0 = 0.0, None, [], None
    long_runs = []
    segs = []   # (t0, t1, is_board, label): boards, in-scene cutaways and people stretches in time order
    for s in scenes:
        if s.get('set') == 'board':
            segs.append((s['t0'], s['t1'], True, blabel(s)))
            continue
        t = s['t0']
        for a0, a1 in [c for c in cuts_t if c[0] < s['t1'] and c[1] > s['t0']]:
            if a0 > t + 0.05:
                segs.append((t, a0, False, ''))
            segs.append((a0, a1, True, 'cutaway'))
            t = a1
        if s['t1'] > t + 0.05:
            segs.append((t, s['t1'], False, ''))
    nb = sum(1 for g in segs if g[2])
    angles = sorted({s.get('set') for s in scenes if s.get('set') != 'board'})
    for t0_, t1_, isb, lab0 in segs:
        s = {'t0': t0_, 't1': t1_}
        if isb:
            bt += t1_ - t0_
            lab = re.sub(r'[ _-]?\d+$', '', lab0)
            if prev is not None and prev != lab and not LITERAL.search(lab):
                bad_row.append(f'{s["t0"]:.1f} s {prev} -> {lab}')
            prev = lab
            if lab0 != 'cutaway':   # a cutaway keeps the people in the shot: not a "board without the people" run
                run0 = s['t0'] if run0 is None else run0
        else:
            if run0 is not None and s['t0'] - run0 > 3.0:
                long_runs.append(f'{run0:.1f}-{s["t0"]:.1f} s')
            prev, run0 = None, None
    share = bt / dur if dur else 0
    if bad_row:
        fails.append(f'BOARD ROW (2+ different board styles in a row): {len(bad_row)}: ' + '; '.join(bad_row))
    if share > 0.5:
        fails.append(f'BOARD SHARE: {share * 100:.0f}% of the Short (max 50%)')
    if long_runs:
        warns.append('boards > 3 s without the people: ' + ', '.join(long_runs))
    tally = f'GOLD tally: {len(angles)} people angles, {nb} boards ({len(cuts_t)} in-scene cutaways), boards {share * 100:.0f}%'
    if len(angles) < 4 or nb < 3 or not 0.2 <= share <= 0.4:
        warns.append(tally + ' (bands: >= 4 angles, >= 3 boards, boards 20-40%)')

    verdict = 'FAIL' if fails else 'PASS'
    print(f'FRAMING: {verdict} (widest main head {widest[0] * 100:.0f}% at {widest[1]:.1f} s; boards {share * 100:.0f}% = {nb} incl. {len(cuts_t)} cutaways; {len(angles)} angles; {len(opens)} places; '
          f'openings {", ".join(f"{t}s {n} {w}%" for t, n, w in opens)})')
    for x in fails:
        print('  FAIL ' + x)
    for x in warns:
        print('  WARN ' + x)
    if jout:
        json.dump({'verdict': verdict, 'fails': fails, 'warns': warns, 'widest': widest, 'board_share': share, 'opens': opens, 'boards': nb, 'cutaways': cuts_t, 'angles': angles}, open(jout, 'w'))
    sys.exit(2 if fails else 0)


if __name__ == '__main__':
    main()
