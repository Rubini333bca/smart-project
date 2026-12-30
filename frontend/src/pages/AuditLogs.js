import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    API.get('/audit-logs').then((res) => setLogs(res.data)).catch(console.error);
  }, []);

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Audit Logs & Activity Tracking</h2>
        <p className="text-muted mb-4">Complete system activity trail with timestamps and module details</p>

        <div className="card shadow-sm border-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Timestamp</th>
                  <th>Module</th>
                  <th>Action</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log._id}>
                    <td>{new Date(log.createdAt).toLocaleString()}</td>
                    <td><span className="badge bg-primary">{log.module}</span></td>
                    <td className="fw-semibold">{log.action}</td>
                    <td>{log.details || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
