# press-kit

An agent skill that builds a press kit for a company or an artist and shares it on ArtifactSend as one open link with every file downloadable. The report shows which files were used. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=press-kit).

Use it for a launch, a funding announcement, a release or a festival submission. Section lists for a company kit and an electronic press kit are in [references/contents.md](references/contents.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill press-kit                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a press kit?

The story in one paragraph, a fact sheet, the news, people with short and long bios, approved quotes, product or work, brand assets with a usage rule, past coverage and a contact.

### What is an EPK?

An electronic press kit for an artist: a one-line description, bios, the work to stream or watch, a live video, numbers, press quotes, photos, technical details and booking contacts.

### Should a press kit ask for an email?

No. The skill shares it with an open door and downloads on. For embargoed news it uses verified access for named journalists until the embargo lifts.

### Is it free?

Links, rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=press-kit), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=press-kit).
