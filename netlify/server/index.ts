/**
 * Netlify Server entry for this Colyseus game server (WebSockets).
 * Netlify runs this file as a long-lived Node process; it must call listen()
 * on process.env.PORT — do not export a bare Express app (WebSocket upgrades fail with 501).
 *
 * @see https://docs.netlify.com/build/server/get-started/
 * @see https://docs.netlify.com/build/server/real-time/
 */
import config, { listen } from "@colyseus/tools";

import { appConfigOptions } from "../../src/app.config";

const appConfig = config(appConfigOptions);

const port = Number(process.env.PORT);
if (!Number.isFinite(port)) {
    throw new Error("PORT is required. On Netlify this is set automatically.");
}

void listen(appConfig, port);