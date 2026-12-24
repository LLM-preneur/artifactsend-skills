# quarterly-business-review

An agent skill that builds a quarterly business review around the customer's own goals and results, sends it before the meeting with one ArtifactSend link per stakeholder, and keeps every review in one room for the renewal. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=quarterly-business-review).

For customer success managers, account managers and agencies. The slide list, versions by audience and an account health table are in [references/review.md](references/review.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill quarterly-business-review                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a QBR deck?

A summary, the customer's goals with status, results in their numbers, what drove them, what went wrong, last quarter's actions, recommendations, next quarter's plan, the commercial slide and decisions.

### When should the QBR be sent?

Three to five days before the meeting, so the hour is spent on decisions.

### How do I know the executive read it?

Each attendee gets a link from `link_for_person`; `link_report` shows who opened it and time per slide.

### Is it free?

Links, rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=quarterly-business-review), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=quarterly-business-review).
