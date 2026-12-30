import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api';

export default function AddEditAsset() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [asset, setAsset] = useState({
    name: '',
    category: '',
    cost: '',
    purchaseDate: '',
    condition: 'Good',
    status: 'Available'
  });

  useEffect(() => {
    if (id) fetchAsset();
  }, [id]);

  const fetchAsset = async () => {
    try {
      const res = await API.get('/assets');
      const a = res.data.find(item => item._id === id);
      if (a) setAsset(a);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = e => {
    setAsset({ ...asset, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (id) await API.put(`/assets/${id}`, asset);
      else await API.post('/assets', asset);
      navigate('/assets');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="p-4 w-100">
        <h2>{id ? 'Edit Asset' : 'Add Asset'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input type="text" name="name" className="form-control" value={asset.name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Category</label>
            <input type="text" name="category" className="form-control" value={asset.category} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Cost</label>
            <input type="number" name="cost" className="form-control" value={asset.cost} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Purchase Date</label>
            <input type="date" name="purchaseDate" className="form-control" value={asset.purchaseDate?.split('T')[0] || ''} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Condition</label>
            <select name="condition" className="form-control" value={asset.condition} onChange={handleChange}>
              <option>Good</option>
              <option>Average</option>
              <option>Poor</option>
            </select>
          </div>
          <div className="mb-3">
            <label>Status</label>
            <select name="status" className="form-control" value={asset.status} onChange={handleChange}>
              <option>Available</option>
              <option>In Use</option>
              <option>Maintenance</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">{id ? 'Update' : 'Add'}</button>
        </form>
      </div>
    </div>
  );
}