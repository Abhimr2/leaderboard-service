import { defineConfig, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import express from "express";
import cors from "cors";
import { createLeaderboardRouter } from "./server/leaderboardRouter";

/**
 * Vite + Express in ONE process (friendly for CodeSandbox).
 * The Express API is mounted under /api.
 */
function mountApi(server: ViteDevServer) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api", createLeaderboardRouter());

  server.middlewares.use(app);
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "leaderboard-api",
      configureServer(server) {
        mountApi(server);
      },
    },
  ],
  server: {
    port: 3000,
    strictPort: true,
    allowedHosts: [".csb.app", ".codesandbox.io"],
  },
  preview: {
    port: 3000,
    strictPort: true,
    allowedHosts: [".csb.app", ".codesandbox.io"],
  },
});
