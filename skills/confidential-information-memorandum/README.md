# confidential-information-memorandum

An agent skill that prepares a blind teaser and a confidential information memorandum for a business or property sale, shares the memorandum on ArtifactSend behind an NDA, and shows which buyers read what. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=confidential-information-memorandum).

For owners, brokers and advisors. Outlines for a small business, a software business and a commercial property are in [references/outline.md](references/outline.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill confidential-information-memorandum                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What is a confidential information memorandum?

The document a buyer reads after signing an NDA: an executive summary, the business, customers, operations, people, financials as reported and adjusted, risks and the terms of the sale.

### What is a blind teaser?

A one-page summary with no name on it, written so a buyer can decide whether to sign an NDA and nobody can identify the business.

### How is the memorandum protected?

It sits in a room with verified email, an NDA to accept before opening and a watermark with the reader's email. Buyers are approved one at a time with `rules`.

### Is it free?

Links, rooms, readers and reports are free and unlimited. The NDA and watermark need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=confidential-information-memorandum), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=confidential-information-memorandum).
