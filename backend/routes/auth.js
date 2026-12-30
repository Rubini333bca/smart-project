const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) {
      return res.status(400).json({ msg: 'Username/email and password are required' });
    }

    const user = await User.findOne({
      $or: [{ username: username.trim() }, { email: username.trim().toLowerCase() }]
    });
    if (!user) return res.status(400).json({ msg: 'User not found' });

    if (role && user.role !== role) {
      return res.status(400).json({ msg: 'Invalid role selected for this account' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'supersecretkey',
      { expiresIn: '1h' }
    );

    res.json({
      token,
      role: user.role,
      user: {
        _id: user._id,
        username: user.username,
        role: user.role,
        department: user.department
      }
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error during login' });
  }
});

module.exports = router;