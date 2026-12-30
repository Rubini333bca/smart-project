const express = require('express');
const router = express.Router();

const Asset = require('../models/Asset');
const Maintenance = require('../models/Maintenance');
const Department = require('../models/Department');

// ✅ Asset Report
router.get('/assets', async (req, res) => {
  const data = await Asset.find();
  res.json(data);
});

// ✅ Maintenance Report
router.get('/maintenance', async (req, res) => {
  const data = await Maintenance.find().populate('asset_id');
  res.json(data);
});

// ✅ Department Report (count)
router.get('/departments', async (req, res) => {
  const data = await Asset.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 }
      }
    }
  ]);
  res.json(data);
});

module.exports = router;