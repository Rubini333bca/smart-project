import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function QRTracking() {
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    API.get('/assets').then((res) => setAssets(res.data)).catch(console.error);
  }, []);

  const filtered = assets.filter(
    (a) =>
      a.asset_name?.toLowerCase().includes(search.toLowerCase()) ||
      a._id?.toLowerCase().includes(search.toLowerCase()) ||
      a.serial_number?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">QR Code Asset Tracking</h2>
        <p className="text-muted mb-4">Generate, search, and inspect unique asset QR codes</p>

        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Scan/Enter Asset ID, Name, or Serial Number..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Asset Name</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th className="text-end">QR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((a) => (
                      <tr key={a._id}>
                        <td className="fw-semibold">{a.asset_name}</td>
                        <td>{a.category}</td>
                        <td><span className="badge bg-secondary">{a.status}</span></td>
                        <td className="text-end">
                          <button className="btn btn-sm btn-primary" onClick={() => setSelected(a)}>
                            View QR
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="card shadow-sm border-0 text-center p-4">
              {selected ? (
                <>
                  <h5 className="fw-bold mb-3">{selected.asset_name}</h5>
                  <div className="d-flex justify-content-center mb-3">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                        JSON.stringify({ id: selected._id, name: selected.asset_name, status: selected.status })
                      )}`}
                      alt="Asset QR"
                      width={180}
                      height={180}
                    />
                  </div>
                  <p className="mb-1"><strong>ID:</strong> {selected._id}</p>
                  <p className="mb-1"><strong>Category:</strong> {selected.category}</p>
                  <p className="mb-1"><strong>Serial:</strong> {selected.serial_number || 'N/A'}</p>
                  <p className="mb-0"><strong>Location:</strong> {selected.location || 'Headquarters'}</p>
                </>
              ) : (
                <div className="text-muted py-5">Select an asset to view its QR code and tracking details.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
