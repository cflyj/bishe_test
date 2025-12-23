const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['morning', 'evening', 'class'], default: 'class' },
  location: {
    latitude: { type: Number },
    longitude: { type: Number },
    radius: { type: Number }, // in meters
  },
  qrCode: { type: String }, // Dynamic QR code
  qrExpiry: { type: Date },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  class: { type: String },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Task', taskSchema);