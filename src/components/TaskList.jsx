import { useSelector } from "react-redux";
import Task from "./Task";

function TaskList({ filter }) {
  const tasks = useSelector((state) => state.tasks.tasks);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") {
      return task.isDone === true;
    }

    if (filter === "notDone") {
      return task.isDone === false;
    }

    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <p className="empty-message">
        Aucune tâche à afficher.
      </p>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;