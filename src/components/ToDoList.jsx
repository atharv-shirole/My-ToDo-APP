import React from "react";
import ToDoItem from "./ToDoItem";

const ToDoList = ({ tasks, deleteTask, updateStatus }) => {
  return (
    <div>
      {tasks.map((task) => (
        <ToDoItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          updateStatus={updateStatus}
        />
      ))}
    </div>
  );
};

export default ToDoList;
