import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";

function AddTask() {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (description.trim() === "") {
      return;
    }

    dispatch(addTask(description));

    setDescription("");
  };

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ajouter une nouvelle tâche..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">
        Ajouter
      </button>
    </form>
  );
}

export default AddTask;