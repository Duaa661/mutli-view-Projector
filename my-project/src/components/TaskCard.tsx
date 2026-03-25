// src/components/TaskCard.tsx
export default function TaskCard({ task, users }) {
  const active = users.filter((u) => u.currentTaskId === task.id);

  return (
    <div className="bg-white p-2 mt-2 rounded">
      <h4>{task.title}</h4>

      <div className="flex">
        {active.slice(0, 2).map((u) => (
          <div
            key={u.id}
            style={{ background: u.color }}
            className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center -ml-1"
          >
            {u.name}
          </div>
        ))}
        {active.length > 2 && <span>+{active.length - 2}</span>}
      </div>
    </div>
  );
}