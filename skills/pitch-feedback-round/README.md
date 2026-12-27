# pitch-feedback-round

An agent skill that runs a feedback round on a pitch through ArtifactSend: one link per reviewer, their comments in one list, and what they skipped or reread. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=pitch-feedback-round).

Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill pitch-feedback-round  # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How is this better than emailing the deck for feedback?

Comments sit on the slide they are about, in one list, and the report shows what each reviewer skipped, which they would not tell you.

### How many reviewers?

Five to eight. Fewer misses problems; more repeats them.

### Do reviewers need an account?

No. They open the link, type their email and comment.

### Can it apply the changes?

It proposes them ranked. It edits only after the user says yes, and the new version appears at the same link.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=pitch-feedback-round), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=pitch-feedback-round).
