import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function AssetControl() {

  // ✅ STATE
  const [assets, setAssets] = useState([]);

  const [assetForm, setAssetForm] = useState({
    name: '',
    assetId: '',
    category: 'Computer',
    status: 'Available',
    assignedTo: ''
  });

  const [editIndex, setEditIndex] = useState(null);

  // ✅ HANDLE CHANGE
  const handleChange = (e) => {
    setAssetForm({ ...assetForm, [e.target.name]: e.target.value });
  };

  // ✅ ADD / UPDATE
  const handleAddAsset = () => {

    if (!assetForm.name || !assetForm.assetId) {
      return alert("Please fill all fields");
    }

    if (editIndex !== null) {
      const updated = [...assets];
      updated[editIndex] = assetForm;
      setAssets(updated);
      setEditIndex(null);
    } else {
      setAssets([...assets, assetForm]);
    }

    // reset form
    setAssetForm({
      name: '',
      assetId: '',
      category: 'Computer',
      status: 'Available',
      assignedTo: ''
    });
  };

  // ✅ EDIT
  const handleEdit = (index) => {
    setAssetForm(assets[index]);
    setEditIndex(index);
  };

  // ✅ DELETE
  const handleDelete = (index) => {
    const updated = assets.filter((_, i) => i !== index);
    setAssets(updated);
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />

      <div style={{ padding: '20px', width: '100%' }}>
        <h2>Asset Management 🖥️</h2>

        {/* 🔹 FORM */}
        <input
          name="name"
          placeholder="Asset Name"
          value={assetForm.name}
          onChange={handleChange}
        /><br />

        <input
          name="assetId"
          placeholder="Asset ID"
          value={assetForm.assetId}
          onChange={handleChange}
        /><br />

        {/* ✅ CATEGORY */}
        <select
          name="category"
          value={assetForm.category}
          onChange={handleChange}
        >
          <option>Computer</option>
          <option>Lab Equipment</option>
          <option>Furniture</option>
        </select><br />

        {/* STATUS */}
        <select
          name="status"
          value={assetForm.status}
          onChange={handleChange}
        >
          <option>Available</option>
          <option>In Use</option>
          <option>Damaged</option>
        </select><br />

        <input
          name="assignedTo"
          placeholder="Assigned To"
          value={assetForm.assignedTo}
          onChange={handleChange}
        /><br /><br />

        <button onClick={handleAddAsset}>
          {editIndex !== null ? 'Update Asset' : 'Add Asset'}
        </button>

        {/* 🔹 TABLE */}
        <h3>Asset List</h3>

        <table border="1" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Asset ID</th>
              <th>Category</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {assets.length === 0 ? (
              <tr>
                <td colSpan="7">No assets</td>
              </tr>
            ) : (
              assets.map((asset, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{asset.name}</td>
                  <td>{asset.assetId}</td>
                  <td>{asset.category}</td>
                  <td>{asset.status}</td>
                  <td>{asset.assignedTo}</td>
                  <td>
                    <button onClick={() => handleEdit(index)}>Edit</button>
                    <button onClick={() => handleDelete(index)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}