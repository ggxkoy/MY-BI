// Data model shared between the web app (src/) and the API server (server/).
// These interfaces are the contract: the server persists and serves them,
// the client renders them, and future integrations (file storage, ad-platform
// APIs, BI warehouse) should map onto them rather than invent new shapes.

export type TaskType = "Script" | "Media" | "Workflow";
export type TaskStatus = "Writing" | "Reviewing" | "Completed";

export interface Task {
  id: number;
  name: string;
  type: TaskType;
  writer: string;
  owner: string;
  due: string;
  status: TaskStatus;
  channel: string;
  projectId?: string;
}

export type AssetColor = "teal" | "rose" | "gold" | "blue" | "green" | "ink";

export interface Asset {
  id: number;
  title: string;
  tag: string;
  score: number;
  format: string;
  color: AssetColor;
  /** Populated once real file storage is wired up. */
  fileUrl?: string | null;
  starred?: boolean;
  createdAt?: string;
}

export interface Template {
  id: number;
  title: string;
  category: string;
  body: string;
  uses: number;
}

export type InboxItemType =
  | "Activity update"
  | "Invitation"
  | "Request"
  | "@mention"
  | "Collaboration";

export interface InboxItem {
  id: number;
  from: string;
  type: InboxItemType;
  text: string;
  time: string;
  read?: boolean;
}

export type AgentStatus = "ready" | "running" | "queued" | "monitoring" | "passed";

/** icon is a symbolic name; the client maps it to an actual icon component. */
export interface AgentStep {
  id: string;
  icon: "data" | "creative" | "execution" | "risk";
  name: string;
  status: AgentStatus;
  text: string;
}

export interface AgentRun {
  id: number;
  startedAt: string;
  steps: Array<{ agent: string; result: string }>;
  status: "completed" | "failed";
}

export interface Channel {
  id: number;
  name: string;
  spend: string;
  roas: string;
  status: string;
}

export interface AttributionSignal {
  id: number;
  factor: string;
  lift: string;
  confidence: "High" | "Medium" | "Low";
}

export type MetricTone = "good" | "info" | "warn";

export interface Metric {
  id: number;
  label: string;
  value: string;
  delta: string;
  tone: MetricTone;
}

export interface Member {
  id: number;
  name: string;
  role: string;
  email: string;
}

export interface WorkspaceSettings {
  customRules: boolean;
  reviewWorkflow: boolean;
  exportPackages: boolean;
  brandSafety: boolean;
}

export interface Project {
  id: string;
  name: string;
  owner: string;
  workspace: string;
}

/** Shape of an exported/imported .cbipack manifest (JSON for now). */
export interface AssetPackage {
  version: 1;
  exportedAt: string;
  assets: Asset[];
}
