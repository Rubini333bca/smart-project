import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function LostDamaged() {
  const [incidents, setIncidents] = useState([]);
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ asset_id: '', type: 'Damaged', description: '', image_url: '' });
  const [msg, setMsg] = useState('');

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = storedUser._id || storedUser.id || '000000000000000000000000';

  const loadData = async () => {
    const [incRes, assetRes] = await Promise.all([API.get('/incidents'), API.get('/assets')]);
    setIncidents(incRes.data);
    setAssets(assetRes.data);
  };

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/incidents', { ...form, reported_by: userId });
    setMsg('Incident reported successfully.');
    setForm({ asset_id: '', type: 'Damaged', description: '', image_url: '' });
    loadData();
  };

  const updateStatus = async (id, status) => {
    await API.put(`/incidents/${id}`, { status });
    loadData();
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Lost & Damaged Asset Management</h2>
        <p className="text-muted mb-4">Report lost/damaged assets and track admin verification</p>
        {msg && <div className="alert alert-success">{msg}</div>}

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Report Incident</div>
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
                    <label className="form-label">Type *</label>
                    <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                      <option value="Damaged">Damaged</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Supporting Image URL</label>
                    <input type="url" className="form-control" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description *</label>
                    <textarea className="form-control" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-danger w-100">Submit Report</button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Incident Reports</div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Asset</th>
                      <th>Type</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {incidents.map((i) => (
                      <tr key={i._id}>
                        <td className="fw-semibold">{i.asset_id?.asset_name || 'Asset'}</td>
                        <td><span className={`badge ${i.type === 'Lost' ? 'bg-dark' : 'bg-danger'}`}>{i.type}</span></td>
                        <td>{i.description}</td>
                        <td><span className="badge bg-warning text-dark">{i.status}</span></td>
                        <td className="text-end">
                          {i.status !== 'Resolved' && (
                            <button className="btn btn-sm btn-success" onClick={() => updateStatus(i._id, 'Resolved')}>Resolve</button>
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
