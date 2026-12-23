import React, { useState } from 'react';
import axios from 'axios';
import { Container, Typography, TextField, Button, Paper, Grid } from '@mui/material';
import './AddProduct.css';

const initialProduct = {
  name: '',
  category: '',
  price: '',
  discountedPrice: '',
  offerPercentage: '',
  ratings: '4.5',
  ratingUsers: '50',
  image: '',
  description: '',
  stock: '20'
};

const AddProduct = () => {
  const [product, setProduct] = useState(initialProduct);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...product,
        price: Number(product.price),
        discountedPrice: product.discountedPrice ? Number(product.discountedPrice) : Number(product.price),
        offerPercentage: Number(product.offerPercentage) || 0,
        ratings: Number(product.ratings) || 4.5,
        ratingUsers: Number(product.ratingUsers) || 50,
        stock: Number(product.stock) || 10
      };

      const res = await axios.post('https://ecommerce-backend-eosin-beta.vercel.app', payload);
      if (res.data.success) {
        setProduct(initialProduct);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper sx={{ p: 4, borderRadius: '16px', border: '1px solid #ececf0' }} elevation={0}>
        <Typography variant="h5" fontWeight={800} mb={1} color="#111115">
          Add New Product
        </Typography>
        <Typography color="text.secondary" fontSize={14} mb={3}>
          Publish a new product directly to your MongoDB catalog
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                label="Product Name"
                name="name"
                value={product.name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                label="Category (e.g., Fashion, Wallet, Electronics)"
                name="category"
                value={product.category}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                required
                type="number"
                label="Original Price (₹)"
                name="price"
                value={product.price}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Discounted Price (₹)"
                name="discountedPrice"
                value={product.discountedPrice}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Offer Percentage (%)"
                name="offerPercentage"
                value={product.offerPercentage}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                inputProps={{ step: '0.1', min: 0, max: 5 }}
                label="Ratings"
                name="ratings"
                value={product.ratings}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Rating Users"
                name="ratingUsers"
                value={product.ratingUsers}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                type="number"
                label="Stock"
                name="stock"
                value={product.stock}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Image URL"
                name="image"
                value={product.image}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                name="description"
                value={product.description}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                disabled={saving}
                sx={{
                  bgcolor: '#111115',
                  borderRadius: '999px',
                  px: 4,
                  py: 1.2,
                  fontWeight: 700,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#d9387a' }
                }}
              >
                {saving ? 'Saving...' : 'Add Product'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default AddProduct;
