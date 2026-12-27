# n8n, step by step

If the user's n8n lists **ArtifactSend** and **ArtifactSend Trigger** in the nodes panel, use those two nodes. They do everything below without HTTP requests, and the trigger checks signatures by itself. Otherwise use the steps here.

## The credential

1. In ArtifactSend, open https://artifactsend.com/app/api and make a key.
2. In n8n, make a **Header Auth** credential. Name `Authorization`, value `Bearer ` and the key.
3. Pick it in each HTTP Request node, under **Generic Credential Type**, **Header Auth**.

## A proposal for each request

1. **n8n Form Trigger** with the fields Name and Email.
2. **HTTP Request**, `POST https://artifactsend.com/api/v1/artifacts/{id}/links`, where `{id}` is the proposal's id from `GET /artifacts`.
   - Header `Idempotency-Key` set to `{{ $execution.id }}`.
   - JSON body `{{ { "name": $json.Name, "email": $json.Email } }}`. Add `"onlyThem": true` when nobody else should open it.
3. **Gmail**, to `{{ $('n8n Form Trigger').item.json.Email }}`, with `{{ $json.url }}` in the message.

## A Slack message when someone finishes

1. **Webhook** node, method POST, option **Raw Body** on. Copy its production URL.
2. Once, from an HTTP Request node, `POST https://artifactsend.com/api/v1/hooks` with `{ "event": "reader.finished", "target_url": "<production URL>" }`. Keep the `secret` in n8n's own secret storage. It is shown once.
3. **Code** node, run once for each item, to refuse anything that is not from ArtifactSend. A self-hosted n8n needs `NODE_FUNCTION_ALLOW_BUILTIN=crypto`.

```js
const { createHmac, timingSafeEqual } = require('crypto');
const secret = $vars.ARTIFACTSEND_HOOK_SECRET;
const raw = await this.helpers.getBinaryDataBuffer($itemIndex, 'data');
const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec($json.headers['x-artifactsend-signature'] || '');
if (!m || Math.abs(Date.now() / 1000 - m[1]) > 300) throw new Error('Not from ArtifactSend, or too old');
const want = createHmac('sha256', secret).update(m[1] + '.').update(raw).digest();
if (!timingSafeEqual(want, Buffer.from(m[2], 'hex'))) throw new Error('The signature does not match');
return { json: JSON.parse(raw.toString('utf8')) };
```

4. **Filter**, `{{ $json.visit.finished }}` is true. The event comes at the end of every visit, also a short one.
5. **Slack**, `{{ $json.reader?.name ?? $json.reader?.email ?? $json.recipient?.name ?? 'Someone' }} read {{ $json.link.title }} to the end. {{ $json.followUp.hint }}`

The webhook needs a public https address. An address on `localhost` is refused.

## A list every morning

1. **Schedule Trigger**, weekdays at 9.
2. **HTTP Request**, `GET https://artifactsend.com/api/v1/people?days=14`.
3. Use `followUp` in the answer for who to write to and why. New reading can take up to 30 minutes to show.

## A report an AI step wrote

1. The AI node writes Markdown.
2. **HTTP Request**, `POST https://artifactsend.com/api/v1/artifacts` with `{{ { "markdown": $json.text, "title": "Weekly report", "access": { "mode": "email" } } }}`.
3. Send `{{ $json.url }}` to the person who checks it before it goes outside.
