# demo-follow-up

An agent skill that sends a demo recording and a one-page recap as one ArtifactSend link per attendee and reports who watched which part. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=demo-follow-up).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill demo-follow-up        # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Can I see which part of the demo a buyer watched?

Yes. The report shows who watched each part, where viewers stop and what they watch again.

### Do buyers need an account to watch?

No. They open the link in a browser and type their email.

### What recordings work?

An mp4, webm or mov file, or its public address, up to 1 GB.

### Can people who missed the demo get it?

Yes. `link_for_person` makes a link for each of them, so the report names them when they watch.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=demo-follow-up), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=demo-follow-up).
