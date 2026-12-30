import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1'];

export default function Reports() {
  const [assets, setAssets] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        setLoading(true);
        const [assetsRes, maintRes] = await Promise.all([
          API.get('/reports/assets'),
          API.get('/reports/maintenance')
        ]);
        setAssets(assetsRes.data);
        setMaintenance(maintRes.data);
        setError('');
      } catch (err) {
        setError('Failed to load report data. Please ensure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchReportData();
  }, []);

  // Category breakdown
  const categoryData = Object.entries(
    assets.reduce((acc, item) => {
      const cat = item.category || 'Uncategorized';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, count]) => ({ name, count }));

  // Status breakdown
  const statusData = Object.entries(
    assets.reduce((acc, item) => {
      const st = item.status || 'Available';
      acc[st] = (acc[st] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const exportToExcel = () => {
    const rows = assets.map((a) => ({
      'Asset Name': a.asset_name,
      Category: a.category,
      'Serial Number': a.serial_number || '-',
      Status: a.status,
      Location: a.location || '-',
      'Purchase Date': a.purchase_date ? new Date(a.purchase_date).toLocaleDateString() : '-',
      'Warranty Expiry': a.warranty_expiry ? new Date(a.warranty_expiry).toLocaleDateString() : '-'
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Assets Report');
    XLSX.writeFile(wb, 'SmartAMS_Assets_Report.xlsx');
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Smart Asset Management - Assets Report', 14, 18);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 25);

    autoTable(doc, {
      startY: 32,
      head: [['Asset Name', 'Category', 'Status', 'Location', 'Warranty Expiry']],
      body: assets.map((a) => [
        a.asset_name,
        a.category,
        a.status,
        a.location || '-',
        a.warranty_expiry ? new Date(a.warranty_expiry).toLocaleDateString() : '-'
      ])
    });
    doc.save('SmartAMS_Assets_Report.pdf');
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Advanced Reports & Analytics</h2>
            <p className="text-muted mb-0">Asset distribution, maintenance summary, and exports</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={exportToExcel} disabled={assets.length === 0}>
              Export Excel
            </button>
            <button className="btn btn-danger" onClick={exportToPDF} disabled={assets.length === 0}>
              Export PDF
            </button>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="p-5 text-center text-muted">Loading analytics...</div>
        ) : (
          <>
            {/* Charts */}
            <div className="row g-4 mb-4">
              <div className="col-12 col-lg-6">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-header bg-white fw-bold py-3">Assets by Category</div>
                  <div className="card-body" style={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#0d6efd" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-6">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-header bg-white fw-bold py-3">Assets by Status</div>
                  <div className="card-body" style={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          label
                        >
                          {statusData.map((_, idx) => (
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
            </div>

            {/* Maintenance Summary Table */}
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">
                Maintenance History ({maintenance.length})
              </div>
              <div className="card-body p-0">
                {maintenance.length === 0 ? (
                  <div className="p-4 text-center text-muted">No maintenance records found.</div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Asset</th>
                          <th>Issue</th>
                          <th>Status</th>
                          <th>Repair Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {maintenance.map((m) => (
                          <tr key={m._id}>
                            <td className="fw-semibold">{m.asset_id?.asset_name || 'Unknown'}</td>
                            <td>{m.issue}</td>
                            <td>
                              <span className={`badge ${m.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                {m.status}
                              </span>
                            </td>
                            <td>{m.repair_date ? new Date(m.repair_date).toLocaleDateString() : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
