const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const Asset = require('../models/Asset');
const AuditLog = require('../models/AuditLog');

// GET all reservations
router.get('/', async (req, res) => {
  try {
    const filter = req.query.user_id ? { user_id: req.query.user_id } : {};
    const list = await Reservation.find(filter)
      .populate('asset_id', 'asset_name category status')
      .populate('user_id', 'username role department')
      .sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

// POST create reservation (prevents double booking)
router.post('/', async (req, res) => {
  try {
    const { asset_id, user_id, start_date, end_date, purpose } = req.body;
    if (!asset_id || !user_id || !start_date || !end_date) {
      return res.status(400).json({ error: 'All required fields must be provided.' });
    }
    if (new Date(start_date) > new Date(end_date)) {
      return res.status(400).json({ error: 'End date must be after start date.' });
    }

    const asset = await Asset.findById(asset_id);
    if (!asset) return res.status(404).json({ error: 'Asset not found.' });

    // Check overlapping approved or pending reservations
    const conflict = await Reservation.findOne({
      asset_id,
      status: { $in: ['Pending', 'Approved'] },
      $or: [
        { start_date: { $lte: new Date(end_date) }, end_date: { $gte: new Date(start_date) } }
      ]
    });

    if (conflict) {
      return res.status(409).json({ error: 'Asset is already reserved for the selected dates.' });
    }

    const reservation = new Reservation({ asset_id, user_id, start_date, end_date, purpose });
    await reservation.save();

    await AuditLog.create({
      user_id,
      action: 'CREATE_RESERVATION',
      module: 'Reservations',
      details: `Requested reservation for ${asset.asset_name}`
    });

    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

// PUT approve/reject/cancel reservation
router.put('/:id', async (req, res) => {
  try {
    const { status, reviewed_by } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status, reviewed_by },
      { new: true }
    ).populate('asset_id', 'asset_name');

    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });

    await AuditLog.create({
      user_id: reviewed_by,
      action: `RESERVATION_${status.toUpperCase()}`,
      module: 'Reservations',
      details: `Reservation ${status} for ${reservation.asset_id?.asset_name || 'Asset'}`
    });

    res.json(reservation);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update reservation' });
  }
});

module.exports = router;
