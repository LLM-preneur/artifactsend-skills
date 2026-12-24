# investor-update

An agent skill that writes a monthly or quarterly investor update and sends it with one ArtifactSend link per investor. The report shows who read it, and every update is kept in one room for the next round. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=investor-update).

For founders reporting to investors and fund managers reporting to limited partners. The section order and the metrics by kind of company are in [references/format.md](references/format.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill investor-update                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in an investor update?

A three-line summary, a numbers table against last period with cash and runway, highlights, lowlights with the response, up to three specific asks, goals for next period and thanks.

### How long should it be?

Under 500 words for a monthly update, with the summary and numbers on the first screen.

### How do I know which investors read it?

Each investor gets a link from `link_for_person`. `link_report` shows who opened it, when and how much they read.

### Is it free?

Links, rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=investor-update), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=investor-update).
