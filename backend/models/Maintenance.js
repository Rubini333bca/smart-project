const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  asset_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset'
  },
  issue: String,
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending'
  },
  repair_date: Date
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);