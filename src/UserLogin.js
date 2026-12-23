import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function UserLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await axios.post('https://ecommerce-backend-eosin-beta.vercel.app/user-login', { email, password });
      if (res.data.success) {
        localStorage.setItem('shopvibe_user', JSON.stringify(res.data.user));
        if (res.data.token) localStorage.setItem('shopvibe_token', res.data.token);
        window.dispatchEvent(new Event('shopvibe-update'));
        window.location.href = '/';
      } else {
        setErrorMsg(res.data.message || 'Invalid email or password');
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p>Login to your ShopVibe account</p>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="login-switch">
          Don&apos;t have an account? <Link to="/register">Create Account</Link>
        </p>

        <p className="login-switch">
          Are you an Admin? <Link to="/admin-login">Admin Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default UserLogin;
