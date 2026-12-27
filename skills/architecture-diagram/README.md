# architecture-diagram

An agent skill that maps a codebase into an architecture diagram drawn from the code, with the file that proves each box and arrow, and publishes it as one ArtifactSend link. The report shows who opened it and which diagram they stayed on. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=architecture-diagram).

Mermaid patterns for a system context map, a service and data store map, a sequence diagram, an ER diagram, a state diagram and a pull request view are in [references/diagram-kinds.md](references/diagram-kinds.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill architecture-diagram  # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### Can Claude Code or Cursor draw an architecture diagram of my repo?

Yes. The skill reads entry points, routes, schema files, outside SDKs and deployment files, then writes Mermaid diagrams with an evidence table of file paths. Nothing is drawn that a file does not prove.

### How do I share a Mermaid diagram with someone who has no tool for it?

`send_artifact` with `markdown` publishes a page that renders the Mermaid block in the browser. The reader needs no account.

### Is my source code uploaded?

No. Only the diagram page is sent: the diagrams, the notes and the evidence table of paths. Secrets and `.env` files are never read. For a private repository the link defaults to named, verified readers.

### How do I keep the diagram current?

Redraw the part that changed and call `update_artifact` on the same link. Readers see the new version at the same address.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=architecture-diagram), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=architecture-diagram).
