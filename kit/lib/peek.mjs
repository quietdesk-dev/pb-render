// kit/lib/peek.mjs (Shorts library, 2026-11-25): look at boards WITHOUT a render: one light Edge page draws board functions at given times
// and saves ONE contact sheet (phone size tiles, 270 px wide by default). Generalized from kit/wide/v3dpeek.mjs (untouched).
//   node kit/lib/peek.mjs <out.png> <module under shorts2d> 'fn@u1,u2,...@{"mode":"ball"}' 'fn2@...' [--tile 270]
//   e.g. node kit/lib/peek.mjs C:/.../peek.png kit/lib/boards.js 'stomachBoard@-0.3,0.4,1.5@{"mode":"ball"}' 'snowBoard@0.2,1,2'
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const PW_MJS = process.env.PB_PLAYWRIGHT || 'C:/Users/ycbar/TrialStudio/studio/node_modules/playwright/index.mjs';
const { chromium } = await import(fs.existsSync(PW_MJS) ? pathToFileURL(PW_MJS).href : 'playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const argv = process.argv.slice(2), ti = argv.indexOf('--tile'), TILE = ti >= 0 ? +argv.splice(ti, 2)[1] : 270;
const [out, mod, ...jobs] = argv;
const PAGE = `<!doctype html><html><body style="margin:0;background:#000"><canvas id="c" width="1080" height="1920"></canvas><script type="module">
try { const G = await import('/${mod}?v=' + Date.now()); await document.fonts.load('900 30px "Arial Black", Arial');
const c = document.getElementById('c'), g = c.getContext('2d'); window.draw = (fn, u, o) => { g.setTransform(1,0,0,1,0,0); g.globalAlpha = 1; g.clearRect(0,0,1080,1920); g.fillStyle = '#000'; g.fillRect(0,0,1080,1920); G[fn](g, u, o); };
window.READY = 1; } catch (e) { window.BOOT_ERROR = String(e.stack || e); }
</script></body></html>`;
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); if (u === '/peek.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(PAGE); }
  const p = path.join(ROOT, u); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': /\.m?js$/.test(p) ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(p).pipe(res); }).listen(0);
const CH = process.env.PB_BROWSER_CHANNEL || 'msedge', browser = await chromium.launch({ ...(CH === 'chromium' ? {} : { channel: CH }), args: ['--disable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://localhost:${server.address().port}/peek.html`); await page.waitForFunction('window.READY || window.BOOT_ERROR', null, { timeout: 30000 });
const be = await page.evaluate('window.BOOT_ERROR'); if (be) { console.log('BOOT ERROR', be); await browser.close(); server.close(); process.exit(1); }
const shots = [];
for (const j of jobs) { const [fn, us, oj] = j.split('@'); const o = oj ? JSON.parse(oj) : {}; for (const u of us.split(',')) { await page.evaluate(([f, uu, oo]) => window.draw(f, uu, oo), [fn, +u, o]);
  shots.push({ label: `${fn} ${o.mode || ''} u=${u}`, png: (await page.screenshot({ type: 'png' })).toString('base64') }); } }
// compose the sheet in the page (no extra deps)
const sheet = await page.evaluate(async ([S, T]) => { const th = Math.round(T * 1920 / 1080), cols = Math.min(6, S.length), rows = Math.ceil(S.length / cols), c = new OffscreenCanvas(cols * (T + 6) + 6, rows * (th + 30) + 6), g = c.getContext('2d');
  g.fillStyle = '#111'; g.fillRect(0, 0, c.width, c.height); g.font = '14px Arial'; g.fillStyle = '#ddd';
  for (let i = 0; i < S.length; i++) { const im = new Image(); im.src = 'data:image/png;base64,' + S[i].png; await im.decode(); const x = 6 + (i % cols) * (T + 6), y = 6 + Math.floor(i / cols) * (th + 30); g.drawImage(im, x, y, T, th); g.fillText(S[i].label, x + 4, y + th + 18); }
  const b = await c.convertToBlob({ type: 'image/jpeg', quality: 0.88 }); return await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); }); }, [shots, TILE]).catch(async () => null);
if (sheet) fs.writeFileSync(out, Buffer.from(sheet, 'base64')); else { fs.mkdirSync(out.replace(/\.png$/, ''), { recursive: true }); shots.forEach((s, i) => fs.writeFileSync(path.join(out.replace(/\.png$/, ''), `${i}.png`), Buffer.from(s.png, 'base64'))); }
console.log('PEEK', out, shots.length, 'frames'); await browser.close(); server.close();
