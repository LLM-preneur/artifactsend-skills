# investor-pipeline

An agent skill that runs a fundraise from ArtifactSend reading data: one deck link per investor and a pipeline of who read what, with the follow-ups written. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=investor-pipeline).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill investor-pipeline     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Does every investor need their own link?

Yes. One link each is what lets the report say which firm opened the deck and whether someone else there read it.

### Can I see which slides investors skip?

Yes. Time per slide across all investors shows which slides hold attention and which lose it.

### Will investors know?

They see a normal link that asks for their email. Follow-ups never mention opens.

### Does it replace a CRM?

For a round of 20 to 100 investors it is the tracker: stage, last activity and next step per investor, from real reading data.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=investor-pipeline), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=investor-pipeline).
