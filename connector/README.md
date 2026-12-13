# Pocky AI connector (optional)

Without this, "Ask Pocky" uses the free Wiktionary dictionary. With it, Pocky also asks
Claude AI whenever the dictionary has no answer, no example or no pronunciation
(slang, rare words, typos close to real words).

You need: an Anthropic API key (paid, very cheap) and a free Cloudflare account.
The key is stored only inside Cloudflare, never in the app, so nobody can copy it.

## 1. Get an Anthropic API key
1. Go to https://console.anthropic.com and sign up / log in.
2. **Billing** → add a small credit (e.g. $5). A whole booth day costs cents.
3. **API Keys** → **Create Key** → name it `pocky` → copy the key (starts with `sk-ant-`).
   Keep it somewhere private for the next steps. Don't paste it into the app or GitHub.

## 2. Create the Cloudflare Worker
1. Sign up at https://dash.cloudflare.com (free).
2. Left menu: **Workers & Pages** (or **Compute → Workers**) → **Create** → **Create Worker**
   (choose "Start with Hello World" if asked).
3. Name it `pocky-ai` → **Deploy**.
4. Click **Edit code**. Delete everything in the editor, paste the whole content of
   `worker.js` from this folder → **Deploy**.

## 3. Add the key and your site address
In the worker: **Settings** → **Variables and Secrets** → **Add**:
- Type **Secret**, name `ANTHROPIC_API_KEY`, value: your `sk-ant-…` key.
- Type **Text**, name `ALLOWED_ORIGIN`, value: your site address without the path,
  e.g. `https://your-name.github.io` (only your app may use the connector).
Click **Deploy** / **Save**.

## 4. Test it
Open the worker's address in your browser, e.g. `https://pocky-ai.your-name.workers.dev`.
It should show `{"ok":true,...}`.

## 5. Connect the app
1. On GitHub, open `config.js` → pencil icon (Edit).
2. Put the worker address between the quotes:
   `window.POCKY_AI_URL = 'https://pocky-ai.your-name.workers.dev';`
3. **Commit changes**. After a few minutes, reopen the app on the phone with internet.

## If AI answers don't come
- Open the worker → **Logs** to see errors.
- "model" error: Anthropic renamed the model. Add a Text variable `MODEL` with a current
  small model name from https://docs.anthropic.com/en/docs/about-claude/models (a "Haiku" model).
- Words the app already looked up are remembered on the phone, so they never cost twice.
