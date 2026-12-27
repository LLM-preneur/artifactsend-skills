# meeting-recap

An agent skill that turns notes or a transcript into a one-page recap with decisions, actions with one owner and a date, and open questions, and sends it with one ArtifactSend link per attendee. The report shows who read it and which part. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=meeting-recap).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill meeting-recap         # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a meeting recap?

One line on what the meeting was, the decisions, a table of actions with one owner and a date each, open questions, and the next checkpoint.

### How do I know attendees read the recap?

Each attendee gets a link from `link_for_person`. `link_report` shows who opened it and the time spent on each part.

### Does it work for a sales call?

Yes. It adds what the customer said, what was agreed and what they asked for, each with who sends it and when.

### Can it fix a mistake after sending?

`update_artifact` replaces the recap at the same link, so everyone keeps one current version.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=meeting-recap), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=meeting-recap).
