# case-study

An agent skill that writes a customer case study from an interview, sends it to the customer for approval, then gives sales one ArtifactSend link per prospect and shows which stories prospects read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=case-study).

For marketing, sales and customer success teams. The structure with lengths, fifteen interview questions and the approval checklist are in [references/story.md](references/story.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill case-study                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I write a customer case study?

Put the result in the headline, three numbers at the top, then the customer, the problem with what it cost, the choice, the rollout, the results with dates and method, and two or three specific quotes.

### What questions should I ask the customer?

The reference has fifteen, in four parts: before, the choice, the rollout and after. Always ask for an example and ask for the number twice.

### How do I get the customer to approve it?

Send the draft as a link with comments on, one link per approver. The report shows who has opened it, so the right person can be nudged.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=case-study), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=case-study).
