import React, { useState } from "react";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

const TaskList = ({ tasks, onUpdate, onDelete, onToggleComplete }) => {
  const [editingTask, setEditingTask] = useState(null);

  return (
    <div>
      {editingTask && (
        <div className="mb-4">
          <h5>Editing Task</h5>
          <TaskForm
            editingTask={editingTask}
            onSubmit={onUpdate}
            onCancel={() => setEditingTask(null)}
          />
        </div>
      )}
      {tasks.length === 0 ? (
        <p className="text-muted">No tasks added yet.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={(task) => setEditingTask(task)}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
