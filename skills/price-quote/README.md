# price-quote

An agent skill that writes a price quote or estimate and sends it as an ArtifactSend link. The sender is told when the customer opens it and can revise the price at the same link. By [ArtifactSend](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=price-quote).

For contractors, freelancers, agencies, wholesalers and service businesses. What each kind of quote needs is in [references/quote.md](references/quote.md). Instructions: [SKILL.md](SKILL.md).

## Install

```bash
npx skills add llm-preneur/artifactsend-skills --skill price-quote                     # this skill
claude mcp add --transport http artifactsend https://artifactsend.com/mcp     # Claude Code, then /mcp to sign in
npx artifactsend setup                                                       # every agent on this computer
```

MCP endpoint: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth).

## Questions

### What goes in a price quote?

A number and valid-until date, the job in one line, line items with quantity and unit price, subtotal, tax and total, what is not included, schedule, payment terms and one way to accept.

### What is the difference between a quote and an estimate?

A quote is a fixed price. An estimate may change, and should say what would change it.

### How do I know the customer saw my quote?

The link emails you on the first open, and `link_report` shows how many times it was opened and by how many people.

### Is it free?

Links, readers and reports are free and unlimited.

More: [pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=price-quote), [for agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=price-quote).
