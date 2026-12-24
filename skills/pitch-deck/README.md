# pitch-deck

An agent skill that writes an investor pitch deck from the founder's real numbers and sends it with one ArtifactSend link per investor. The report shows time per slide, so the founder sees who is interested and which slide loses people. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=pitch-deck).

Use it for a pre-seed, seed or Series A deck. The slide list by stage is in [references/slides.md](references/slides.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill pitch-deck                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What slides does it write?

Ten to twelve: title, problem, solution, why now, traction, customers, business model, market, competition, go to market, team and the ask. The order moves the strongest slide forward.

### Does it make up numbers?

No. A missing figure becomes a visible placeholder, and the skill lists every placeholder before anything is sent.

### How do I see which slides investors read?

`link_for_person` gives each investor a link. `link_report` shows time per slide and how far each one got.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=pitch-deck), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=pitch-deck).
