// JSON-file-backed store. Deliberately simple: one db.json holds every
// collection, written synchronously after each mutation. This is the
// integration point to replace with a real database (Postgres/SQLite) once
// the workspace has real data volume — the route handlers only touch the
// Database shape, so swapping the persistence layer does not touch routes.

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type {
  AgentRun,
  AgentStep,
  Asset,
  AttributionSignal,
  Channel,
  InboxItem,
  Member,
  Metric,
  Project,
  Task,
  Template,
  WorkspaceSettings,
} from "../../shared/types.js";

export interface Database {
  tasks: Task[];
  assets: Asset[];
  templates: Template[];
  inbox: InboxItem[];
  agents: AgentStep[];
  agentRuns: AgentRun[];
  channels: Channel[];
  attribution: AttributionSignal[];
  metrics: Metric[];
  members: Member[];
  settings: WorkspaceSettings;
  projects: Project[];
}

export class Store {
  db: Database;

  constructor(
    private file: string,
    seed: () => Database,
  ) {
    if (existsSync(file)) {
      this.db = JSON.parse(readFileSync(file, "utf8")) as Database;
    } else {
      this.db = seed();
      this.persist();
    }
  }

  persist(): void {
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.db, null, 2));
    renameSync(tmp, this.file);
  }

  nextId(items: Array<{ id: number }>): number {
    return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  }
}
