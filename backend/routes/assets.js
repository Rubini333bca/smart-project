const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');

// GET all assets
router.get('/', async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST add new asset
router.post('/', async (req, res) => {
  try {
    const newAsset = new Asset(req.body);
    const asset = await newAsset.save();
    res.json(asset);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT update asset
router.put('/:id', async (req, res) => {
  try {
    const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(asset);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE asset
router.delete('/:id', async (req, res) => {
  try {
    await Asset.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Asset deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;