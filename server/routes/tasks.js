// server/routes/tasks.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

// All task routes require authentication
router.use(authMiddleware);

// @route GET /api/tasks
router.get('/', getTasks);

// @route POST /api/tasks
router.post('/', createTask);

// @route PUT /api/tasks/:id
router.put('/:id', updateTask);

// @route DELETE /api/tasks/:id
router.delete('/:id', deleteTask);

module.exports = router;