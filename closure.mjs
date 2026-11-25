import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2]; const start = process.argv.slice(3);
const seen = new Set(); const q = [...start];
while (q.length) { const f = q.pop(); if (seen.has(f)) continue; seen.add(f); const p = path.join(ROOT, f); if (!fs.existsSync(p)) { console.log('MISSING', f); continue; }
  const s = fs.readFileSync(p, 'utf8');
  for (const m of s.matchAll(/(?:from\s*|import\(\s*|import\s+)['"]([^'"]+\.m?js)['"]/g)) { let r = m[1]; r = r.startsWith('/') ? r.slice(1) : path.posix.join(path.posix.dirname(f), r); q.push(path.posix.normalize(r)); } }
console.log([...seen].sort().join('\n'));
