
import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Reminder Notification
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach(task => {
        const deadline = new Date(task.deadline);
        const diff = deadline - now;

        if (diff > 0 && diff < 60000) {
          alert(`Reminder: ${task.text} is due soon!`);
        }
      });

    }, 30000);

    return () => clearInterval(interval);

  }, [tasks]);

  // Add Task
  const addTask = (text, deadline) => {
    const newTask = {
      id: Date.now(),
      text,
      deadline
    };
    setTasks([...tasks, newTask]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Edit Task
  const editTask = (id, newText, newDeadline) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, text: newText, deadline: newDeadline }
          : task
      )
    );
  };

  // Drag and Drop
  const reorderTasks = (newTasks) => {
    setTasks(newTasks);
  };

  return (
    <div className={darkMode ? "dark app" : "app"}>

      <h1>Enhanced To-Do List</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>

      <TodoForm addTask={addTask} />

      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
        editTask={editTask}
        reorderTasks={reorderTasks}
      />

    </div>
  );
}

export default App;