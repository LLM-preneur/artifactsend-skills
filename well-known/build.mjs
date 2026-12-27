// Writes well-known/skills/index.json: the list a site serves at /.well-known/skills/index.json so agents that read
// the skills discovery convention (Hermes agent: `hermes skills search https://artifactsend.com --source well-known`)
// can find and install every skill here. artifactsend.com serves this file and sends each skill file request to this
// repo. Run after adding or renaming a skill or a reference file: node well-known/build.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'skills');
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const skills = readdirSync(dir).filter((n) => statSync(join(dir, n)).isDirectory()).sort().map((name) => {
  const md = readFileSync(join(dir, name, 'SKILL.md'), 'utf8');
  const m = /^description:\s*"?(.*?)"?\s*$/m.exec(md.split('---')[1] || '');
  if (!m) throw new Error('no description: ' + name);
  const files = walk(join(dir, name)).map((p) => relative(join(dir, name), p).split('\\').join('/')).filter((f) => f !== 'README.md').sort((a, b) => (a === 'SKILL.md' ? -1 : b === 'SKILL.md' ? 1 : a.localeCompare(b)));
  return { name, description: m[1], files };
});
writeFileSync(join(root, 'well-known', 'skills', 'index.json'), JSON.stringify({ skills }, null, 1) + '\n');
console.log('well-known/skills/index.json:', skills.length, 'skills');
