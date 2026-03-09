// src/components/Header.jsx
import React from 'react';
import { FaTasks, FaCheckCircle, FaClock } from 'react-icons/fa';
import './Header.css';

const Header = ({ stats }) => {
  return (
    <div className="header">
      <div className="header-title">
        <FaTasks className="header-icon" />
        <h1>Task Manager</h1>
      </div>
      <p className="header-subtitle">Organize your tasks efficiently</p>
      
      <div className="stats-container">
        <div className="stat-card total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        <div className="stat-card completed">
          <FaCheckCircle />
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card pending">
          <FaClock />
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
      </div>
    </div>
  );
};

export default Header;