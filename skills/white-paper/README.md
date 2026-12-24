# white-paper

An agent skill that writes a B2B white paper around a claim and its evidence, publishes it on ArtifactSend gated or open, and shows which companies read which sections. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=white-paper).

For B2B marketers, founders and consultants. The kinds of paper, the section plan with lengths and the evidence order are in [references/paper.md](references/paper.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill white-paper                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I write a white paper?

State one claim, outline each section with the evidence it will use, then write: a 150-word summary, the problem with numbers, why current approaches fall short, a vendor-neutral method, proof, and how to start.

### How long is a white paper?

2,500 to 4,000 words for a problem and solution paper, with a 150-word executive summary.

### Should a white paper be gated?

Gate it with an email door when the goal is leads; leave it open when the goal is reach and citations. Many teams publish the summary openly and gate the full paper.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=white-paper), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=white-paper).
