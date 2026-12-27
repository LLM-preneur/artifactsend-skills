# morning-read-brief

An agent skill that reads the last day of ArtifactSend activity and writes a short morning brief: who opened what, what they read and asked, who went quiet, and one drafted follow-up per person. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=morning-read-brief).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill morning-read-brief    # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What is in the brief?

People who read something since yesterday with what they read, people who went quiet, questions waiting for an answer, and one drafted follow-up each.

### Does it send the follow-ups?

No. It drafts them. The user approves and sends.

### Can it run every morning?

Yes, in any agent that runs on a schedule. `schedule_digest` can also email a daily digest from ArtifactSend itself.

### Which bot platforms does it work in?

Any agent that can call the ArtifactSend connector, including Grok Bot, ChatGPT and Claude.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=morning-read-brief), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=morning-read-brief).
