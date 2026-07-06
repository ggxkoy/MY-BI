import { Router } from "express";
import type { Task } from "../../../shared/types.js";
import type { Store } from "../store.js";

const taskTypes = ["Script", "Media", "Workflow"];
const taskStatuses = ["Writing", "Reviewing", "Completed"];

export function tasksRouter(store: Store): Router {
  const router = Router();

  // GET /api/tasks?status=Writing&q=hook&projectId=koacn
  router.get("/", (req, res) => {
    let tasks = store.db.tasks;
    const { status, q, projectId } = req.query;
    if (typeof status === "string") tasks = tasks.filter((t) => t.status === status);
    if (typeof projectId === "string") tasks = tasks.filter((t) => t.projectId === projectId);
    if (typeof q === "string") {
      const query = q.toLowerCase();
      tasks = tasks.filter((t) => t.name.toLowerCase().includes(query));
    }
    res.json(tasks);
  });

  router.post("/", (req, res) => {
    const body = req.body as Partial<Task>;
    if (!body.name || typeof body.name !== "string") {
      res.status(400).json({ error: "name is required" });
      return;
    }
    const task: Task = {
      id: store.nextId(store.db.tasks),
      name: body.name,
      type: taskTypes.includes(body.type ?? "") ? (body.type as Task["type"]) : "Script",
      writer: body.writer ?? "",
      owner: body.owner ?? "",
      due: body.due ?? "",
      status: taskStatuses.includes(body.status ?? "") ? (body.status as Task["status"]) : "Writing",
      channel: body.channel ?? "",
      projectId: body.projectId,
    };
    store.db.tasks.push(task);
    store.persist();
    res.status(201).json(task);
  });

  router.patch("/:id", (req, res) => {
    const task = store.db.tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    const patch = req.body as Partial<Task>;
    delete patch.id;
    Object.assign(task, patch);
    store.persist();
    res.json(task);
  });

  router.delete("/:id", (req, res) => {
    const index = store.db.tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    store.db.tasks.splice(index, 1);
    store.persist();
    res.json({ ok: true });
  });

  return router;
}
