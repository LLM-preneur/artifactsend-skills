# fund-data-room

An agent skill that builds the due diligence data room a venture or private equity manager shows to limited partners. It lays out the room, writes the Start here guide, reports what is missing, and shares it on ArtifactSend with verified access and folder rules per LP. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=fund-data-room).

Use it when raising a new fund. The layout and document sections are in [references/structure.md](references/structure.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill fund-data-room                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a fund data room for LPs?

Four documents at the top (a Start here guide, the fund deck, a one-pager and the due diligence questionnaire), one folder per prior fund with every investor update, annual report and investment memo, and a performance sheet per fund.

### What does the gap report check?

That the quarterly update series has no missing quarter, every investment has a memo, figures agree across the guide, deck, questionnaire and performance sheets, and write-downs are reported.

### Can each LP see a different part of the room?

Yes. `update_room` takes `rules` per email or firm domain, so a first conversation sees the top-level documents and an LP in diligence sees the fund folders and performance sheets.

### Is it free?

Rooms, readers and reports are free and unlimited. The agreement, watermark and allow lists need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=fund-data-room), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=fund-data-room).
