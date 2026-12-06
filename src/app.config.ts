import type { ConfigOptions } from "@colyseus/tools";

import { LobbyHandler } from "./handlers/lobby-handler";
import { RoomHandler } from "./handlers/room-handler";

/** Shared Colyseus config (used by production build and Vite dev). */
export const appConfigOptions: ConfigOptions = {
    options: {
        devMode: process.env.NODE_ENV !== "production",
    },

    initializeGameServer: (gameServer) => {
        gameServer.define("lobby_handler", LobbyHandler);

        gameServer.define("Room_handler", RoomHandler)
            .enableRealtimeListing();

        gameServer.onShutdown(function () {
            console.log(`game server is going down.`);
        });
    },
};