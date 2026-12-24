# business-case

An agent skill that writes a business case in the organization's own numbers (cost of doing nothing, options, three-year costs and benefits, payback, risks) and sends it with one ArtifactSend link per approver. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=business-case).

For sellers arming a champion and for employees requesting budget. The structure, options table and benefit calculation pattern are in [references/case.md](references/case.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill business-case                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a business case?

The decision requested, the problem, the cost of doing nothing, options in one table, the recommendation, costs and benefits by year, the return, risks and a plan.

### How do I calculate ROI for a purchase?

Each benefit is quantity per year times value per unit times the share actually captured. Compare three-year benefits with full three-year costs, and give payback in months with a low case.

### How do I know finance read it?

Each approver gets a link from `link_for_person`; `link_report` shows who opened it and time per section.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=business-case), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=business-case).
