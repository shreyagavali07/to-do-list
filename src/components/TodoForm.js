import React, { useState } from "react";

function TodoForm({ addTask }) {

  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !deadline) return;

    addTask(text, deadline);

    setText("");
    setDeadline("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <button type="submit">Add Task</button>

    </form>
  );
}

export default TodoForm;