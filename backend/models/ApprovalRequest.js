const mongoose = require('mongoose');

const approvalRequestSchema = new mongoose.Schema({
  asset_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true
  },
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reason: {
    type: String,
    required: true,
    trim: true
  },
  needed_until: Date,
  status: {
    type: String,
    enum: ['Pending Staff Verification', 'Staff Verified', 'Admin Approved', 'Rejected'],
    default: 'Pending Staff Verification'
  },
  staff_verified_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  admin_approved_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  remarks: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('ApprovalRequest', approvalRequestSchema);
