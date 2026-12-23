import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/admin-login', { email, password });
      if (res.data.success) {
        localStorage.setItem('shopvibe_user', JSON.stringify(res.data.user));
        if (res.data.token) localStorage.setItem('shopvibe_token', res.data.token);
        window.dispatchEvent(new Event('shopvibe-update'));
        window.location.href = '/addproduct';
      } else {
        setErrorMsg(res.data.message || 'Admin Login Failed');
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Admin Login Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box admin-login-box">
        <h2>Admin Login</h2>
        <p>Login to manage your ShopVibe store</p>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <form onSubmit={handleLogin}>
          <label>Admin Email</label>
          <input
            type="email"
            placeholder="admin@shopvibe.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Admin Login'}
          </button>
        </form>

        <p className="login-switch">
          Are you a Customer? <Link to="/user-login">User Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default AdminLogin;