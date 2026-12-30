// The Grok Build (called Cursor until Nov 30, 2026) edition of the plugin (cursor/artifactsend), made from plugins/artifactsend so the skills stay the same.
// Only the sign-in step, the price line and the listing words differ. plugins/artifactsend belongs to the Claude
// directory and is never changed here. Run after changing a skill: node cursor/build.mjs
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url)), from = join(root, 'plugins/artifactsend'), out = join(root, 'cursor/artifactsend');
const HOW = 'open **Customize** from the sidebar in Grok Build, find the `artifactsend` MCP server and connect it. A browser window opens to sign in with Google or email.';
const PRICE = 'Sending, updating and per-person links from Grok Build are free. Reports and lists use the $1 of free credit each account gets, 2 cents each, and are unlimited on Pro.';
const SWAPS = [
  [/The first time, run `\/mcp`, choose artifactsend and sign in\./g, 'If its tools are missing, ask the user to sign in once: ' + HOW],
  [/Run `\/mcp`, choose `artifactsend` and sign in\./g, 'To sign in, ' + HOW],
  [/Sending, updating(?:, per-person links, rooms and settings| and per-person links) through MCP are free\. Each account's first 20 .*? then half a cent each(?: from credits)?\./g, PRICE],
];
rmSync(join(out, 'skills'), { recursive: true, force: true });
cpSync(join(from, 'skills'), join(out, 'skills'), { recursive: true });
cpSync(join(from, 'LICENSE'), join(out, 'LICENSE'));
mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(root, 'assets/icon.png'), join(out, 'assets/icon.png'));
for (const f of readdirSync(join(out, 'skills'), { recursive: true }).filter((x) => x.endsWith('.md'))) {
  const p = join(out, 'skills', f);
  let s = readFileSync(p, 'utf8');
  for (const [a, b] of SWAPS) s = s.replace(a, b);
  if (/`\/mcp`|half a cent|first 20 /.test(s)) throw new Error('A Claude Code step or an old price is left in ' + f);
  writeFileSync(p, s);
}
console.log('cursor/artifactsend: ' + readdirSync(join(out, 'skills')).length + ' skills');
