import React, { useState, useEffect } from "react";

const initialForm = {
  id: null,
  name: "",
  description: "",
  completed: false,
};

const TaskForm = ({ onSubmit, editingTask = null, onCancel }) => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setFormData(editingTask);
    } else {
      setFormData(initialForm);
    }
  }, [editingTask]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Task name is required.";
    if (!formData.description.trim())
      errs.description = "Description is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const task = formData.id ? formData : { ...formData, id: Date.now() };
    onSubmit(task);
    setFormData(initialForm);
    if (onCancel) onCancel();
  };

  return (
    <form className="mb-4" onSubmit={handleSubmit}>
      <div className="mb-3">
        <input
          type="text"
          name="name"
          placeholder="Task name"
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <textarea
          name="description"
          placeholder="Task description"
          className={`form-control ${errors.description ? "is-invalid" : ""}`}
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && (
          <div className="invalid-feedback">{errors.description}</div>
        )}
      </div>

      <button type="submit" className="btn btn-primary me-2">
        {formData.id ? "Update Task" : "Add Task"}
      </button>
      {editingTask && (
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default TaskForm;
