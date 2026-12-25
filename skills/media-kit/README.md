# media-kit

An agent skill that builds a media kit for a newsletter, podcast, creator or publication and sends it with one ArtifactSend link per sponsor. The report shows which sponsor opened it and whether they read the rates. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=media-kit).

It ships with an HTML slide template for newsletters. Slide lists for each audience are in [references/audiences.md](references/audiences.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill media-kit                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a media kit?

A cover, what the publication or show is, what the audience says, the numbers with their dates, who the audience is, placements with prices, one or two case studies and the next open dates. The reference has a slide list for a newsletter, a podcast, a creator and a directory.

### Is there a media kit template?

Yes. `assets/media-kit-template.md` holds a ten-slide page with arrows, keys and swipe. Every field to replace is in brackets.

### How do I know a sponsor read it?

Each sponsor gets a link from `link_for_person`. `link_report` shows when they opened it and the time per slide.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=media-kit), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=media-kit).
