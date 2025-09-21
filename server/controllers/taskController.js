const Task = require('../models/Task');

// @route   GET /api/tasks
// @desc    Get all tasks for the logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   POST /api/tasks
// @desc    Create a new task
exports.createTask = async (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  try {
    const newTask = new Task({
      user: req.user.id,
      title,
      description,
      dueDate,
      priority,
    });
    const task = await newTask.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   PUT /api/tasks/:id
// @desc    Update a task
exports.updateTask = async (req, res) => {
  const { title, description, isCompleted, dueDate, priority } = req.body;
  try {
    let task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }
    task.title = title || task.title;
    task.description = description || task.description;
    task.isCompleted = isCompleted !== undefined ? isCompleted : task.isCompleted;
    task.dueDate = dueDate || task.dueDate;
    task.priority = priority || task.priority;
    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.json({ msg: 'Task deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};