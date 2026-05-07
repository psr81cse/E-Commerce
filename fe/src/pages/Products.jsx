import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaHeart, FaStar, FaFilter } from 'react-icons/fa';

const Products = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  
  const { addToCart, toggleWishlist, wishlist } = useCart();

  useEffect(() => {
    let result = products;

    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    if (search) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === 'priceLow') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === 'priceHigh') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
    }

    setFilteredProducts(result);
  }, [category, sort, search]);

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Sidebar Filters */}
        <div className="col-lg-3">
          <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: '100px' }}>
            <h5 className="fw-bold mb-4 d-flex align-items-center">
              <FaFilter className="me-2" /> Filters
            </h5>
            
            <div className="mb-4">
              <label className="form-label fw-semibold">Search</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Product name..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Category</label>
              <select 
                className="form-select" 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Sort By</label>
              <select 
                className="form-select" 
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest Arrivals</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Products ({filteredProducts.length})</h4>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <h5 className="text-muted">No products found matching your criteria.</h5>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map(product => (
                <div key={product.id} className="col-md-6 col-xl-4">
                  <div className="card h-100 border-0 shadow-sm product-card transition hover-lift">
                    <div className="position-relative overflow-hidden">
                      <img 
                        src={product.image} 
                        className="card-img-top" 
                        alt={product.title} 
                        style={{ height: '240px', objectFit: 'cover' }}
                      />
                      <button 
                        className={`btn btn-white position-absolute top-0 end-0 m-3 shadow-sm rounded-circle p-2 ${isInWishlist(product.id) ? 'text-danger' : 'text-muted'}`}
                        onClick={() => toggleWishlist(product)}
                      >
                        <FaHeart />
                      </button>
                    </div>
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="badge bg-light text-dark">{product.category}</span>
                        <div className="text-warning small">
                          <FaStar className="me-1" /> {product.rating.rate}
                        </div>
                      </div>
                      <h5 className="card-title text-truncate mb-3">{product.title}</h5>
                      <p className="card-text text-muted small text-truncate-2 mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {product.description}
                      </p>
                      <div className="mt-auto d-flex justify-content-between align-items-center">
                        <span className="h5 fw-bold mb-0">${product.price}</span>
                        <div className="d-flex gap-2">
                          <button 
                            className="btn btn-primary" 
                            onClick={() => addToCart(product)}
                          >
                            <FaShoppingCart className="me-1" /> Add
                          </button>
                          <a href={`/product/${product.id}`} className="btn btn-outline-dark">Details</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
