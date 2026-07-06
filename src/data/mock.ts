// Bundled fallback data. The app renders from these when the API server is
// not running, so the prototype stays reviewable with zero setup. The server
// seeds its database from the same shapes (server/src/seed.ts).

import type {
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
} from "../../shared/types";

export const mockMetrics: Metric[] = [
  { id: 1, label: "ROAS", value: "3.82", delta: "+18.4%", tone: "good" },
  { id: 2, label: "Creative wins", value: "42", delta: "+11 this week", tone: "info" },
  { id: 3, label: "Cost per hook", value: "$1.18", delta: "-22.1%", tone: "warn" },
  { id: 4, label: "Review SLA", value: "91%", delta: "on time", tone: "good" },
];

export const mockTasks: Task[] = [
  {
    id: 1,
    name: "被异鬼杀死的我异世转生成为了驯龙高手",
    type: "Script",
    writer: "LA",
    owner: "Xu",
    due: "Jun 18",
    status: "Writing",
    channel: "TikTok",
    projectId: "koacn",
  },
  {
    id: 2,
    name: "KOA_05 末日领主 16x9 芒狗",
    type: "Media",
    writer: "Mia",
    owner: "LA",
    due: "Jun 21",
    status: "Reviewing",
    channel: "Meta",
    projectId: "koacn",
  },
  {
    id: 3,
    name: "Playable RPG hook split test",
    type: "Workflow",
    writer: "Yan",
    owner: "Growth",
    due: "Jun 24",
    status: "Completed",
    channel: "Google",
    projectId: "koacn",
  },
  {
    id: 4,
    name: "核心玩法三段式脚本",
    type: "Script",
    writer: "Chen",
    owner: "LA",
    due: "Jun 26",
    status: "Writing",
    channel: "ByteDance",
    projectId: "koacn",
  },
];

export const mockAssets: Asset[] = [
  { id: 1, title: "Dragon rider opener", tag: "Hook", score: 4.8, format: "9:16", color: "teal" },
  { id: 2, title: "Boss reveal cut", tag: "Battle", score: 4.5, format: "16:9", color: "rose" },
  { id: 3, title: "UGC voice concept", tag: "Script", score: 4.2, format: "Text", color: "gold" },
  { id: 4, title: "Reward loop motion", tag: "Gameplay", score: 4.6, format: "1:1", color: "blue" },
  { id: 5, title: "Store pack comparison", tag: "Report", score: 4.1, format: "CSV", color: "green" },
  { id: 6, title: "Alpha factor notes", tag: "Insight", score: 4.9, format: "Doc", color: "ink" },
];

export const mockTemplates: Template[] = [
  {
    id: 1,
    title: "纯粹战斗-技能轮播模板",
    category: "MOBA",
    body: "核心玩法展示 + 爽点递进 + 下载承接",
    uses: 126,
  },
  {
    id: 2,
    title: "高燃炫技-定格耍帅模板",
    category: "动作RPG",
    body: "角色亮相 + 操作深度 + 视觉记忆点",
    uses: 94,
  },
  {
    id: 3,
    title: "玩法教学-核心机制连招模板",
    category: "Roguelike",
    body: "世界观引入 + 单体技能 + 机制连招",
    uses: 88,
  },
  {
    id: 4,
    title: "买量短剧-前三秒反转模板",
    category: "SLG",
    body: "冲突钩子 + 选择压力 + 结局悬念",
    uses: 73,
  },
];

export const mockInboxItems: InboxItem[] = [
  {
    id: 1,
    from: "LA",
    type: "Activity update",
    text: "Assigned KOA_05 末日领主 to you",
    time: "Jun 03, 2026",
  },
  {
    id: 2,
    from: "MY-BI notification",
    type: "Invitation",
    text: "Welcome to your workspace inbox",
    time: "Jun 03, 2026",
  },
  {
    id: 3,
    from: "Xu",
    type: "@mention",
    text: "Please review the split-test script before launch",
    time: "Jun 11, 2026",
  },
  {
    id: 4,
    from: "Media Agent",
    type: "Collaboration",
    text: "4 new derivatives are ready for review",
    time: "Jun 12, 2026",
  },
];

export const mockAgentSteps: AgentStep[] = [
  {
    id: "data",
    icon: "data",
    name: "Data Agent",
    status: "ready",
    text: "Audience packs, placements, exclusions, and historical winners are indexed.",
  },
  {
    id: "creative",
    icon: "creative",
    name: "Creative Agent",
    status: "running",
    text: "Recommends high-CVR assets and generates missing first-three-second hooks.",
  },
  {
    id: "execution",
    icon: "execution",
    name: "Execution Agent",
    status: "queued",
    text: "Builds campaign matrices across channel APIs with ABO/CBO controls.",
  },
  {
    id: "risk",
    icon: "risk",
    name: "Risk Agent",
    status: "monitoring",
    text: "Checks creative policy, account crowding, budget pacing, and brand safety.",
  },
];

export const mockChannels: Channel[] = [
  { id: 1, name: "Meta Ads", spend: "$12.4k", roas: "3.9", status: "Scaling" },
  { id: 2, name: "TikTok Ads", spend: "$8.1k", roas: "3.4", status: "Hook test" },
  { id: 3, name: "Google Ads", spend: "$6.8k", roas: "4.2", status: "Stable" },
  { id: 4, name: "ByteDance", spend: "$9.7k", roas: "3.1", status: "Creative refresh" },
];

export const mockReports: AttributionSignal[] = [
  { id: 1, factor: "Clear role fantasy", lift: "+37%", confidence: "High" },
  { id: 2, factor: "First hit in 1.5s", lift: "+24%", confidence: "High" },
  { id: 3, factor: "Reward reveal after fail state", lift: "+18%", confidence: "Medium" },
  { id: 4, factor: "Dense UI capture", lift: "-12%", confidence: "Medium" },
];

export const mockMembers: Member[] = [
  { id: 1, name: "LA", role: "Owner", email: "ggxkoy@gmail.com" },
  { id: 2, name: "Xu", role: "Planner", email: "xu@example.com" },
  { id: 3, name: "Mia", role: "Reviewer", email: "mia@example.com" },
];

export const mockSettings: WorkspaceSettings = {
  customRules: true,
  reviewWorkflow: true,
  exportPackages: true,
  brandSafety: true,
};

export const mockProjects: Project[] = [
  { id: "test", name: "TEST", owner: "LA", workspace: "My Workspace" },
  { id: "koacn", name: "KOACN", owner: "Xu", workspace: "My Workspace" },
];
