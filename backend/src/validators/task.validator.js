const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email already registered' });

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const user = await User.create({ name, email, password: hash });
  const token = generateToken(user);
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = generateToken(user);
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
};


const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  const { title, description, completed } = req.body;
  const task = await Task.create({ title, description, completed, owner: req.user.id });
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  // If admin, allow view all, else only owner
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
