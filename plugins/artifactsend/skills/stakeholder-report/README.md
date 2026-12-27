# stakeholder-report

An agent skill that turns an analysis made inside a coding tool into one ArtifactSend page for people who have no seat in that tool, opened only to the company domains the user names. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=stakeholder-report).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill stakeholder-report    # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I share a Cursor canvas with someone outside my team?

Canvas sharing is team-only. This skill rebuilds the content as a self-contained page and publishes it with `send_artifact`; anyone the user allows opens it in a browser.

### Can I limit it to my company?

Yes. `access: "verified"` with `allow` set to the company domains lets in only people who prove an address there.

### Does the reader need Cursor or GitHub?

No. They need a browser and an email address.

### What if the analysis changes?

`update_artifact` replaces it at the same link.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=stakeholder-report), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=stakeholder-report).
