# lead-magnet

An agent skill that creates a lead magnet for one buyer and one problem, publishes it on ArtifactSend behind an email door, gives one tracked link per channel, and lists each lead with how much they read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=lead-magnet).

For marketers, founders, agencies and consultants. Formats, the idea test and ideas by kind of business are in [references/formats.md](references/formats.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill lead-magnet                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What makes a good lead magnet?

It is narrow (one role, one problem), wanted now, leads naturally to what you sell, and uses something only you know. Checklists, templates and calculators are finished more often than ebooks.

### How do I gate content behind an email?

The skill publishes it with an email door: the reader types an email to open it, and fake and throwaway addresses are refused.

### How do I know which leads are real?

`link_report` and `list_people` show each reader's email, how far they read and for how long, by channel.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=lead-magnet), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=lead-magnet).
