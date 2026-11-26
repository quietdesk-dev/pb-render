// kit/wide/v3l199.js (s199 "What If You Didn't Sleep for 11 Days", HYBRID D library build, 2026-11-25). Built from kit/lib.
// Journey: the DAYS (awake in bed, tally marks on the wall -> the tear-off calendar day by day -> the hallucinations -> day eleven -> the doctor's
// count-back test on his clipboard) + the "Seven-Eleven" gag (numbers only, no store). "You" = an illustrative you-story (facts.md: the 1963-64 record).
// Numbers on screen: only the script's (DAY 2, 3, 4, 11; 100 -> 65 by sevens; seven hour-stars).
import { S0, ss, cl, lerp, glow, contact, pt, layer, regPlate, PL, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['bed_teen_b_dark', 'hall_b'];
const X = await S0('s199-no-sleep-11-days', ANG);
const { sin, cos, max, min, PI, floor } = Math;
const SHIRT = CAST.guyN.top;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const tEleven = w(1, 'eleven'), tSee = w(1, 'seeing'), tThere = w(1, 'there');
  const t3 = w(3, 'Day'), t4 = w(4, 'Day'), tSign = w(5, 'see'), t11 = L0(7), tAsk = L0(8), tSixty = w(9, 'sixtyfive'), tSeven = w(10, 'seven'), tYou = w(10, 'You') - 0.04;
  // ===== A. FRAME 0: awake in bed at night, eyes wide at the ceiling; on "eleven days" eleven tally marks scratch onto the wall; on "seeing things"
  //       shadow shapes with glowing eyes creep up the wall; a push to the tally marks -> a whip-zoom into the calendar =====
  const bd = 'bed_teen_b_dark', me = X.place(bd, 'lieHead', 'guyN', 'lieAwake', {}, 0.25, 1), zM = X.headZ(me, 420);
  const TALLY = [me.hx + 1.6 * me.r, me.hy - 2.3 * me.r];
  const camA = X.KC(0, [[0, me.hx + 0.3 * me.r, me.hy - 0.5 * me.r, zM * 1.0], [tEleven + 0.4, me.hx + 1.0 * me.r, me.hy - 1.3 * me.r, zM * 0.9], [tSee, me.hx + 1.2 * me.r, me.hy - 1.5 * me.r, zM * 0.86], [L0(2) - 0.15, TALLY[0] - 0.4 * me.r, TALLY[1] + 0.9 * me.r, zM * 0.95], [L0(2), TALLY[0], TALLY[1], zM * 2.2]]);
  const wall = (g, tl, v, t) => { // the tally marks (scratched on one by one on "eleven days")
    for (let i = 0; i < 11; i++) { const k = cl((t - tEleven + 0.2 - i * 0.07) / 0.1); if (k <= 0) continue; const x = TALLY[0] - 260 + i * 46 + (i % 5 === 4 ? -180 : 0), y = TALLY[1]; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,240,210,0.85)'; g.lineWidth = 12;
      g.beginPath(); if (i % 5 === 4) { g.moveTo(x - 10, y + 60); g.lineTo(lerp(x - 10, x + 200, k), lerp(y + 60, y - 60, k)); } else { g.moveTo(x, y - 70); g.lineTo(x, lerp(y - 70, y + 70, k)); } g.stroke(); g.restore(); }
    // the shadow shapes: dark wobbly figures with glowing eyes rise up the wall (things that aren't there)
    const k = ss((t - tSee + 0.2) / 0.8); if (k > 0) for (let i = 0; i < 3; i++) { const x = me.hx + (-1.5 + 2.6 * i) * me.r + 30 * sin(t * 1.3 + i), y = me.hy - (2.0 + 0.6 * i) * me.r + (1 - k) * 300, s = me.r * (1.1 + 0.3 * i);
      g.save(); g.globalAlpha = 0.75 * k; g.fillStyle = '#05040C'; g.beginPath(); g.moveTo(x - s, y + 1.6 * s); for (let j = 0; j <= 12; j++) { const a = PI + j / 12 * PI; g.lineTo(x + cos(a) * s * (1 + 0.08 * sin(t * 5 + j)), y + sin(a) * s * 1.2); } g.lineTo(x + s, y + 1.6 * s); for (let j = 0; j < 4; j++) g.lineTo(x + s - (j + 0.5) * s / 2, y + 1.6 * s - 30 * ((j % 2) ? 1 : 0)); g.closePath(); g.fill();
        for (const sd of [-1, 1]) { glow(g, x + sd * s * 0.35, y - 0.2 * s, s * 0.35, 'rgba(255,220,90,0.9)', k); g.fillStyle = '#FFE14A'; g.beginPath(); g.ellipse(x + sd * s * 0.35, y - 0.2 * s, s * 0.12, s * 0.07 * (0.3 + 0.7 * (sin(t * 3 + i) > -0.9)), 0, 0, 7); g.fill(); } g.restore(); } };
  X.shot(bd, 0, L0(2), { label: 'A awake in bed: eleven tally marks, shapes on the wall, into the marks', cam: camA, people: [X.who('me', me, [[-1, 'lieAwake', { ex: 'tired', up: 0.6 }]], { clipBelow: me.hy + me.r * 0.95 })],
    fore: [wall, layer(bd, 'blanket', { tf: (t) => ({ ax: 600, ay: 1800, sy: 1 + 0.012 * sin(t * 2 * PI * 0.3) }) })] });
  X.whip(L0(2), { zoom: 0.18 });
  // ===== B. lines 2-4: the tear-off calendar, a page per day (DAY 2 / 3 / 4); the vignette beside it shows the day: eyes doubled, a grumpy knotted squiggle, memories drifting away =====
  const daysFn = (g, u, o) => B.daysBoard(g, u, { ...o, vig: u < t3 - L0(2) ? 'blur' : u < t4 - L0(2) ? 'twist' : 'memory' });
  X.board(daysFn, L0(2), L0(5), { o: { pages: ['DAY 2', 'DAY 3', 'DAY 4'], flipAt: [t3 - L0(2), t4 - L0(2)], light: 'night', shirt: SHIRT }, label: 'B the calendar: days 2-4',
    cam: X.KC(L0(2), [[L0(2), 460, 860, 1.12], [t3 - 0.3, 640, 1180, 1.18], [t3 + 0.2, 470, 840, 1.12], [t4 - 0.3, 640, 1200, 1.2], [t4 + 0.2, 480, 860, 1.12], [L0(5), 650, 1230, 1.22]], false) });
  // ===== C. line 5: a night street: the street sign bends into a waving person =====
  X.whip(L0(5), { dx: 130 });
  X.board(B.signBoard, L0(5), L0(6), { o: { morphAt: w(5, 'person') - L0(5) - 0.8 }, label: 'C the street sign becomes a person', bg: '#0A0E24' });
  // ===== D. line 6: he thinks he's a famous football player: stadium lights, flashes, a helmet, a spike =====
  X.whip(L0(6), { zoom: 0.18 });
  X.board(B.footballBoard, L0(6), t11, { o: { shirt: SHIRT }, label: 'D the football player', bg: '#0A1030' });
  // ===== E. line 7: DAY 11: the page tears from DAY 4 to DAY 11, the face beside it goes blank =====
  X.whip(t11, { dx: -130 });
  X.board(B.daysBoard, t11, tAsk, { tl0: t11 - 0.1, o: { pages: ['DAY 4', 'DAY 11'], flipAt: [0.3], light: 'night', vig: 'blank', shirt: SHIRT }, label: 'E day eleven: a blank face',
    cam: X.KC(t11, [[t11, 470, 860, 1.12], [t11 + 1.2, 470, 860, 1.16], [tAsk, 660, 1240, 1.3]], false) });
  // ===== F. line 8: a doctor in the hallway asks him to count back (to camera), raising his clipboard; push into the clipboard (frame in frame) =====
  const hall = 'hall_b', doc = X.place(hall, 'head', 'doctorL', 'docBoard', {}, 0.25, -1), zD = X.headZ(doc, 400);
  const clipR = (t) => { const k = cl((t - tAsk - 0.4) / 0.3), cw = 3.1 * doc.r, chh = cw * 1400 / 860, cx = doc.chest[0] - 0.1 * doc.r, cy = doc.chest[1] + 2.9 * doc.r + (1 - k) * 40; return [cx - cw / 2, cy - chh / 2, cw, chh, k]; };
  const tClip = L0(9) - 0.2, R0 = clipR(tClip), cc = [R0[0] + R0[2] / 2, R0[1] + R0[3] / 2], CNT = { stop: 65, every: 0.3 }, cnt0 = tSixty - 1.75;
  X.whip(tAsk, { zoom: 0.16 });
  X.shot(hall, tAsk, tClip, { label: 'F the doctor asks: count back from a hundred by sevens', cam: X.KC(tAsk, [[tAsk, doc.hx, doc.hy + 2.4 * doc.r, zD * 0.95], [tClip - 0.6, doc.hx, doc.hy + 2.6 * doc.r, zD * 1.02], [tClip, cc[0], cc[1] + R0[3] * 0.014, 1400 / R0[3]]]),
    people: [X.who('doc', doc, [[tAsk - 1, 'docBoard', { at: 1.2 }]])], fore: [(g, tl, v, t) => { const [x, y, cw, chh, k] = clipR(t); if (k <= 0) return; g.save(); g.globalAlpha *= k; g.drawImage(X.pic(B.countBoard, t - cnt0, CNT), 160, 260, 760, 1260, x, y, cw, chh); g.restore(); }] });
  regPlate(hall, (g, tl, v, so, t) => contact(g, doc.hx, doc.hy + 9.5 * doc.r, 3 * doc.r, 0.6 * doc.r, 0.6));
  // ===== G. line 9: the count on the clipboard: 100, 93, 86, 79, 72, 65 ... the line trails off, a red "?" =====
  X.board(B.countBoard, tClip, L0(10), { tl0: cnt0, o: CNT, label: 'G 100 -> 65 by sevens, then lost', bg: '#3A2A1E' });
  // ===== H. line 10a: seven hours a night: a sleeper under the stars, seven hour-stars light up =====
  X.whip(L0(10), { dx: 130 });
  X.board(B.sleepBoard, L0(10), tYou, { tl0: tSeven - 0.6, o: { hours: 7 }, label: 'H seven hours of sleep a night', bg: '#0A0E2A' });
  // ===== I. THE TWIST: music stops + a low hit + a push-in: his wide-awake face, the eyes are neon "7" and "11" =====
  X.board(B.sevenElevenBoard, tYou, END, { o: { shirt: SHIRT }, label: 'I twist: Seven-Eleven', diagram: false, cam: X.KC(tYou, [[tYou, 540, 960, 1.0], [END, 540, 900, 1.1]], false) });
  regPlate(bd, (g, tl, v, so, t) => { for (let i = 0; i < 7; i++) { const ph = (t * 0.03 + i * 0.14) % 1, x = me.hx - 400 + 1400 * ((i * 0.41) % 1) + 30 * sin(t * 0.5 + i), y = me.hy + 600 - 1300 * ph; g.fillStyle = `rgba(160,180,255,${0.35 * sin(ph * PI)})`; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } });
  // ---------- captions + sound ----------
  X.caps({ em: ['eleven', 'there', 'focus', 'grumpy', 'slipping', 'person', 'football', 'blank', 'sevens', 'sixtyfive', 'seven', 'seveneleven'], yAt: (t) => (t < L0(2) ? 340 : 1400) });   // in bed his head sits low in the frame: captions at the top there
  for (let i = 0; i < 11; i++) X.sf(tEleven - 0.2 + i * 0.07, 'tick', -20); X.sf(tSee, 'strain', -16); X.sf(L0(2) - 0.1, 'whoosh', -11);
  X.sf(t3, 'towel', -12); X.sf(t4, 'towel', -12); X.sf(L0(5) - 0.1, 'whoosh', -12); X.sf(tSign + 0.3, 'boing', -12); X.sf(L0(6) - 0.1, 'whoosh', -12); X.sf(L0(6) + 0.3, 'cheer', -16); X.sf(L0(6) + 1.3, 'thump', -9);
  X.sf(t11 - 0.1, 'whoosh', -12); X.sf(t11 + 0.3, 'towel', -12); X.sf(tAsk - 0.1, 'whoosh', -12); X.sf(tClip, 'whoosh', -14); for (let i = 0; i < 6; i++) X.sf(cnt0 + i * 0.3, 'tick', -16);
  X.sf(L0(10) - 0.1, 'whoosh', -12); X.sf(tSeven, 'ding', -14); X.sf(tYou, 'lowhit', -8); X.sf(tYou + 0.1, 'zap', -12); X.sf(tYou + 0.8, 'zap', -16);
  return X.done({ music: { t0: 0, t1: tYou, gainRel: -18 }, beds: [[0, L0(2), 'room'], [tAsk, tClip, 'ward']] });
}
