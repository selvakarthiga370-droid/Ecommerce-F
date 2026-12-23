import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Header.css';
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingCart,
  FiMail,
  FiPhone,
  FiTruck,
  FiRefreshCw,
  FiLogOut,
  FiX
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const loadHeaderData = () => {
    let currentUser = null;
    try {
      const saved = localStorage.getItem('shopvibe_user');
      currentUser = saved ? JSON.parse(saved) : null;
    } catch (e) {
      currentUser = null;
    }
    setUser(currentUser);

    const userId = currentUser && currentUser._id ? currentUser._id : 'guest';

    axios
      .get(`http://localhost:5000/cart?userId=${userId}`)
      .then((res) => {
        const items = res.data || [];
        let total = 0;
        for (let i = 0; i < items.length; i++) {
          total += items[i].quantity || 1;
        }
        setCartCount(total);
      })
      .catch((err) => console.log(err));

    axios
      .get(`http://localhost:5000/wishlist?userId=${userId}`)
      .then((res) => {
        setWishlistCount((res.data || []).length);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadHeaderData();
    window.addEventListener('shopvibe-update', loadHeaderData);
    return () => window.removeEventListener('shopvibe-update', loadHeaderData);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('shopvibe_user');
    localStorage.removeItem('shopvibe_token');
    setUser(null);
    window.location.href = '/';
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchOpen(false);
      window.location.href = `/shop?search=${searchTerm.trim()}`;
    }
  };

  return (
    <header className="sv-header-wrapper">
      <div className="sv-topbar">
        <div className="sv-topbar-inner">
          <div className="sv-topbar-left">
            <span><FiMail /> support@shoppingmart.com</span>
            <span><FiPhone /> +91 9789225623</span>
          </div>
          <div className="sv-topbar-right">
            {/* eslint-disable-next-line jsx-a11y/no-distracting-elements */}
          <marquee> ... ungaloda existing marquee code ... </marquee>
         <marquee>  <span><FiTruck /> Free Shipping on Orders above ₹999</span>
            <span className="sv-topbar-divider">|</span>
            <span><FiRefreshCw /> Easy Returns</span></marquee>
          </div>
        </div>
      </div>

      <div className="sv-navbar">
        <div className="sv-navbar-inner">
          <Link to="/home" className="sv-logo">
            <span className="sv-logo-shop">Shop</span>
            <span className="sv-logo-vibe">Vibe</span>
          </Link>

          <nav className="sv-nav-links">
            <Link to="/home">HOME</Link>
            <Link to="/shop">SHOP</Link>
            <Link to="/category">CATEGORY</Link>
            <Link to="/orders">ORDERS</Link>
          </nav>

          <div className="sv-nav-actions">
            {searchOpen ? (
              <form className="sv-inline-search" onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit">
                  <FiSearch />
                </button>
                <button type="button" onClick={() => setSearchOpen(false)}>
                  <FiX />
                </button>
              </form>
            ) : (
              <button
                type="button"
                className="sv-icon-btn"
                onClick={() => setSearchOpen(true)}
                title="Search"
              >
                <FiSearch />
              </button>
            )}

            {user ? (
              <div className="sv-user-pill">
                <span className="sv-user-name">Hi, {user.name}</span>
                {user.role === 'admin' && (
                  <Link to="/addproduct" className="sv-add-prod-link">
                    + Product
                  </Link>
                )}
                <button
                  type="button"
                  className="sv-icon-btn"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <FiLogOut />
                </button>
              </div>
            ) : (
              <Link to="/user-login" className="sv-icon-btn" title="Login / Register">
                <FiUser />
              </Link>
            )}

            <Link to="/wishlist" className="sv-icon-btn sv-badge-wrap" title="Wishlist">
              <FiHeart />
              {wishlistCount > 0 && <span className="sv-badge">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" className="sv-icon-btn sv-badge-wrap" title="Shopping Cart">
              <FiShoppingCart />
              <span className="sv-badge">{cartCount}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;