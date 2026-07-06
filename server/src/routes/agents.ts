import { Router } from "express";
import type { AgentRun } from "../../../shared/types.js";
import type { Store } from "../store.js";

export function agentsRouter(store: Store): Router {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json(store.db.agents);
  });

  router.get("/runs", (_req, res) => {
    res.json(store.db.agentRuns);
  });

  // Simulated launch. Ad-platform integration point: this is where the
  // Execution Agent would call Meta/TikTok/Google/ByteDance marketing APIs.
  // Until those credentials exist, the run is recorded with canned results
  // derived from current repository/channel state.
  router.post("/launch", (_req, res) => {
    const run: AgentRun = {
      id: store.nextId(store.db.agentRuns),
      startedAt: new Date().toISOString(),
      status: "completed",
      steps: [
        { agent: "Data Agent", result: "matched 3 high-value audience packs" },
        {
          agent: "Creative Agent",
          result: `selected ${Math.min(4, store.db.assets.length)} winner assets and generated 8 hook variants`,
        },
        {
          agent: "Execution Agent",
          result: `prepared 1 campaign × ${Math.max(1, store.db.channels.length)} ad sets in ABO mode`,
        },
        { agent: "Risk Agent", result: "sandbox, policy, and pacing checks passed" },
      ],
    };
    store.db.agentRuns.push(run);
    store.persist();
    res.status(201).json(run);
  });

  return router;
}
