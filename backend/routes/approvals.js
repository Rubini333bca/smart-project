const express = require('express');
const router = express.Router();
const ApprovalRequest = require('../models/ApprovalRequest');
const AuditLog = require('../models/AuditLog');

// GET all approval requests
router.get('/', async (req, res) => {
  try {
    const filter = req.query.student_id ? { student_id: req.query.student_id } : {};
    const requests = await ApprovalRequest.find(filter)
      .populate('asset_id', 'asset_name category status')
      .populate('student_id', 'username department')
      .populate('staff_verified_by', 'username')
      .populate('admin_approved_by', 'username')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch approval requests' });
  }
});

// POST student submits asset request
router.post('/', async (req, res) => {
  try {
    const { asset_id, student_id, reason, needed_until } = req.body;
    if (!asset_id || !student_id || !reason) {
      return res.status(400).json({ error: 'Asset, student, and reason are required.' });
    }
    const request = new ApprovalRequest({ asset_id, student_id, reason, needed_until });
    await request.save();

    await AuditLog.create({
      user_id: student_id,
      action: 'SUBMIT_APPROVAL_REQUEST',
      module: 'Approval Workflow',
      details: `Student requested asset ${asset_id}`
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit request' });
  }
});

// PUT staff verify or admin approve/reject
router.put('/:id', async (req, res) => {
  try {
    const { status, staff_verified_by, admin_approved_by, remarks } = req.body;
    const update = { status, remarks };
    if (staff_verified_by) update.staff_verified_by = staff_verified_by;
    if (admin_approved_by) update.admin_approved_by = admin_approved_by;

    const request = await ApprovalRequest.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!request) return res.status(404).json({ error: 'Request not found' });

    await AuditLog.create({
      user_id: admin_approved_by || staff_verified_by,
      action: `APPROVAL_${status.toUpperCase().replace(/\s+/g, '_')}`,
      module: 'Approval Workflow',
      details: `Request ${request._id} updated to ${status}`
    });

    res.json(request);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update approval request' });
  }
});

module.exports = router;
