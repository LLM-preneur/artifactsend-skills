# rfp-response

An agent skill that reads an RFP, lists every requirement and deadline, helps decide whether to bid, writes the response in the buyer's numbering with a compliance matrix, and shares it on ArtifactSend with a report of which sections evaluators read. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=rfp-response).

For sales, bid and proposal teams, agencies and government contractors. The bid or no-bid table, response structure and compliance matrix are in [references/response.md](references/response.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill rfp-response                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### How do I respond to an RFP?

Extract the dates, submission rules, mandatory and scored requirements first. Decide whether to bid. Then answer each question in the buyer's numbering, answer first with proof, and include a compliance matrix.

### What is a compliance matrix?

A table of every requirement with its status (compliant, partly, not) and the page where it is answered. Evaluators score from it.

### Can I send an RFP response as a link?

Only when the buyer's submission rules allow it. Otherwise submit their way and use the link for the internal review and supporting material.

### Is it free?

Links, rooms, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=rfp-response), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=rfp-response).
