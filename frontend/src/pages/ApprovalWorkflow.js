import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function ApprovalWorkflow() {
  const [requests, setRequests] = useState([]);
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ asset_id: '', reason: '', needed_until: '' });

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = storedUser._id || storedUser.id || '000000000000000000000000';

  const loadData = async () => {
    const [reqRes, assetRes] = await Promise.all([API.get('/approvals'), API.get('/assets')]);
    setRequests(reqRes.data);
    setAssets(assetRes.data);
  };

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/approvals', { ...form, student_id: userId });
    setForm({ asset_id: '', reason: '', needed_until: '' });
    loadData();
  };

  const updateStatus = async (id, status) => {
    await API.put(`/approvals/${id}`, { status });
    loadData();
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Approval Workflow</h2>
        <p className="text-muted mb-4">Student Request &rarr; Staff Verification &rarr; Admin Approval</p>

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Submit Asset Request</div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Asset *</label>
                    <select className="form-select" value={form.asset_id} onChange={(e) => setForm({ ...form, asset_id: e.target.value })} required>
                      <option value="">Select Asset</option>
                      {assets.map((a) => <option key={a._id} value={a._id}>{a.asset_name}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Needed Until</label>
                    <input type="date" className="form-control" value={form.needed_until} onChange={(e) => setForm({ ...form, needed_until: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Reason *</label>
                    <textarea className="form-control" rows="3" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Submit Request</button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Approval Queue</div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Asset</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th className="text-end">Workflow Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((r) => (
                      <tr key={r._id}>
                        <td className="fw-semibold">{r.asset_id?.asset_name || 'Asset'}</td>
                        <td>{r.reason}</td>
                        <td><span className="badge bg-info text-dark">{r.status}</span></td>
                        <td className="text-end">
                          {r.status === 'Pending Staff Verification' && (
                            <button className="btn btn-sm btn-warning me-1" onClick={() => updateStatus(r._id, 'Staff Verified')}>Verify</button>
                          )}
                          {r.status === 'Staff Verified' && (
                            <button className="btn btn-sm btn-success me-1" onClick={() => updateStatus(r._id, 'Admin Approved')}>Approve</button>
                          )}
                          {r.status !== 'Admin Approved' && r.status !== 'Rejected' && (
                            <button className="btn btn-sm btn-danger" onClick={() => updateStatus(r._id, 'Rejected')}>Reject</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
