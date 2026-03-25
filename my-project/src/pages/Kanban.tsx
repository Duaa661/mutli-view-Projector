import React, { useState } from "react";

const initialTasks = [
  {
    id: 1,
    title: "Build UI",
    status: "todo",
    priority: "high",
    assignee: "Dushyant Rajput",
    dueDate: "2026-03-25",
    startDate: "2026-03-23"
  },
  {
    id: 2,
    title: "Fix Bugs",
    status: "progress",
    priority: "medium",
    assignee: "Rahul Kumar",
    dueDate: "2026-03-28",
    startDate: "2026-03-24"
  }
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [view, setView] = useState("kanban");

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {["kanban", "list", "timeline"].map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`px-4 py-2 rounded-lg ${view === v ? "bg-yellow-500" : "bg-gray-700"}`}
          >
            {v.toUpperCase()}
          </button>
        ))}
      </div>

      {view === "kanban" && <Kanban tasks={tasks} setTasks={setTasks} />}
      {view === "list" && <ListView tasks={tasks} setTasks={setTasks} />}
      {view === "timeline" && <Timeline tasks={tasks} />}
    </div>
  );
}

// ---------------- KANBAN ----------------
function Kanban({ tasks, setTasks }) {
  const columns = ["todo", "progress", "review", "done"];

  const handleDrop = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const getInitials = (name) =>
    name.split(" ").map((n) => n[0]).join("");

  const priorityColor = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500"
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((col) => (
        <div
          key={col}
          className="bg-gray-800 p-4 rounded-xl min-h-[400px] overflow-y-auto"
        >
          <h3 className="font-bold mb-4">
            {col.toUpperCase()} ({tasks.filter((t) => t.status === col).length})
          </h3>

          {tasks
            .filter((t) => t.status === col)
            .map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) =>
                  e.dataTransfer.setData("id", task.id)
                }
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  const id = Number(e.dataTransfer.getData("id"));
                  handleDrop(id, col);
                }}
                className="bg-gray-700 p-3 rounded-lg mb-3 shadow hover:scale-105 transition"
              >
                <h4 className="font-semibold">{task.title}</h4>

                {/* Avatar */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">
                    {getInitials(task.assignee)}
                  </div>
                  <span className="text-sm">{task.assignee}</span>
                </div>

                {/* Priority */}
                <span
                  className={`inline-block mt-2 px-2 py-1 text-xs rounded ${priorityColor[task.priority]}`}
                >
                  {task.priority}
                </span>

                {/* Due Date */}
                <p
                  className={`text-sm mt-2 ${
                    new Date(task.dueDate) < new Date()
                      ? "text-red-400"
                      : "text-gray-300"
                  }`}
                >
                  {task.dueDate}
                </p>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

// ---------------- LIST ----------------
function ListView({ tasks, setTasks }) {
  const [sortBy, setSortBy] = useState("title");

  const sorted = [...tasks].sort((a, b) =>
    a[sortBy].toString().localeCompare(b[sortBy].toString())
  );

  return (
    <table className="w-full border border-gray-700">
      <thead className="bg-gray-800">
        <tr>
          {["title", "priority", "dueDate"].map((key) => (
            <th
              key={key}
              onClick={() => setSortBy(key)}
              className="p-3 cursor-pointer"
            >
              {key.toUpperCase()}
            </th>
          ))}
          <th className="p-3">STATUS</th>
        </tr>
      </thead>

      <tbody>
        {sorted.map((task) => (
          <tr key={task.id} className="border-t border-gray-700">
            <td className="p-3">{task.title}</td>
            <td className="p-3">{task.priority}</td>
            <td className="p-3">{task.dueDate}</td>
            <td className="p-3">
              <select
                value={task.status}
                onChange={(e) =>
                  setTasks((prev) =>
                    prev.map((t) =>
                      t.id === task.id
                        ? { ...t, status: e.target.value }
                        : t
                    )
                  )
                }
                className="bg-gray-700 p-1 rounded"
              >
                <option value="todo">To Do</option>
                <option value="progress">Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---------------- TIMELINE ----------------
function Timeline({ tasks }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const today = new Date().getDate();

  return (
    <div className="overflow-x-auto">
      <div className="relative min-w-[1000px]">
        {/* Days */}
        <div className="flex">
          {days.map((d) => (
            <div key={d} className="w-10 text-center text-sm">
              {d}
            </div>
          ))}
        </div>

        {/* Today Line */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-red-500"
          style={{ left: today * 40 }}
        />

        {/* Tasks */}
        {tasks.map((task, i) => {
          const start = new Date(task.startDate).getDate();
          const end = new Date(task.dueDate).getDate();

          return (
            <div
              key={task.id}
              className="absolute h-8 bg-blue-500 text-xs flex items-center px-2 rounded"
              style={{
                top: 40 + i * 40,
                left: start * 40,
                width: (end - start + 1) * 40
              }}
            >
              {task.title}
            </div>
          );
        })}
      </div>
    </div>
  );
}
