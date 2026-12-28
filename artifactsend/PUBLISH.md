# Publishing `server.json` to the official MCP registry

`server.json` in this folder is the source for the registry entry `com.artifactsend/mcp`. Merging a change here does
not update the registry. Someone with the domain key has to publish it.

## State on 2026-12-27

| | Version | Repository address in the entry |
| --- | --- | --- |
| Registry (latest) | 1.0.4, published December 27 at 11:30 PM PT | `github.com/LLM-preneur/artifactsend-skills` |
| This repo, `main` | 1.0.4 | `github.com/LLM-preneur/artifactsend-skills` |

Check the registry at any time:

```sh
curl -s 'https://registry.modelcontextprotocol.io/v0/servers?search=com.artifactsend'
```

## Steps

1. Done for 1.0.4. Publish from this folder. The private key for the `artifactsend.com` domain is in the site's secret store
   (name in `docs/HANDOFF.md` of the site repo). Pass it to the command without printing it.

   ```sh
   cd artifactsend
   mcp-publisher login http --domain artifactsend.com --private-key <key>
   mcp-publisher publish
   ```

2. Done for 1.0.4. Confirm the registry shows the new version as latest with the right repository address (the `curl`
   above). The search can take a minute to catch up.

3. Done on December 27, 2026, with slightly edited words. Waiting for GitHub, who give no timeline. Ask GitHub to
   include the server in the GitHub MCP Registry. Their registry is curated, and their blog asks
   publishers to write to partnerships@github.com. Send from hello@artifactsend.com:

   > Subject: Add com.artifactsend/mcp to the GitHub MCP Registry
   >
   > ArtifactSend is in the official MCP registry as com.artifactsend/mcp (remote server, OAuth). It lets an agent
   > share a file as a link and see who read it. Could you include it in the GitHub MCP Registry?
   > Repo: github.com/LLM-preneur/artifactsend-skills

4. Tick the boxes in the pull request that added this file, or note the date here.

## Next time

Raise `version` in `server.json` for every change to the entry. The registry refuses a version it already holds.
