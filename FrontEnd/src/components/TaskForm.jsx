// src/components/TaskForm.jsx
import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import './TaskForm.css';

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }
    
    if (title.length < 3) {
      setError('Task title must be at least 3 characters');
      return;
    }
    
    onAddTask(title);
    setTitle('');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-container">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError('');
          }}
          placeholder="Enter a new task..."
          className={error ? 'error' : ''}
        />
        <button type="submit" className="add-button">
          <FaPlus /> Add Task
        </button>
      </div>
      {error && <span className="error-message">{error}</span>}
    </form>
  );
};

export default TaskForm;