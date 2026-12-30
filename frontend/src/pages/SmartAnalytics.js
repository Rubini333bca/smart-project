import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

export default function SmartAnalytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get('/analytics/dashboard').then((res) => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <h2 className="fw-bold mb-1">Smart Analytics & Usage Prediction</h2>
        <p className="text-muted mb-4">Actual MongoDB usage statistics vs. data-driven next-month demand predictions</p>

        {!data ? (
          <div className="p-5 text-center text-muted">Loading analytics...</div>
        ) : (
          <div className="row g-4">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-header bg-white fw-bold py-3">
                  Actual Asset Count vs. Predicted Next-Month Demand (15% Growth Model)
                </div>
                <div className="card-body" style={{ height: 340 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.predictions}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="actualCount" name="Actual Assets" fill="#0d6efd" />
                      <Bar dataKey="predictedNextMonthDemand" name="Predicted Demand" fill="#20c997" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
