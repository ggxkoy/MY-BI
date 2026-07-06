// Typed API surface. Every collection the UI renders has a matching endpoint
// here; views load through useLoad() so the app falls back to bundled mock
// data whenever the server is unreachable.

import type {
  AgentRun,
  AgentStep,
  Asset,
  AssetPackage,
  AttributionSignal,
  Channel,
  InboxItem,
  Member,
  Metric,
  Project,
  Task,
  Template,
  WorkspaceSettings,
} from "../../shared/types";
import { apiFetch } from "./client";

// --- Creation ---
export const getTasks = () => apiFetch<Task[]>("/tasks");
export const createTask = (task: Omit<Task, "id">) =>
  apiFetch<Task>("/tasks", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id: number, patch: Partial<Task>) =>
  apiFetch<Task>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
export const deleteTask = (id: number) =>
  apiFetch<{ ok: true }>(`/tasks/${id}`, { method: "DELETE" });

export const getProjects = () => apiFetch<Project[]>("/projects");
export const getTemplates = () => apiFetch<Template[]>("/templates");
export const getMetrics = () => apiFetch<Metric[]>("/metrics");

// --- Inbox ---
export const getInbox = () => apiFetch<InboxItem[]>("/inbox");
export const markInboxRead = () =>
  apiFetch<{ ok: true }>("/inbox/read-all", { method: "POST" });

// --- Repository ---
export const getAssets = () => apiFetch<Asset[]>("/assets");
export const createAsset = (asset: Omit<Asset, "id">) =>
  apiFetch<Asset>("/assets", { method: "POST", body: JSON.stringify(asset) });
export const updateAsset = (id: number, patch: Partial<Asset>) =>
  apiFetch<Asset>(`/assets/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
export const deleteAsset = (id: number) =>
  apiFetch<{ ok: true }>(`/assets/${id}`, { method: "DELETE" });
export const importAssetPackage = (pack: AssetPackage) =>
  apiFetch<{ imported: number }>("/assets/import", { method: "POST", body: JSON.stringify(pack) });
export const exportAssetPackage = () => apiFetch<AssetPackage>("/assets/export");

// --- Advertising ---
export const getAgents = () => apiFetch<AgentStep[]>("/agents");
export const launchAgents = () => apiFetch<AgentRun>("/agents/launch", { method: "POST" });
export const getAgentRuns = () => apiFetch<AgentRun[]>("/agents/runs");
export const getChannels = () => apiFetch<Channel[]>("/channels");
export const getAttribution = () => apiFetch<AttributionSignal[]>("/reports/attribution");

// --- Company ---
export const getMembers = () => apiFetch<Member[]>("/company/members");
export const getSettings = () => apiFetch<WorkspaceSettings>("/company/settings");
export const updateSettings = (patch: Partial<WorkspaceSettings>) =>
  apiFetch<WorkspaceSettings>("/company/settings", { method: "PATCH", body: JSON.stringify(patch) });
