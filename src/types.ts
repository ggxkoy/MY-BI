// UI-only navigation types. Entity/data types live in shared/types.ts.

export type ModuleId = "creation" | "repository" | "advertising" | "company";

export type PageId =
  | "home"
  | "tasks"
  | "inbox"
  | "projects"
  | "portfolios"
  | "repository"
  | "advertising"
  | "company";

export type ProjectTab =
  | "overview"
  | "list"
  | "media"
  | "workflow"
  | "timeline"
  | "asset"
  | "distribute";
