const TaskModel = require("../models/taskModel");
const { validateTask, validateId } = require("../utils/validation");
const tablePrinter = require('../utils/tablePrinter');
const db = require('../config/db');

class TaskController {
  // GET /api/tasks
  async getAllTasks(req, res, next) {
    try {
      const tasks = await TaskModel.getAllTasks();

      // Print tasks in terminal
      tablePrinter.printTasks(tasks, '📋 All Tasks');

      res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    } catch (error) {
      tablePrinter.printError('Error fetching tasks: ' + error.message);
      next(error);
    }
  }

  // GET /api/tasks/:id
  async getTaskById(req, res, next) {
    try {
      const { id } = req.params;

      if (!validateId(id)) {
        tablePrinter.printWarning('Attempt to use invalid ID');
        return res.status(400).json({
          success: false,
          message: "Invalid task ID",
        });
      }

      const task = await TaskModel.getTaskById(id);

      if (!task) {
        tablePrinter.printError(`Task #${id} not found`);
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      // Print task details
      tablePrinter.printTasks([task], `📋 Task Details #${id}`);

      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      tablePrinter.printError('Error fetching task: ' + error.message);
      next(error);
    }
  }

  // POST /api/tasks
  async createTask(req, res, next) {
    try {
      const { title } = req.body;

      const validationError = validateTask({ title });
      if (validationError) {
        tablePrinter.printWarning(validationError);
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const newTask = await TaskModel.createTask(title);
      
      tablePrinter.printSuccess(`New task added: "${title}"`);

      res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: newTask,
      });
    } catch (error) {
      tablePrinter.printError('Error creating task: ' + error.message);
      next(error);
    }
  }

  // PUT /api/tasks/:id
  async updateTaskStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!validateId(id)) {
        tablePrinter.printWarning('Attempt to use invalid ID');
        return res.status(400).json({
          success: false,
          message: "Invalid task ID",
        });
      }

      if (!status || !["pending", "completed"].includes(status)) {
        tablePrinter.printWarning('Invalid status');
        return res.status(400).json({
          success: false,
          message: 'Status must be either "pending" or "completed"',
        });
      }

      const updatedTask = await TaskModel.updateTaskStatus(id, status);

      if (!updatedTask) {
        tablePrinter.printError(`Task #${id} not found`);
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      const statusText = status === 'completed' ? 'completed' : 'pending';
      tablePrinter.printSuccess(`Task ${id} updated to ${statusText}`);

      res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: updatedTask,
      });
    } catch (error) {
      tablePrinter.printError('Error updating task: ' + error.message);
      next(error);
    }
  }

  // DELETE /api/tasks/:id
  async deleteTask(req, res, next) {
    try {
      const { id } = req.params;

      if (!validateId(id)) {
        tablePrinter.printWarning('Attempt to use invalid ID');
        return res.status(400).json({
          success: false,
          message: "Invalid task ID",
        });
      }

      const deleted = await TaskModel.deleteTask(id);

      if (!deleted) {
        tablePrinter.printError(`Task #${id} not found`);
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      tablePrinter.printSuccess(`Task ${id} deleted successfully`);

      res.status(200).json({
        success: true,
        message: "Task deleted successfully",
      });
    } catch (error) {
      tablePrinter.printError('Error deleting task: ' + error.message);
      next(error);
    }
  }

  // GET /api/tasks/status/:status
  async getTasksByStatus(req, res, next) {
    try {
      const { status } = req.params;

      if (!["pending", "completed"].includes(status)) {
        tablePrinter.printWarning('Invalid status');
        return res.status(400).json({
          success: false,
          message: 'Status must be either "pending" or "completed"',
        });
      }

      const tasks = await TaskModel.getTasksByStatus(status);
      
      const statusText = status === 'completed' ? 'Completed' : 'Pending';
      tablePrinter.printTasks(tasks, `📋 ${statusText} Tasks`);

      res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    } catch (error) {
      tablePrinter.printError('Error fetching tasks: ' + error.message);
      next(error);
    }
  }
}

module.exports = new TaskController();