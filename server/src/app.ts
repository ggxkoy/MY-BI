import express from "express";
import type { Store } from "./store.js";
import { agentsRouter } from "./routes/agents.js";
import { assetsRouter } from "./routes/assets.js";
import { companyRouter } from "./routes/company.js";
import { inboxRouter } from "./routes/inbox.js";
import { reportsRouter } from "./routes/reports.js";
import { tasksRouter } from "./routes/tasks.js";

export function createApp(store: Store) {
  const app = express();
  app.use(express.json({ limit: "5mb" }));

  // CORS: the Vite dev server proxies /api, so same-origin in dev. These
  // headers cover direct cross-origin access (e.g. a deployed static site).
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });

  // Auth integration point. Currently a pass-through; replace with real
  // session/token validation before exposing the server beyond localhost.
  app.use((req, _res, next) => {
    req.headers.authorization; // future: verify and attach req.user
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "my-bi-server", time: new Date().toISOString() });
  });

  app.use("/api/tasks", tasksRouter(store));
  app.use("/api/assets", assetsRouter(store));
  app.use("/api/inbox", inboxRouter(store));
  app.use("/api/agents", agentsRouter(store));
  app.use("/api/company", companyRouter(store));
  app.use("/api", reportsRouter(store)); // /templates /metrics /channels /projects /reports

  // File upload integration point: wire this to object storage (S3/OSS/R2)
  // plus a media pipeline (thumbnails, transcode) when real files arrive.
  app.post("/api/uploads", (_req, res) => {
    res.status(501).json({
      error: "File storage is not configured yet.",
      hint: "Create asset metadata via POST /api/assets; wire /api/uploads to object storage when ready.",
    });
  });

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Unknown API route" });
  });

  return app;
}
