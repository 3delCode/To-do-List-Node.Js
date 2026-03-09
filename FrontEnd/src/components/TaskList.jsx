// src/components/TaskList.jsx
import React from 'react';
import TaskItem from './TaskItem';
import { FaTasks } from 'react-icons/fa';
import './TaskList.css';

const TaskList = ({ tasks, onToggleStatus, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <FaTasks className="empty-icon" />
        <h3>No tasks yet</h3>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;