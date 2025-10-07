import React from "react";

const TaskItem = ({ task, onEdit, onDelete, onToggleComplete }) => {
  return (
    <div className={`card mb-2 ${task.completed ? "border-success" : ""}`}>
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input me-2"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              id={`check-${task.id}`}
            />
            <label
              className={`form-check-label ${
                task.completed ? "text-decoration-line-through text-muted" : ""
              }`}
              htmlFor={`check-${task.id}`}
            >
              <strong>{task.name}</strong> - {task.description}
            </label>
          </div>
        </div>
        <div>
          <button
            className="btn btn-sm btn-outline-primary me-2"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
