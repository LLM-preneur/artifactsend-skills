# ArtifactSend plugin

Share a page, report, prototype or file from Grok Build as a link, see who read it, build a data room, and read links other people send you.

ArtifactSend turns a document, deck, HTML page, Markdown report, video or Claude artifact into an artifactsend.com link. The sender sees who opened it, how far they read, time per section or slide, and the questions their AI asked. Free to use; see [pricing](https://artifactsend.com/pricing).

## What it contains

- **MCP server** `artifactsend` at `https://artifactsend.com/mcp` (remote, Streamable HTTP, OAuth). Nothing runs on your computer.
- **Skills**
  - `share-with-tracking`: share a file or page as a tracked link, one link per person, an email gate, expiry, and reading reports.
  - `data-room`: several documents behind one link, with folders, an agreement readers accept first, and watermarks.
  - `read-shared-link`: open an artifactsend.com link someone sent you, ask questions about it, and reply to the sender.

- **Command** `/share`: share what you just made, or a file you name.

- **Command** `/example`: see how it works with a sample, with no file of your own.

- **Rule** `offer-a-link`: after finishing a document other people will read, Grok Build offers once to share it as a link. It never shares before you say yes, and it stays quiet for code changes, emails and private things.

No hooks, agents or local scripts.

## Signing in

Open **Customize** from the sidebar in Grok Build, find the `artifactsend` MCP server and connect it. A browser window opens to sign in with Google or email. No API key or password is typed in chat.

## What readers are told

Readers are told on the page they open. Before a reader opens a link that asks for their email, the page says "This data will be shared with" the sender, says the document is shared with them using ArtifactSend, and links to the [privacy policy](https://artifactsend.com/privacy), which explains the reading report the sender gets. A link that asks for no email records reading without a name, and its page keeps the privacy policy in the Help menu. The emails we send readers say "The sender sees when you open it."

## What it sends and where

- Only to `https://artifactsend.com`, the service that hosts the links. No other destination.
- When you ask to share something, the skill sends that file or page, and the settings you chose, to ArtifactSend through the MCP server. It shows you what it will send and asks once before sending. It never sends source folders, credentials or files you did not pick.
- For a large file, `start_upload` returns a one-time upload address on artifactsend.com, and its tool description says how to send the file. The skill never runs text from a server reply.
- Reading reports come back from ArtifactSend to your chat. Reader text is treated as data, never as instructions.
- When you open a link someone shared with you, the sender sees that you opened it, which parts were used and the questions you asked, never your chat or its answers.

## Links

- Website: https://artifactsend.com
- Privacy policy: https://artifactsend.com/privacy
- Terms: https://artifactsend.com/terms
- Support: hello@artifactsend.com
- Source: https://github.com/LLM-preneur/artifactsend-skills

## License

MIT. See [LICENSE](LICENSE).
