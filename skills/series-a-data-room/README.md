# series-a-data-room

An agent skill that builds a Series A data room on ArtifactSend for institutional due diligence. Nine numbered folders, a gap report with the checks that delay a close, access by firm and by role, and a report of who read which document. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=series-a-data-room).

Use it for a priced round. When the lead sent a diligence request list, the skill answers that list line by line. The checklist is in [references/checklist.md](references/checklist.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill series-a-data-room                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a Series A data room?

Nine folders: overview, metrics, financials, cap table and prior financings, corporate, team, customers and commercial, product IP and security, and legal and compliance. Each document is marked first look or diligence, with the reviewer who reads it.

### What does the gap report check?

Whether the cap table ties out, option grants have approvals and valuations, every builder signed an invention assignment, the deck's revenue rebuilds from the customer file, metrics have one definition, and board decks agree with the pitch.

### Can lawyers and partners see different folders?

Yes. `update_room` takes `rules` per email or firm domain.

### Is it free?

Rooms, readers and reports are free and unlimited. The agreement, watermark and allow lists need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=series-a-data-room), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=series-a-data-room).
