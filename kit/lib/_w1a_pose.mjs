import { loadClips } from '../wide/people.js'; import { pathToFileURL } from 'url'; globalThis.fetch = async (u) => ({ json: async () => JSON.parse((await import('fs')).readFileSync(new URL('../wide/clips2d.json', import.meta.url), 'utf8')) }); await loadClips();
import { ACTIONS, LIM, joints, checkPose, reach, shoulderOf, mouthOf, useAt } from '../wide/people.js';
import { addProp } from './acts.js';
const { sin, cos, max, min, PI } = Math, A = ACTIONS;
const cl = (x) => max(0, min(1, x)), ss = (x) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); }, lerp = (a, b, k) => a + (b - a) * k, fr = (x) => ((x % 1) + 1) % 1;
const src = (await import('fs')).readFileSync(process.argv[2], 'utf8');
const pick = (name) => { const i = src.indexOf('ACTIONS.' + name + ' ='); let j = src.indexOf('\nACTIONS.', i + 5); const k = src.indexOf('\nconst fr', i + 5); const e = src.indexOf('\nexport default', i + 5); j = [j, k, e].filter((x) => x > 0).reduce((a, b) => min(a, b)); return src.slice(i, j); };
for (const line of src.split('\n')) if (line.startsWith('addProp(')) eval(line);
for (const n of process.argv[3].split(',')) eval(pick(n));
const tests = JSON.parse(process.argv[4]);
for (const [act, o, T] of tests) { let bad = {}, prev = null; for (let t = 0; t < T; t += 1 / 30) { const P = ACTIONS[act](t, o); let F; try { F = checkPose({ act: [[0, act, o]], who: "me" }, t, P, joints(P)); } catch (e) { F = []; const w = (v) => ((v + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; for (const s of ["F", "B"]) { const e2 = w(P["a" + s][1] - P["a" + s][0]); if (e2 < LIM.elbow[0] || e2 > LIM.elbow[1]) F.push("ELBOW " + s); if (Math.abs(w(P["a" + s][2])) > LIM.wrist) F.push("WRIST " + s); } } for (const f of F) { const k = f.split(' ').slice(0, 2).join(' '); bad[k] = (bad[k] || 0) + 1; } if (prev) for (const q of ['aF', 'aB']) for (const i of [0, 1]) { const d = Math.abs(((P[q][i] - prev[q][i] + 3 * PI) % (2 * PI)) - PI); if (d > LIM.flop) bad['FLOP ' + q + i] = (bad['FLOP ' + q + i] || 0) + 1; } prev = { aF: [...P.aF], aB: [...P.aB] }; } console.log(act, JSON.stringify(o).slice(0, 60), JSON.stringify(bad)); }
