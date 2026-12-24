# portfolio

An agent skill that builds a portfolio of three to five case studies for one specific role or client and sends it with one ArtifactSend link per company. The report shows who opened it and which case study they read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=portfolio).

For designers, developers, writers, marketers, photographers, architects, freelancers and agencies. The case study structure and what each discipline should show are in [references/case-study.md](references/case-study.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill portfolio                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a portfolio?

A two-line introduction, three to five case studies chosen for the reader, and a clear way to get in touch. Each case study shows the problem, your role, the decisions and the result.

### How do I write a case study?

Put the result in the title, state the problem in the client's terms, say exactly what you did, show two or three decisions with images, and end with a number and a date.

### Can I see whether a recruiter looked at it?

Yes. Each company gets a link from `link_for_person`, and `link_report` shows opens and time per case study.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=portfolio), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=portfolio).
