# sales-deck

An agent skill that builds a sales deck around one buyer's problem and sends it with one ArtifactSend link per stakeholder. The report shows who in the buying group opened it and which slides they read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=sales-deck).

The twelve-slide core deck and the versions for a live call, a leave-behind and the economic buyer are in [references/slides.md](references/slides.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill sales-deck                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a sales deck?

Their situation, what it costs, why now, the outcome, how it works, proof from a customer like them, the rollout, answers for reviewers, the price, the return and a dated next step.

### Should the price be in the deck?

Yes in a leave-behind. A deck that is forwarded without a price stalls or gets dropped.

### How do I see who else is in the deal?

With an email door, anyone the deck is forwarded to types a work email to open it. `link_report` lists each reader and the time per slide.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=sales-deck), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=sales-deck).
