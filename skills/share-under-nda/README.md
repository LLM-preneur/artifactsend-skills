# share-under-nda

An agent skill that shares a confidential file on ArtifactSend so that a reader proves their email and accepts a non-disclosure agreement before it opens, with a watermark and a record of who accepted. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=share-under-nda).

For property listings, business sales, inventions, vendors and hiring. The points an agreement should cover in each case are in [references/agreements.md](references/agreements.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill share-under-nda                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I make someone accept an NDA before viewing a file?

The skill puts the file in a room with verified email, the agreement to accept, and a watermark. The reader proves their email, accepts, then reads.

### Is there an NDA template?

The reference lists the points a one-way agreement covers and what to add for a property, a business sale, an invention, a vendor or a candidate. A lawyer's text always replaces a draft.

### Do I get a record of who accepted?

Yes. `room_report` lists each email, whether and when they accepted, and what they opened.

### Is it free?

Links, rooms and reports are free. The agreement gate, watermark and allow lists need Pro.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=share-under-nda), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=share-under-nda).
