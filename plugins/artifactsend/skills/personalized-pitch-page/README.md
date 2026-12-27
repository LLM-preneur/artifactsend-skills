# personalized-pitch-page

An agent skill that writes a one-page pitch for one named prospect company and sends it as an ArtifactSend link per person, then lists which accounts opened it. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=personalized-pitch-page).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill personalized-pitch-page # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Why a page and not a longer email?

The email stays two sentences and the page carries the proof. The open tells the seller which accounts to call first.

### Can it make pages for a list of accounts?

Yes. It writes one page per account from the same proof and makes a link for each person.

### Will prospects have to sign up?

No. Use `access: "public"` for cold outreach so the link opens at once; each person's own link still names them in the report.

### Where do the facts about the prospect come from?

From what the user provides and public sources the agent cites at the bottom of its working notes. Nothing is guessed.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=personalized-pitch-page), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=personalized-pitch-page).
