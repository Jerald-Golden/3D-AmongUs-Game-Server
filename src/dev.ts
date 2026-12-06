/**
 * Vite dev entry — require @colyseus/tools as CJS (its ESM entry breaks under vite-node).
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { appConfigOptions } from "./app.config";

const require = createRequire(fileURLToPath(import.meta.url));
const colyseusTools = require("@colyseus/tools") as typeof import("@colyseus/tools");

const appConfig = colyseusTools.default(appConfigOptions);

void colyseusTools.listen(appConfig);