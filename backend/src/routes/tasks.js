const express = require('express');
const jwt = require('jsonwebtoken');
const Task = require('../models/Task');

const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Create task (Teacher only)
router.post('/', verifyToken, async (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Access denied' });
  try {
    const task = new Task({ ...req.body, teacherId: req.user.id });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get tasks
router.get('/', verifyToken, async (req, res) => {
  try {
    const tasks = await Task.find({ teacherId: req.user.id });
    res.json(tasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;