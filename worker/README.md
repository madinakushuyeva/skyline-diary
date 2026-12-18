# Skyline Diary AI (Cloudflare Worker)

A small server that keeps the Anthropic API key secret and passes the app's AI requests to Claude.
It accepts requests only from the addresses listed in `ALLOWED_ORIGINS` (`wrangler.toml`)
and at most 20 requests per minute from one visitor.

## Set up

1. **Anthropic**: create an account at console.anthropic.com, add credits under Billing,
   set a monthly spend limit under Limits, then create an API key (Settings → API keys).
2. **Cloudflare**: create a free account at dash.cloudflare.com.
   Workers & Pages → Create → Import a repository → choose `skyline-diary`,
   set **Root directory** to `worker`, keep the default deploy command, and deploy.
3. In the new Worker: Settings → Variables and Secrets → Add → type **Secret**,
   name `ANTHROPIC_API_KEY`, paste the key, save.
4. Copy the Worker address (`https://skyline-ai.<your-subdomain>.workers.dev`) and put it,
   with `/ai` at the end, into `window.SD_AI_URL` in `config.js` at the repository root.

When you connect your own domain, add it to `ALLOWED_ORIGINS` in `wrangler.toml`.

## Local test

`npm install`, create `.dev.vars` with `ANTHROPIC_API_KEY=...` and `ALLOWED_ORIGINS=http://localhost:8767`,
then `npm run dev`.
