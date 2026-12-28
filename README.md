# LLM-preneur skills

[![skills.sh](https://skills.sh/b/llm-preneur/artifactsend-skills)](https://skills.sh/llm-preneur/artifactsend-skills)

Agent skills, Claude Code plugins and MCP servers for the apps [Vela Partners](https://vela.partners) builds. Each app has its own MCP server on its own domain. This repo is where agents install them.

```bash
npx skills add llm-preneur/artifactsend-skills              # every skill, for any agent that reads skills
/plugin marketplace add LLM-preneur/artifactsend-skills     # in Claude Code, then /plugin install <app>@llm-preneur
```

## Apps

### [ArtifactSend](artifactsend/README.md): publish a file or page to a tracked link

Share a document, pitch deck, HTML page, dashboard, video or Claude artifact as a link, and see who read it, how far, time per section and what they asked. A free DocSend alternative, built for agents.

- MCP server: `https://artifactsend.com/mcp` (Streamable HTTP, OAuth; official registry `com.artifactsend/mcp`)
- Skills: `npx skills add llm-preneur/artifactsend-skills`
- Claude Code: `claude mcp add --transport http artifactsend https://artifactsend.com/mcp`, then `/mcp` to sign in
- Cline: add `https://artifactsend.com/mcp` as a `streamableHttp` server, then sign in ([steps](llms-install.md))
- Every agent on this computer: `npx artifactsend setup`
- Claude Code plugin: `/plugin install artifactsend@llm-preneur`
- n8n node: [n8n-nodes-artifactsend](https://github.com/LLM-preneur/n8n-nodes-artifactsend). Dify plugin: [dify-plugin-artifactsend](https://github.com/LLM-preneur/dify-plugin-artifactsend)
- For agents: [artifactsend.com/agents](https://artifactsend.com/agents?utm_source=skill&utm_medium=github&utm_campaign=readme)
- Kiro: [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=artifactsend&config=%7B%22url%22%3A%22https%3A//artifactsend.com/mcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)
- Replit: [add to Replit](https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IkFydGlmYWN0U2VuZCIsImJhc2VVcmwiOiJodHRwczovL2FydGlmYWN0c2VuZC5jb20vbWNwIn0=)
- Factory Droid: `droid plugin marketplace add https://github.com/LLM-preneur/artifactsend-skills`, then `droid plugin install artifactsend@llm-preneur --scope user`
- Azure SRE Agent: Build + setup > Extensions > Plugins > Connect marketplace, and enter `https://github.com/LLM-preneur/artifactsend-skills`
- Hermes agent: `hermes skills tap add LLM-preneur/artifactsend-skills`
- Google Antigravity: `agy plugin install https://github.com/LLM-preneur/artifactsend-skills`, then sign in when the ArtifactSend server asks
- [Privacy policy](https://artifactsend.com/privacy). Support: hello@artifactsend.com

| Skill | Use it when |
| --- | --- |
| [vdr](skills/vdr/) | a deal needs a VDR (virtual data room): M&A, due diligence, financing or property; numbered index, staged access per bidder, Q&A log |
| [pitch-deck](skills/pitch-deck/) | a founder needs an investor deck written, sent one link per investor, and read back slide by slide |
| [seed-data-room](skills/seed-data-room/) | a pre-seed or seed raise needs a data room: folders, a gap report, first-look and diligence stages |
| [series-a-data-room](skills/series-a-data-room/) | a priced round goes into due diligence: nine folders, checks that delay a close, access by firm |
| [vc-data-room](skills/vc-data-room/) | a venture capital fund raises from limited partners: a Start here guide, prior fund folders, performance sheets, access by LP |
| [business-proposal](skills/business-proposal/) | a proposal has to be written for a client and followed up on what they read |
| [media-kit](skills/media-kit/) | a newsletter, podcast, creator or publication sells sponsorships: the kit, one link per sponsor, who read the rates |
| [press-kit](skills/press-kit/) | a company or an artist needs a press kit (EPK) journalists can use on deadline, open, with every file downloadable |
| [sponsorship-deck](skills/sponsorship-deck/) | an event, community, team or nonprofit looks for sponsors: tiers in one table, one link per prospect |
| [sales-deck](skills/sales-deck/) | a seller needs a deck for one account that the champion can forward, and wants to see the buying group form |
| [one-pager](skills/one-pager/) | one page for one reader: investor one-pager, product sell sheet, company overview, property flyer, case for support |
| [investor-update](skills/investor-update/) | a founder or fund manager writes the monthly or quarterly update and wants to know which investors read it |
| [board-deck](skills/board-deck/) | a company or nonprofit board meets: the pre-read pack as a private room, and who read it before the meeting |
| [confidential-information-memorandum](skills/confidential-information-memorandum/) | a business or property is for sale: a blind teaser, the memorandum behind an NDA, buyers approved one at a time |
| [share-under-nda](skills/share-under-nda/) | a confidential file should open only after the reader proves their email and accepts an NDA |
| [portfolio](skills/portfolio/) | a designer, developer, writer or freelancer applies for a job or pitches a client with three to five case studies |
| [demo-follow-up](skills/demo-follow-up/) | a demo just ended: the recording and a recap go out as one link per attendee, and the seller sees who watched which part before following up |
| [personalized-pitch-page](skills/personalized-pitch-page/) | cold or warm outreach to named accounts: one short page per prospect company, one link per person, and a list of which accounts opened it |
| [deal-follow-up](skills/deal-follow-up/) | a seller has several proposals and decks out: a ranked list of who to follow up today and a drafted message for each, from what each buyer read |
| [investor-pipeline](skills/investor-pipeline/) | a founder is raising: one deck link per investor and a pipeline of who opened, which slides held them, who at the firm joined, and who to follow up with |
| [pitch-feedback-round](skills/pitch-feedback-round/) | before an investor or customer pitch: reviewers get their own link and three questions, and their comments plus what they skipped become a ranked list of fixes |
| [digital-sales-room](skills/digital-sales-room/) | a deal has five or more people on the buying side: one room with proposal, demo, security and legal documents and a mutual action plan |
| [rfp-response](skills/rfp-response/) | an RFP, tender or security questionnaire arrives: requirements extracted, bid or no bid, answers in the buyer's numbering, a compliance matrix |
| [price-quote](skills/price-quote/) | a contractor, freelancer, wholesaler or service business sends a quote or estimate and wants to know when the customer looks at it |
| [statement-of-work](skills/statement-of-work/) | a project needs a statement or scope of work with acceptance tests and a written out-of-scope list, read by every approver |
| [business-case](skills/business-case/) | a champion or employee needs finance to approve a purchase: cost of doing nothing, options, three-year costs and benefits, payback |
| [quarterly-business-review](skills/quarterly-business-review/) | a customer success manager or agency prepares a QBR around the customer's goals and wants it read before the meeting |
| [lead-magnet](skills/lead-magnet/) | a marketer needs a checklist, template, calculator or guide behind an email door, and wants to know which leads read it |
| [white-paper](skills/white-paper/) | a B2B team writes a white paper or research report and wants to see which companies read which sections |
| [case-study](skills/case-study/) | a customer win becomes a case study: interview questions, the customer's approval, one link per prospect |
| [brand-guidelines](skills/brand-guidelines/) | agencies, freelancers and partners need the brand rules and logo files at one address that is always current |
| [marketing-plan](skills/marketing-plan/) | a marketing plan, launch plan or budget goes to leadership for approval |
| [creative-brief](skills/creative-brief/) | an agency, designer, writer or video team needs a one-page brief, and the brief owner wants to know they read it |
| [stakeholder-report](skills/stakeholder-report/) | an analysis or review made in the IDE must reach people with no seat in the tool: a page for managers, security or a client, opened by company domain |
| [living-report](skills/living-report/) | a report or dashboard is regenerated on a schedule and readers should always see the latest at one link, with no manual share step |
| [pr-walkthrough](skills/pr-walkthrough/) | a pull request needs explaining: what changed and why, before and after, risks and tests, as a link reviewers can open and comment on |
| [spec-review](skills/spec-review/) | a plan, spec, PRD or RFC needs review and sign-off from people outside the repo: comments on the exact sentence, read back into the session, revised at the same link |
| [morning-read-brief](skills/morning-read-brief/) | a daily brief on everything sent: who opened what since yesterday, who went quiet, and the follow-up to send each person, as drafts |
| [after-call-deck](skills/after-call-deck/) | a deck or proposal is updated after each customer call: one link per account that stays the same, one link per stakeholder, and who opened which slide |
| [prototype-feedback](skills/prototype-feedback/) | a prototype or mockup should be tried by real people: one link per tester, voice feedback, the screens they reached and what did nothing |
| [meeting-recap](skills/meeting-recap/) | a meeting or call needs a recap: decisions, actions with an owner and a date, one link per attendee, and who read it |
| [architecture-diagram](skills/architecture-diagram/) | a codebase should be mapped for a reviewer, new engineer or client: diagrams drawn from the code, each box linked to the file that proves it |
| [diagram](skills/diagram/) | a process, org chart, timeline, decision tree or customer journey should become a diagram anyone can open, or an existing diagram should be shared |
| [html-to-link](skills/html-to-link/) | an HTML page, report, dashboard or Claude artifact should become a link anyone can open |
| [pitch-deck-link](skills/pitch-deck-link/) | a deck goes to investors, one link each, and the founder wants to know who read which slides |
| [proposal-link](skills/proposal-link/) | a proposal, media kit or sponsorship prospectus goes to clients or sponsors |
| [who-read-it](skills/who-read-it/) | the user asks who opened a link, what they read and who to follow up with |
| [share-with-tracking](skills/share-with-tracking/) | a deck, document, HTML page, dashboard, video or artifact is ready to send, and the user wants to know who read it |
| [data-room](skills/data-room/) | several documents behind one link, with folders, an NDA and watermarks |
| [n8n-document-follow-up](skills/n8n-document-follow-up/) | a workflow in n8n, Zapier, Dify or a script should send documents and act when someone reads them |
| [read-shared-link](skills/read-shared-link/) | someone sent you an artifactsend.com link |

## Growth

Playbooks we use to launch the apps, for any product.

| Skill | Use it when |
| --- | --- |
| [ai-search-playbook](skills/ai-search-playbook/) | a new site should be cited and recommended by ChatGPT search: Bing and IndexNow, answer pages, a citation study, chatgpt.com attribution |

## Questions

### Is there a Claude Code skill to publish an HTML file to a URL?

Yes. `share-with-tracking` publishes an HTML file, Markdown, a PDF, Word, PowerPoint or Excel file, or a Claude artifact to an artifactsend.com link. It sends the page's images, fonts, CSS, JS and video along by relative path. Install it with `npx skills add llm-preneur/artifactsend-skills`, or add the MCP server with `claude mcp add --transport http artifactsend https://artifactsend.com/mcp`. Then say "publish this page as a link".

### Which MCP server returns a tracked link?

ArtifactSend, at `https://artifactsend.com/mcp`. `send_artifact` returns the link and its settings. `link_report` shows each reader, how far they read, time per section, clicks, copied text and what their AI asked. `link_for_person` makes one link per investor or client, each with its own report.

### Can Claude Code update a published page?

Yes. `update_artifact` pushes a new version to the same URL, and readers see it at once. `get_artifact` returns the current HTML for editing. `upload_file` replaces one image, video or script without touching the page. Guide: [update shared documents from Claude Code](https://artifactsend.com/guides/update-shared-documents-from-claude-code?utm_source=skill&utm_medium=github&utm_campaign=readme).

### Is it free?

Yes. Links, readers, doors, reports and data rooms are free and unlimited, with no card. Sending, updating, per-person links, rooms and settings through MCP are free. Reports and lists through MCP use the $1 of free credit each account gets, 2 cents each, and are unlimited on Pro. AI answers to readers are $0.05 each. Sign-in with email or Google is needed once. [Pricing](https://artifactsend.com/pricing?utm_source=skill&utm_medium=github&utm_campaign=readme).

### Can it make expiring or password-protected links?

Yes. `expires_in_days` closes a link after that many days. `access` sets the door: `public`, `email` (the reader types an address) or `verified` (the reader proves it with Google or a 6-digit code). `allow` limits it to certain emails or domains. A password can be added in the app, under More settings on the link. Downloads are off unless `downloads` is on.

### How do I set it up in ChatGPT?

Settings, Apps, Developer mode on, Create app. Use the URL `https://artifactsend.com/mcp` with OAuth, then sign in. In Claude.ai, add a custom connector with the same URL.

### Which tools does the MCP server have?

- Share: `send_artifact`, `update_artifact`, `link_for_person`, `make_data_room`, `upload_file`, `get_artifact`, `update_link`, `set_brand`.
- See who read it: `list_links`, `link_report`, `reader_activity`, `recent_activity`, `room_report`, `list_questions`, `list_comments`, `website_visits`, `schedule_digest`, `list_schedules`, `delete_schedule`.
- Read what others share with you: `open_link`, `read_shared`, `ask_shared`, `message_shared_sender`, `shared_with_me`.

### Can I share a HeyGen, Runway, Synthesia or Higgsfield video and see who watched it?

Yes. Connect the video tool and ArtifactSend to the same AI app. When the video is ready, the AI passes its address to `send_artifact` as `video_url` (mp4, webm or mov, up to 200 MB). For a file on disk, such as a HyperFrames render, `start_upload` returns one command that sends it in parts. `link_report` then shows each viewer, how much they watched, the parts they skipped or watched again, and where viewers stop. Every tool: [AI tools that work with ArtifactSend](https://artifactsend.com/guides/ai-tools-that-work-with-artifactsend?utm_source=skill&utm_medium=github&utm_campaign=readme). Guides: [HeyGen](https://artifactsend.com/guides/share-heygen-video-track-views?utm_source=skill&utm_medium=github&utm_campaign=readme), [Higgsfield](https://artifactsend.com/guides/share-higgsfield-video-track-views?utm_source=skill&utm_medium=github&utm_campaign=readme), [HyperFrames](https://artifactsend.com/guides/share-hyperframes-video?utm_source=skill&utm_medium=github&utm_campaign=readme).

### Can I track a Gamma deck or a Carbone document?

Yes. Both return a download link. Pass it to `send_artifact` as `url`; ArtifactSend fetches it once and makes a document link with time on each slide or page, one link per person if you like. Guides: [Gamma](https://artifactsend.com/guides/share-gamma-presentation-track-views?utm_source=skill&utm_medium=github&utm_campaign=readme), [Carbone](https://artifactsend.com/guides/share-carbone-documents-track-opens?utm_source=skill&utm_medium=github&utm_campaign=readme).

### What can I send from other skills?

A deck from the pptx skill, a docx, xlsx or pdf file, an HTML page from frontend-design, Claude Code, Codex or Cursor, a Slidev, Marp or reveal.js deck, a HeyGen, Higgsfield or HyperFrames video, or a Markdown report. Recipes: [creators.md](skills/share-with-tracking/references/creators.md).

## Layout

- `skills/`: every skill, one folder each (the `npx skills` format).
- `plugins/<app>/`: a Claude Code plugin per app, with its skills and its MCP server.
- `.antigravity-plugin/plugin.json` and `mcp_config.json`: the Google Antigravity plugin (this repo is the plugin root; it loads `skills/` and the MCP server).
- `well-known/`: the skills index artifactsend.com serves at `/.well-known/skills/index.json` (`node well-known/build.mjs`).
- `<app>/`: the app's npm package and its `server.json` for the official MCP registry.

More: [artifactsend.com](https://artifactsend.com/?utm_source=skill&utm_medium=github&utm_campaign=readme), [MCP page](https://artifactsend.com/mcp?utm_source=skill&utm_medium=github&utm_campaign=readme), [share an HTML file your AI made](https://artifactsend.com/guides/share-html-file-from-ai?utm_source=skill&utm_medium=github&utm_campaign=readme), [share a Claude artifact privately](https://artifactsend.com/guides/share-claude-artifact-privately?utm_source=skill&utm_medium=github&utm_campaign=readme).

MIT licensed.
