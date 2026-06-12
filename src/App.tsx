import {
  Archive,
  ArrowUpDown,
  BarChart3,
  Bell,
  Bot,
  BrainCircuit,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Database,
  EyeOff,
  FileText,
  FileVideo,
  Filter,
  FolderKanban,
  Gauge,
  Globe2,
  HelpCircle,
  Home,
  Image,
  Inbox,
  Layers3,
  Megaphone,
  MoreHorizontal,
  PackagePlus,
  PlayCircle,
  Plus,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  Tags,
  Target,
  UploadCloud,
  Users,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

type ModuleId = "creation" | "repository" | "advertising" | "company";
type PageId =
  | "home"
  | "tasks"
  | "inbox"
  | "projects"
  | "portfolios"
  | "repository"
  | "advertising"
  | "company";

type ProjectTab = "overview" | "list" | "media" | "workflow" | "timeline" | "asset" | "distribute";
type TaskStatus = "Writing" | "Reviewing" | "Completed";

const modules = [
  { id: "creation", label: "Creation", icon: Wand2, page: "home" },
  { id: "repository", label: "Repository", icon: Archive, page: "repository" },
  { id: "advertising", label: "Advertising", icon: Megaphone, page: "advertising" },
  { id: "company", label: "Company", icon: Building2, page: "company" },
] satisfies Array<{ id: ModuleId; label: string; icon: typeof Home; page: PageId }>;

const creationNav = [
  { id: "home", label: "Home", icon: Home },
  { id: "tasks", label: "My Tasks", icon: CheckCircle2 },
  { id: "inbox", label: "Inbox", icon: Inbox, unread: 4 },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "portfolios", label: "Portfolios", icon: Layers3 },
] satisfies Array<{ id: PageId; label: string; icon: typeof Home; unread?: number }>;

const projectTabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "list", label: "List", icon: Table2 },
  { id: "media", label: "Media", icon: Image },
  { id: "workflow", label: "Workflow", icon: Workflow },
  { id: "timeline", label: "Timeline", icon: Calendar },
  { id: "asset", label: "Asset", icon: Database },
  { id: "distribute", label: "Distribute", icon: Globe2 },
] satisfies Array<{ id: ProjectTab; label: string; icon: typeof Home }>;

const metrics = [
  { label: "ROAS", value: "3.82", delta: "+18.4%", tone: "good" },
  { label: "Creative wins", value: "42", delta: "+11 this week", tone: "info" },
  { label: "Cost per hook", value: "$1.18", delta: "-22.1%", tone: "warn" },
  { label: "Review SLA", value: "91%", delta: "on time", tone: "good" },
];

const tasks: Array<{
  id: number;
  name: string;
  type: "Script" | "Media" | "Workflow";
  writer: string;
  owner: string;
  due: string;
  status: TaskStatus;
  channel: string;
}> = [
  {
    id: 1,
    name: "被异鬼杀死的我异世转生成为了驯龙高手",
    type: "Script",
    writer: "LA",
    owner: "Xu",
    due: "Jun 18",
    status: "Writing",
    channel: "TikTok",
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
  },
];

const assets = [
  { title: "Dragon rider opener", tag: "Hook", score: 4.8, format: "9:16", color: "teal" },
  { title: "Boss reveal cut", tag: "Battle", score: 4.5, format: "16:9", color: "rose" },
  { title: "UGC voice concept", tag: "Script", score: 4.2, format: "Text", color: "gold" },
  { title: "Reward loop motion", tag: "Gameplay", score: 4.6, format: "1:1", color: "blue" },
  { title: "Store pack comparison", tag: "Report", score: 4.1, format: "CSV", color: "green" },
  { title: "Alpha factor notes", tag: "Insight", score: 4.9, format: "Doc", color: "ink" },
];

const templates = [
  {
    title: "纯粹战斗-技能轮播模板",
    category: "MOBA",
    body: "核心玩法展示 + 爽点递进 + 下载承接",
    uses: 126,
  },
  {
    title: "高燃炫技-定格耍帅模板",
    category: "动作RPG",
    body: "角色亮相 + 操作深度 + 视觉记忆点",
    uses: 94,
  },
  {
    title: "玩法教学-核心机制连招模板",
    category: "Roguelike",
    body: "世界观引入 + 单体技能 + 机制连招",
    uses: 88,
  },
  {
    title: "买量短剧-前三秒反转模板",
    category: "SLG",
    body: "冲突钩子 + 选择压力 + 结局悬念",
    uses: 73,
  },
];

const inboxItems = [
  { from: "LA", type: "Activity update", text: "Assigned KOA_05 末日领主 to you", time: "Jul 03, 2024" },
  { from: "CreatiBI notification", type: "Invitation", text: "Welcome to your workspace inbox", time: "Jul 03, 2024" },
  { from: "Xu", type: "@mention", text: "Please review the split-test script before launch", time: "Jun 11, 2026" },
  { from: "Media Agent", type: "Collaboration", text: "4 new derivatives are ready for review", time: "Jun 12, 2026" },
];

const agentSteps = [
  {
    icon: Database,
    name: "Data Agent",
    status: "ready",
    text: "Audience packs, placements, exclusions, and historical winners are indexed.",
  },
  {
    icon: BrainCircuit,
    name: "Creative Agent",
    status: "running",
    text: "Recommends high-CVR assets and generates missing first-three-second hooks.",
  },
  {
    icon: Bot,
    name: "Execution Agent",
    status: "queued",
    text: "Builds campaign matrices across channel APIs with ABO/CBO controls.",
  },
  {
    icon: ShieldCheck,
    name: "Risk Agent",
    status: "monitoring",
    text: "Checks creative policy, account crowding, budget pacing, and brand safety.",
  },
];

const channels = [
  { name: "Meta Ads", spend: "$12.4k", roas: "3.9", status: "Scaling" },
  { name: "TikTok Ads", spend: "$8.1k", roas: "3.4", status: "Hook test" },
  { name: "Google Ads", spend: "$6.8k", roas: "4.2", status: "Stable" },
  { name: "ByteDance", spend: "$9.7k", roas: "3.1", status: "Creative refresh" },
];

const reports = [
  { factor: "Clear role fantasy", lift: "+37%", confidence: "High" },
  { factor: "First hit in 1.5s", lift: "+24%", confidence: "High" },
  { factor: "Reward reveal after fail state", lift: "+18%", confidence: "Medium" },
  { factor: "Dense UI capture", lift: "-12%", confidence: "Medium" },
];

function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("creation");
  const [activePage, setActivePage] = useState<PageId>("home");
  const [projectTab, setProjectTab] = useState<ProjectTab>("list");
  const [taskFilter, setTaskFilter] = useState<TaskStatus>("Writing");
  const [query, setQuery] = useState("");
  const [agentRun, setAgentRun] = useState(0);

  const filteredTasks = useMemo(() => {
    const q = query.toLowerCase();
    return tasks.filter((task) => task.status === taskFilter && task.name.toLowerCase().includes(q));
  }, [query, taskFilter]);

  const pageTitle = activePage === "projects" ? "KOACN" : activePage[0].toUpperCase() + activePage.slice(1);

  function selectModule(module: (typeof modules)[number]) {
    setActiveModule(module.id);
    setActivePage(module.page);
  }

  function renderMain() {
    if (activePage === "repository") return <RepositoryView />;
    if (activePage === "advertising") return <AdvertisingView agentRun={agentRun} onRun={() => setAgentRun((run) => run + 1)} />;
    if (activePage === "company") return <CompanyView />;
    if (activePage === "tasks") return <TasksView filteredTasks={filteredTasks} taskFilter={taskFilter} setTaskFilter={setTaskFilter} />;
    if (activePage === "inbox") return <InboxView />;
    if (activePage === "portfolios") return <PortfoliosView />;
    if (activePage === "projects") return <ProjectView projectTab={projectTab} setProjectTab={setProjectTab} />;
    return <HomeView setActivePage={setActivePage} />;
  }

  return (
    <div className="app-shell">
      <aside className="module-rail" aria-label="Primary modules">
        <div className="brand-mark">MB</div>
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <button
              key={module.id}
              className={`rail-button ${activeModule === module.id ? "active" : ""}`}
              onClick={() => selectModule(module)}
              title={module.label}
            >
              <Icon size={19} />
              <span>{module.label}</span>
            </button>
          );
        })}
        <button className="rail-button rail-bottom" title="Settings">
          <Settings size={19} />
          <span>Settings</span>
        </button>
      </aside>

      <aside className="side-nav" aria-label="Workspace navigation">
        <div className="workspace-head">
          <div>
            <strong>MY-BI</strong>
            <span>Creative Intelligence</span>
          </div>
          <button className="icon-button" title="Collapse">
            <MoreHorizontal size={18} />
          </button>
        </div>

        {activeModule === "creation" ? (
          <>
            <nav className="nav-list">
              {creationNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${activePage === item.id ? "active" : ""}`}
                    onClick={() => setActivePage(item.id)}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    {item.unread ? <b>{item.unread}</b> : null}
                  </button>
                );
              })}
            </nav>
            <div className="nav-section">
              <div className="nav-section-title">
                <ChevronDown size={14} />
                Work
                <button title="Create workspace">
                  <Plus size={13} />
                </button>
              </div>
              <button className="project-chip">TEST</button>
              <button className="project-chip selected" onClick={() => setActivePage("projects")}>
                KOACN
              </button>
            </div>
          </>
        ) : (
          <ContextNav activeModule={activeModule} />
        )}

        <div className="billing-box">
          <strong>Trial ended</strong>
          <span>Billing info is required before publishing live campaigns.</span>
          <button>Add billing info</button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="search-box">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks, assets, reports..." />
          </div>
          <div className="topbar-actions">
            <button className="icon-button" title="AI task queue">
              <Sparkles size={18} />
            </button>
            <button className="icon-button" title="Notifications">
              <Bell size={18} />
            </button>
            <button className="icon-button" title="Help">
              <HelpCircle size={18} />
            </button>
            <div className="credit-pill">
              <Zap size={15} />
              0
            </div>
          </div>
        </header>

        <section className="content-header">
          <div>
            <p>{activeModule}</p>
            <h1>{pageTitle}</h1>
          </div>
          <div className="header-actions">
            <button className="secondary-button">
              <Share2 size={16} />
              Share
            </button>
            <button className="secondary-button">
              <Settings size={16} />
              Customize
            </button>
          </div>
        </section>

        {renderMain()}
      </main>
    </div>
  );
}

function ContextNav({ activeModule }: { activeModule: ModuleId }) {
  const items =
    activeModule === "repository"
      ? ["Library", "Imports", "Tags", "Rules", "Packages"]
      : activeModule === "advertising"
        ? ["Launchpad", "Campaigns", "Audiences", "Attribution", "Calendar"]
        : ["Personal Home", "Teams", "Workspace", "Billing", "Members"];

  return (
    <nav className="nav-list">
      {items.map((item, index) => (
        <button className={`nav-item ${index === 0 ? "active" : ""}`} key={item}>
          {index === 0 ? <Home size={17} /> : index === 1 ? <Users size={17} /> : <Layers3 size={17} />}
          <span>{item}</span>
        </button>
      ))}
    </nav>
  );
}

function HomeView({ setActivePage }: { setActivePage: (page: PageId) => void }) {
  return (
    <div className="page-grid">
      <section className="metric-row">
        {metrics.map((metric) => (
          <div className="metric-tile" key={metric.label} data-tone={metric.tone}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.delta}</small>
          </div>
        ))}
      </section>

      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Creative operating center</h2>
            <p>Cross-channel creative production, review, distribution, and attribution in one workspace.</p>
          </div>
          <button className="primary-button" onClick={() => setActivePage("projects")}>
            <FolderKanban size={16} />
            Open KOACN
          </button>
        </div>
        <div className="pipeline-strip">
          {["Collect", "Script", "Review", "Distribute", "Attribute", "Derive"].map((step, index) => (
            <div className="pipeline-step" key={step}>
              <b>{index + 1}</b>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>My script</h2>
          <button className="secondary-button">
            <FileText size={16} />
            Create script
          </button>
        </div>
        <div className="task-tabs">
          {(["Writing", "Reviewing", "Completed"] as const).map((status) => (
            <button key={status} className={status === "Writing" ? "active" : ""}>
              {status}
            </button>
          ))}
        </div>
        <div className="list-stack">
          {tasks.slice(0, 3).map((task) => (
            <div className="list-row" key={task.id}>
              <FileText size={17} />
              <div>
                <strong>{task.name}</strong>
                <span>{task.channel} · {task.status}</span>
              </div>
              <small>{task.due}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Recommended templates</h2>
          <button className="text-button">More categories</button>
        </div>
        <div className="template-grid">
          {templates.slice(0, 4).map((template) => (
            <button className="template-tile" key={template.title}>
              <b>{template.category}</b>
              <strong>{template.title}</strong>
              <span>{template.uses} uses</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function TasksView({
  filteredTasks,
  taskFilter,
  setTaskFilter,
}: {
  filteredTasks: typeof tasks;
  taskFilter: TaskStatus;
  setTaskFilter: (status: TaskStatus) => void;
}) {
  return (
    <section className="surface full">
      <div className="surface-head">
        <div>
          <h2>My Tasks</h2>
          <p>Script, media, workflow, review, and launch work assigned to the current user.</p>
        </div>
        <button className="primary-button">
          <Plus size={16} />
          Add task
        </button>
      </div>
      <div className="task-tabs">
        {(["Writing", "Reviewing", "Completed"] as const).map((status) => (
          <button className={taskFilter === status ? "active" : ""} key={status} onClick={() => setTaskFilter(status)}>
            {status}
          </button>
        ))}
      </div>
      <TaskTable tasks={filteredTasks} />
    </section>
  );
}

function ProjectView({ projectTab, setProjectTab }: { projectTab: ProjectTab; setProjectTab: (tab: ProjectTab) => void }) {
  return (
    <section className="project-view">
      <div className="project-titlebar">
        <div className="project-icon">K</div>
        <div>
          <h2>KOACN</h2>
          <span>Set status · Owner Xu · My Workspace</span>
        </div>
      </div>
      <div className="tab-row">
        {projectTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} className={projectTab === tab.id ? "active" : ""} onClick={() => setProjectTab(tab.id)}>
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>
      <ProjectTabBody tab={projectTab} />
    </section>
  );
}

function ProjectTabBody({ tab }: { tab: ProjectTab }) {
  if (tab === "media") {
    return (
      <div className="media-grid">
        {assets.slice(0, 4).map((asset) => (
          <div className={`asset-preview ${asset.color}`} key={asset.title}>
            <FileVideo size={22} />
            <strong>{asset.title}</strong>
            <span>{asset.format} · {asset.tag}</span>
          </div>
        ))}
      </div>
    );
  }

  if (tab === "workflow") {
    return (
      <div className="workflow-board">
        {["Brief", "Script", "Review", "Approved"].map((column, index) => (
          <div className="workflow-column" key={column}>
            <h3>{column}</h3>
            <div className="workflow-card">
              <strong>{tasks[index]?.name ?? "Launch package"}</strong>
              <span>{index < 2 ? "In progress" : "Ready"}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tab === "asset") return <RepositoryView embedded />;
  if (tab === "distribute") return <DistributePanel />;
  if (tab === "overview") return <ReportPanel />;

  return (
    <section className="surface full flush">
      <div className="table-toolbar">
        <button className="primary-button">
          <Plus size={16} />
          Add task
        </button>
        <div>
          <button className="toolbar-button">
            <Filter size={15} />
            Filter
          </button>
          <button className="toolbar-button">
            <ArrowUpDown size={15} />
            Sort
          </button>
          <button className="toolbar-button">
            <EyeOff size={15} />
            Hide
          </button>
        </div>
      </div>
      <TaskTable tasks={tasks} />
    </section>
  );
}

function TaskTable({ tasks: taskRows }: { tasks: typeof tasks }) {
  return (
    <div className="data-table" role="table">
      <div className="table-row table-head" role="row">
        <span>#</span>
        <span>脚本</span>
        <span>脚本撰写者</span>
        <span>脚本策划</span>
        <span>截止日期</span>
        <span>Status</span>
      </div>
      {taskRows.map((task) => (
        <div className="table-row" role="row" key={task.id}>
          <span>{task.id}</span>
          <strong>{task.name}</strong>
          <span>{task.writer}</span>
          <span>{task.owner}</span>
          <span>{task.due}</span>
          <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
        </div>
      ))}
      {taskRows.length === 0 ? <div className="empty-state">No matching tasks.</div> : null}
    </div>
  );
}

function RepositoryView({ embedded = false }: { embedded?: boolean }) {
  return (
    <div className={embedded ? "embedded-view" : "page-grid"}>
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Repository</h2>
            <p>Collect inspiration, tag materials, rate winners, batch process files, and export reusable asset packages.</p>
          </div>
          <div className="header-actions">
            <button className="secondary-button">
              <PackagePlus size={16} />
              Import .cbipack
            </button>
            <button className="primary-button">
              <UploadCloud size={16} />
              Upload assets
            </button>
          </div>
        </div>
        <div className="repo-actions">
          <div>
            <Tags size={18} />
            <strong>Smart tagging</strong>
            <span>Genre, character, shot, channel, hook, and performance tags.</span>
          </div>
          <div>
            <Star size={18} />
            <strong>Star rating</strong>
            <span>Keep reusable winners visible for derivation and reports.</span>
          </div>
          <div>
            <Sparkles size={18} />
            <strong>Batch AI</strong>
            <span>Analyze shots, split scripts, and generate creative variants.</span>
          </div>
        </div>
      </section>
      <section className="asset-grid wide">
        {assets.map((asset) => (
          <div className="asset-card" key={asset.title}>
            <div className={`asset-thumb ${asset.color}`}>
              <span>{asset.format}</span>
            </div>
            <div>
              <strong>{asset.title}</strong>
              <span>{asset.tag}</span>
            </div>
            <small>
              <Star size={13} fill="currentColor" />
              {asset.score}
            </small>
          </div>
        ))}
      </section>
    </div>
  );
}

function AdvertisingView({ agentRun, onRun }: { agentRun: number; onRun: () => void }) {
  return (
    <div className="page-grid">
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Agent launchpad</h2>
            <p>Media plans, audience packs, creative recommendations, and safety checks before publishing campaigns.</p>
          </div>
          <button className="primary-button" onClick={onRun}>
            <PlayCircle size={16} />
            Launch agent
          </button>
        </div>
        <div className="terminal-panel">
          <span>mybi ads launch --auto</span>
          <p>✓ [Data Agent] matched 3 high-value audience packs</p>
          <p>✓ [Creative Agent] selected 4 winner assets and generated 8 hook variants</p>
          <p>✓ [Execution Agent] prepared 1 campaign × 4 ad sets in ABO mode</p>
          <p>{agentRun > 0 ? "✓" : "⠴"} [Risk Agent] sandbox, policy, and pacing checks {agentRun > 0 ? "passed" : "running"}</p>
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Automation agents</h2>
          <span className="status-pill reviewing">4 active</span>
        </div>
        <div className="agent-list">
          {agentSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div className="agent-row" key={step.name}>
                <Icon size={18} />
                <div>
                  <strong>{step.name}</strong>
                  <span>{step.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Channel matrix</h2>
          <button className="text-button">Calendar</button>
        </div>
        <div className="channel-grid">
          {channels.map((channel) => (
            <div className="channel-row" key={channel.name}>
              <Globe2 size={17} />
              <strong>{channel.name}</strong>
              <span>{channel.spend}</span>
              <b>{channel.roas} ROAS</b>
              <small>{channel.status}</small>
            </div>
          ))}
        </div>
      </section>

      <ReportPanel />
    </div>
  );
}

function DistributePanel() {
  return (
    <section className="surface full flush">
      <div className="surface-head">
        <div>
          <h2>Distribution calendar</h2>
          <p>Schedule approved materials to multiple channels and track publishing state.</p>
        </div>
        <button className="primary-button">
          <Globe2 size={16} />
          Add platform
        </button>
      </div>
      <div className="channel-grid horizontal">
        {channels.map((channel) => (
          <div className="channel-row" key={channel.name}>
            <Globe2 size={17} />
            <strong>{channel.name}</strong>
            <span>{channel.status}</span>
            <b>{channel.roas}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReportPanel() {
  return (
    <section className="surface full">
      <div className="surface-head compact">
        <h2>Attribution signals</h2>
        <button className="secondary-button">
          <Gauge size={16} />
          Refresh
        </button>
      </div>
      <div className="report-grid">
        {reports.map((report) => (
          <div className="report-row" key={report.factor}>
            <Target size={17} />
            <strong>{report.factor}</strong>
            <span>{report.lift}</span>
            <small>{report.confidence}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function InboxView() {
  return (
    <section className="surface full">
      <div className="surface-head">
        <div>
          <h2>Inbox</h2>
          <p>Activity updates, invitations, requests, mentions, and collaboration notices.</p>
        </div>
        <button className="secondary-button">
          <CheckCircle2 size={16} />
          Mark all as read
        </button>
      </div>
      <div className="inbox-tabs">
        {["All", "Activity update", "Invitation", "Request", "@mention", "Collaboration"].map((tab) => (
          <button className={tab === "All" ? "active" : ""} key={tab}>
            {tab}
          </button>
        ))}
      </div>
      <div className="list-stack">
        {inboxItems.map((item) => (
          <div className="list-row inbox-row" key={`${item.from}-${item.text}`}>
            <div className="avatar">{item.from.slice(0, 1)}</div>
            <div>
              <strong>{item.from}</strong>
              <span>{item.type} · {item.text}</span>
            </div>
            <small>{item.time}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function PortfoliosView() {
  return (
    <section className="surface full">
      <div className="surface-head">
        <div>
          <h2>Portfolios</h2>
          <p>Unified management, summary reports, and cross-project performance comparisons.</p>
        </div>
        <button className="primary-button">
          <Sparkles size={16} />
          Upgrade
        </button>
      </div>
      <div className="portfolio-grid">
        {["Unified project management", "Cross-project reports", "Creative factor comparison"].map((item, index) => (
          <div className="portfolio-tile" key={item}>
            {index === 0 ? <FolderKanban size={22} /> : index === 1 ? <LineChartIcon /> : <BarChart3 size={22} />}
            <strong>{item}</strong>
            <span>Business plan feature</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function LineChartIcon() {
  return <BarChart3 size={22} />;
}

function CompanyView() {
  return (
    <div className="page-grid">
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Company workspace</h2>
            <p>Members, teams, roles, billing, and workspace-level configuration.</p>
          </div>
          <button className="primary-button">
            <Users size={16} />
            Invite
          </button>
        </div>
        <div className="team-table">
          {["LA · Owner · ggxkoy@gmail.com", "Xu · Planner · xu@example.com", "Mia · Reviewer · mia@example.com"].map((member) => (
            <div className="team-row" key={member}>
              <div className="avatar">{member[0]}</div>
              <span>{member}</span>
              <button className="toolbar-button">Manage</button>
            </div>
          ))}
        </div>
      </section>
      <section className="surface">
        <h2>Workspace controls</h2>
        <div className="settings-list">
          {["Custom rules", "Review workflow", "Export packages", "Brand safety"].map((item) => (
            <label key={item}>
              <span>{item}</span>
              <input type="checkbox" defaultChecked />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
