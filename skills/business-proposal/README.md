# business-proposal

An agent skill that writes a business proposal from the client's own words and sends it as an ArtifactSend link, one per person on the client side. The report shows who opened it and which section they spent time on, and the skill turns that into the follow-up. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=business-proposal).

Use it for service, consulting, agency and freelance proposals, quotes and statements of work. The section order and pricing rules are in [references/structure.md](references/structure.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill business-proposal                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What sections does the proposal have?

The situation, the outcome, the approach, scope in and out, timeline, investment with two or three options, why us, terms, and one dated next step.

### How do I know if the client read it?

`link_report` shows, per person, when they opened it and the time per section. The skill maps that to a follow-up: price questions, scope questions, or a deal stuck with someone who has not opened it.

### Can I send a proposal I already wrote?

Yes. Share-only mode takes a PDF, Word, PowerPoint or HTML file and starts at the sending step.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=business-proposal), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=business-proposal).
