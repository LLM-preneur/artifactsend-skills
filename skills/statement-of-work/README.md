# statement-of-work

An agent skill that writes a statement of work with an acceptance test for each deliverable and a written out-of-scope list, and sends it on ArtifactSend for review with one link per approver. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=statement-of-work).

For consultants, agencies, software teams and contractors. The sections, the deliverables table and notes by kind of engagement are in [references/sow.md](references/sow.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill statement-of-work                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a statement of work?

The outcome, scope, deliverables with acceptance tests, what is out of scope, assumptions, timeline, roles, client responsibilities, price and payment, change control and acceptance.

### How do I stop scope creep?

Write the out-of-scope list, give every deliverable an acceptance test, and require a change to be priced and approved in writing before work on it starts.

### Can I see whether the client's signer read it?

Yes. Each approver gets a link from `link_for_person`; `link_report` shows who opened it and time per section.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=statement-of-work), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=statement-of-work).
