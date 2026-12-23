import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography } from '@mui/material';
import ProductCard from './component/ProductCard';
import './Home.css';

function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    const saved = localStorage.getItem('shopvibe_user');
    const userId = saved ? JSON.parse(saved)._id : 'guest';

    axios
      .get(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist?userId=${userId}`)
      .then((res) => setWishlist(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    axios
      .get('https://ecommerce-backend-eosin-beta.vercel.app/getCategories?trending=true')
      .then((res) => setCategories((res.data || []).slice(0, 4)))
      .catch((err) => console.log(err));

    axios
      .get('https://ecommerce-backend-eosin-beta.vercel.app/getProducts')
      .then((res) => {
        setProducts((res.data || []).slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });

    fetchWishlist();
  }, []);

  return (
    <div className="sv-home-page">
      <section className="sv-hero">
        <div className="sv-hero-dots sv-dots-left" />
        <div className="sv-hero-dots sv-dots-right" />

        <div className="sv-hero-inner">
          <div className="sv-hero-content">
            <h1>
              Modern Style
              <br />
              <span>Better Life</span>
            </h1>
            <p>Shop the latest trends at unbeatable prices.</p>
            <Link
              to="/shop"
              className="sv-hero-btn"
              style={{ display: 'inline-block', textDecoration: 'none' }}
            >
              Shop Now →
            </Link>
          </div>

          <div className="sv-hero-visual">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop"
              alt="ShopVibe Fashion"
              className="sv-hero-img"
            />
            <div className="sv-shop-smart">
              Shop
              <br />
              Smart
            </div>
          </div>
        </div>
      </section>

      <Container maxWidth="xl" className="sv-main-container">
        <section className="sv-section">
          <div className="sv-centered-heading">
            <span className="sv-heading-line" />
            <Typography variant="h5" component="h2">
              Trending Category
            </Typography>
            <span className="sv-heading-line" />
          </div>

          <div className="sv-category-grid">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/shop?category=${cat.name}`}
                className="sv-trend-card"
                style={{ display: 'block', textDecoration: 'none' }}
              >
                <img src={cat.image} alt={cat.name} />
                <div className="sv-trend-overlay">
                  <h3>{cat.name}</h3>
                  <span>Shop Now →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="sv-section">
          <div className="sv-section-header">
            <Typography variant="h5" component="h2" className="sv-section-title">
              Featured Products
            </Typography>
            <Link to="/shop" className="sv-view-all">
              View All →
            </Link>
          </div>

          {loading ? (
            <Typography sx={{ py: 4, textAlign: 'center' }}>Loading products...</Typography>
          ) : products.length === 0 ? (
            <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
              No products found in database.
            </Typography>
          ) : (
            <div className="sv-featured-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  wishlist={wishlist}
                  onWishlistChange={fetchWishlist}
                />
              ))}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}

export default Home;
