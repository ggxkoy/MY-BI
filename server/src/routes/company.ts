import { Router } from "express";
import type { Member, WorkspaceSettings } from "../../../shared/types.js";
import type { Store } from "../store.js";

export function companyRouter(store: Store): Router {
  const router = Router();

  router.get("/members", (_req, res) => {
    res.json(store.db.members);
  });

  router.post("/members", (req, res) => {
    const body = req.body as Partial<Member>;
    if (!body.name || !body.email) {
      res.status(400).json({ error: "name and email are required" });
      return;
    }
    const member: Member = {
      id: store.nextId(store.db.members),
      name: body.name,
      role: body.role ?? "Member",
      email: body.email,
    };
    store.db.members.push(member);
    store.persist();
    res.status(201).json(member);
  });

  router.get("/settings", (_req, res) => {
    res.json(store.db.settings);
  });

  router.patch("/settings", (req, res) => {
    const patch = req.body as Partial<WorkspaceSettings>;
    for (const key of Object.keys(store.db.settings) as Array<keyof WorkspaceSettings>) {
      if (typeof patch[key] === "boolean") store.db.settings[key] = patch[key];
    }
    store.persist();
    res.json(store.db.settings);
  });

  return router;
}
