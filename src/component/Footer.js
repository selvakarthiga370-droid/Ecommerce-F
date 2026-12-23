import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
  };

  return (
    <footer className="sv-footer">
      <div className="sv-footer-inner">
        <div className="sv-footer-brand">
          <Link to="/" className="sv-logo">
            <span className="sv-logo-shop">Shop</span>
            <span className="sv-logo-vibe">Vibe</span>
          </Link>
          <p>Your One Stop Shopping Destination</p>
        </div>

        <div className="sv-footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/category">Category</Link>
          <Link to="/orders">Orders</Link>
        </div>

        <div className="sv-footer-col">
          <h4>Customer Care</h4>
          <Link to="/shop">FAQ</Link>
          <Link to="/orders">Returns &amp; Refunds</Link>
          <Link to="/shop">Shipping Policy</Link>
          <Link to="/user-login">My Account</Link>
        </div>

        <div className="sv-footer-subscribe">
          <h4>Stay Connected</h4>
          <p>Subscribe to get latest updates</p>
          <div className="sv-subscribe-row">
            <form className="sv-subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            <div className="sv-socials">
              <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="X">
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
