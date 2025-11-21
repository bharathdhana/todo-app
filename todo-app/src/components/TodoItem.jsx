import React, { useState } from "react";

function TodoItem({ task, deleteTask, toggleComplete, editTask, updateCategory }) {
  const [editMode, setEditMode] = useState(false);
  const [editInput, setEditInput] = useState(task.text);

  const saveEdit = () => {
    if (!editInput.trim()) return;
    editTask(task.id, editInput);
    setEditMode(false);
  };

  return (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
      {editMode ? (
        <>
          <input
            type="text"
            className="form-control flex-grow-1"
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
          />
          <div className="d-flex gap-2">
            <button className="btn btn-primary" onClick={saveEdit}>
              Save
            </button>
          </div>
        </>
      ) : (
        <>
          <span
            className={`me-2 flex-grow-1 ${task.completed ? "text-decoration-line-through text-muted" : ""}`}
            style={{ cursor: "pointer" }}
            onClick={() => toggleComplete(task.id)}
          >
            {task.text}
          </span>

          <select
            className="form-select me-2"
            style={{ width: "150px" }}
            value={task.category}
            onChange={(e) => updateCategory(task.id, e.target.value)}
          >
            <option>General</option>
            <option>Work</option>
            <option>Personal</option>
          </select>

          <div className="d-flex gap-2 mt-2 mt-md-0">
            <button className="btn btn-warning" onClick={() => setEditMode(true)}>
              Edit
            </button>
            <button className="btn btn-danger" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
