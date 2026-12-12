// Capture every site in docs/research/sites.tsv, 4 at a time, resumable.
// Usage: node tools/research/batch.mjs   (skips sites that already have docs/research/raw/<slug>.json)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rawDir = path.join(root, 'docs/research/raw');
const shots = path.join(root, 'docs/research/shots');
fs.mkdirSync(rawDir, { recursive: true });

const OVERRIDE = { 'END.': 'end-clothing', 'A.P.C.': 'apc', "Drake's": 'drakes', 'Story mfg.': 'story-mfg', 'Miu Miu': 'miu-miu', 'Max Mara': 'max-mara' };
export const slugify = (name) =>
  OVERRIDE[name] || name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const sites = fs.readFileSync(path.join(root, 'docs/research/sites.tsv'), 'utf8').trim().split('\n').map((l) => {
  const [group, name, url] = l.split('\t');
  return { group, name, url, slug: slugify(name) };
});

const todo = sites.filter((s) => !fs.existsSync(path.join(rawDir, `${s.slug}.json`)));
console.log(`${sites.length} sites, ${todo.length} to capture`);

function run(site) {
  return new Promise((resolve) => {
    // Already captured by an earlier agent: record it without re-shooting.
    if (fs.existsSync(path.join(shots, `${site.slug}-desktop.jpg`))) {
      const files = ['desktop', 'mobile', 'product'].filter((k) => fs.existsSync(path.join(shots, `${site.slug}-${k}.jpg`)));
      fs.writeFileSync(path.join(rawDir, `${site.slug}.json`), JSON.stringify({ ...site, status: 'ok', reused: true, files }, null, 1));
      return resolve('reused');
    }
    let out = '';
    const p = spawn('node', ['tools/research/shoot.mjs', '--slug', site.slug, '--url', site.url], { cwd: root });
    const timer = setTimeout(() => p.kill('SIGKILL'), 200000);
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => {
      clearTimeout(timer);
      let json = {};
      try { json = JSON.parse(out.slice(out.indexOf('{'))); } catch { json = { error: out.slice(-300) || 'timeout' }; }
      const status = code === 0 ? 'ok' : 'dropped';
      fs.writeFileSync(path.join(rawDir, `${site.slug}.json`), JSON.stringify({ ...site, ...json, http: json.status, status, exit: code, url: site.url }, null, 1));
      resolve(status);
    });
  });
}

let i = 0;
const counts = {};
async function worker() {
  while (i < todo.length) {
    const s = todo[i++];
    const r = await run(s);
    counts[r] = (counts[r] || 0) + 1;
    console.log(`[${Object.values(counts).reduce((a, b) => a + b, 0)}/${todo.length}] ${r.padEnd(7)} ${s.name}`);
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log('DONE', JSON.stringify(counts));
fs.writeFileSync(path.join(rawDir, '_DONE'), JSON.stringify(counts));
