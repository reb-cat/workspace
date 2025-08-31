const mongoose = require('mongoose');

const studentProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  currentTopic: {
    type: String,
    required: true,
    default: 'Introduction to Algebra & Geometry'
  },
  completedLessons: {
    type: Number,
    default: 0
  },
  totalLessons: {
    type: Number,
    default: 20
  },
  streakDays: {
    type: Number,
    default: 0
  },
  confidenceLevel: {
    type: Number,
    default: 50,
    min: 0,
    max: 100
  },
  lastActiveDate: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

studentProgressSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('StudentProgress', studentProgressSchema);