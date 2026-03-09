// src/components/Stats.jsx
import React from 'react';
import { FaCheckCircle, FaClock, FaPercentage } from 'react-icons/fa';
import './Stats.css';

const Stats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const pending = total - completed;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-section">
      <h3>📊 Task Statistics</h3>
      
      {/* Progress Bar */}
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${completionRate}%` }}
          title={`${completionRate}% Complete`}
        ></div>
      </div>
      
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-item">
          <FaCheckCircle className="stat-icon completed" />
          <div>
            <span className="stat-number">{completed}</span>
            <span className="stat-labell">Completed</span>
          </div>
        </div>
        
        <div className="stat-item">
          <FaClock className="stat-icon pending" />
          <div>
            <span className="stat-number">{pending}</span>
            <span className="stat-labell">Pending</span>
          </div>
        </div>
        
        <div className="stat-item">
          <FaPercentage className="stat-icon rate" />
          <div>
            <span className="stat-number">{completionRate}%</span>
            <span className="stat-labell">Completion</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;