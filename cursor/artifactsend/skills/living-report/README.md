# living-report

An agent skill for reports that are regenerated on a schedule: the first run creates one ArtifactSend link, every later run replaces the content at that same link, and readers who follow it are told there is a new version. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=living-report).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill living-report         # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I publish a report automatically from Claude Code or Cursor?

The run calls `update_artifact` on a link it saved earlier. There is no share click; the link is live as soon as the call returns.

### Does the link change every run?

No. The link is created once and stored in the repo; later runs update it.

### How do readers know there is a new version?

Readers who press Get updates on the page receive an email for each new version.

### Can it run in CI?

Yes, through the ArtifactSend API with a token stored as a CI secret. The skill names the secret; it never prints it.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=living-report), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=living-report).
