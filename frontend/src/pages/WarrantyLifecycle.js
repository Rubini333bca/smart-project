import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function WarrantyLifecycle() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    API.get('/assets').then((res) => setAssets(res.data)).catch(console.error);
  }, []);

  const now = new Date();

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Warranty & Lifecycle Management</h2>
        <p className="text-muted mb-4">Monitor purchase cost, warranty coverage, and asset lifecycle stages</p>

        <div className="card shadow-sm border-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Asset</th>
                  <th>Purchase Date</th>
                  <th>Cost</th>
                  <th>Warranty Expiry</th>
                  <th>Lifecycle Stage</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((a) => {
                  const expired = a.warranty_expiry && new Date(a.warranty_expiry) < now;
                  return (
                    <tr key={a._id}>
                      <td className="fw-semibold">{a.asset_name}</td>
                      <td>{a.purchase_date ? new Date(a.purchase_date).toLocaleDateString() : '-'}</td>
                      <td>₹{a.purchase_cost || 0}</td>
                      <td>
                        {a.warranty_expiry ? (
                          <span className={`badge ${expired ? 'bg-danger' : 'bg-success'}`}>
                            {new Date(a.warranty_expiry).toLocaleDateString()} {expired ? '(Expired)' : ''}
                          </span>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td><span className="badge bg-info text-dark">{a.lifecycle_stage || 'Active'}</span></td>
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
