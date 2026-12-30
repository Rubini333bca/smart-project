const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');
const Asset = require('../models/Asset');
const AuditLog = require('../models/AuditLog');

// GET all lost/damaged incidents
router.get('/', async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate('asset_id', 'asset_name category serial_number status')
      .populate('reported_by', 'username role')
      .sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch incidents' });
  }
});

// POST report lost/damaged asset
router.post('/', async (req, res) => {
  try {
    const { asset_id, reported_by, type, description, image_url } = req.body;
    if (!asset_id || !type || !description) {
      return res.status(400).json({ error: 'Asset, type, and description are required.' });
    }

    const incident = new Incident({ asset_id, reported_by, type, description, image_url });
    await incident.save();

    if (type === 'Damaged') {
      await Asset.findByIdAndUpdate(asset_id, { status: 'Damaged' });
    }

    await AuditLog.create({
      user_id: reported_by,
      action: `REPORT_${type.toUpperCase()}`,
      module: 'Lost & Damaged',
      details: description
    });

    res.status(201).json(incident);
  } catch (err) {
    res.status(500).json({ error: 'Failed to report incident' });
  }
});

// PUT update incident status / resolution
router.put('/:id', async (req, res) => {
  try {
    const { status, resolution_notes } = req.body;
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { status, resolution_notes },
      { new: true }
    );
    if (!incident) return res.status(404).json({ error: 'Incident not found' });

    await AuditLog.create({
      action: 'UPDATE_INCIDENT',
      module: 'Lost & Damaged',
      details: `Incident ${incident._id} marked as ${status}`
    });

    res.json(incident);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update incident' });
  }
});

module.exports = router;
