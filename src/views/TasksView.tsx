import { Plus } from "lucide-react";
import type { Task, TaskStatus } from "../../shared/types";
import { TaskTable } from "../components/TaskTable";

const taskStatuses: TaskStatus[] = ["Writing", "Reviewing", "Completed"];

export function TasksView({
  tasks,
  taskFilter,
  setTaskFilter,
}: {
  tasks: Task[];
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
        {taskStatuses.map((status) => (
          <button className={taskFilter === status ? "active" : ""} key={status} onClick={() => setTaskFilter(status)}>
            {status}
          </button>
        ))}
      </div>
      <TaskTable tasks={tasks} />
    </section>
  );
}
