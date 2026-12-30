const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  asset_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true
  },
  reported_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  type: {
    type: String,
    enum: ['Lost', 'Damaged'],
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  image_url: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Reported', 'Under Investigation', 'Verified', 'Resolved'],
    default: 'Reported'
  },
  resolution_notes: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);
