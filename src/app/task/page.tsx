
"use client";
import { useEffect, useState } from "react";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");

  const loadTasks = async () => {
    const res = await fetch("/api/task");
    setTasks(await res.json());
  };

  const addTask = async () => {
    await fetch("/api/task", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
    setName("");
    loadTasks();
  };

  useEffect(() => { loadTasks(); }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Task List</h1>

      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Task name"
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((t: any) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </div>
  );
}
