import React from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { FaRocket, FaLock, FaSync, FaHeadset } from 'react-icons/fa';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-lg-6">
              <h1 className="display-3 fw-bold mb-4">Elevate Your Lifestyle</h1>
              <p className="lead mb-5">Discover our curated collection of premium electronics, fashion, and accessories designed for modern living.</p>
              <div className="d-flex gap-3">
                <Link to="/products" className="btn btn-primary btn-lg px-4">Shop Now</Link>
                <Link to="/products" className="btn btn-outline-light btn-lg px-4">New Arrivals</Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <img 
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" 
                alt="Hero" 
                className="img-fluid rounded-3 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Shop by Category</h2>
          <div className="row g-4">
            {categories.filter(c => c !== 'All').map((cat, idx) => (
              <div key={idx} className="col-6 col-md-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4 hover-lift transition">
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{cat}</h5>
                    <Link to={`/products?category=${cat}`} className="stretched-link"></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <h2 className="fw-bold mb-0">Featured Products</h2>
              <p className="text-muted mb-0">Check out our most popular items</p>
            </div>
            <Link to="/products" className="btn btn-link text-decoration-none">View All Products →</Link>
          </div>
          <div className="row g-4">
            {featuredProducts.map(product => (
              <div key={product.id} className="col-md-3">
                <div className="card h-100 border-0 shadow-sm">
                  <img src={product.image} className="card-img-top" alt={product.title} style={{ height: '200px', objectFit: 'cover' }} />
                  <div className="card-body">
                    <h6 className="card-subtitle mb-2 text-muted small">{product.category}</h6>
                    <h5 className="card-title text-truncate" title={product.title}>{product.title}</h5>
                    <p className="fw-bold text-primary mb-0">${product.price}</p>
                    <Link to={`/product/${product.id}`} className="stretched-link"></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-3">
              <FaRocket className="text-primary mb-3" size={40} />
              <h5>Fast Delivery</h5>
              <p className="small text-muted">Free shipping on orders over $50</p>
            </div>
            <div className="col-md-3">
              <FaLock className="text-primary mb-3" size={40} />
              <h5>Secure Payment</h5>
              <p className="small text-muted">100% secure payment methods</p>
            </div>
            <div className="col-md-3">
              <FaSync className="text-primary mb-3" size={40} />
              <h5>Easy Returns</h5>
              <p className="small text-muted">30 days return policy</p>
            </div>
            <div className="col-md-3">
              <FaHeadset className="text-primary mb-3" size={40} />
              <h5>24/7 Support</h5>
              <p className="small text-muted">Dedicated customer support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
