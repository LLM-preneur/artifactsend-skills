# creative-brief

An agent skill that writes a one-page creative brief with a single proposition, exact deliverables and one approver, and sends it with one ArtifactSend link per person on the creative team. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=creative-brief).

For marketers, founders and agencies. The fifteen fields, the proposition test and notes for a campaign, website, video, brand identity and content brief are in [references/brief.md](references/brief.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill creative-brief                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a creative brief?

Background, the problem, the objective, one audience, from and to, a single-minded proposition, reasons to believe, tone, mandatories, deliverables, budget, timeline, success and references.

### How long should a creative brief be?

One page, two at most with the deliverables as a table.

### How do I know the agency read the brief?

Each person gets a link from `link_for_person`; `link_report` shows who opened it, how far they read and what they asked.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=creative-brief), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=creative-brief).
