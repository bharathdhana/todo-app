import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ tasks, deleteTask, toggleComplete, editTask, updateCategory }) {
  return (
    <ul className="list-group">
      {tasks.length === 0 && <p className="text-center mt-3">No tasks available</p>}
      {tasks.map((task) => (
        <li key={task.id} className="list-group-item mb-2">
          <TodoItem
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editTask={editTask}
            updateCategory={updateCategory}
          />
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
