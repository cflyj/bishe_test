const express = require('express');
const jwt = require('jsonwebtoken');
const Attendance = require('../models/Attendance');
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

// Check in
router.post('/', verifyToken, async (req, res) => {
  try {
    const { taskId, latitude, longitude, method } = req.body;
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Validate location if required
    if (task.location && method === 'location') {
      const distance = getDistance(latitude, longitude, task.location.latitude, task.location.longitude);
      if (distance > task.location.radius) {
        return res.status(400).json({ error: 'Out of range' });
      }
    }

    const attendance = new Attendance({
      studentId: req.user.id,
      taskId,
      location: { latitude, longitude },
      method,
    });
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get attendance records
router.get('/', verifyToken, async (req, res) => {
  try {
    const records = await Attendance.find({ studentId: req.user.id }).populate('taskId');
    res.json(records);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Helper function to calculate distance
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // metres
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

module.exports = router;