// kit/lib/plates.mjs (Shorts library, 2026-11-25): a COPY of kit/plates/plates.mjs (untouched) that can load a set file from kit/lib
// and runs locally OR in the cloud. Same renderer (kit/plates/platepage.js + toon.js + the TrialStudio three-kit), same look as READY-D.
//   node kit/lib/plates.mjs --sets lib --only er_kid_a,bed_kid_a --px 1 --out C:/Users/ycbar/Videos/Powerbound/shorts-v3/_lib/plates
//   node kit/lib/plates.mjs --sets lib --list            (prints the angle names, renders nothing)
// --sets lib  -> kit/lib/sets.js (served at /lib/); any other name -> kit/plates/<name>.js as before.
// Env (unset = the Windows defaults): PB_STUDIO = the folder with engine/ + node_modules/three, PB_PLAYWRIGHT, PB_BROWSER_CHANNEL (msedge | chromium).
// LOCAL RUNS ARE HEAVY (peak tree 1.2-1.8 GB per angle): gate them (waitrun) and render one angle per process. The cloud workflow plates.yml runs this file.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const STUDIO = (process.env.PB_STUDIO || 'C:/Users/ycbar/TrialStudio/studio').replace(/[\/]+$/, '');
const PW_MJS = process.env.PB_PLAYWRIGHT || 'C:/Users/ycbar/TrialStudio/studio/node_modules/playwright/index.mjs';
const { chromium } = await import(fs.existsSync(PW_MJS) ? pathToFileURL(PW_MJS).href : 'playwright');
const LIB = path.dirname(fileURLToPath(import.meta.url)), PLATES = path.join(LIB, '..', 'plates'), CC0 = 'C:/Users/ycbar/TrialStudio/assets/cc0';
const args = {}; { const a = process.argv.slice(2); for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); args[k] = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true; } }
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]);
  const p = u.startsWith('/plates/') ? path.join(PLATES, u.slice(8)) : u.startsWith('/lib/') ? path.join(LIB, u.slice(5)) : u.startsWith('/cc0/') ? path.join(CC0, u.slice(5)) : path.join(STUDIO, u);
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TY[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(res); }).listen(0);
const PORT = server.address().port, OUT = path.resolve(args.out || 'plates'), PX = +(args.px || 1);
const SETS = args.sets === 'lib' ? '../lib/sets' : args.sets;   // platepage imports '/plates/' + sets + '.js' -> '/lib/sets.js'
const CHANNEL = process.env.PB_BROWSER_CHANNEL || 'msedge';
const browser = await chromium.launch({ ...(CHANNEL === 'chromium' ? {} : { channel: CHANNEL }), args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage', '--force-color-profile=srgb'] });
const T0 = Date.now();
try {
  let list = null;
  { const pg = await browser.newPage(); pg.on('pageerror', (e) => console.log('[pageerror]', e.message)); await pg.goto(`http://localhost:${PORT}/plates/plates.html?sets=${SETS}&list=1`); await pg.waitForFunction('window.READY || window.BOOT_ERROR', null, { timeout: 120000 });
    const be = await pg.evaluate('window.BOOT_ERROR'); if (be) throw new Error(be); list = await pg.evaluate('window.ANGLES'); await pg.close(); }
  if (args.list) { console.log('ANGLES ' + list.join(',')); }
  else {
    if (args.orbits) {   // U1 12-17: orbit plate sequences from kit/lib/orbits.json (name -> { base, pivot, deg, n, px, q, points, notes })
      const ORBS = JSON.parse(fs.readFileSync(path.join(LIB, 'orbits.json'), 'utf8'));
      for (const name of String(args.orbits).split(',')) { const def = ORBS[name]; if (!def) throw new Error('no orbit ' + name); const t1 = Date.now(), pg = await browser.newPage({ viewport: { width: 400, height: 400 } }); pg.on('pageerror', (e) => console.log('[pageerror]', e.message));
        await pg.goto(`http://localhost:${PORT}/plates/plates.html?sets=${SETS}&angle=${def.base}&px=${def.px || PX}`); await pg.waitForFunction('window.READY || window.BOOT_ERROR', null, { timeout: 300000 }); const be = await pg.evaluate('window.BOOT_ERROR'); if (be) throw new Error(be);
        const r = await pg.evaluate((d) => window.renderOrbit(d), def); const dir = path.join(OUT, name); fs.mkdirSync(dir, { recursive: true });
        r.frames.forEach((v, i) => fs.writeFileSync(path.join(dir, `o${String(i).padStart(2, '0')}.jpg`), Buffer.from(v.split(',')[1], 'base64'))); fs.copyFileSync(path.join(dir, 'o00.jpg'), path.join(dir, 'back.jpg'));
        fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(r.meta, null, 1)); console.log(`ORBIT ${name}: ${r.frames.length} frames in ${((Date.now() - t1) / 1000).toFixed(1)} s (in-page ${r.meta.orbit.sec} s) -> ${dir}`); await pg.close(); }
      console.log(`DONE orbits in ${((Date.now() - T0) / 1000).toFixed(0)} s`);
    } else {
    const only = args.only ? String(args.only).split(',') : list;
    for (const ang of only) {
      if (!list.includes(ang)) throw new Error('no angle ' + ang + ' (have ' + list.join(', ') + ')');
      const t1 = Date.now(), pg = await browser.newPage({ viewport: { width: 400, height: 400 } }); pg.on('pageerror', (e) => console.log('[pageerror]', e.message)); pg.on('console', (m) => { if (/error|warn/i.test(m.type())) console.log('[page]', m.text().slice(0, 300)); });
      await pg.goto(`http://localhost:${PORT}/plates/plates.html?sets=${SETS}&angle=${ang}&px=${PX}`);
      await pg.waitForFunction('window.READY || window.BOOT_ERROR', null, { timeout: 300000 }); const be = await pg.evaluate('window.BOOT_ERROR'); if (be) throw new Error(be);
      const r = await pg.evaluate(() => window.renderPlate());
      const dir = path.join(OUT, ang); fs.mkdirSync(dir, { recursive: true });
      for (const [k, v] of Object.entries(r.layers)) fs.writeFileSync(path.join(dir, k + '.png'), Buffer.from(v.split(',')[1], 'base64'));
      fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(r.meta, null, 1));
      console.log(`PLATE ${ang}: ${Object.keys(r.layers).join(' ')} ${r.meta.w}x${r.meta.h} in ${((Date.now() - t1) / 1000).toFixed(1)} s -> ${dir}`);
      await pg.close();
    }
    console.log(`DONE ${only.length} plate(s) in ${((Date.now() - T0) / 1000).toFixed(0)} s`);
    }
  }
} catch (e) { console.log('PLATES FAILED', e.message); process.exitCode = 1; }
finally { await browser.close(); server.close(); }
