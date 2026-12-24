# brand-guidelines

An agent skill that creates brand guidelines with exact values and do and do not examples, and shares the guide and the logo files on ArtifactSend at one address that is always current. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=brand-guidelines).

For founders, marketers and designers working with agencies, freelancers and partners. The three versions, the section list and the logo, color and voice tables are in [references/guide.md](references/guide.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill brand-guidelines                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in brand guidelines?

The brand in brief, the name, logo rules with misuse examples, colors with exact codes and contrast pairs, typography, voice as we say and we do not say, imagery, applications, co-branding and the files.

### What is a brand kit?

The guide plus the downloadable files: logos in every version, templates and photography, in one place.

### How do I share brand assets with an agency?

The skill puts the guide and the files in one room with a single link and a one-click ZIP. The report shows who opened it.

### Is it free?

Links, rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=brand-guidelines), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=brand-guidelines).
