const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  asset_name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  serial_number: {
    type: String,
    trim: true
  },
  purchase_date: Date,
  warranty_start: Date,
  warranty_expiry: Date,
  purchase_cost: {
    type: Number,
    default: 0
  },
  lifecycle_stage: {
    type: String,
    enum: ['New', 'Active', 'Maintenance', 'End of Life', 'Retired'],
    default: 'Active'
  },
  location: {
    type: String,
    default: 'Headquarters'
  },
  qr_code: {
    type: String
  },
  status: {
    type: String,
    enum: ['Available', 'Assigned', 'Damaged', 'Under Maintenance'],
    default: 'Available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Asset', assetSchema);