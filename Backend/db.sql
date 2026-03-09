
CREATE DATABASE task_manager_db




CREATE TABLE IF NOT EXISTS tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    status ENUM('pending', 'completed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


INSERT INTO tasks (title, status) VALUES
('Complete project setup', 'completed'),
('Design database schema', 'completed'),
('Build REST API endpoints', 'pending'),
('Create frontend components', 'pending'),
('Implement authentication', 'pending'),
('Write documentation', 'pending'),
('Test application functionality', 'completed'),
('Deploy to production', 'pending'),
('Fix bugs and issues', 'pending'),
('Add error handling', 'completed');

SELECT * FROM tasks;