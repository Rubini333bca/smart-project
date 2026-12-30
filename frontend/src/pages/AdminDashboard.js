import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';

const COLORS = ['#28a745', '#0d6efd', '#dc3545', '#ffc107'];

export default function AdminDashboard() {
  const [assets, setAssets] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [assetsRes, notifRes] = await Promise.all([
          API.get('/assets'),
          API.get('/notifications')
        ]);
        setAssets(assetsRes.data);
        setNotifications(notifRes.data);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  const totalAssets = assets.length;
  const available = assets.filter((a) => a.status === 'Available').length;
  const assigned = assets.filter((a) => a.status === 'Assigned').length;
  const damaged = assets.filter((a) => a.status === 'Damaged' || a.status === 'Under Maintenance').length;

  const pieData = [
    { name: 'Available', value: available },
    { name: 'Assigned', value: assigned },
    { name: 'Damaged / Maint.', value: damaged }
  ];

  const barData = [
    { name: 'Available', count: available },
    { name: 'Assigned', count: assigned },
    { name: 'Damaged', count: damaged }
  ];

  const glassStyle = {
    background: 'rgba(255, 255, 255, 0.14)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '20px',
    color: 'white',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      <div
        style={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          backgroundImage: "url('/dashboard-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(6px)',
          zIndex: -2
        }}
      />
      <div
        style={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          background: 'rgba(15, 23, 42, 0.72)',
          zIndex: -1
        }}
      />

      <div className="d-flex flex-column flex-md-row min-vh-100">
        <Sidebar />
        <div className="flex-grow-1 p-3 p-md-4 text-white">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">Smart Asset Dashboard</h2>
              <p className="text-light opacity-75 mb-0">Real-time overview, alerts, and asset tracking</p>
            </div>
            <span className="badge bg-info text-dark fs-6">
              {notifications.length} Active Alerts
            </span>
          </div>

          {loading ? (
            <div className="text-center py-5">Loading dashboard metrics...</div>
          ) : (
            <>
              {/* KPI Cards */}
              <div className="row g-3 mb-4">
                <div className="col-6 col-lg-3">
                  <div style={glassStyle}>
                    <div className="small text-uppercase opacity-75">Total Assets</div>
                    <div className="fs-2 fw-bold">{totalAssets}</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div style={glassStyle}>
                    <div className="small text-uppercase opacity-75">Available</div>
                    <div className="fs-2 fw-bold text-success">{available}</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div style={glassStyle}>
                    <div className="small text-uppercase opacity-75">Assigned</div>
                    <div className="fs-2 fw-bold text-info">{assigned}</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div style={glassStyle}>
                    <div className="small text-uppercase opacity-75">Damaged / Maint.</div>
                    <div className="fs-2 fw-bold text-danger">{damaged}</div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="row g-4 mb-4">
                <div className="col-12 col-lg-6">
                  <div style={glassStyle}>
                    <h5 className="mb-3">Asset Status Distribution</h5>
                    <div style={{ height: 260 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                            {pieData.map((_, idx) => (
                              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div style={glassStyle}>
                    <h5 className="mb-3">Asset Count by Status</h5>
                    <div style={{ height: 260 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData}>
                          <XAxis dataKey="name" stroke="#fff" />
                          <YAxis stroke="#fff" allowDecimals={false} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notifications & QR Tracking */}
              <div className="row g-4">
                <div className="col-12 col-lg-6">
                  <div style={glassStyle}>
                    <h5 className="mb-3">Warranty & Maintenance Alerts</h5>
                    {notifications.length === 0 ? (
                      <p className="opacity-75 mb-0">No active alerts. All systems normal.</p>
                    ) : (
                      <div className="d-flex flex-column gap-2" style={{ maxHeight: 240, overflowY: 'auto' }}>
                        {notifications.map((n) => (
                          <div key={n.id} className={`alert alert-${n.type} py-2 px-3 mb-0`}>
                            <strong>{n.title}:</strong> {n.message}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div style={glassStyle}>
                    <h5 className="mb-3">Quick Asset QR Code Generator</h5>
                    <select
                      className="form-select mb-3"
                      value={selectedAsset?._id || ''}
                      onChange={(e) => setSelectedAsset(assets.find((a) => a._id === e.target.value) || null)}
                    >
                      <option value="">-- Select an Asset to Generate QR --</option>
                      {assets.map((a) => (
                        <option key={a._id} value={a._id}>
                          {a.asset_name} ({a.category})
                        </option>
                      ))}
                    </select>
                    {selectedAsset && (
                      <div className="d-flex align-items-center gap-3 bg-white text-dark p-3 rounded">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(
                            JSON.stringify({
                              id: selectedAsset._id,
                              name: selectedAsset.asset_name,
                              category: selectedAsset.category,
                              status: selectedAsset.status
                            })
                          )}`}
                          alt="Asset QR Code"
                          width={110}
                          height={110}
                        />
                        <div>
                          <div className="fw-bold">{selectedAsset.asset_name}</div>
                          <div className="small text-muted">Category: {selectedAsset.category}</div>
                          <div className="small text-muted">Status: {selectedAsset.status}</div>
                          <div className="small text-muted">ID: {selectedAsset._id}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
