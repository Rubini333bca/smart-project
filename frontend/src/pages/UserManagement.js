import React, { useEffect, useState } from 'react';
import API from '../api';
import Sidebar from '../components/Sidebar';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Staff',
    department: 'General',
    status: 'Active'
  });

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get('/users');
      setUsers(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load users. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      role: 'Staff',
      department: 'General',
      status: 'Active'
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.username.trim()) {
      setError('Username is required.');
      return;
    }
    if (!editingId && !formData.password.trim()) {
      setError('Password is required for new users.');
      return;
    }

    try {
      if (editingId) {
        await API.put(`/users/${editingId}`, formData);
        setSuccess('User updated successfully.');
      } else {
        await API.post('/users/add', formData);
        setSuccess('User created successfully.');
      }
      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed. Username may already exist.');
    }
  };

  const handleEdit = (user) => {
    setEditingId(user._id);
    setFormData({
      username: user.username || '',
      email: user.email || '',
      password: '',
      role: user.role || 'Staff',
      department: user.department || 'General',
      status: user.status || 'Active'
    });
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await API.delete(`/users/${id}`);
      setSuccess('User deleted successfully.');
      fetchUsers();
    } catch (err) {
      setError('Failed to delete user.');
    }
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      <Sidebar />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">User & Role Management</h2>
            <p className="text-muted mb-0">Manage system users, roles, and access status</p>
          </div>
          <span className="badge bg-primary fs-6">{users.length} Users</span>
        </div>

        {error && <div className="alert alert-danger alert-dismissible fade show">{error}</div>}
        {success && <div className="alert alert-success alert-dismissible fade show">{success}</div>}

        <div className="row g-4">
          {/* Form Card */}
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">
                {editingId ? 'Edit User' : 'Add New User'}
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Username *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder="e.g. john_doe"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">
                      Password {editingId ? '(Leave blank to keep current)' : '*'}
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter password"
                    />
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label">Role</label>
                      <select
                        className="form-select"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      >
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Staff">Staff</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Status</label>
                      <select
                        className="form-select"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      placeholder="e.g. IT, HR, Finance"
                    />
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary flex-grow-1">
                      {editingId ? 'Update User' : 'Create User'}
                    </button>
                    {editingId && (
                      <button type="button" className="btn btn-secondary" onClick={resetForm}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold py-3">Registered Users</div>
              <div className="card-body p-0">
                {loading ? (
                  <div className="p-4 text-center text-muted">Loading users...</div>
                ) : users.length === 0 ? (
                  <div className="p-4 text-center text-muted">No users found.</div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Username</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Department</th>
                          <th>Status</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id}>
                            <td className="fw-semibold">{u.username}</td>
                            <td>{u.email || '-'}</td>
                            <td>
                              <span className={`badge ${
                                u.role === 'Admin' ? 'bg-danger' :
                                u.role === 'Manager' ? 'bg-warning text-dark' : 'bg-info text-dark'
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td>{u.department || 'General'}</td>
                            <td>
                              <span className={`badge ${u.status === 'Inactive' ? 'bg-secondary' : 'bg-success'}`}>
                                {u.status || 'Active'}
                              </span>
                            </td>
                            <td className="text-end">
                              <button
                                className="btn btn-sm btn-outline-primary me-2"
                                onClick={() => handleEdit(u)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(u._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
