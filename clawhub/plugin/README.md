# ArtifactSend for OpenClaw

Send a document or page as a link from any chat your agent is in, and know who read it.

- "Send this proposal to Dana as a link, and tell me when it is opened."
- "Publish this dashboard."
- "Who should I follow up with today?"
- "Make a data room for the round with these six files."

## Set up

1. Install the plugin.
2. Open its page in the Control UI, choose **Accounts** and sign in with Google or email. A new account is free.

## What it connects to

Your agent sends the files you choose to `https://artifactsend.com/mcp`. Readers see an ArtifactSend page, and the page asks for their email when you choose that. [Privacy](https://artifactsend.com/privacy) · [Terms](https://artifactsend.com/terms) · hello@artifactsend.com

Files larger than about 200 KB are uploaded with a `curl` command to a one-time artifactsend.com address.
