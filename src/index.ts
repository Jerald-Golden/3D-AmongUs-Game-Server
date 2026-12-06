import config from "@colyseus/tools";
import { listen } from "@colyseus/tools";

import { appConfigOptions } from "./app.config";

const appConfig = config(appConfigOptions);

listen(appConfig);