import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },
    esbuild: {
        tsconfigRaw: {
            compilerOptions: {
                experimentalDecorators: true,
            },
        },
    },
    ssr: {
        // Load Colyseus from node_modules as plain Node (vite-node bundling breaks @colyseus/tools).
        external: [
            "colyseus",
            "@colyseus/tools",
            "@colyseus/core",
            "@colyseus/ws-transport",
            "@colyseus/schema",
            "express",
            "cors",
        ],
    },
});