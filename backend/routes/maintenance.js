const express = require('express');
const router = express.Router();

const Maintenance = require('../models/Maintenance');

// ✅ GET all
router.get('/', async (req, res) => {
  const data = await Maintenance.find().populate('asset_id');
  res.json(data);
});

// ✅ ADD
router.post('/', async (req, res) => {
  const newData = new Maintenance(req.body);
  await newData.save();
  res.json(newData);
});

// ✅ UPDATE
router.put('/:id', async (req, res) => {
  const updated = await Maintenance.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ✅ DELETE
router.delete('/:id', async (req, res) => {
  await Maintenance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;