// src/components/TaskItem.jsx
import React from 'react';
import { FaCheck, FaUndo, FaTrash, FaClock, FaEdit } from 'react-icons/fa';
import './TaskItem.css';

const TaskItem = ({ task, onToggleStatus, onDelete }) => {
  const isCompleted = task.status === 'completed';

  return (
    <div className={`task-item ${isCompleted ? 'completed' : ''}`}>
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-meta">
          <span className="task-date">
            <FaClock /> {new Date(task.created_at).toLocaleDateString()}
          </span>
          <span className={`task-status ${task.status}`}>
            {isCompleted ? '✓ Completed' : '○ Pending'}
          </span>
        </div>
      </div>
      
      <div className="task-actions">
        <button
          onClick={() => onToggleStatus(task.id, isCompleted ? 'pending' : 'completed')}
          className={`action-button ${isCompleted ? 'undo' : 'complete'}`}
          title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        >
          {isCompleted ? <FaUndo /> : <FaCheck />}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="action-button delete"
          title="Delete task"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;