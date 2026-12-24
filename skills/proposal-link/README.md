# proposal-link

An agent skill for agencies, freelancers, newsletters and event organizers: it shares a proposal, media kit or sponsorship prospectus as a tracked link, one per client or sponsor, and reports who opened it and which page they read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=proposal-link).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill proposal-link                                 # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).
