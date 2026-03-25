import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import "./Filter.css";

type Task = {
  id: number;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  date: string;
};

const tasks: Task[] = [
  { id: 1, title: "Task 1", status: "todo", priority: "high", assignee: "john", date: "2026-03-20" },
  { id: 2, title: "Task 2", status: "done", priority: "low", assignee: "alex", date: "2026-03-10" },
];

export default function AllInOnePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  //Filters from URL
  const filters = {
    status: searchParams.get("status")?.split(",") || [],
    priority: searchParams.get("priority")?.split(",") || [],
    assignee: searchParams.get("assignee")?.split(",") || [],
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
  };

  // Update filter
  const updateFilter = (key: string, values: string[]) => {
    const params = new URLSearchParams(searchParams);

    if (values.length) params.set(key, values.join(","));
    else params.delete(key);

    setSearchParams(params);
  };

  //Due label logic (EDGE CASE 🔥)
  const getDueLabel = (date: string) => {
    const today = new Date();
    const taskDate = new Date(date);

    const diffDays = Math.floor(
      (today.getTime() - taskDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) return "Due Today";
    if (diffDays > 7) return `${diffDays} days overdue`;

    return taskDate.toLocaleDateString();
  };

  //Filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filters.status.length && !filters.status.includes(task.status)) return false;
      if (filters.priority.length && !filters.priority.includes(task.priority)) return false;
      if (filters.assignee.length && !filters.assignee.includes(task.assignee)) return false;
      if (filters.from && new Date(task.date) < new Date(filters.from)) return false;
      if (filters.to && new Date(task.date) > new Date(filters.to)) return false;
      return true;
    });
  }, [searchParams]);

  //Clear filters
  const clearFilters = () => setSearchParams({});

  const hasFilters =
    filters.status.length ||
    filters.priority.length ||
    filters.assignee.length ||
    filters.from ||
    filters.to;

  return (
    <div className="container">
      <h2>Filter and Empty State</h2>

      {/*FILTER BAR */}
      <div className="filter-bar">
        <button
          className={`filter-btn ${filters.status.includes("todo") ? "active" : ""}`}
          onClick={() => updateFilter("status", ["todo"])}
        >
          Todo
        </button>

        <button
          className={`filter-btn ${filters.status.includes("done") ? "active" : ""}`}
          onClick={() => updateFilter("status", ["done"])}
        >
          Done
        </button>

        <input
          type="date"
          className="date-input"
          value={filters.from}
          onChange={(e) => updateFilter("from", [e.target.value])}
        />

        <input
          type="date"
          className="date-input"
          value={filters.to}
          onChange={(e) => updateFilter("to", [e.target.value])}
        />

        {hasFilters && (
          <button className="clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {/* LIST EMPTY STATE */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks match your filters</p>
          <button onClick={clearFilters}>Clear Filters</button>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map(task => {
            const isOverdue = new Date(task.date) < new Date();

            return (
              <div key={task.id} className="task-card">
                <h4>{task.title}</h4>

                <div className="task-meta">Status: {task.status}</div>
                <div className="task-meta">Priority: {task.priority}</div>

                <div className={`task-meta ${isOverdue ? "overdue" : ""}`}>
                  {getDueLabel(task.date)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}