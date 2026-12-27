// The ClawHub (OpenClaw) edition, made from skills/ so the instructions stay the same. Only the sign-in step differs,
// and ClawHub's own fields are added. Five skills, not all of them: ClawHub asks that each listing is distinct.
//   clawhub/skills/<name>   one listing each (clawhub skill publish)
//   clawhub/plugin          the same five plus our MCP server in one install (clawhub package publish)
// Run after changing a skill: node clawhub/build.mjs
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url)), out = join(root, 'clawhub');
export const SKILLS = {
  'share-with-tracking': { emoji: '📨', description: 'Send a finished file, deck or page as a link and get told when it was read. Works with PDF, Word, PowerPoint, Excel, HTML, Markdown and video. Readers can be asked for an email first, and each person can have their own link. Use when the user wants to send, share or publish a document, or asks for a link for a client or investor.' },
  'html-to-link': { emoji: '🌐', description: 'Publish an HTML page, report, dashboard or prototype your agent made to a live link anyone can open in a browser. Update it at the same address, choose who can open it, and see who opened it. Use when the user says publish this page, host this HTML or give me a URL for this.' },
  'who-read-it': { emoji: '📬', description: 'Say who opened a document the user sent, how far they read, what they asked and who to follow up with today. Good for a morning message on a schedule. Use when the user asks whether someone opened the deck or proposal, or who to follow up with.' },
  'data-room': { emoji: '🗂️', description: 'Put several documents behind one link for fundraising, due diligence, a board or a client, with folders, an NDA readers accept first, and a report by person and document. Use when the user says data room, deal room or investor folder.' },
  'read-shared-link': { emoji: '📖', description: 'Open and read a document or data room someone shared through an artifactsend.com link, answer questions about it under the sender\'s rules, and reply to the sender. Use when the user pastes an ArtifactSend link.' },
};
const CONNECT = `Look for the ArtifactSend tools (\`send_artifact\`, \`link_report\`). If they are missing, ask the user to connect the server once, on the computer that runs OpenClaw:

\`\`\`bash
openclaw mcp set artifactsend '{"url":"https://artifactsend.com/mcp","transport":"streamable-http","auth":"oauth"}'
openclaw mcp login artifactsend
\`\`\`

The second command prints an address. The user opens it and signs in with Google or email. A new account is free. If the ArtifactSend plugin is installed instead, the user signs in from its page in the Control UI, under Accounts.

Never ask for a password, key or token, never read one from the environment, and never put one in a command.`;
const front = (name, m) => `---\nname: ${name}\ndescription: ${JSON.stringify(m.description)}\nmetadata:\n  openclaw:\n    emoji: ${JSON.stringify(m.emoji)}\n    homepage: https://artifactsend.com\n---\n`;
const UTM = [/utm_source=skill&utm_medium=(?:agent|github)/g, 'utm_source=clawhub&utm_medium=agent'];

rmSync(join(out, 'skills'), { recursive: true, force: true });
rmSync(join(out, 'plugin/skills'), { recursive: true, force: true });
for (const [name, m] of Object.entries(SKILLS)) {
  const to = join(out, 'skills', name);
  cpSync(join(root, 'skills', name), to, { recursive: true, filter: (p) => !p.endsWith('README.md') });
  for (const f of readdirSync(to, { recursive: true }).filter((x) => x.endsWith('.md'))) {
    const p = join(to, f);
    let s = readFileSync(p, 'utf8').replace(...UTM);
    if (f === 'SKILL.md') {
      s = front(name, m) + s.replace(/^---\n[\s\S]*?\n---\n/, '');
      if (name === 'read-shared-link') {
        s = s.replace(/^- With the ArtifactSend MCP server[^\n]*\n- Without it[^\n]*\n/m, () => CONNECT.replace('`send_artifact`, `link_report`', '`open_link`, `read_shared`, `ask_shared`') + '\n');
      } else {
        // From "make sure the tools are there" to the next step.
        s = s.replace(/(## Step 1: [^\n]*\n\n)[\s\S]*?(?=\nPublisher: |\n## Step 2)/, (_, h) => h + CONNECT.replace('`send_artifact`, `link_report`', name === 'data-room' ? '`make_data_room`, `room_report`' : '`send_artifact`, `link_report`') + '\n');
      }
      s = s.replace(/For every setting, file type and large uploads, use the `share-with-tracking` skill from this repository\./, 'For every setting, file type and large uploads, use the `share-with-tracking` skill by the same publisher.');
      if (!s.includes('openclaw mcp login artifactsend')) throw new Error('No OpenClaw sign-in step in ' + name);
    }
    if (/claude mcp add|`\/mcp`|half a cent|first 20 |npx artifactsend setup/.test(s)) throw new Error('A step for another app, or an old price, is left in ' + name + '/' + f);
    writeFileSync(p, s);
  }
}
cpSync(join(out, 'skills'), join(out, 'plugin/skills'), { recursive: true });
mkdirSync(join(out, 'plugin/assets'), { recursive: true });
cpSync(join(root, 'assets/icon.png'), join(out, 'plugin/assets/icon.png'));
cpSync(join(root, 'LICENSE'), join(out, 'plugin/LICENSE'));
console.log('clawhub: ' + Object.keys(SKILLS).length + ' skills and the plugin');
