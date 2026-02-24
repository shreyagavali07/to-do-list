
import React, { useState } from "react";

function TodoItem({ task, deleteTask, editTask }) {

  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);
  const [newDeadline, setNewDeadline] = useState(task.deadline);

  const handleEdit = () => {
    editTask(task.id, newText, newDeadline);
    setEditing(false);
  };

  return (
    <div className="task">

      {editing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />

          <input
            type="datetime-local"
            value={newDeadline}
            onChange={(e) => setNewDeadline(e.target.value)}
          />

          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <p>{task.text}</p>
          <p>Deadline: {task.deadline}</p>

          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </>
      )}

    </div>
  );
}

export default TodoItem;