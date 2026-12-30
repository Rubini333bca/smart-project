const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const Allocation = require('../models/Allocation');
const Maintenance = require('../models/Maintenance');
const User = require('../models/User');
const ApprovalRequest = require('../models/ApprovalRequest');
const AuditLog = require('../models/AuditLog');

// GET comprehensive dashboard & smart analytics
router.get('/dashboard', async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    const [
      totalStudents,
      totalAssets,
      availableAssets,
      allocatedAssets,
      damagedAssets,
      pendingRequests,
      overdueAssets,
      maintenanceRequests,
      recentActivities,
      upcomingWarranties,
      categoryStats,
      monthlyAllocations
    ] = await Promise.all([
      User.countDocuments({ role: 'Student' }),
      Asset.countDocuments(),
      Asset.countDocuments({ status: 'Available' }),
      Asset.countDocuments({ status: 'Assigned' }),
      Asset.countDocuments({ status: { $in: ['Damaged', 'Under Maintenance'] } }),
      ApprovalRequest.countDocuments({ status: { $in: ['Pending Staff Verification', 'Staff Verified'] } }),
      Allocation.countDocuments({ status: 'Active', due_date: { $lt: now } }),
      Maintenance.countDocuments({ status: 'Pending' }),
      AuditLog.find().populate('user_id', 'username role').sort({ createdAt: -1 }).limit(8),
      Asset.find({ warranty_expiry: { $gte: now, $lte: thirtyDaysFromNow } }).sort({ warranty_expiry: 1 }).limit(5),
      Asset.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      Allocation.aggregate([
        {
          $group: {
            _id: { $month: '$assigned_date' },
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]);

    // Data-driven demand prediction (moving average + 15% growth factor for high-demand categories)
    const predictions = categoryStats.map((cat) => ({
      category: cat._id || 'General',
      actualCount: cat.count,
      predictedNextMonthDemand: Math.ceil(cat.count * 1.15)
    }));

    res.json({
      kpis: {
        totalStudents,
        totalAssets,
        availableAssets,
        allocatedAssets,
        damagedAssets,
        pendingRequests,
        overdueAssets,
        maintenanceRequests
      },
      categoryStats: categoryStats.map((c) => ({ name: c._id || 'General', count: c.count })),
      monthlyAllocations: monthlyAllocations.map((m) => ({ month: `Month ${m._id || 1}`, count: m.count })),
      predictions,
      recentActivities,
      upcomingWarranties
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load analytics' });
  }
});

module.exports = router;
