import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ asset_id: '', start_date: '', end_date: '', purpose: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = storedUser._id || storedUser.id || '000000000000000000000000';

  const loadData = async () => {
    try {
      const [resList, assetList] = await Promise.all([API.get('/reservations'), API.get('/assets')]);
      setReservations(resList.data);
      setAssets(assetList.data);
    } catch (err) {
      setError('Failed to load reservations.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await API.post('/reservations', { ...form, user_id: userId });
      setSuccess('Reservation requested successfully.');
      setForm({ asset_id: '', start_date: '', end_date: '', purpose: '' });
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create reservation.');
    }
  };

  const updateStatus = async (id, status) => {
    if (!window.confirm(`Mark this reservation as ${status}?`)) return;
    try {
      await API.put(`/reservations/${id}`, { status, reviewed_by: userId });
      setSuccess(`Reservation ${status}.`);
      loadData();
    } catch (err) {
      setError('Failed to update reservation.');
    }
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Asset Reservation</h2>
        <p className="text-muted mb-4">Request asset bookings with automatic double-booking prevention</p>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">New Reservation</div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Asset *</label>
                    <select
                      className="form-select"
                      value={form.asset_id}
                      onChange={(e) => setForm({ ...form, asset_id: e.target.value })}
                      required
                    >
                      <option value="">Select Asset</option>
                      {assets.map((a) => (
                        <option key={a._id} value={a._id}>{a.asset_name} ({a.status})</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Start Date *</label>
                    <input
                      type="date"
                      className="form-control"
                      value={form.start_date}
                      onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">End Date *</label>
                    <input
                      type="date"
                      className="form-control"
                      value={form.end_date}
                      onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Purpose</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      value={form.purpose}
                      onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Submit Reservation</button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Reservation History</div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Asset</th>
                      <th>Dates</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r) => (
                      <tr key={r._id}>
                        <td className="fw-semibold">{r.asset_id?.asset_name || 'Asset'}</td>
                        <td>
                          {new Date(r.start_date).toLocaleDateString()} - {new Date(r.end_date).toLocaleDateString()}
                        </td>
                        <td>
                          <span className={`badge ${
                            r.status === 'Approved' ? 'bg-success' :
                            r.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'
                          }`}>{r.status}</span>
                        </td>
                        <td className="text-end">
                          {r.status === 'Pending' && (
                            <>
                              <button className="btn btn-sm btn-success me-1" onClick={() => updateStatus(r._id, 'Approved')}>Approve</button>
                              <button className="btn btn-sm btn-danger" onClick={() => updateStatus(r._id, 'Rejected')}>Reject</button>
                            </>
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
