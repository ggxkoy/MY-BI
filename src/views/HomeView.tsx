import { FileText, FolderKanban } from "lucide-react";
import { useState } from "react";
import type { Task, TaskStatus } from "../../shared/types";
import { getMetrics, getTemplates } from "../api";
import { useLoad } from "../api/useLoad";
import { mockMetrics, mockTemplates } from "../data/mock";
import type { PageId } from "../types";

const taskStatuses: TaskStatus[] = ["Writing", "Reviewing", "Completed"];

export function HomeView({ tasks, setActivePage }: { tasks: Task[]; setActivePage: (page: PageId) => void }) {
  const { data: metrics } = useLoad(getMetrics, mockMetrics);
  const { data: templates } = useLoad(getTemplates, mockTemplates);
  const [scriptFilter, setScriptFilter] = useState<TaskStatus>("Writing");

  const scriptTasks = tasks.filter((task) => task.status === scriptFilter).slice(0, 3);

  return (
    <div className="page-grid">
      <section className="metric-row">
        {metrics.map((metric) => (
          <div className="metric-tile" key={metric.id} data-tone={metric.tone}>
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
          {taskStatuses.map((status) => (
            <button
              key={status}
              className={status === scriptFilter ? "active" : ""}
              onClick={() => setScriptFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="list-stack">
          {scriptTasks.map((task) => (
            <div className="list-row" key={task.id}>
              <FileText size={17} />
              <div>
                <strong>{task.name}</strong>
                <span>{task.channel} · {task.status}</span>
              </div>
              <small>{task.due}</small>
            </div>
          ))}
          {scriptTasks.length === 0 ? <div className="empty-state">No {scriptFilter.toLowerCase()} tasks.</div> : null}
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Recommended templates</h2>
          <button className="text-button">More categories</button>
        </div>
        <div className="template-grid">
          {templates.slice(0, 4).map((template) => (
            <button className="template-tile" key={template.id}>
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
