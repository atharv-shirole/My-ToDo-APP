import React, { useEffect, useState } from "react";
import ToDoForm from "./components/ToDoForm";
import ToDoList from "./components/ToDoList";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const API = "http://localhost:5000/tasks";

  //  Fetch all tasks
  const fetchTasks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  //  Add Task
  const addTask = async (text) => {
    const newTask = {
      text,
      status: "Pending",
    };

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    fetchTasks(); // 🔥 IMPORTANT
  };

  //  Delete Task
  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    fetchTasks(); 
  };

  // ✅ Update Status
  const updateStatus = async (id, newStatus) => {
    const task = tasks.find((t) => t.id === id);

    const updatedTask = { ...task, status: newStatus };

    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTask),
    });

    fetchTasks(); 
  };

  return (
    <div className="container">
      <h1>Todo App</h1>
      <ToDoForm addTask={addTask} />
      <ToDoList
        tasks={tasks}
        deleteTask={deleteTask}
        updateStatus={updateStatus}
      />
    </div>
  );
};

export default App;
