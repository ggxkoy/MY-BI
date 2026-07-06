import { Router } from "express";
import type { Store } from "../store.js";

// Read-only collections: templates, metrics, channels, projects, attribution.
// BI-warehouse integration point: metrics and attribution are served from the
// store today; replace these handlers with warehouse queries when the data
// pipeline lands.
export function reportsRouter(store: Store): Router {
  const router = Router();

  router.get("/templates", (_req, res) => {
    res.json(store.db.templates);
  });

  router.get("/metrics", (_req, res) => {
    res.json(store.db.metrics);
  });

  router.get("/channels", (_req, res) => {
    res.json(store.db.channels);
  });

  router.get("/projects", (_req, res) => {
    res.json(store.db.projects);
  });

  router.get("/reports/attribution", (_req, res) => {
    res.json(store.db.attribution);
  });

  return router;
}
