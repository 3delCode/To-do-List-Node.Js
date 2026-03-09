const db = require('../config/db');
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks
router.get('/', taskController.getAllTasks.bind(taskController));

// GET /api/tasks/:id
router.get('/:id', taskController.getTaskById.bind(taskController));

// GET /api/tasks/status/:status
router.get('/status/:status', taskController.getTasksByStatus.bind(taskController));

// POST /api/tasks
router.post('/', taskController.createTask.bind(taskController));

// PUT /api/tasks/:id
router.put('/:id', taskController.updateTaskStatus.bind(taskController));

// DELETE /api/tasks/:id
router.delete('/:id', taskController.deleteTask.bind(taskController));

module.exports = router;