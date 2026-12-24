# board-deck

An agent skill that builds the board deck and pre-read pack for a company or nonprofit board and shares it on ArtifactSend as a private room. The report shows which directors read it before the meeting. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=board-deck).

The contents of a board pack for a venture-backed company and for a nonprofit are in [references/pack.md](references/pack.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill board-deck                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a board deck?

A CEO letter, the agenda, a one-page dashboard against plan, what changed since last meeting, two or three decision topics, financials, team, items for approval and an appendix of department updates.

### When should the board pack go out?

Five to seven days before the meeting, written to be read alone.

### Can observers see less than directors?

Yes. `update_room` takes `rules` per email, so a 'Directors only' folder opens only for directors.

### Is it free?

Rooms, readers and reports are free and unlimited. The watermark needs Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=board-deck), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=board-deck).
