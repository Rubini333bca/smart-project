import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Allocation from './pages/Allocation';
import UserManagement from './pages/UserManagement';
import Maintenance from './pages/Maintenance';
import AssetControl from './pages/AssetControl';
import Reports from './pages/Reports';
import QRTracking from './pages/QRTracking';
import Reservations from './pages/Reservations';
import ReturnsOverdue from './pages/ReturnsOverdue';
import WarrantyLifecycle from './pages/WarrantyLifecycle';
import LostDamaged from './pages/LostDamaged';
import SmartAnalytics from './pages/SmartAnalytics';
import ApprovalWorkflow from './pages/ApprovalWorkflow';
import AuditLogs from './pages/AuditLogs';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/allocation" element={<Allocation />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/assets" element={<AssetControl />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/qr-tracking" element={<QRTracking />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/returns-overdue" element={<ReturnsOverdue />} />
        <Route path="/warranty-lifecycle" element={<WarrantyLifecycle />} />
        <Route path="/lost-damaged" element={<LostDamaged />} />
        <Route path="/smart-analytics" element={<SmartAnalytics />} />
        <Route path="/approvals" element={<ApprovalWorkflow />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
      </Routes>
    </Router>
  );
}
