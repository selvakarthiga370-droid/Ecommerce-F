import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Footer from './component/Footer';
import Home from './Home';
import Shop from './Shop';
import Category from './Category';
import Cart from './Cart';
import Wishlist from './Wishlist';
import Orders from './Orders';
import AddProduct from './AddProduct';
import UserLogin from './UserLogin';
import Register from './Register';
import AdminLogin from './AdminLogin';

function App() {
  return (
    <div className="sv-app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/category" element={<Category />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
