const express = require('express');
const router = express.Router();
const AuditLog = require('../models/AuditLog');

// GET audit logs
router.get('/', async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .populate('user_id', 'username role')
      .sort({ createdAt: -1 })
      .limit(200);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

// POST create audit log entry
router.post('/', async (req, res) => {
  try {
    const log = new AuditLog(req.body);
    await log.save();
    res.status(201).json(log);
  } catch (err) {
    res.status(400).json({ error: 'Failed to record audit log' });
  }
});

module.exports = router;
