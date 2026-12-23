import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Chip, Button, Skeleton } from '@mui/material';
import { FiPackage } from 'react-icons/fi';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let user = null;
    try {
      const saved = localStorage.getItem('shopvibe_user');
      user = saved ? JSON.parse(saved) : null;
    } catch {}

    const query = user?._id
      ? `?userId=${encodeURIComponent(user._id)}`
      : user?.email
        ? `?email=${encodeURIComponent(user.email)}`
        : '';

    axios
      .get(`https://ecommerce-backend-eosin-beta.vercel.app/orders${query}`)
      .then((res) => {
        setOrders(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching orders:', err);
        setLoading(false);
      });
  }, []);

  return (
    <Container maxWidth="lg" className="sv-orders-page">
      <Typography variant="h4" fontWeight={800} mb={1} color="#111115">
        My Orders
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Track your orders stored in MongoDB
      </Typography>

      {loading ? (
        <div className="sv-orders-list">
          {[1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={170} sx={{ borderRadius: '14px' }} />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="sv-orders-empty">
          <FiPackage className="sv-empty-pkg" />
          <Typography variant="h6" fontWeight={700}>
            No Orders Yet
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            Once you place an order, it will appear here.
          </Typography>
          <Button
            component={Link}
            to="/shop"
            variant="contained"
            sx={{
              bgcolor: '#111115',
              borderRadius: '999px',
              px: 4,
              py: 1.1,
              textTransform: 'none',
              fontWeight: 700
            }}
          >
            Browse Shop
          </Button>
        </div>
      ) : (
        <div className="sv-orders-list">
          {orders.map((order) => (
            <div key={order._id} className="sv-order-card">
              <div className="sv-order-top">
                <div>
                  <span className="sv-order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                  <span className="sv-order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <Chip
                  label={order.status || 'Placed'}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    bgcolor: order.status === 'Delivered' ? '#dcfce7' : '#ede9fe',
                    color: order.status === 'Delivered' ? '#166534' : '#5b21b6'
                  }}
                />
              </div>

              <div className="sv-order-items">
                {(order.items || []).map((item, idx) => (
                  <div key={idx} className="sv-order-item-row">
                    {item.image && <img src={item.image} alt={item.name} />}
                    <div className="sv-order-item-name">
                      <strong>{item.name}</strong>
                      <span>Qty: {item.quantity}</span>
                    </div>
                    <div className="sv-order-item-price">
                      ₹{((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="sv-order-bottom">
                <div className="sv-order-meta">
                  <span>Deliver to: {order.customerName} ({order.shippingAddress})</span>
                  <span>Payment: {order.paymentMethod}</span>
                </div>
                <div className="sv-order-total">
                  Total: ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}

export default Orders;
