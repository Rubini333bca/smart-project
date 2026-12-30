import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Admin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username/email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await API.post('/auth/login', { username, password, role });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('role', res.data.role);

      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        background: "url('/bg.jpg') no-repeat center center/cover",
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          background: 'rgba(0,0,0,0.7)',
          padding: '30px',
          borderRadius: '10px',
          width: '320px',
          textAlign: 'center',
          color: 'white'
        }}
      >
        {/* Logo */}
        <img
          src="/logo.png"
          alt="logo"
          style={{ width: '100px', marginBottom: '10px' }}
        />

        <h3>Smart College Asset Management System</h3>

        {error && <div className="alert alert-danger py-2 my-2">{error}</div>}

        {/* Username */}
        <input
          type="text"
          placeholder="Username / Email"
          className="form-control my-2"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="form-control my-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Role */}
        <select
          className="form-control my-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Admin</option>
          <option>Staff</option>
          <option>Student</option>
        </select>

        {/* Login button */}
        <button className="btn btn-success w-100 mt-3" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {/* Forgot password */}
        <p style={{ marginTop: '10px', fontSize: '14px' }}>
          <a href="#" style={{ color: '#ccc' }}>
            Forgot Password?
          </a>
        </p>
      </form>
    </div>
  );
}