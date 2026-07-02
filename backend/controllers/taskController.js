const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

const normalizeText = (value) => (typeof value === 'string' ? value.trim() : '');

// @desc    Get all tasks (supports search, filter, sort via query params)
// @route   GET /api/tasks
// @access  Public
const getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority, sortBy } = req.query;

  const query = {};

  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  if (status) {
    query.status = status;
  }

  if (priority) {
    query.priority = priority;
  }

  let sort = { createdAt: -1 }; // default: newest first

  if (sortBy === 'dueDateAsc') {
    sort = { dueDate: 1 };
  } else if (sortBy === 'dueDateDesc') {
    sort = { dueDate: -1 };
  }

  const tasks = await Task.find(query).sort(sort);

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
// @access  Public
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error(`Task not found with id: ${req.params.id}`);
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
const createTask = asyncHandler(async (req, res) => {
  const { priority, status, dueDate } = req.body;
  const title = normalizeText(req.body.title);
  const description = normalizeText(req.body.description || '');

  if (!title) {
    res.status(400);
    throw new Error('Title cannot be empty');
  }

  if (!dueDate) {
    res.status(400);
    throw new Error('Please select a due date');
  }

  const parsedDueDate = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (parsedDueDate < today) {
    res.status(400);
    throw new Error('Due date cannot be in the past');
  }

  const task = await Task.create({
    title,
    description,
    priority,
    status,
    dueDate,
  });

  res.status(201).json({
    success: true,
    data: task,
  });
});

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @access  Public
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error(`Task not found with id: ${req.params.id}`);
  }

  const updates = { ...req.body };

  if (updates.title !== undefined) {
    updates.title = normalizeText(updates.title);
    if (!updates.title) {
      res.status(400);
      throw new Error('Title cannot be empty');
    }
  }

  if (updates.dueDate !== undefined && !updates.dueDate) {
    res.status(400);
    throw new Error('Please select a due date');
  }

  if (updates.dueDate !== undefined) {
    const parsedDueDate = new Date(updates.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (parsedDueDate < today) {
      res.status(400);
      throw new Error('Due date cannot be in the past');
    }
  }

  if (updates.description !== undefined) {
    updates.description = normalizeText(updates.description);
  }

  task = await Task.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: task,
  });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error(`Task not found with id: ${req.params.id}`);
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
    data: {},
  });
});

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
