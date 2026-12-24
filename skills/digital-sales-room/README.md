# digital-sales-room

An agent skill that builds a digital sales room for one deal on ArtifactSend: proposal, deck, demo, security and legal documents and a mutual action plan behind one link, with a report of who in the buying group read what. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=digital-sales-room).

For account executives and founders selling to companies. The folder layout, what each role looks for and the mutual action plan format are in [references/room.md](references/room.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill digital-sales-room                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What is a digital sales room?

One link for one deal, holding the proposal, pricing, deck, demo recording, proof, security and legal documents and a shared plan with dates, in folders by who needs them.

### What is a mutual action plan?

A table of every step from today to the buyer getting value, with a named owner on either side and an agreed date for each.

### Can legal see only the legal folder?

Yes. `update_room` takes `rules` per email or domain.

### Is it free?

Rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=digital-sales-room), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=digital-sales-room).
