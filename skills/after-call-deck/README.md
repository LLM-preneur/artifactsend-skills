# after-call-deck

An agent skill for the deck or proposal that changes after every customer call: one ArtifactSend link per account that stays the same, a link per stakeholder, and a report of who opened it and which slide they stayed on. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=after-call-deck).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill after-call-deck       # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Why one link per account?

The customer keeps one address for the whole deal. Each new version replaces the last, so nobody opens an old attachment.

### Can I see which stakeholder opened it?

Yes. `link_for_person` makes a link per stakeholder, and `link_report` shows who opened it and the time on each slide.

### Does the agent send it to the customer?

No. It prepares the link and a draft message. The owner sends.

### Which file types work?

PowerPoint, PDF, Word, Google Slides exports and HTML pages.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=after-call-deck), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=after-call-deck).
