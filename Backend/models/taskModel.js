const { pool } = require('../config/db');

class TaskModel {
    // Get All Tasks From Database
    async getAllTasks() {
        try {
            const [rows] = await pool.query(
                'SELECT * FROM tasks ORDER BY created_at DESC'
            );
            return rows;
        } catch (error) {
            throw new Error(`Error getting tasks: ${error.message}`);
        }
    }

    // Get Task By Id
    async getTaskById(id) {
        try {
            const [rows] = await pool.query(
                'SELECT * FROM tasks WHERE id = ?',
                [id]
            );
            return rows[0];
        } catch (error) {
            throw new Error(`Error getting task: ${error.message}`);
        }
    }

    // Create New Task In Database
    async createTask(title) {
        try {
            const [result] = await pool.query(
                'INSERT INTO tasks (title) VALUES (?)',
                [title]
            );
            
            // Fetch The Task What You Created
            const newTask = await this.getTaskById(result.insertId);
            return newTask;
        } catch (error) {
            throw new Error(`Error creating task: ${error.message}`);
        }
    }

    // Update Task In Database By ID
    async updateTaskStatus(id, status) {
        try {
            // Verfiy I'ts Pending or Completed ?
            if (!['pending', 'completed'].includes(status)) {
                throw new Error('Invalid status value');
            }

            await pool.query(
                'UPDATE tasks SET status = ? WHERE id = ?',
                [status, id]
            );
            
            // Fetch the Updated Task
            const updatedTask = await this.getTaskById(id);
            return updatedTask;
        } catch (error) {
            throw new Error(`Error updating task: ${error.message}`);
        }
    }

    // Delete Task In Database By ID
    async deleteTask(id) {
        try {
            const [result] = await pool.query(
                'DELETE FROM tasks WHERE id = ?',
                [id]
            );
            
            return result.affectedRows > 0; // true إذا تم الحذف
        } catch (error) {
            throw new Error(`Error deleting task: ${error.message}`);
        }
    }

    // Search About Task By His Status
    async getTasksByStatus(status) {
        try {
            const [rows] = await pool.query(
                'SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC',
                [status]
            );
            return rows;
        } catch (error) {
            throw new Error(`Error searching tasks: ${error.message}`);
        }
    }

    // DELETE ALL COMPLETED TASKS
    async deleteCompletedTasks() {
        try {
            const [result] = await pool.query(
                'DELETE FROM tasks WHERE status = "completed"'
            );
            return result.affectedRows;
        } catch (error) {
            throw new Error(`Error deleting completed tasks: ${error.message}`);
        }
    }
}

module.exports = new TaskModel();