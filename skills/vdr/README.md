# vdr

An agent skill that sets up a VDR (virtual data room) for an M&A sale, due diligence, a financing or a property deal on ArtifactSend: a numbered index, a gap report, staged access per bidder, a Q&A log and a report of who read what. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=vdr).

For owners, advisors, brokers, in-house counsel and deal teams. The twelve-section index, the lists buyers ask for first, variants by kind of deal, and the Q&A log are in [references/index.md](references/index.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill vdr                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What is a VDR?

A virtual data room: a secure online place where the documents of a deal are shared with bidders, investors or auditors, with access controlled per party and a record of who read what.

### What goes in an M&A data room?

Twelve numbered sections: corporate, financial, tax, commercial, legal, intellectual property, people, technology and security, property, operations, compliance and the transaction documents, plus an index and room rules.

### Can each bidder see different folders?

Yes. `update_room` takes `rules` per email or firm domain, and bidders cannot see each other.

### Is a virtual data room free?

On ArtifactSend, rooms, folders, access by person, Q&A and reports are free and unlimited. The room agreement, watermark and screenshot protection need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=vdr), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=vdr).
