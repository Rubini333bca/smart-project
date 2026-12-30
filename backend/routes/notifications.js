const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const Maintenance = require('../models/Maintenance');

// GET smart notifications (warranty expiry & pending maintenance)
router.get('/', async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    const expiringAssets = await Asset.find({
      warranty_expiry: { $ne: null, $lte: thirtyDaysFromNow }
    }).sort({ warranty_expiry: 1 });

    const pendingMaintenance = await Maintenance.find({ status: 'Pending' })
      .populate('asset_id', 'asset_name category');

    const notifications = [];

    expiringAssets.forEach((asset) => {
      const isExpired = new Date(asset.warranty_expiry) < now;
      notifications.push({
        id: `warranty-${asset._id}`,
        type: isExpired ? 'danger' : 'warning',
        category: 'Warranty',
        title: isExpired ? 'Warranty Expired' : 'Warranty Expiring Soon',
        message: `${asset.asset_name} (${asset.category}) warranty ${isExpired ? 'expired on' : 'expires on'} ${new Date(asset.warranty_expiry).toLocaleDateString()}.`,
        date: asset.warranty_expiry
      });
    });

    pendingMaintenance.forEach((item) => {
      const assetName = item.asset_id ? item.asset_id.asset_name : 'Unknown Asset';
      notifications.push({
        id: `maint-${item._id}`,
        type: 'info',
        category: 'Maintenance',
        title: 'Pending Maintenance',
        message: `${assetName}: ${item.issue || 'Scheduled service required'}`,
        date: item.repair_date || item.createdAt
      });
    });

    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

module.exports = router;
