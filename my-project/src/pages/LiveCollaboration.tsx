import React, { useEffect, useState } from 'react'
import Topbar from '../components/Topbar';
import TaskComponent from '../components/TaskCard';
import "../components/Collaboration.css"

type Task = {
  id: string;
  title: string;
};

type User = {
  id: string;
  name: string;
  color: string;
  currentTaskId: string;
};
// Asssign Task
const initialTasks: Task[] = [
  { id: "t1", title: "Design UI" },
  { id: "t2", title: "Build API" },
  { id: "t3", title: "Fix Bugs" },
  { id: "t4", title: "Deploy App" },
];

const initialUsers: User[] = [
  { id: "u1", name: "A", color: "#f87171", currentTaskId: "t1" },
  { id: "u2", name: "B", color: "#60a5fa", currentTaskId: "t2" },
  { id: "u3", name: "C", color: "#34d399", currentTaskId: "t3" },
];


const LiveCollaboration = () => {
    const [users, setUsers] = useState<User[]>(initialUsers);
    // Simulation
    useEffect(() => {
        const interval = setInterval(() => {
      setUsers(prev =>
        prev.map(user => {
          const randomTask =
            initialTasks[Math.floor(Math.random() * initialTasks.length)];

          return {
            ...user,
            currentTaskId: randomTask.id,
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
    },[])
  return (
        <div style={{ padding: "20px" }}>
          <Topbar users={users} />
          <div className="board">
        {initialTasks.map(task => (
          <TaskComponent key={task.id} task={task} users={users} />
        ))}
      </div>
    </div>
  )
}

export default LiveCollaboration
