import { Router } from "express";
import type { Store } from "../store.js";

export function inboxRouter(store: Store): Router {
  const router = Router();

  // GET /api/inbox?type=@mention&unread=true
  router.get("/", (req, res) => {
    let items = store.db.inbox;
    const { type, unread } = req.query;
    if (typeof type === "string") items = items.filter((i) => i.type === type);
    if (unread === "true") items = items.filter((i) => !i.read);
    res.json(items);
  });

  router.post("/read-all", (_req, res) => {
    for (const item of store.db.inbox) item.read = true;
    store.persist();
    res.json({ ok: true });
  });

  return router;
}
