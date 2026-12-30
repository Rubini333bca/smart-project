import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function ReturnsOverdue() {
  const [allocations, setAllocations] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    API.get('/allocation').then((res) => setAllocations(res.data)).catch(console.error);
  }, []);

  const now = new Date();
  const isOverdue = (a) => a.status !== 'Returned' && a.due_date && new Date(a.due_date) < now;

  const filtered = allocations.filter((a) => {
    if (filter === 'Overdue') return isOverdue(a);
    if (filter === 'Pending') return a.status !== 'Returned';
    if (filter === 'Returned') return a.status === 'Returned';
    return true;
  });

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Return & Overdue Management</h2>
            <p className="text-muted mb-0">Track pending returns and automatically flag overdue assets</p>
          </div>
          <div className="btn-group">
            {['All', 'Pending', 'Overdue', 'Returned'].map((tab) => (
              <button
                key={tab}
                className={`btn btn-sm ${filter === tab ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="card shadow-sm border-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Asset</th>
                  <th>Assigned Date</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => {
                  const overdue = isOverdue(a);
                  return (
                    <tr key={a._id}>
                      <td className="fw-semibold">{a.asset_id?.asset_name || 'Asset'}</td>
                      <td>{a.assigned_date ? new Date(a.assigned_date).toLocaleDateString() : '-'}</td>
                      <td>{a.due_date ? new Date(a.due_date).toLocaleDateString() : 'Not Set'}</td>
                      <td>
                        <span className={`badge ${
                          overdue ? 'bg-danger' : a.status === 'Returned' ? 'bg-success' : 'bg-warning text-dark'
                        }`}>
                          {overdue ? 'Overdue' : a.status || 'Active'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
