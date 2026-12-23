import React, { useState } from 'react';
import axios from 'axios';
import { FiHeart, FiStar } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import './ProductCard.css';

function ProductCard({ product, wishlist = [], onWishlistChange }) {
  const [added, setAdded] = useState(false);
  let userId = 'guest';
  try {
    const saved = localStorage.getItem('shopvibe_user');
    const parsed = saved ? JSON.parse(saved) : null;
    if (parsed && parsed._id) userId = parsed._id;
  } catch (e) {
    userId = 'guest';
  }

  const wishItem = wishlist.find(
    (w) => w.productId === product._id || w._id === product._id
  );
  const wishlisted = Boolean(wishItem);

  const handleAddToCart = () => {
    if (Number(product.stock) <= 0) return;
    axios
      .post('https://ecommerce-backend-eosin-beta.vercel.app/cart', {
        userId,
        productId: product._id,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        discountedPrice: Number(product.discountedPrice) || Number(product.price),
        image: product.image,
        quantity: 1
      })
      .then(() => {
        setAdded(true);
        window.dispatchEvent(new Event('shopvibe-update'));
        setTimeout(() => setAdded(false), 1500);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleToggleWishlist = () => {
    if (wishItem) {
      axios
        .delete(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist/${wishItem._id}`)
        .then(() => {
          window.dispatchEvent(new Event('shopvibe-update'));
          if (onWishlistChange) onWishlistChange();
        })
        .catch((err) => console.log(err));
    } else {
      axios
        .post('https://ecommerce-backend-eosin-beta.vercel.app/wishlist', {
          userId,
          productId: product._id,
          name: product.name,
          category: product.category,
          price: Number(product.price),
          discountedPrice: Number(product.discountedPrice) || Number(product.price),
          offerPercentage: Number(product.offerPercentage) || 0,
          ratings: Number(product.ratings) || 4.5,
          ratingUsers: Number(product.ratingUsers) || 50,
          stock: Number(product.stock) || 20,
          image: product.image
        })
        .then(() => {
          window.dispatchEvent(new Event('shopvibe-update'));
          if (onWishlistChange) onWishlistChange();
        })
        .catch((err) => console.log(err));
    }
  };

  const sellingPrice = Number(product.discountedPrice) || Number(product.price) || 0;
  const originalPrice = Number(product.price) || 0;
  const hasDiscount = originalPrice > sellingPrice;
  const offerPercent =
    product.offerPercentage ||
    (hasDiscount ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100) : 0);

  return (
    <div className="sv-product-card">
      <button
        type="button"
        className={`sv-wishlist-btn ${wishlisted ? 'active' : ''}`}
        onClick={handleToggleWishlist}
      >
        {wishlisted ? <FaHeart /> : <FiHeart />}
      </button>

      <div className="sv-product-img-wrap">
        <img src={product.image} alt={product.name} className="sv-product-img" />
      </div>

      <div className="sv-product-body">
        <div className="sv-rating-row">
          <FiStar className="sv-star-icon" />
          <span className="sv-rating-val">{Number(product.ratings || 4.5).toFixed(1)}</span>
          <span className="sv-rating-users">({product.ratingUsers || 50})</span>
        </div>

        <h3 className="sv-product-title" title={product.name}>
          {product.name}
        </h3>

        <div className="sv-price-row">
          <div className="sv-price-group">
            <span className="sv-price-now">₹{sellingPrice.toLocaleString('en-IN')}</span>
            {hasDiscount && (
              <span className="sv-price-old">₹{originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          {offerPercent > 0 && <span className="sv-offer-badge">{offerPercent}% OFF</span>}
        </div>

        <button
          type="button"
          className="sv-add-cart-btn"
          disabled={Number(product.stock) <= 0}
          onClick={handleAddToCart}
        >
          {Number(product.stock) <= 0 ? 'Out of Stock' : added ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
