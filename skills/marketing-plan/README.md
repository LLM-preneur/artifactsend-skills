# marketing-plan

An agent skill that writes a marketing plan that works backwards from the business goal to targets, picks two or three channel bets with a budget and calendar, and sends it for approval with one ArtifactSend link per approver. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=marketing-plan).

For founders, marketing leads and small business owners. The sections, funnel arithmetic, positioning sentence and versions (first plan, annual, launch, local) are in [references/plan.md](references/plan.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill marketing-plan                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a marketing plan?

A one-page summary, the business goal turned into targets, where things stand, the customer, competitors, positioning, two or three bets, channels and tactics, budget, calendar, team, measures and risks.

### How do I set marketing targets?

Work backwards: revenue target divided by average sale gives customers, divided by close rate gives leads, divided by the visit-to-lead rate gives traffic. Use your own rates, and label assumptions.

### How do I know leadership read it?

Each approver gets a link from `link_for_person`; `link_report` shows who opened it and time per section, including the budget.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=marketing-plan), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=marketing-plan).
