// backend/src/controllers/tasks.controller.js
const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  const { title, description, completed } = req.body;
  const task = await Task.create({ title, description, completed, owner: req.user.id });
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { owner: req.user.id };
  const tasks = await Task.find(filter).sort('-createdAt');
  res.json(tasks);
};

exports.getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  res.json(task);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  Object.assign(task, req.body);
  await task.save();
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (req.user.role !== 'admin' && task.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await task.remove();
  res.json({ message: 'Task deleted' });
};
