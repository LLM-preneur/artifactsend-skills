# sponsorship-deck

An agent skill that builds a sponsorship deck for an event, community, team or nonprofit and sends it with one ArtifactSend link per sponsor prospect. The report shows who opened it and which tier they studied. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=sponsorship-deck).

Slide list, tier table and notes by kind are in [references/tiers.md](references/tiers.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill sponsorship-deck                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a sponsorship deck?

What it is, who comes, why sponsor, tiers in one table with prices and counts, add-ons, proof from a past sponsor, a timeline and one next step.

### How many sponsorship tiers should there be?

Three or four, with one slot at the top. Every cell in the tier table holds a number or a clear yes or no.

### How do I know a sponsor is interested?

Each prospect gets a link from `link_for_person`. `link_report` shows time per slide, including the tier table.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=sponsorship-deck), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=sponsorship-deck).
