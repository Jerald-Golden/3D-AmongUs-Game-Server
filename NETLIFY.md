# Deploy this Colyseus server on Netlify

## Can Netlify run a WebSocket / socket server?

**Yes**, but not on classic Netlify Functions alone (those are short-lived and cannot hold WebSocket connections).

This project uses **[Netlify Server](https://docs.netlify.com/build/server/)** (Early Access): a long-running Node process that supports **WebSockets**, which Colyseus needs. The entry point is `netlify/server/index.ts`, which starts Colyseus on `process.env.PORT`.

Requirements from Netlify:

- [Netlify CLI](https://docs.netlify.com/cli/get-started/) **27.17.0 or newer**
- **Node.js 24+** on the build (configured in `netlify.toml` and `.nvmrc`)
- A Netlify plan that includes **Netlify Server** (credit-based / Early Access)

### Limitations to be aware of

- The server **scales to zero** after idle time; the first connection after sleep may wait for a cold start.
- On Free/Personal plans, **one instance** at a time; room state is in memory on that instance (fine for small games, not for multi-instance matchmaking without Redis).
- On deploy, connections may drop; clients should **reconnect** (Colyseus SDK handles much of this).

For heavy production multiplayer, Colyseus also recommends [Colyseus Cloud](https://docs.colyseus.io/cloud) or a VPS; Netlify Server is a valid option for previews and lighter traffic.

## Local test with Netlify CLI

```bash
npm install
npm install -g netlify-cli@latest
netlify dev
```

Use your Colyseus client against the URL shown by the CLI (same host as the dev server).

## Deploy to Netlify

1. Push this repo to GitHub/GitLab/Bitbucket (or use Netlify CLI `netlify deploy`).
2. In the Netlify dashboard: **Add new site** → import the repository.
3. Build settings are read from `netlify.toml` (`npm run build`, publish `public/`).
4. Set **Environment variables** (Site configuration → Environment variables):
   - `JWT_SECRET`
   - `SESSION_SECRET`
   - `REACT_APP_MAX_CLIENT` (or `MAX_CLIENTS`) — e.g. `10`
   - `NODE_ENV` = `production` (runtime only — do **not** set this as a build env var, or `tsc` will not install)
5. Deploy. Your game client should connect to:

   `wss://<your-site-name>.netlify.app`

   (same origin as the site; Colyseus uses the default path on that host.)

6. Optional: verify **`GET /__healthcheck`** returns 200 (added by `@colyseus/tools`).

## Client configuration

Point your Colyseus client at your Netlify site URL (HTTPS). The SDK upgrades to `wss://` automatically.

Example:

```ts
import { Client } from "colyseus.js";

const client = new Client(`wss://${window.location.host}`);
```

Replace the host with your Netlify URL if the client is hosted elsewhere.