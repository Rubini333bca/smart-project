const express = require('express');
const router = express.Router();
const Allocation = require('../models/Allocation');

// GET all allocations
router.get('/', async (req, res) => {
  try {
    const allocations = await Allocation.find().populate('asset_id');
    res.json(allocations);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST assign asset
router.post('/', async (req, res) => {
  try {
    const allocation = new Allocation(req.body);
    const saved = await allocation.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT return asset
router.put('/:id', async (req, res) => {
  try {
    const allocation = await Allocation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(allocation);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;