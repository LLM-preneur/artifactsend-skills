# pr-walkthrough

An agent skill that writes a pull request walkthrough from the real diff and publishes it as one ArtifactSend link every reviewer can open and comment on, then reads their comments back. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=pr-walkthrough).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill pr-walkthrough        # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Why not paste the walkthrough into the PR description?

A page holds diagrams, before and after views and a reading order, and it shows which reviewers opened it and where they stopped.

### Can reviewers without an account open it?

Yes. With `verified` and the company domain they prove an address once; no ArtifactSend account is needed.

### Does it include my code?

Only the short excerpts the walkthrough needs. The user sees the page before it is published.

### How do comments get back to the agent?

`list_comments` returns each comment with the text it was pinned to; the agent answers with `reply_comment` or fixes the code.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=pr-walkthrough), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=pr-walkthrough).
