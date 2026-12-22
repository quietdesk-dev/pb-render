// kit/wide/filmc.mjs (route A hybrid, 2026-11-25): a COPY of film.mjs that loads filmc.html (plates + roll/shake/whip post) and serves the plate PNGs
// from C:/Users/ycbar/Videos/Powerbound/shorts-v3/_work/<plates dir> at /platesout/ (--plates plates_prev | plates). Everything else = film.mjs.
// (film.mjs: renders a LONG-VIDEO film (film.html + a spec, e.g. p11) -> silent mp4 + its .checks.txt; or --dry (all checks, nothing encoded), --stills.
// Checks: hand + eyes + MIDAIR per person, SCALE (real size), FACE (a graphic over a face longer than 0.5 s), FRAME-0 (someone on screen at frame 0).
// (copied from wide.mjs, 2026-11-15)
//   node wide.mjs --spec test01 --out C:/.../test01.mp4         (render; writes the hand-check report next to it)
//   node wide.mjs --spec test01 --dry C:/.../dry.json           (every frame drawn + checked, nothing encoded)
//   node wide.mjs --spec test01 --stills 1,4.5 --dir C:/...     (PNG stills)
//   node wide.mjs --spec test01 --strips C:/.../strips          (12 fps frames of every beat -> one contact strip per action)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url';
// portability (2026-11-25, cloud render): PB_PLAYWRIGHT = playwright's index.mjs, PB_PLATES_BASE = the folder holding the plate dirs, PB_BROWSER_CHANNEL = msedge (default) | chromium (Playwright's own build).
// Unset = the Windows defaults below, so local runs are unchanged.
const PW_MJS = process.env.PB_PLAYWRIGHT || 'C:/Users/ycbar/TrialStudio/studio/node_modules/playwright/index.mjs';
const { chromium } = await import(fs.existsSync(PW_MJS) ? pathToFileURL(PW_MJS).href : 'playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = {}; { const a = process.argv.slice(2); for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); args[k] = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true; } }
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const PLATES = (process.env.PB_PLATES_BASE || 'C:/Users/ycbar/Videos/Powerbound/shorts-v3/_work').replace(/[\/]+$/, '') + '/' + (args.plates || 'plates');
const CLIPLIB = (process.env.PB_CLIPLIB || 'C:/Users/ycbar/Videos/Powerbound/cliplib').replace(/[\/]+$/, '');   // K9 12-21: the 3D people clip library (kit/lib/clips.js), served at /cliplib/
const server = http.createServer((req, res) => { const u0 = decodeURIComponent(req.url.split('?')[0]), p = u0.startsWith('/platesout/') ? path.join(PLATES, u0.slice(11)) : u0.startsWith('/cliplib/') ? path.join(CLIPLIB, u0.slice(9)) : path.join(ROOT, u0);
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TY[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(res); }).listen(0);
const PORT = server.address().port, FPS = +(args.fps || 30);
const CHANNEL = process.env.PB_BROWSER_CHANNEL || 'msedge';
const browser = await chromium.launch({ ...(CHANNEL === 'chromium' ? {} : { channel: CHANNEL }), args: ['--disable-gpu', '--disable-dev-shm-usage', '--force-color-profile=srgb'] });
const PORT9 = !!args.portrait;   // shorts v3: --portrait = 1080x1920 (9:16), else 16:9 as before
const page = await browser.newPage({ viewport: PORT9 ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('[pageerror]', e.message)); page.on('console', (m) => { if (/error|warn/i.test(m.type())) console.log('[page]', m.text()); });
await page.goto(`http://localhost:${PORT}/kit/wide/filmc.html?spec=${args.spec}&fps=${FPS}${PORT9 ? '&portrait=1' : ''}${args.ep ? '&ep=' + args.ep : ''}${args.v3 ? '&v3=1' : ''}${args.stub ? '&stub=' + args.stub : ''}`);
await page.waitForFunction('window.READY === true || !!window.BOOT_ERROR', null, { timeout: 60000 });
const boot = await page.evaluate('window.BOOT_ERROR'); if (boot) { console.log('BOOT ERROR', boot); await browser.close(); server.close(); process.exit(1); }
const total = await page.evaluate('window.TOTAL_FRAMES'), beats = await page.evaluate('window.BEATS');
const LSTAT = await page.evaluate('globalThis.LOGIC_STATIC || []');
const done = async (c = 0) => { await browser.close(); server.close(); process.exit(c); };
// the hand-check report: per beat, every failing check kind (who:action: CHECK) with its count, first time and an example
// ---- p11 v2 (creator: "graphics too big and misplaced"): GFX-SIZE, GFX-SAFE, GFX-OVERLAP, GFX-PLACE + the subject-size floor + EMPTY (FAIL) ----
const SW = PORT9 ? 1080 : 1920, SH_ = PORT9 ? 1920 : 1080, SAFE = PORT9 ? [60, 230, 930, 1480] : [96, 54, 1824, 1026];   // 9:16 safe box: clear of the Shorts UI (right buttons, bottom title)
const CAP = { word: [0.28, 0.22], hero: [0.35, 0.30], panel: [0.40, 0.45], row: [0.55, 0.16], title: [0.6, 0.36] };
const CAT = (k) => (['stat', 'label', 'slam', 'bar'].includes(k) ? 'word' : ['count', 'watch', 'meter', 'timer', 'draw', 'insert'].includes(k) ? 'hero' : k === 'ticks' ? 'row' : k === 'title' ? 'title' : 'panel');
const EXEMPT_SUBJ = new Set((await page.evaluate('window.EXEMPT')) || [1, 92, 153, 154, 166, 177]), NOPEOPLE_SETS = new Set(['lab', 'overhead', 'shelf', 'board', 'hill']);
const inter = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const circBox = (c, B) => { const [x, y, r] = c, R = r * 1.15, qx = Math.max(B[0], Math.min(x, B[2])), qy = Math.max(B[1], Math.min(y, B[3])); return (qx - x) ** 2 + (qy - y) ** 2 < R * R; };
function gfxIssues(L) {   // per frame: [kind, gfx id, detail]
  const out = [], G2 = L.gx || [];
  for (const q of G2) { const B = q.slice(0, 4), id = q[4], k = q[5], c = CAT(k), [cw, ch] = CAP[c], w = B[2] - B[0], h = B[3] - B[1];
    if ((w > cw * SW + 1 || h > ch * SH_ + 1)) out.push(['GFX-SIZE', id, `${k} ${Math.round(w)}x${Math.round(h)} px (cap ${Math.round(cw * SW)}x${Math.round(ch * SH_)})`]);
    if (B[0] < SAFE[0] - 1 || B[1] < SAFE[1] - 1 || B[2] > SAFE[2] + 1 || B[3] > SAFE[3] + 1) out.push(['GFX-SAFE', id, `${k} box ${B.map(Math.round).join(',')} outside the 5% margin`]);
    for (const o of G2) if (o[4] > id && inter(B, o) > 0) out.push(['GFX-OVERLAP', id, `${k} over graphic #${o[4]} ${o[5]}`]);
    for (const hb of L.hud || []) if (inter(B, hb) > 0) out.push(['GFX-OVERLAP', id, `${k} over the HUD`]);
    for (const kb of L.bodies || []) { if (kb[5] !== 2) continue; const A = Math.max(1, (kb[2] - kb[0]) * (kb[3] - kb[1])); if (inter(B, kb) / A > 0.1) out.push(['GFX-OVERLAP', id, `${k} over ${kb[4]} (a sign / poster / screen in the set)`]); }   // boss (p09 review): drawn set signs + posters count
    for (const hd of L.heads || []) if (hd[0] > 0 && hd[0] < SW && hd[1] > 0 && hd[1] < SH_ && circBox(hd, B)) out.push(['GFX-OVERLAP', id, `${k} over ${hd[3]}'s head`]);
    for (const b of L.bodies || []) { if (b[5] === 1) continue; const A = (b[2] - b[0]) * (b[3] - b[1]); if (A > 0 && inter(B, b) / A > 0.3) out.push(['GFX-PLACE', id, `${k} on top of ${b[4]} (${Math.round(100 * inter(B, b) / A)}% of the body)`]); } }
  return out;
}
function report(log) {
  const by = {}; for (const L of log) { if (!L.fails.length) continue; const b = L.beat || '?'; by[b] = by[b] || {}; for (const m of L.fails) { const k = m.replace(/ (off|snaps|hip|foot|feet|-?\d).*$/, '').trim(); const e = by[b][k] || (by[b][k] = { n: 0, t: L.t, ex: m }); e.n++; } }
  const lines = []; let bad = 0; const kind = (k) => (/SCALE/.test(k) ? 'S' : /MIDAIR/.test(k) ? 'M' : /EYES/.test(k) ? 'E' : /BODY-OVERLAP/.test(k) ? 'O' : /TALK-FACE/.test(k) ? 'T' : 'H'), badK = { H: 0, S: 0, M: 0, E: 0, O: 0, T: 0 };
  for (const B of beats) { const e = by[B.label]; const ks = e ? Object.entries(e).filter(([, v]) => v.n >= 3) : []; if (!ks.length) { lines.push(`OK    ${B.label}`); continue; } bad++; for (const K of new Set(ks.map(([k]) => kind(k)))) badK[K]++; lines.push(`FAIL  ${B.label}: ` + ks.map(([k, v]) => `${k} x${v.n} (from ${v.t.toFixed(2)} s, e.g. "${v.ex}")`).join('; ')); }
  // FACE: a graphic box over a head for more than 0.5 s in a row
  let run = 0, worst = 0, at = 0, faceBad = []; for (const L of log) { if (L.face) { run++; if (run > worst) { worst = run; at = L.t; } if (run === Math.round(FPS * 0.5) + 1) faceBad.push(`${L.t.toFixed(1)} s (${L.face})`); } else run = 0; }
  const f0 = log.find((L) => L.f === 0);
  lines.push(badK.H ? `HAND CHECKS: ${badK.H} beat(s) FAIL` : 'HAND CHECKS: all beats PASS');
  lines.push(badK.E ? `EYES: ${badK.E} beat(s) FAIL` : 'EYES (equal): all PASS');
  lines.push(badK.M ? `MIDAIR: ${badK.M} beat(s) FAIL` : 'MIDAIR: all PASS');
  lines.push(badK.O ? `BODY-OVERLAP (same depth, > 10%): ${badK.O} beat(s) FAIL` : 'BODY-OVERLAP (same depth, > 10%): all PASS');
  lines.push(badK.T ? `TALK-FACE (speaker turned to the listener): ${badK.T} beat(s) FAIL` : 'TALK-FACE (speaker turned to the listener): all PASS');
  // LOGIC (2026-11-18, motion study L1-L6): per kind + person, a run longer than 0.5 s = FAIL (L-POP: any frame); + the static scene-join checks
  { const K = ['L-WALK', 'L-SPEAKER', 'L-FOCUS', 'L-POP'], open = {}, bad = {}; for (const k of K) bad[k] = [];
    const close = (key, tEnd) => { const e = open[key]; delete open[key]; const k = key.split('|')[0]; if (k === 'L-POP' || tEnd - e.t0 > 0.5) bad[k].push(`${e.t0.toFixed(1)}-${tEnd.toFixed(1)} s (${key.split('|')[1]}, shot ${e.shot}: ${e.d})`); };
    for (const L of log) { const now = new Set(); for (const [k, id, d] of L.lg || []) { const key = k + '|' + id; now.add(key); if (!open[key]) open[key] = { t0: L.t, shot: L.shot, d }; }
      for (const key of Object.keys(open)) if (!now.has(key)) close(key, L.t); }
    for (const key of Object.keys(open)) close(key, log.length ? log[log.length - 1].t : 0);
    const NM = { 'L-WALK': 'L-WALK (walk the way you face)', 'L-SPEAKER': 'L-SPEAKER (a speaker faces the listener / crowd)', 'L-FOCUS': 'L-FOCUS (the audience faces the focus)', 'L-POP': 'L-POP (no jump inside a scene)' };
    for (const k of K) lines.push(bad[k].length ? `${NM[k]}: FAIL ${bad[k].length}: ${bad[k].slice(0, 30).join('; ')}` : `${NM[k]}: PASS`);
    const ST = LSTAT || [], sf = ST.filter((q) => q[0] === 'FAIL'), sw = ST.filter((q) => q[0] === 'WARN'), fm = (q) => `${q[1]} ${q[2]} at ${q[3]} s: ${q[4]}`;
    lines.push(sf.length ? `L-TELEPORT / L-ORDER (same set across a dissolve): FAIL ${sf.length}: ${sf.map(fm).join('; ')}` : 'L-TELEPORT / L-ORDER (same set across a dissolve): PASS');
    if (sw.length) lines.push(`L-TELEPORT WARN ${sw.length}: ${sw.map(fm).join('; ')}`);
    const nb = K.reduce((s, k) => s + bad[k].length, 0) + sf.length; lines.push(nb ? `LOGIC: FAIL (${nb})` : 'LOGIC: PASS'); }
  // DIAGRAM SHARE (creator 2026-11-18: competitors 5-15%, Nero ~40%): full-screen animated diagram scenes (so.diagram) as a share of the runtime
  { const n = log.length, d = log.filter((L) => L.dg).length, pc = n ? 100 * d / n : 0; lines.push(`DIAGRAMS (full-screen animated diagrams, target 15-20%, FAIL < 10%): ${pc < 10 ? 'FAIL' : pc < 15 ? 'LOW' : 'PASS'} ${pc.toFixed(1)}%`); }
  const Wst = {}; for (const L of log) for (const [n, o] of L.sc || []) { if (Wst[n] == null || Math.abs(o) > Math.abs(Wst[n])) Wst[n] = o; }
  lines.push(`SCALE CHECK (real size, 15%): ${badK.S ? badK.S + ' beat(s) FAIL' : 'all beats PASS'} | ${Object.keys(Wst).length} things measured, worst: ` + Object.entries(Wst).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 8).map(([n, o]) => `${n} ${o > 0 ? '+' : ''}${o}%`).join(', '));
  lines.push(faceBad.length ? `FACE (graphic over a face > 0.5 s): FAIL at ${faceBad.slice(0, 8).join(', ')}` : `FACE (graphic over a face > 0.5 s): PASS (longest ${(worst / FPS).toFixed(2)} s at ${at.toFixed(1)} s)`);
  { let run = 0, bad = []; for (const L of log) { const cut = (L.heads || []).filter((h) => h[0] > 0 && h[0] < SW && h[1] > 0 && h[1] < SH_ && (h[1] - h[2] * 1.2 < 0 || h[1] + h[2] > SH_ || h[0] - h[2] < 0 || h[0] + h[2] > SW)); if (cut.length && !L.zt && !/INSERT|CUTAW/.test(L.beat || '')) { run++; if (run === Math.round(FPS * 0.5) + 1) bad.push(`${L.t.toFixed(1)} s (${cut.map((h) => h[3]).join(', ')})`); } else run = 0; }   // boss (p10): heads cut off by the frame edge
    lines.push(bad.length ? `FACE-CUT (a head cut by the frame edge > 0.5 s): FAIL at ${bad.slice(0, 12).join(', ')}` : 'FACE-CUT (a head cut by the frame edge > 0.5 s): PASS'); }
  // boss (p12): FACE-HIDDEN = a face painted over by a set piece (counter, ledge, car body) > 1 s; CAR-CABIN = a head/body outside a vehicle's cabin or above its roof > 0.3 s
  const runT = (key, min) => { const t0 = {}, bad = []; for (const L of log) { const on = new Set(L.zt ? [] : L[key] || []); for (const id of Object.keys(t0)) if (!on.has(id)) { if (L.t - t0[id] > min) bad.push(`${t0[id].toFixed(1)}-${L.t.toFixed(1)} s (${id}, shot ${log.find((q) => q.t >= t0[id]).shot})`); delete t0[id]; } for (const id of on) if (t0[id] == null) t0[id] = L.t; } return bad; };
  { const b = runT('fh', 1.0); lines.push(b.length ? `FACE-HIDDEN (a face behind a set piece > 1 s): FAIL ${b.length}: ${b.slice(0, 20).join(', ')}` : 'FACE-HIDDEN (a face behind a set piece > 1 s): PASS'); }
  // KEY-PROP-IN-FRAME (creator, p12): a set screen / sign / poster with text is fully in frame or clearly off it, never cut > 10% for > 0.5 s
  { const t0 = {}, bad = []; for (const L of log) { const cut = new Set(); if (!L.zt) for (const b of L.bodies || []) { if (b[5] !== 2 || b[6] === 'bg') continue; const A = (b[2] - b[0]) * (b[3] - b[1]); if (A <= 0) continue; const v = Math.max(0, Math.min(b[2], SW) - Math.max(b[0], 0)) * Math.max(0, Math.min(b[3], SH_) - Math.max(b[1], 0)) / A; if (v > 0.05 && v < 0.9) cut.add(String(b[4])); }
      for (const k of Object.keys(t0)) if (!cut.has(k)) { if (L.t - t0[k] > 0.5) bad.push(`${t0[k].toFixed(1)}-${L.t.toFixed(1)} s (${k})`); delete t0[k]; } for (const k of cut) if (t0[k] == null) t0[k] = L.t; }
    lines.push(bad.length ? `KEY-PROP-IN-FRAME (a text screen/sign/poster cut by the frame edge > 0.5 s): FAIL ${bad.length}: ${bad.slice(0, 20).join(', ')}` : 'KEY-PROP-IN-FRAME (a text screen/sign/poster cut by the frame edge > 0.5 s): PASS'); }
  { const b = runT('sit', 0.3); lines.push(b.length ? `SIT (seated with a seat under the hips): FAIL ${b.length}: ${b.slice(0, 20).join(', ')}` : 'SIT (seated with a seat under the hips): PASS'); }
  { const b = runT('cab', 0.3); lines.push(b.length ? `CAR-CABIN (head + body inside the cabin, below the roof): FAIL ${b.length}: ${b.slice(0, 20).join(', ')}` : 'CAR-CABIN (head + body inside the cabin, below the roof): PASS'); }
  // K2 12-19 ARM CHECK (FAIL, never info): per person + side + kind, a run >= 0.2 s (HIDDEN: >= 0.3 s, a hand passing behind the body in a move is natural; NOPOSE: any frame); + the spec lint (no typed arm angles / hand targets)
  { const t0 = {}, last = {}, dd = {}, bad = []; const close = (k) => { if (/NOPOSE/.test(k) || last[k] - t0[k] >= (/HIDDEN/.test(k) ? 0.3 : 0.2)) bad.push(`${k} ${t0[k].toFixed(1)}-${last[k].toFixed(1)} s (${dd[k]})`); delete t0[k]; };
    for (const L of log) { const on = new Map(); if (!L.zt) for (const [id, code, d] of L.arm || []) on.set(id + ' ' + code, d); for (const k of Object.keys(t0)) if (!on.has(k)) close(k); for (const [k, d] of on) { if (t0[k] == null) { t0[k] = L.t; dd[k] = d; } last[k] = L.t; } }
    for (const k of Object.keys(t0)) close(k);
    lines.push(bad.length ? `ARM CHECK (elbow / shoulder / wrist / hidden hand / stick / detached / pose kit): FAIL ${bad.length}: ${bad.slice(0, 25).join('; ')}` : 'ARM CHECK (elbow / shoulder / wrist / hidden hand / stick / detached / pose kit): PASS');
    try { const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), `${args.spec}.js`), 'utf8'), hits = src.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => !/^\s*\/\//.test(l) && /\breach\(|\.a[FB]\s*=|\bholdAt\(|\buseAt\(|\bputAt\(|\barmTo\(/.test(l));
      if (!/REAL_CAST|look:\s*'real'/.test(src)) lines.push('K2 POSE LINT: SKIP (not a real-look spec; the old black-head rig keeps its own arms)'); else lines.push(hits.length ? `K2 POSE LINT (no typed arm angles / hand targets in a spec): FAIL ${hits.length} line(s): ${hits.slice(0, 12).map(([i]) => i).join(', ')}` : 'K2 POSE LINT (no typed arm angles / hand targets in a spec): PASS'); } catch (e) { lines.push(`K2 POSE LINT: FAIL (could not read the spec: ${e.message})`); } }
  // K4b 12-20 SIDE FACE LINT: the real-look head has no true profile (a 'side' body under a 3/4 head reads wrong): a K4 spec may not ask for face 'side' or a number > 0.8 (use 'q3'). Walk / run / bend keep their own side default.
  try { const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), `${args.spec}.js`), 'utf8'), hits = src.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => !/^\s*\/\//.test(l) && /\bface:\s*(['"]side['"]|0?\.(8[1-9]|9)\d*|1(\.\d+)?\b)/.test(l));
    if (/K4:\s*true/.test(src)) lines.push(hits.length ? `K4 SIDE FACE LINT (no true profile head: use face 'q3'): FAIL ${hits.length} line(s): ${hits.slice(0, 12).map(([i]) => i).join(', ')}` : "K4 SIDE FACE LINT (no true profile head: use face 'q3'): PASS"); } catch (e) { }
  // K4 12-20 BODY CHECK (FAIL, a cheap gate via the [dry engine] grep): per person + code, a run >= 0.15 s. SKIP when the spec is not K4 (S0 opts K4 / k4check).
  { const NM = { FACING: 'K4 FACING MISMATCH (feet / chest vs head)', SKIN: 'K4 SKIN TONE (hands + arms = the face)', SLIDE: 'K4 FOOT SLIDE (planted feet stay put; no running in place)', LIE: 'K4 LYING NOT UNDER BLANKET (bed spot = blanket + pillow)' };
    if (!log.some((L) => L.k4on)) lines.push('K4 BODY CHECK: SKIP (not a K4 spec)');
    else { const t0 = {}, last = {}, dd = {}, bad = { FACING: [], SKIN: [], SLIDE: [], LIE: [] }; const close = (k) => { const code = k.split(' ')[1]; if (last[k] - t0[k] >= 0.15 && bad[code]) bad[code].push(`${k.split(' ')[0]} ${t0[k].toFixed(1)}-${last[k].toFixed(1)} s (${dd[k]})`); delete t0[k]; };
      for (const L of log) { const on = new Map(); if (!L.zt) for (const [id, code, d] of L.k4 || []) on.set(id + ' ' + code, d); for (const k of Object.keys(t0)) if (!on.has(k) && !(/ SLIDE$/.test(k) && L.t - last[k] < 0.4)) close(k); for (const [k, d] of on) { if (t0[k] == null) { t0[k] = L.t; dd[k] = d; } last[k] = L.t; } }
      for (const k of Object.keys(t0)) close(k);
      for (const c of Object.keys(NM)) lines.push(bad[c].length ? `${NM[c]}: FAIL ${bad[c].length}: ${bad[c].slice(0, 12).join('; ')}` : `${NM[c]}: PASS`); } }
  // K9b 12-21 CLIP FOOT SLIDE (clip people only, kit/lib/clips.js): a foot planted in two clip frames in a row moves > 3.5 cm on the floor, a run >= 0.15 s = FAIL. No clip people = no line.
  if (log.some((L) => L.cp)) { const t0 = {}, last = {}, bad = []; const close = (k) => { if (last[k] - t0[k] >= 0.15) bad.push(`${k} ${t0[k].toFixed(1)}-${last[k].toFixed(1)} s`); delete t0[k]; };
    for (const L of log) { const on = new Set(L.zt ? [] : (L.cs || []).map((q) => q[0])); for (const k of Object.keys(t0)) if (!on.has(k) && L.t - last[k] > 0.12) close(k); for (const k of on) { if (t0[k] == null) t0[k] = L.t; last[k] = L.t; } }
    for (const k of Object.keys(t0)) close(k); lines.push(bad.length ? `CLIP FOOT SLIDE (planted clip feet stay put): FAIL ${bad.length}: ${bad.slice(0, 12).join('; ')}` : 'CLIP FOOT SLIDE (planted clip feet stay put): PASS'); }
  if (f0) lines.push(f0.nh ? `FRAME-0: PASS (${f0.nh} face(s) on screen)` : 'FRAME-0: FAIL (nobody on screen at frame 0)');
  { const op = log.filter((L) => L.t < 3).map((L) => Math.max(0, ...(L.bodies || []).filter((b) => b[5] === 0 && b[2] > 0 && b[0] < SW).map((b) => b[3] - b[1]))); const lo = op.length ? Math.min(...op) : 0;   // boss (p09 review): the opening subject >= 15% of the frame height
    if (op.length) lines.push(lo >= 0.15 * SH_ ? `OPENING (subject >= 15% of the height, first 3 s): PASS (smallest ${Math.round(lo)} px)` : `OPENING (subject >= 15% of the height, first 3 s): FAIL (${Math.round(lo)} px < ${Math.round(0.15 * SH_)} px)`); }
  // graphics: a kind+id fails when it shows up in 2 or more logged frames (one frame of a pop edge is not a fail); drift = the box moves while up
  const GF = {}; const add = (kd, id, d, t) => { const key = kd + ' #' + id; const e = GF[key] || (GF[key] = { kd, id, n: 0, t, d }); e.n++; };
  const last = {}; for (const L of log) { for (const [kd, id, d] of L.gi || []) add(kd, id, d, L.t); for (const q of L.gx || []) { const c = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], p = last[q[4]]; if (p && L.t - p[2] < 0.2 && Math.hypot(c[0] - p[0], c[1] - p[1]) > 8) add('GFX-PLACE', q[4], 'moves while it is up', L.t); last[q[4]] = [c[0], c[1], L.t]; } }
  for (const kd of ['GFX-SIZE', 'GFX-SAFE', 'GFX-OVERLAP', 'GFX-PLACE', 'GFX-TEXTFIT']) { const E = Object.values(GF).filter((e) => e.kd === kd && e.n >= 2); lines.push(E.length ? `${kd}: FAIL ${E.length} graphic(s): ` + E.slice(0, 40).map((e) => `#${e.id} at ${e.t.toFixed(1)} s (${e.d})`).join('; ') : `${kd}: PASS`); }
  // the subject-size floor: the biggest person on screen stays >= 200 px tall (runs over 1.5 s FAIL); EMPTY: nobody on a people set > 3 s
  const setOf = {}; for (const B of beats) setOf[B.n] = B.set; const runs = (pred, min, label) => { let r0 = null, bad = []; for (const L of log) { const p = pred(L); if (p && r0 == null) r0 = L.t; if (!p && r0 != null) { if (L.t - r0 > min) bad.push(`${r0.toFixed(1)}-${L.t.toFixed(1)} s (shot ${log.find((q) => q.t >= r0).shot})`); r0 = null; } } return bad.length ? `${label}: FAIL ${bad.length}: ${bad.slice(0, 30).join(', ')}` : `${label}: PASS`; };
  const vis = (L) => (L.bodies || []).filter((b) => b[5] === 0 && b[2] > 0 && b[0] < SW && b[3] > 0 && b[1] < SH_);
  lines.push(runs((L) => !EXEMPT_SUBJ.has(L.shot) && !NOPEOPLE_SETS.has(setOf[L.shot]) && !L.zt && vis(L).length && Math.max(...vis(L).map((b) => Math.max(b[3] - b[1], b[2] - b[0]))) < 200, 1.5, 'SUBJECT SIZE (biggest person >= 200 px)'));
  lines.push(runs((L) => !EXEMPT_SUBJ.has(L.shot) && !NOPEOPLE_SETS.has(setOf[L.shot]) && !L.zt && !vis(L).length, 3.0, 'EMPTY FRAME (nobody > 3 s)'));
  return lines.join('\n');
}
const faceOf = (L) => { for (const [x, y, r, id] of L.heads || []) for (const [x0, y0, x1, y1] of L.gb || []) if (x > x0 - r * 0.3 && x < x1 + r * 0.3 && y > y0 - r * 0.3 && y < y1 + r * 0.3 && x > 0 && x < SW && y > 0 && y < SH_) return id; return 0; };
const nhOf = (L) => (L.heads || []).filter(([x, y]) => x > 0 && x < SW && y > 0 && y < SH_).length;
const entry = (f, L) => ({ f, t: f / FPS, beat: L.beat, fails: L.fails, arm: L.arm || [], k4: L.k4 || [], k4on: L.k4on || 0, cs: L.cs || [], cp: L.cp || 0, zt: L.zt || 0, sc: L.scale || [], face: faceOf(L), nh: nhOf(L), shot: L.shot, gi: [...gfxIssues(L), ...(L.tf || []).map(([id, k, txt]) => ['GFX-TEXTFIT', id, `${k}: "${txt}" goes outside its card`]), ...(L.lo || []).map(([id, k, a, b]) => ['GFX-OVERLAP', id, `${k}: labels "${a}" and "${b}" overlap`]), ...(L.tagb || []).filter((b) => (L.gb || []).some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])).map(() => ['GFX-OVERLAP', 'tag', 'a head label under a graphic']), ...(L.bodies || []).filter((b) => b[5] === 2 && (L.hud || []).some((h) => { const ix = Math.max(0, Math.min(b[2], h[2]) - Math.max(b[0], h[0])), iy = Math.max(0, Math.min(b[3], h[3]) - Math.max(b[1], h[1])); return ix * iy > 0.2 * Math.max(1, (b[2] - b[0]) * (b[3] - b[1])); })).map((b) => ['GFX-OVERLAP', 'set:' + b[4], 'a set sign/screen under the HUD (boss, p07)'])], gx: L.gx, hud: L.hud, heads: L.heads, bodies: L.bodies, fh: L.fh || [], cab: L.cab || [], sit: L.sit || [], lg: L.lg || [], dg: L.dg || 0, kp: L.kp || [], tx: L.tx || [], fz: L.fz || [], ar: L.ar || [], cam: L.cam, cv: L.cv, scene: L.scene, ...(L.hold || L.ho ? { ho: L.hold || L.ho } : {}), ...(L.cl ? { cl: L.cl } : {}) });
const R0 = (v) => Math.round(v), slimF = (L) => ({ t: L.t, shot: L.shot, zt: L.zt, face: L.face, nh: L.nh, nf: L.fails.length, hd: (L.heads || []).map((h) => [R0(h[0]), R0(h[1]), R0(h[2]), h[3]]), pb: (L.bodies || []).filter((b) => b[5] === 0).map((b) => [R0(b[0]), R0(b[1]), R0(b[2]), R0(b[3]), b[4]]), kp: (L.kp || []).map((b) => [R0(b[0]), R0(b[1]), R0(b[2]), R0(b[3]), b[4]]), tx: L.tx || [], fz: L.fz || [], ar: L.ar || [], cam: L.cam, cv: L.cv, scene: L.scene, ...(L.hold || L.ho ? { ho: L.hold || L.ho } : {}), ...(L.cl ? { cl: L.cl } : {}) });   // U1 12-17: clip / face-zone / same-view logs   // framing_check (2026-11-26)
if (args.sound) { fs.writeFileSync(args.sound, JSON.stringify(await page.evaluate('window.SOUND'))); console.log('SOUND', args.sound); await done(); }
if (args.stills) { fs.mkdirSync(args.dir, { recursive: true }); for (const s of String(args.stills).split(',')) { const t = +s; await page.evaluate((tt) => window.renderAt(tt), t); await page.screenshot({ path: path.join(args.dir, `t${t.toFixed(2).padStart(6, '0')}.png`) }); } console.log('STILLS', args.dir); await done(); }
if (args.dry) { const log = []; const d0 = Math.round((+args.from || 0) * FPS), d1 = args.to ? Math.round(+args.to * FPS) : total; for (let f = d0; f < d1; f += +(args.step || 1)) { const L = await page.evaluate((i) => window.renderFrame(i), f); log.push(entry(f, L)); }
  const rep = report(log); fs.writeFileSync(args.dry, JSON.stringify({ fps: FPS, total, beats, frames: log.map((L) => ({ ...L, sc: undefined })) })); fs.writeFileSync(args.dry.replace(/\.json$/, '.txt'), rep); fs.writeFileSync(args.dry.replace(/\.json$/, '.frames.json'), JSON.stringify({ fps: FPS, beats, scenes: await page.evaluate('window.SCENES'), frames: log.map(slimF) })); console.log(rep); console.log('GUARD (story-screen camera guard: beat t0, t1, zoom, dx, dy) ' + JSON.stringify(await page.evaluate('globalThis.GUARD || []'))); await done(); }
const out = args.out; fs.mkdirSync(path.dirname(out), { recursive: true });
const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', args.preset || 'medium', '-crf', String(args.crf || 19), ...(args.ffthreads ? ['-threads', String(args.ffthreads)] : []), '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const log = []; const T0 = Date.now(); const f1 = args.to ? Math.round(+args.to * FPS) : total;
for (let f = Math.round((+args.from || 0) * FPS); f < f1; f++) { const L = await page.evaluate((i) => window.renderFrame(i), f); const buf = await page.screenshot({ type: 'jpeg', quality: +(args.q || 92) });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); log.push(entry(f, L)); if (f % 300 === 0) console.log(`frame ${f}/${f1} ${((Date.now() - T0) / 1000).toFixed(0)} s`); }
ff.stdin.end(); await new Promise((r) => ff.on('close', r));
const rep = report(log); fs.writeFileSync(out.replace(/\.mp4$/, '.checks.txt'), rep); fs.writeFileSync(out.replace(/\.mp4$/, '.frames.json'), JSON.stringify({ fps: FPS, beats, scenes: await page.evaluate('window.SCENES'), frames: log.map(slimF) })); console.log(rep);
console.log(`DONE ${out} ${log.length} frames in ${((Date.now() - T0) / 1000).toFixed(0)} s`); await done();
