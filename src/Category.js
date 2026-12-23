import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Button
} from '@mui/material';
import './Category.css';

function Category() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('https://ecommerce-backend-eosin-beta.vercel.app/getCategories')
      .then((res) => {
        setCategories(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="categories-page">
      <Container maxWidth="lg">
        <div className="category-heading">
          <Typography variant="h4">Explore Categories</Typography>
          <Typography>Browse curated collections from MongoDB.</Typography>
        </div>

        {loading ? (
          <Typography sx={{ textAlign: 'center', py: 4 }}>Loading categories...</Typography>
        ) : (
          <Grid container spacing={3}>
            {categories.map((category) => (
              <Grid item xs={12} sm={6} md={4} key={category._id || category.name}>
                <Card className="category-page-card">
                  <CardMedia
                    component="img"
                    image={category.image}
                    alt={category.name}
                    className="category-page-image"
                  />
                  <CardContent className="category-page-content">
                    <Typography variant="h5">{category.name}</Typography>
                    <Typography className="category-description">
                      {category.description}
                    </Typography>
                    <Button
                      component={Link}
                      to={`/shop?category=${category.name}`}
                      className="category-shop-button"
                      variant="contained"
                    >
                      Shop Now →
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </div>
  );
}

export default Category;
