import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await API.get('/assets');
      setAssets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete this asset?')) return;
    try {
      await API.delete(`/assets/${id}`);
      fetchAssets();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = assets.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="p-4 w-100">
        <h2>Asset List</h2>
        <div className="mb-3 d-flex justify-content-between">
          <input
            type="text"
            placeholder="Search assets..."
            className="form-control w-50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/assets/add" className="btn btn-primary">Add Asset</Link>
        </div>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Cost</th>
              <th>Purchase Date</th>
              <th>Condition</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a._id}>
                <td>{a.name}</td>
                <td>{a.category}</td>
                <td>{a.cost}</td>
                <td>{new Date(a.purchaseDate).toLocaleDateString()}</td>
                <td>{a.condition}</td>
                <td>{a.status}</td>
                <td>
                  <Link to={`/assets/edit/${a._id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                  <button onClick={() => handleDelete(a._id)} className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}