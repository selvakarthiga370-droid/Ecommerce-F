import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Button } from '@mui/material';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import './Wishlist.css';

function getUserId() {
  try {
    const saved = localStorage.getItem('shopvibe_user');
    return saved ? JSON.parse(saved)._id : 'guest';
  } catch {
    return 'guest';
  }
}

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const userId = getUserId();

  const fetchWishlist = () => {
    axios
      .get(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist?userId=${encodeURIComponent(userId)}`)
      .then((res) => setWishlist(res.data || []))
      .catch((err) => console.error('Wishlist fetch error:', err));
  };

  useEffect(() => {
    fetchWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const handleRemove = async (wishId) => {
    try {
      await axios.delete(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist/${wishId}`);
      fetchWishlist();
      window.dispatchEvent(new Event('shopvibe-update'));
    } catch (err) {
      console.log(err);
    }
  };

  const handleMoveToCart = async (product) => {
    try {
      await axios.post('https://ecommerce-backend-eosin-beta.vercel.app/cart', {
        userId,
        productId: product.productId || product._id,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        discountedPrice: Number(product.discountedPrice) || Number(product.price),
        image: product.image,
        quantity: 1
      });
      await axios.delete(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist/${product._id}`);
      fetchWishlist();
      window.dispatchEvent(new Event('shopvibe-update'));
    } catch (err) {
      console.log(err);
    }
  };

  if (wishlist.length === 0) {
    return (
      <Container maxWidth="md" className="sv-wishlist-empty">
        <FiHeart className="sv-empty-heart" />
        <Typography variant="h5" fontWeight={800}>
          Your Wishlist is Empty
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          Save items you love by tapping the heart icon on any product.
        </Typography>
        <Button
          component={Link}
          to="/shop"
          variant="contained"
          sx={{
            bgcolor: '#111115',
            borderRadius: '999px',
            px: 4,
            py: 1.2,
            textTransform: 'none',
            fontWeight: 700,
            '&:hover': { bgcolor: '#d9387a' }
          }}
        >
          Explore Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="sv-wishlist-page">
      <Typography variant="h4" fontWeight={800} mb={3} color="#111115">
        My Wishlist ({wishlist.length})
      </Typography>

      <div className="sv-wishlist-grid">
        {wishlist.map((product) => {
          const price = Number(product.discountedPrice) || Number(product.price) || 0;
          return (
            <div key={product._id} className="sv-wish-card">
              <img src={product.image} alt={product.name} className="sv-wish-img" />
              <div className="sv-wish-body">
                <span className="sv-wish-cat">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="sv-wish-price">₹{price.toLocaleString('en-IN')}</p>
                <div className="sv-wish-actions">
                  <button
                    type="button"
                    className="sv-move-btn"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <FiShoppingCart /> Move to Cart
                  </button>
                  <button
                    type="button"
                    className="sv-remove-wish-btn"
                    onClick={() => handleRemove(product._id)}
                    title="Remove from Wishlist"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}

export default Wishlist;
