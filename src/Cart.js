import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Button,
  IconButton,
  TextField,
  MenuItem,
  Divider
} from '@mui/material';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import './Cart.css';

function getStoredUser() {
  try {
    const saved = localStorage.getItem('shopvibe_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function Cart() {
  const [user] = useState(getStoredUser);
  const userId = user?._id || 'guest';

  const [cart, setCart] = useState([]);
  const [shipping, setShipping] = useState({
    customerName: user?.name || '',
    customerEmail: user?.email || '',
    phone: user?.phone || '',
    shippingAddress: user?.address || '',
    paymentMethod: 'Cash on Delivery'
  });
  const [placingOrder, setPlacingOrder] = useState(false);

  const fetchCart = () => {
    axios
          .get(`https://ecommerce-backend-eosin-beta.vercel.app/cart?userId=${encodeURIComponent(userId)}`)

      .then((res) => setCart(res.data || []))
      .catch((err) => console.error('Cart fetch error:', err));
  };

  useEffect(() => {
    fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const updateCartQty = async (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    try {
      await axios.put(`https://ecommerce-backend-eosin-beta.vercel.app/cart/${cartItemId}`, { quantity: newQty });
      fetchCart();
      window.dispatchEvent(new Event('shopvibe-update'));
    } catch (err) {
      console.log(err);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await axios.delete(`https://ecommerce-backend-eosin-beta.vercel.app/cart/${cartItemId}`);
      fetchCart();
      window.dispatchEvent(new Event('shopvibe-update'));
    } catch (err) {
      console.log(err);
    }
  };

  const cartTotal = cart.reduce(
    (sum, item) =>
      sum + (Number(item.discountedPrice) || Number(item.price) || 0) * (item.quantity || 1),
    0
  );
  const shippingFee = cartTotal >= 999 || cartTotal === 0 ? 0 : 79;
  const grandTotal = cartTotal + shippingFee;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setPlacingOrder(true);
    try {
      const items = cart.map((item) => ({
        productId: item.productId || item._id,
        name: item.name,
        image: item.image,
        price: Number(item.discountedPrice) || Number(item.price),
        quantity: item.quantity || 1
      }));

      const res = await axios.post('https://ecommerce-backend-eosin-beta.vercel.app/orders', {
        userId: user?._id,
        ...shipping,
        items,
        totalAmount: grandTotal
      });

      if (res.data.success) {
        await axios.delete(`https://ecommerce-backend-eosin-beta.vercel.app/cart/clear?userId=${encodeURIComponent(userId)}`);
        setCart([]);
        window.dispatchEvent(new Event('shopvibe-update'));
        window.location.href = '/orders';
      }
    } catch (error) {
      console.log(error);
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="md" className="sv-cart-empty">
        <FiShoppingBag className="sv-empty-icon" />
        <Typography variant="h5" fontWeight={800}>
          Your Cart is Empty
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          Looks like you haven&apos;t added anything to your cart yet.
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
            '&:hover': { bgcolor: '#272733' }
          }}
        >
          Start Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="sv-cart-page">
      <Typography variant="h4" fontWeight={800} mb={3} color="#111115">
        Shopping Cart ({cart.reduce((s, i) => s + (i.quantity || 1), 0)} items)
      </Typography>

      <div className="sv-cart-layout">
        <div className="sv-cart-items">
          {cart.map((item) => {
            const unitPrice = Number(item.discountedPrice) || Number(item.price) || 0;
            return (
              <div key={item._id} className="sv-cart-item">
                <img src={item.image} alt={item.name} className="sv-cart-item-img" />

                <div className="sv-cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="sv-cart-cat">{item.category}</p>
                  <p className="sv-cart-price">₹{unitPrice.toLocaleString('en-IN')}</p>
                </div>

                <div className="sv-qty-controls">
                  <IconButton
                    size="small"
                    onClick={() => updateCartQty(item._id, (item.quantity || 1) - 1)}
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </IconButton>
                  <span>{item.quantity || 1}</span>
                  <IconButton
                    size="small"
                    onClick={() => updateCartQty(item._id, (item.quantity || 1) + 1)}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </IconButton>
                </div>

                <div className="sv-cart-subtotal">
                  ₹{(unitPrice * (item.quantity || 1)).toLocaleString('en-IN')}
                </div>

                <IconButton
                  color="error"
                  onClick={() => removeFromCart(item._id)}
                  aria-label="Remove item"
                >
                  <FiTrash2 />
                </IconButton>
              </div>
            );
          })}
        </div>

        <form className="sv-checkout-card" onSubmit={handleCheckout}>
          <Typography variant="h6" fontWeight={800} mb={2}>
            Order Summary &amp; Checkout
          </Typography>

          <div className="sv-summary-line">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="sv-summary-line">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
          </div>
          <Divider sx={{ my: 1.5 }} />
          <div className="sv-summary-line sv-summary-total">
            <span>Total</span>
            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>

          <div className="sv-checkout-fields">
            <TextField
              label="Full Name"
              size="small"
              fullWidth
              required
              value={shipping.customerName}
              onChange={(e) => setShipping({ ...shipping, customerName: e.target.value })}
            />
            <TextField
              label="Email Address"
              type="email"
              size="small"
              fullWidth
              required
              value={shipping.customerEmail}
              onChange={(e) => setShipping({ ...shipping, customerEmail: e.target.value })}
            />
            <TextField
              label="Phone Number"
              size="small"
              fullWidth
              required
              value={shipping.phone}
              onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
            />
            <TextField
              label="Shipping Address"
              size="small"
              fullWidth
              multiline
              rows={2}
              required
              value={shipping.shippingAddress}
              onChange={(e) => setShipping({ ...shipping, shippingAddress: e.target.value })}
            />
            <TextField
              select
              label="Payment Method"
              size="small"
              fullWidth
              value={shipping.paymentMethod}
              onChange={(e) => setShipping({ ...shipping, paymentMethod: e.target.value })}
            >
              <MenuItem value="Cash on Delivery">Cash on Delivery</MenuItem>
              <MenuItem value="UPI">UPI</MenuItem>
              <MenuItem value="Credit / Debit Card">Credit / Debit Card</MenuItem>
            </TextField>
          </div>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={placingOrder}
            sx={{
              mt: 2.5,
              bgcolor: '#111115',
              borderRadius: '999px',
              py: 1.3,
              fontWeight: 700,
              textTransform: 'none',
              fontSize: '15px',
              '&:hover': { bgcolor: '#d9387a' }
            }}
          >
            {placingOrder ? 'Placing Order...' : `Place Order • ₹${grandTotal.toLocaleString('en-IN')}`}
          </Button>
        </form>
      </div>
    </Container>
  );
}

export default Cart;
