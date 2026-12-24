# one-pager

An agent skill that writes a one-pager for a specific reader and sends it with one ArtifactSend link per person. The report shows who opened it and whether it was forwarded. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=one-pager).

Layouts for an investor one-pager, a product sell sheet, a company overview, a property flyer and a nonprofit case for support are in [references/layouts.md](references/layouts.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill one-pager                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes on a one-pager?

A headline that says what it is and for whom, three points backed by numbers, proof, and one ask with how to act on it. The reference has a layout for each kind of reader.

### What is a sell sheet?

A one-page product sheet for a buyer or distributor: why it sells, specifications, wholesale terms, where it already sells, and how to order.

### How do I know someone read it?

Each person gets a link from `link_for_person`. `link_report` shows when it was opened and whether a second person opened it.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=one-pager), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=one-pager).
