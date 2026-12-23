import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip
} from '@mui/material';
import ProductCard from './component/ProductCard';
import './Shop.css';

function Shop() {
  const params = new URLSearchParams(window.location.search);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') || 'All');
  const [search, setSearch] = useState(params.get('search') || '');
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    const saved = localStorage.getItem('shopvibe_user');
    const userId = saved ? JSON.parse(saved)._id : 'guest';

    axios
      .get(`https://ecommerce-backend-eosin-beta.vercel.app/wishlist?userId=${userId}`)
      .then((res) => setWishlist(res.data || []))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    axios
      .get('https://ecommerce-backend-eosin-beta.vercel.app/getCategories')
      .then((res) => setCategories(res.data || []))
      .catch((err) => console.log(err));

    axios
      .get('https://ecommerce-backend-eosin-beta.vercel.app/getProducts')
      .then((res) => {
        setProducts(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });

    fetchWishlist();
  }, []);

  let filteredProducts = [...products];

  if (selectedCategory !== 'All') {
    filteredProducts = filteredProducts.filter(
      (p) => (p.category || '').toLowerCase() === selectedCategory.toLowerCase()
    );
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
    );
  }

  if (sortBy === 'price-asc') {
    filteredProducts.sort(
      (a, b) =>
        (Number(a.discountedPrice) || Number(a.price)) -
        (Number(b.discountedPrice) || Number(b.price))
    );
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort(
      (a, b) =>
        (Number(b.discountedPrice) || Number(b.price)) -
        (Number(a.discountedPrice) || Number(a.price))
    );
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => Number(b.ratings || 0) - Number(a.ratings || 0));
  }

  return (
    <Container maxWidth="xl" className="sv-shop-page">
      <div className="sv-shop-header">
        <div>
          <Typography variant="h4" fontWeight={800} color="#111115">
            Shop Collection
          </Typography>
          <Typography color="text.secondary" fontSize={14.5}>
            Explore all products from MongoDB
          </Typography>
        </div>

        <div className="sv-shop-controls">
          <TextField
            size="small"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: 220, background: '#fff' }}
          />
          <FormControl size="small" sx={{ minWidth: 170, background: '#fff' }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="featured">Featured</MenuItem>
              <MenuItem value="price-asc">Price: Low to High</MenuItem>
              <MenuItem value="price-desc">Price: High to Low</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>

      <div className="sv-filter-chips">
        <Chip
          label="All"
          clickable
          onClick={() => setSelectedCategory('All')}
          sx={{
            fontWeight: 600,
            bgcolor: selectedCategory === 'All' ? '#111115' : '#f3f4f6',
            color: selectedCategory === 'All' ? '#fff' : '#111827'
          }}
        />
        {categories.map((cat) => {
          const active = selectedCategory.toLowerCase() === cat.name.toLowerCase();
          return (
            <Chip
              key={cat._id}
              label={cat.name}
              clickable
              onClick={() => setSelectedCategory(cat.name)}
              sx={{
                fontWeight: 600,
                bgcolor: active ? '#111115' : '#f3f4f6',
                color: active ? '#fff' : '#111827'
              }}
            />
          );
        })}
      </div>

      {loading ? (
        <Typography sx={{ py: 4, textAlign: 'center' }}>Loading products...</Typography>
      ) : filteredProducts.length === 0 ? (
        <div className="sv-empty-box">
          <Typography variant="h6" fontWeight={700}>
            No matching products found
          </Typography>
        </div>
      ) : (
        <div className="sv-shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              wishlist={wishlist}
              onWishlistChange={fetchWishlist}
            />
          ))}
        </div>
      )}
    </Container>
  );
}

export default Shop;
