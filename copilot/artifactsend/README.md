# ArtifactSend for GitHub Copilot

Five workflows for getting people outside the repository to review what you build. Each one writes the page, publishes it as a link, and brings the comments back to your Copilot session.

| Skill | What it does |
|---|---|
| `pr-walkthrough` | Writes a reviewer's guide from the real diff: what to check first, before and after, tests run, risk and rollback. |
| `spec-review` | Adds a decisions table with one owner each, publishes the spec, sorts the comments and updates the spec in the repo. |
| `prototype-feedback` | Plans a user test, checks the build is safe to send, and turns the sessions into a ranked fix list. |
| `living-report` | Publishes a scheduled report to one link that every later run updates. |
| `diagram` | Draws a flowchart, swimlane, org chart or timeline in Mermaid and checks it against the source. |

## Setup

The plugin connects to a remote MCP server, `https://artifactsend.com/mcp`. Sign in with OAuth on first use: run `/mcp` in Copilot CLI, or accept the prompt in VS Code. There is no key to copy.

## Try it

> Write a walkthrough for this pull request and give me a link for the reviewers.

> Send docs/billing-spec.md to the PM and the designer for review by Friday.

> What did the reviewers say about the spec? Fix what we agreed on.

## Limits and cost

- ArtifactSend is a hosted service. A page you publish is uploaded to artifactsend.com, so the skills tell the agent to remove secrets and customer data first.
- You need an ArtifactSend account. Reviewers do not.
- Publishing, updating and per-person links cost nothing. Reports and lists read through MCP cost 2 cents each after the first $1 on a free account.

This plugin is made by the ArtifactSend team. MIT license.
