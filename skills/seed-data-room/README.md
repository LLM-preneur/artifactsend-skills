# seed-data-room

An agent skill that builds a seed round data room on ArtifactSend. It sorts the founder's files into seven numbered folders, reports what is missing or out of date, and opens the room in two stages: a first-look set for every investor and a diligence set for the ones who gave a term sheet. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=seed-data-room).

Use it for a pre-seed or seed raise. The checklist is in [references/checklist.md](references/checklist.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill seed-data-room                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a seed data room?

About 15 to 20 documents in seven folders: overview, traction, financials, cap table and financing, company, team, and legal and IP. The checklist marks each one as first look or diligence and says what an investor checks in it.

### Can different investors see different folders?

Yes. `update_room` takes `rules`: one rule per email or firm domain, listing the folders that reader sees.

### Which tools does it use?

`send_artifact`, `make_data_room`, `update_room`, `room_report` and `answer_room_question`, from the ArtifactSend MCP server at `https://artifactsend.com/mcp`.

### Is it free?

Rooms, readers and reports are free and unlimited. The agreement readers accept and the watermark need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=seed-data-room), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=seed-data-room).
