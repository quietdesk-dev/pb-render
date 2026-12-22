// kit/wide/v3l362.js (L100 12-21): s362 "What If You Played VR in Your Living Room" on the 3D CLIP PEOPLE (kit/lib/clips.js). Script + facts: v3\s362-played-vr.
// Clean cuts, a new place / pose / action every shot, frame 0 = line 1 happening, ending = VR standing in a kiddie pool, shown plainly, hero big.
// Shots: 1 living_w G vr (swinging wildly) | 2 bed_teen_a G hold_up the headset box | 3 living_c G vr inside a game boxing ring (ropes + posts drawn around him)
//   | 4 board driftBoard | 5 living_b G vr punches the TV (the screen cracks on "through") | 6 kitchen_e G hold_hand, a towel on the cut | 7 er2_a G sit + DR doc_treat (stitches)
//   | 8 street_a G carry the cracked TV to the curb | 9 yard_a G vr standing in a kiddie pool.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import * as B from '../lib/boards362.js';
const ANG = ['living_w', 'bed_teen_a', 'living_c', 'living_a', 'kitchen_e', 'er2_a', 'street_a', 'yard_a'];
const X = await S0('s362-played-vr', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const CL = { G_vr: 'g_vr_34', G_hold_up: 'g_hold_up_front', G_hold_hand: 'g_hold_hand_34', G_sit: 'g_sit_34', DR_doc_treat: 'dr_doc_treat_34', G_carry: 'g_carry_side' };
const HEADSET_OVERLAY = false;   // false when the vr clip is rendered WITH the headset
HTMLImageElement.prototype.decode = async () => {};   // this page only: clips.js decodes ALL frames at boot (1.4-3.7 GB here -> EncodingError on the runner); without it frames decode when drawn
const C = await useClips(X, [...new Set(Object.values(CL))]);
const cm = (fn, id) => (g, t) => { const s = C.meta(CL[id]).pxPerM / 100; g.save(); g.scale(s, s); fn(g, t); g.restore(); };
const ss2 = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const cc = (x, y, z0) => { const z = max(z0, 0.67); return [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z]; };
  const camOn = (P, t0, t1, hpx, o = {}) => { const [hx, hy, r] = P.headAt(t0 + 0.05), z = hpx / (2 * r), x = hx + (o.dx || 0) * r, y = hy + (o.dy ?? 1.6) * r; return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.05))]]); };
  const camTwo = (P, Q, t0, t1, o = {}) => { const [ax, ay, ar] = P.headAt(t0 + 0.05), [bx, by, br] = Q.headAt(t0 + 0.05), z = min(o.zmax ?? 2, 1080 / (abs(ax - bx) + 5 * max(ar, br))), x = (ax + bx) / 2 + (o.dx || 0), y = (ay + by) / 2 + (o.dy ?? 1.8) * max(ar, br);
    return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.04))]]); };
  const hs = (P, f = 1) => (g, tl, v, t) => { if (!HEADSET_OVERLAY) return; const [hx, hy, r] = P.headAt(t); B.headset(g, hx, hy - 0.05 * r, r, f); };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9), tP = w(5, 'through') - 0.1, tTV = w(9, 'kiddie') - 0.3;
  // ---------- 1 FRAME 0 "This guy played VR" (living_w): headset on, he swings wildly in the living room ----------
  const A1 = 'living_w', g1 = C.person(A1, { id: 'hero', at: [700, 2150], acts: [[0, CL.G_vr, { loop: true }]] });
  X.shot(A1, 0, c2, { label: '1 he played VR (frame 0: headset on, he swings wildly in the living room)', cam: camOn(g1, 0, c2, 300, { dy: 2.2 }), people: [], fore: [...C.fore([g1]), hs(g1)] });
  // ---------- 2 "He gets a new headset and clears a little space" (bed_teen_a): he holds up the new headset box ----------
  const A2 = 'bed_teen_a', g2 = C.person(A2, { id: 'hero', at: [760, 2260], acts: [[c2, CL.G_hold_up, { prop: { hand: 'R', draw: cm(B.headsetBox, 'G_hold_up'), r: 80 } }]] });
  X.shot(A2, c2, c3, { label: '2 he gets a new headset (his room: he holds up the box, excited)', cam: camOn(g2, c2, c3, 360, { dx: 0.6, dy: 1.9 }), people: [], fore: C.fore([g2], [layer(A2, 'mid')]) });
  // ---------- 3 "In the game, he's in a boxing ring, swinging hard." (living_c): the game world around him: ring posts, red ropes, a spotlight ----------
  const A3 = 'living_c', g3 = C.person(A3, { id: 'hero', at: [880, 1950], k: 0.92, flip: true, acts: [[c3, CL.G_vr, { loop: true, trim: null }]] });
  // the game world: an arena (crowd, spotlights, canvas floor, back ropes) covers the room (he is a touch smaller here so his whole head stays in the plate); the front ropes stay below his knees
  const ropes = (g, gx, y0, W, H, pp, n) => { const xs = [gx - W / 2, gx + W / 2]; g.lineCap = 'round'; for (const x of xs) { g.fillStyle = '#1A1E2A'; g.fillRect(x - 0.05 * pp, y0 - H, 0.1 * pp, H); g.fillStyle = '#E8283A'; g.fillRect(x - 0.07 * pp, y0 - H - 0.06 * pp, 0.14 * pp, 0.16 * pp); }
    for (let i = 0; i < n; i++) { const y = y0 - H * (0.92 - 0.3 * i); g.strokeStyle = '#120e18'; g.lineWidth = 0.06 * pp; g.beginPath(); g.moveTo(xs[0], y); g.lineTo(xs[1], y); g.stroke(); g.strokeStyle = ['#E8283A', '#F4F4F8', '#2A6AE8'][i]; g.lineWidth = 0.04 * pp; g.stroke(); } };
  const ring = (front) => (g, tl, v, t) => { const [gx, gy, pp] = g3.groundAt(c3 + 0.05); g.save();
    if (front) { ropes(g, 810, gy + 0.5 * pp, 1.5 * pp, 0.42 * pp, pp, 1); g.restore(); return; }
    const hz = gy - 0.45 * pp, bg = g.createLinearGradient(0, 0, 0, hz); bg.addColorStop(0, '#0A0E2E'); bg.addColorStop(1, '#2A3A9A'); g.fillStyle = bg; g.fillRect(0, 0, 1620, 2880);
    for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { const x = (i + (r % 2) * 0.5) * 150 - 20, y = hz - 560 + r * 120 + 12 * sin(t * 6 + i * 2 + r); g.fillStyle = ['#141A4A', '#1A2258', '#202A68', '#263278', '#2C3A88'][r]; g.beginPath(); g.arc(x, y, 48, 0, 7); g.fill(); g.fillRect(x - 66, y + 40, 132, 120); }
    for (const x of [260, 1360]) { g.fillStyle = 'rgba(255,250,210,0.16)'; g.beginPath(); g.moveTo(x - 40, 0); g.lineTo(x + 40, 0); g.lineTo(gx + 520, gy); g.lineTo(gx - 520, gy); g.closePath(); g.fill(); }
    g.fillStyle = '#D8DCEA'; g.fillRect(0, hz, 1620, 2880 - hz); g.fillStyle = '#B8C0D8'; g.fillRect(0, hz, 1620, 26);
    g.fillStyle = 'rgba(232,40,58,0.85)'; g.beginPath(); g.ellipse(gx + 60, gy, 0.62 * pp, 0.16 * pp, 0, 0, 7); g.fill(); ropes(g, 810, hz + 20, 1500, 0.95 * pp, pp, 3); g.restore(); };
  X.shot(A3, c3, c4, { label: "3 in the game he's in a boxing ring, swinging hard (living room + the game's ring around him: ropes, posts, a spotlight)", so: { under: ring(false) }, cam: X.KC(c3, [[c3, ...cc(810, 1440, 0.67)], [c4, ...cc(810, 1440, 0.68)]]), people: [], fore: [...C.fore([g3]), hs(g3, -1), ring(true)] });
  // ---------- 4 [board] "In real life, he's drifting closer and closer to the TV." ----------
  X.board(B.driftBoard, c4, c5, { label: '4 board: top view of the room, his dot drifts out of the play space toward the TV', bg: '#B8743A', diagram: true, o: { closeAt: w(4, 'closer') - c4 - 0.2, dur: c5 - c4 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 900, 1.06]], false) });
  // ---------- 5 "He throws his biggest punch, right through the screen." (living_b): the TV beside him; the screen cracks on "through" ----------
  const A5 = 'living_a', g5 = C.person(A5, { id: 'hero', at: [380, 2110], k: 0.87, acts: [[c5, CL.G_vr, { loop: true }]] });
  const tv = (g, tl, v, t) => { const [gx, gy, pp] = g5.groundAt(t), x = gx + 0.6 * pp, y = gy - 1.06 * pp, w2 = 0.5 * pp, h2 = 0.42 * pp, k = ss2((t - tP) / 0.12);
    g.save(); g.lineWidth = 0.03 * pp; g.strokeStyle = '#120e18'; g.fillStyle = '#3A2A1E'; g.fillRect(x - 0.22 * pp, gy - 0.85 * pp, 0.44 * pp, 0.85 * pp); g.strokeRect(x - 0.22 * pp, gy - 0.85 * pp, 0.44 * pp, 0.85 * pp);
    g.fillStyle = '#16161E'; g.fillRect(x - w2 / 2, y - h2 / 2, w2, h2); g.strokeRect(x - w2 / 2, y - h2 / 2, w2, h2); g.fillStyle = k > 0 ? '#22283A' : '#2A6AD8'; g.fillRect(x - w2 / 2 + 0.03 * pp, y - h2 / 2 + 0.03 * pp, w2 - 0.06 * pp, h2 - 0.06 * pp);
    if (k > 0) { g.strokeStyle = 'rgba(230,240,255,0.95)'; g.lineWidth = 0.012 * pp; const cx = x - 0.2 * w2, cy = y; for (let i = 0; i < 10; i++) { const a = i * 0.63 + 0.2, L = (0.2 + 0.25 * ((i * 7) % 5) / 5) * w2 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(a) * L, cy + sin(a) * L * 0.7); g.stroke(); }
      const b = ss2((t - tP) / 0.5); if (b < 1) { g.fillStyle = `rgba(255,255,255,${0.7 * (1 - b)})`; g.beginPath(); g.arc(cx, cy, 0.5 * pp * b + 0.05 * pp, 0, 7); g.fill(); } }
    g.restore(); };
  X.shot(A5, c5, c6, { label: '5 he throws his biggest punch, right through the screen (living room: the TV beside him cracks)', cam: X.KC(c5, [[c5, ...cc(810, 1440, 0.67)], [c6, ...cc(810, 1440, 0.69)]]), people: [], fore: [...C.fore([g5]), hs(g5), tv] });
  // ---------- 6 "The TV crashes down, and his hand is cut open." (kitchen_e): at the sink, a towel pressed on his hand ----------
  const A6 = 'kitchen_e', g6 = C.person(A6, { id: 'hero', at: [900, 2700], acts: [[c6, CL.G_hold_hand, { prop: { hand: 'L', draw: cm(B.towel, 'G_hold_hand'), r: 50 } }]] });
  X.shot(A6, c6, c7, { label: '6 the TV crashes down and his hand is cut open (kitchen: a towel pressed on his hand)', cam: camOn(g6, c6, c7, 380, { dx: 0.4, dy: 2.2 }), people: [], fore: C.fore([g6]) });
  // ---------- 7 "At the ER, he gets eight stitches across his knuckles." (er2_a): he sits on the bed, the doctor stitches his hand ----------
  const A7 = 'er2_a', hd7 = pt(A7, 'head'), g7 = C.person(A7, { id: 'hero', at: [hd7[0] - 100, hd7[1] + 250], h: 0.6, acts: [[c7, CL.G_sit]], shadow: false }),
    d7 = C.person(A7, { id: 'doc', at: [1250, 2780], flip: true, acts: [[c7, CL.DR_doc_treat]] });
  X.shot(A7, c7, c8, { label: '7 at the ER, eight stitches across his knuckles (the doctor stitches his hand)', cam: camTwo(g7, d7, c7, c8, { dy: 1.6 }), people: [], fore: C.fore([g7, d7], [layer(A7, 'rails')]) });
  // ---------- 8 "The TV doesn't make it." (street_a): he carries the cracked TV out to the curb ----------
  const A8 = 'street_a', s1 = pt(A8, 'sideFeet'), g8 = C.person(A8, { id: 'hero', path: [[c8, 280, 2330], [c9, 1000, 2330]], flip: 'auto', acts: [[c8, CL.G_carry, { prop: { hand: 'R', draw: cm(B.tvBroken, 'G_carry'), r: 120 } }]] });
  X.shot(A8, c8, c9, { label: "8 the TV doesn't make it (street: he carries the cracked TV to the curb)", cam: X.KC(c8, [[c8, ...cc(810, 1500, 0.67)], [c9, ...cc(810, 1500, 0.67)]]), people: [], fore: [...C.fore([g8], [layer(A8, 'car')])] });
  // ---------- 9 PUNCHLINE "Now he plays VR in the backyard, standing in a kiddie pool" (yard_a): headset on, swinging, ankle-deep in a kiddie pool ----------
  const A9 = 'yard_a', lf = pt(A9, 'lawnFeet'), g9 = C.person(A9, { id: 'hero', at: [lf[0] - 1150, lf[1] + 420], acts: [[c9, CL.G_vr, { loop: true }]] });
  const pool = (front) => (g, tl, v, t) => { const [gx, gy, pp] = g9.groundAt(c9 + 0.1); (front ? B.kiddiePoolFront : B.kiddiePool)(g, gx, gy - 0.05 * pp, 1.25 * pp, t); };
  X.shot(A9, c9, END, { label: '9 PUNCHLINE: he plays VR in the backyard standing in a kiddie pool (big, swinging)', so: { under: pool(false) }, cam: X.KC(c9, (() => { const [hx, hy, r] = g9.headAt(c9 + 0.1), [gx, gy, pp] = g9.groundAt(c9 + 0.1), z = 1920 / ((gy + 0.3 * pp) - (hy - 1.6 * r)) * 0.98; return [[c9, ...cc(hx, (hy + gy) / 2, z)], [tTV, ...cc(hx, (hy + gy) / 2, z * 1.01)], [END, ...cc(hx, (hy + gy) / 2, z * 1.03)]]; })()),
    people: [], fore: [...C.fore([g9], [pool(true)]), hs(g9)] });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['VR', 'ER', 'headset', 'boxing', 'ring', 'closer', 'TV', 'punch', 'screen', 'crashes', 'cut', 'eight', 'stitches', 'backyard', 'kiddie', 'pool'], yAt: (t) => (t >= c9 ? 1600 : 1480) });
  X.sf(tP + 0.08, 'crack', -10); X.sf(w(6, 'crashes') - 0.05, 'thump', -10); X.sf(w(9, 'pool') - 0.05, 'pop', -13);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'ward']] });
}
