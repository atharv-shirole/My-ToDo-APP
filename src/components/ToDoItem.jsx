import React from "react";

const ToDoItem = ({ task, deleteTask, updateStatus }) => {
  const getStatusClass = () => {
    if (task.status === "Pending") return "pending";
    if (task.status === "In Progress") return "inprogress";
    if (task.status === "Completed") return "completed";
  };

  return (
    <div className="task">
      <p>{task.text}</p>

  
      <span className={`status ${getStatusClass()}`}>● {task.status}</span>

  
      <select
        value={task.status}
        onChange={(e) => updateStatus(task.id, e.target.value)}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

    
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </div>
  );
};

export default ToDoItem;
