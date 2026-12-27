# deal-follow-up

An agent skill that reads the reports on every proposal and deck a seller has sent through ArtifactSend, ranks the deals to follow up today and drafts each message. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=deal-follow-up).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill deal-follow-up        # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How does it decide who to follow up with first?

By what buyers did: a second visit, time on pricing or terms, a forward to a new person, or a question, each within the last two days.

### Does it send the follow-ups?

No. It drafts them. The user sends.

### Will the buyer know they were tracked?

The drafts never mention opens or reading. They address the topic the buyer spent time on.

### What if a proposal was never opened?

It says so, notes that no recorded open is not proof the person never saw it, and suggests another channel.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=deal-follow-up), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=deal-follow-up).
