# Install the ArtifactSend MCP server in Cline

For Cline and other agents that set up MCP servers. There is nothing to clone, build or run: ArtifactSend is a remote
server with OAuth. No API key is needed.

1. Open Cline's MCP settings file, `cline_mcp_settings.json`. In the Cline CLI it is
   `~/.cline/data/settings/cline_mcp_settings.json`. In an editor, open Cline's MCP servers and choose to configure them.
2. Add this inside `mcpServers`. Keep the servers that are already there.

   ```json
   "artifactsend": {
     "type": "streamableHttp",
     "url": "https://artifactsend.com/mcp",
     "disabled": false,
     "autoApprove": []
   }
   ```

3. Ask the user to sign in. In the CLI: run `cline mcp`, choose **Authorize OAuth**, then `artifactsend`. In an editor:
   choose to authenticate `artifactsend` in the list of MCP servers. A browser page opens. The user signs in with Google
   or email, which also creates a free account, and clicks **Allow**.
4. Check it: ask "Share README.md as a link with ArtifactSend". Cline should call `send_artifact` or `start_upload`, and
   answer with an `artifactsend.com` link.

Do not run `npx artifactsend setup` for this. It sets up every agent on the computer, not only Cline.

Help: hello@artifactsend.com
