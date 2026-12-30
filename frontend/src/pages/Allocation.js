import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function Allocation() {

  // 👉 Allocation list (history)
  const [allocations, setAllocations] = useState([]);

  // 👉 Form data
  const [form, setForm] = useState({
    assetName: '',
    assetId: '',
    assignedTo: '',
    department: 'CSE',
    type: 'Staff',
    date: ''
  });

  const [editIndex, setEditIndex] = useState(null);

  // 👉 Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 👉 Add / Update Allocation
  const handleSubmit = () => {

    if (!form.assetName || !form.assetId || !form.assignedTo) {
      return alert("Fill all fields");
    }

    if (editIndex !== null) {
      const updated = [...allocations];
      updated[editIndex] = form;
      setAllocations(updated);
      setEditIndex(null);
    } else {
      setAllocations([...allocations, form]);
    }

    // reset
    setForm({
      assetName: '',
      assetId: '',
      assignedTo: '',
      department: 'CSE',
      type: 'Staff',
      date: ''
    });
  };

  // 👉 Edit
  const handleEdit = (index) => {
    setForm(allocations[index]);
    setEditIndex(index);
  };

  // 👉 Delete
  const handleDelete = (index) => {
    const updated = allocations.filter((_, i) => i !== index);
    setAllocations(updated);
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />

      <div style={{ padding: '20px', width: '100%' }}>
        <h2>Asset Allocation 🔄</h2>

        {/* FORM */}
        <input
          name="assetName"
          placeholder="Asset Name"
          value={form.assetName}
          onChange={handleChange}
        /><br />

        <input
          name="assetId"
          placeholder="Asset ID"
          value={form.assetId}
          onChange={handleChange}
        /><br />

        <input
          name="assignedTo"
          placeholder="Assigned To (Name)"
          value={form.assignedTo}
          onChange={handleChange}
        /><br />

        {/* Department */}
        <select name="department" value={form.department} onChange={handleChange}>
          <option>CSE</option>
          <option>ECE</option>
          <option>MECH</option>
        </select><br />

        {/* Staff / Lab */}
        <select name="type" value={form.type} onChange={handleChange}>
          <option>Staff</option>
          <option>Lab</option>
        </select><br />

        {/* Date */}
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        /><br /><br />

        <button onClick={handleSubmit}>
          {editIndex !== null ? 'Update Allocation' : 'Assign Asset'}
        </button>

        {/* TABLE */}
        <h3>Allocation History 📜</h3>

        <table border="1" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Asset</th>
              <th>Asset ID</th>
              <th>Assigned To</th>
              <th>Department</th>
              <th>Type</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allocations.length === 0 ? (
              <tr><td colSpan="8">No records</td></tr>
            ) : (
              allocations.map((a, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{a.assetName}</td>
                  <td>{a.assetId}</td>
                  <td>{a.assignedTo}</td>
                  <td>{a.department}</td>
                  <td>{a.type}</td>
                  <td>{a.date}</td>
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