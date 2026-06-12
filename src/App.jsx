import { useState } from "react";
import TaskCard from "./components/TaskCard";
import "./App.css";

const initialTasks = [
  { id: 1, task: "Study React", status: "Pending" },
  { id: 2, task: "Complete Assignment", status: "Completed" },
  { id: 3, task: "Practice JavaScript", status: "Pending" },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [taskName, setTaskName] = useState("");
  const [taskStatus, setTaskStatus] = useState("");

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

  function handleSubmit(e) {
    e.preventDefault();
    if (!taskName.trim()) return;

    const newTask = {
      id: Date.now(),
      task: taskName.trim(),
      status: taskStatus,
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
    setTaskStatus("");
  }

  function handleDelete(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function handleClearAll() {
    setTasks([]);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Stay on top of what matters</p>
      </header>

      <section className="stats">
        <div className="stat-item">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-item">
          <span className="stat-number completed-color">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-item">
          <span className="stat-number pending-color">{pending}</span>
          <span className="stat-label">Pending</span>
        </div>
      </section>

      <div className="progress-wrapper">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <span className="progress-label">{progressPercent}% complete</span>
      </div>
{/* form */}
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <select
          className="status-select"
          value={taskStatus}
          onChange={(e) => setTaskStatus(e.target.value)}
        >
          <option value="">Select status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      <button
        type="submit"
        className="add-btn"
        disabled={taskStatus === "" || taskName === ""}
      >
        Add Task
      </button>
      </form>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="empty-msg">No tasks yet. Add one above!</p>
        ) : (
          tasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t.task}
              status={t.status}
              onDelete={() => handleDelete(t.id)}
            />
          ))
        )}
      </div>

       {tasks.length < 0 && (
        <button className="clear-btn" onClick={handleClearAll}>
          Clear All Tasks
        </button>
      )}
    </div>
  );
}

export default App;