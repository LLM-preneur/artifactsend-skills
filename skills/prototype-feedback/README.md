# prototype-feedback

An agent skill that publishes a prototype as one ArtifactSend link, gives each tester their own link with voice feedback, and reads back the screens they reached, what they pressed that did nothing and what they said. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=prototype-feedback).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill prototype-feedback    # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I share a prototype built with Claude Code or Cursor?

`send_artifact` with `prototype: true` publishes the HTML or React build as a link that runs in any browser. Testers need no account.

### How many testers do I need?

Three to five people who match the real user find the large problems. Run a second round with new people after fixing.

### What does the report show?

Per tester: the screens they went through, where they stopped, presses that did nothing, and their recorded comments.

### Is the tester's voice always recorded?

No. Only after the tester presses Voice feedback, and they can listen back before sending.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=prototype-feedback), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=prototype-feedback).
