# diagram

An agent skill that turns a description, notes or a whiteboard photo into a flowchart, decision tree, swimlane, org chart, timeline, customer journey or mind map, and publishes it as one ArtifactSend link. The report shows who opened it and what they asked. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=diagram).

Mermaid patterns for each kind, and how to share an Excalidraw, draw.io, Lucidchart, Miro or Figma export, are in [references/kinds.md](references/kinds.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill diagram               # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Can an AI assistant make a flowchart I can send as a link?

Yes. The skill writes the diagram as Mermaid, checks it against what you said, and `send_artifact` publishes a page that renders it in any browser.

### Which diagram should I use?

A flowchart for steps with decisions, a swimlane for handoffs between people, a Gantt chart for dates with lengths, a timeline for moments, an org chart for reporting lines, a journey for what a customer goes through.

### How do I share an Excalidraw or draw.io diagram?

Export it as SVG, PNG or PDF and send it as `document`. SVG and PDF stay sharp when the reader zooms.

### How do I update it without sending a new file?

`update_artifact` replaces the diagram at the same link, so everyone who has it sees the current version.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=diagram), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=diagram).
