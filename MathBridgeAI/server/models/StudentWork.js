const mongoose = require('mongoose');

const studentWorkSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['note', 'solution', 'reflection'],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying
studentWorkSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('StudentWork', studentWorkSchema);