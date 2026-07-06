import {
  Archive,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  FolderKanban,
  HelpCircle,
  Home,
  Inbox,
  Layers3,
  Megaphone,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { TaskStatus } from "../shared/types";
import { getAssets, getTasks } from "./api";
import { useLoad } from "./api/useLoad";
import { ContextNav } from "./components/ContextNav";
import { mockAssets, mockTasks } from "./data/mock";
import type { ModuleId, PageId, ProjectTab } from "./types";
import { AdvertisingView } from "./views/AdvertisingView";
import { CompanyView } from "./views/CompanyView";
import { HomeView } from "./views/HomeView";
import { InboxView } from "./views/InboxView";
import { PortfoliosView } from "./views/PortfoliosView";
import { ProjectView } from "./views/ProjectView";
import { RepositoryView } from "./views/RepositoryView";
import { TasksView } from "./views/TasksView";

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

function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("creation");
  const [activePage, setActivePage] = useState<PageId>("home");
  const [projectTab, setProjectTab] = useState<ProjectTab>("list");
  const [taskFilter, setTaskFilter] = useState<TaskStatus>("Writing");
  const [query, setQuery] = useState("");

  const { data: tasks, source } = useLoad(getTasks, mockTasks);
  const { data: assets } = useLoad(getAssets, mockAssets);

  const filteredTasks = useMemo(() => {
    const q = query.toLowerCase();
    return tasks.filter((task) => task.status === taskFilter && task.name.toLowerCase().includes(q));
  }, [tasks, query, taskFilter]);

  const pageTitle = activePage === "projects" ? "KOACN" : activePage[0].toUpperCase() + activePage.slice(1);

  function selectModule(module: (typeof modules)[number]) {
    setActiveModule(module.id);
    setActivePage(module.page);
  }

  function renderMain() {
    if (activePage === "repository") return <RepositoryView />;
    if (activePage === "advertising") return <AdvertisingView />;
    if (activePage === "company") return <CompanyView />;
    if (activePage === "tasks") return <TasksView tasks={filteredTasks} taskFilter={taskFilter} setTaskFilter={setTaskFilter} />;
    if (activePage === "inbox") return <InboxView />;
    if (activePage === "portfolios") return <PortfoliosView />;
    if (activePage === "projects") {
      return <ProjectView tasks={tasks} assets={assets} projectTab={projectTab} setProjectTab={setProjectTab} />;
    }
    return <HomeView tasks={tasks} setActivePage={setActivePage} />;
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
            <span className={`data-source-pill ${source}`} title={source === "api" ? "Connected to the API server" : "API server offline — showing bundled sample data"}>
              {source === "api" ? "Live API" : "Sample data"}
            </span>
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

export default App;
