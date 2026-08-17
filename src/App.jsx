import { useState } from "react";

import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="app">
      <div className="todo-container">

        <h1>Ma ToDo List</h1>

        <p className="subtitle">
          Organisez facilement vos tâches
        </p>

        <AddTask />

        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Toutes
          </button>

          <button
            className={filter === "done" ? "active" : ""}
            onClick={() => setFilter("done")}
          >
            Faites
          </button>

          <button
            className={filter === "notDone" ? "active" : ""}
            onClick={() => setFilter("notDone")}
          >
            Pas faites
          </button>
        </div>

        <TaskList filter={filter} />

      </div>
    </div>
  );
}

export default App;