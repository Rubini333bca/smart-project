import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function Maintenance() {

  const [records, setRecords] = useState([]);

  const [form, setForm] = useState({
    assetName: '',
    assetId: '',
    issue: '',
    status: 'Pending',
    priority: 'Medium',
    technician: '',
    date: ''
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.assetName || !form.assetId || !form.issue) {
      return alert("Fill all fields");
    }

    if (editIndex !== null) {
      const updated = [...records];
      updated[editIndex] = form;
      setRecords(updated);
      setEditIndex(null);
    } else {
      setRecords([...records, form]);
    }

    setForm({
      assetName: '',
      assetId: '',
      issue: '',
      status: 'Pending',
      priority: 'Medium',
      technician: '',
      date: ''
    });
  };

  const handleEdit = (index) => {
    setForm(records[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = records.filter((_, i) => i !== index);
    setRecords(updated);
  };

  const handleClear = () => {
    setForm({
      assetName: '',
      assetId: '',
      issue: '',
      status: 'Pending',
      priority: 'Medium',
      technician: '',
      date: ''
    });
    setEditIndex(null);
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />

      <div style={{ padding: '20px', width: '100%' }}>
        <h2>Maintenance Module 🔧</h2>

        {/* FORM */}
        <input name="assetName" placeholder="Asset Name" value={form.assetName} onChange={handleChange} /><br />

        <input name="assetId" placeholder="Asset ID" value={form.assetId} onChange={handleChange} /><br />

        <input name="issue" placeholder="Issue / Problem" value={form.issue} onChange={handleChange} /><br />

        {/* Priority */}
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select><br />

        {/* Technician */}
        <input name="technician" placeholder="Technician Name" value={form.technician} onChange={handleChange} /><br />

        {/* Status */}
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Completed</option>
        </select><br />

        <input type="date" name="date" value={form.date} onChange={handleChange} /><br /><br />

        <button onClick={handleSubmit}>
          {editIndex !== null ? 'Update Record' : 'Add Request'}
        </button>

        <button onClick={handleClear} style={{ marginLeft: '10px' }}>
          Clear
        </button>

        {/* TABLE */}
        <h3>Service History 🧾</h3>

        <table border="1" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Asset</th>
              <th>Asset ID</th>
              <th>Issue</th>
              <th>Priority</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr><td colSpan="9">No records</td></tr>
            ) : (
              records.map((r, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{r.assetName}</td>
                  <td>{r.assetId}</td>
                  <td>{r.issue}</td>
                  <td>{r.priority}</td>
                  <td>{r.technician}</td>
                  <td style={{
                    color: r.status === 'Pending' ? 'red' : 'green'
                  }}>
                    {r.status}
                  </td>
                  <td>{r.date}</td>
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