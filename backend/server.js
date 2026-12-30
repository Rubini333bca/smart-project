const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartams';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const { verifyToken, requireRole } = require('./middleware/auth');

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', verifyToken, requireRole('Super Admin', 'Admin'), require('./routes/users'));
app.use('/api/assets', verifyToken, require('./routes/assets'));
app.use('/api/allocation', verifyToken, require('./routes/allocation'));
app.use('/api/maintenance', verifyToken, require('./routes/maintenance'));
app.use('/api/reports', verifyToken, require('./routes/reports'));
app.use('/api/notifications', verifyToken, require('./routes/notifications'));
app.use('/api/reservations', verifyToken, require('./routes/reservations'));
app.use('/api/incidents', verifyToken, require('./routes/incidents'));
app.use('/api/approvals', verifyToken, require('./routes/approvals'));
app.use('/api/audit-logs', verifyToken, require('./routes/auditLogs'));
app.use('/api/analytics', verifyToken, require('./routes/analytics'));

// Health check route
app.get('/', (req, res) => {
  res.send('Smart Asset Management API Running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});