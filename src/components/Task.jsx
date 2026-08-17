import { useState } from "react";
import { useDispatch } from "react-redux";

import {
  toggleTask,
  deleteTask,
  editTask,
} from "../redux/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(task.description);

  const handleEdit = () => {
    if (description.trim() === "") {
      return;
    }

    dispatch(
      editTask({
        id: task.id,
        description: description,
      })
    );

    setIsEditing(false);
  };

  return (
    <div className={`task ${task.isDone ? "done" : ""}`}>
      
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      ) : (
        <span className="task-description">
          {task.description}
        </span>
      )}

      <div className="task-buttons">
        {isEditing ? (
          <button
            className="save-button"
            onClick={handleEdit}
          >
            Enregistrer
          </button>
        ) : (
          <button
            className="edit-button"
            onClick={() => setIsEditing(true)}
          >
            Modifier
          </button>
        )}

        <button
          className="delete-button"
          onClick={() => dispatch(deleteTask(task.id))}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default Task;