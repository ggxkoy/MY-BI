import type { Task } from "../../shared/types";

export function TaskTable({ tasks }: { tasks: Task[] }) {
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
      {tasks.map((task) => (
        <div className="table-row" role="row" key={task.id}>
          <span>{task.id}</span>
          <strong>{task.name}</strong>
          <span>{task.writer}</span>
          <span>{task.owner}</span>
          <span>{task.due}</span>
          <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
        </div>
      ))}
      {tasks.length === 0 ? <div className="empty-state">No matching tasks.</div> : null}
    </div>
  );
}
