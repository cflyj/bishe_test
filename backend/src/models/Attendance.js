const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  checkInTime: { type: Date, default: Date.now },
  location: {
    latitude: { type: Number },
    longitude: { type: Number },
  },
  method: { type: String, enum: ['location', 'qr', 'face'], required: true },
  verified: { type: Boolean, default: false },
});

module.exports = mongoose.model('Attendance', attendanceSchema);