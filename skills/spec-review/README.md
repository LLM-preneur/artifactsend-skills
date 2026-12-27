# spec-review

An agent skill that publishes a plan, spec, PRD or RFC as one ArtifactSend page, collects reviewers' comments on the exact sentence, reads them back into the coding session and revises the document at the same link. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=spec-review).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill spec-review           # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I get a PM without GitHub access to review a spec?

The spec is published as a page. The PM opens the link, proves an email, and comments on any sentence.

### How do the comments reach the coding agent?

`list_comments` returns every comment with the passage it is pinned to. The agent revises the spec and replies.

### Can I see who has not read it?

Yes. With one link per reviewer, `link_report` lists who opened it, which sections they read and who has not opened it.

### Does the link change when the spec changes?

No. `update_artifact` puts the new version at the same link and keeps the earlier ones in History.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=spec-review), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=spec-review).
