const mongoose = require('mongoose');

const allocationSchema = new mongoose.Schema({
  asset_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true
  },
  dept_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department'
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assigned_date: {
    type: Date,
    default: Date.now
  },
  due_date: Date,
  return_date: Date,
  status: {
    type: String,
    enum: ['Active', 'Returned', 'Overdue'],
    default: 'Active'
  },
  reminder_sent: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Allocation', allocationSchema);