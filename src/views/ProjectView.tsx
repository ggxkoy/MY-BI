import {
  ArrowUpDown,
  BarChart3,
  Calendar,
  Database,
  EyeOff,
  FileVideo,
  Filter,
  Globe2,
  Image,
  Plus,
  Table2,
  Workflow,
} from "lucide-react";
import type { Asset, Task } from "../../shared/types";
import { DistributePanel } from "../components/DistributePanel";
import { ReportPanel } from "../components/ReportPanel";
import { TaskTable } from "../components/TaskTable";
import type { ProjectTab } from "../types";
import { RepositoryView } from "./RepositoryView";

const projectTabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "list", label: "List", icon: Table2 },
  { id: "media", label: "Media", icon: Image },
  { id: "workflow", label: "Workflow", icon: Workflow },
  { id: "timeline", label: "Timeline", icon: Calendar },
  { id: "asset", label: "Asset", icon: Database },
  { id: "distribute", label: "Distribute", icon: Globe2 },
] satisfies Array<{ id: ProjectTab; label: string; icon: typeof BarChart3 }>;

export function ProjectView({
  tasks,
  assets,
  projectTab,
  setProjectTab,
}: {
  tasks: Task[];
  assets: Asset[];
  projectTab: ProjectTab;
  setProjectTab: (tab: ProjectTab) => void;
}) {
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
      <ProjectTabBody tab={projectTab} tasks={tasks} assets={assets} />
    </section>
  );
}

function ProjectTabBody({ tab, tasks, assets }: { tab: ProjectTab; tasks: Task[]; assets: Asset[] }) {
  if (tab === "media") {
    return (
      <div className="media-grid">
        {assets.slice(0, 4).map((asset) => (
          <div className={`asset-preview ${asset.color}`} key={asset.id}>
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
