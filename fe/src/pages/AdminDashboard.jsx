import React, { useState } from 'react';
import { products as initialProducts } from '../data/products';
import { FaPlus, FaEdit, FaTrash, FaChartLine, FaBox, FaUsers, FaShoppingCart, FaEllipsisV } from 'react-icons/fa';

const AdminDashboard = () => {
  const [products, setProducts] = useState(initialProducts);
  
  const stats = [
    { title: 'Total Sales', value: '$12,450', icon: <FaChartLine />, color: 'primary' },
    { title: 'Active Orders', value: '45', icon: <FaShoppingCart />, color: 'success' },
    { title: 'Products', value: products.length.toString(), icon: <FaBox />, color: 'info' },
    { title: 'Customers', value: '1,200', icon: <FaUsers />, color: 'warning' },
  ];

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="fw-bold mb-0">Admin Dashboard</h2>
        <button className="btn btn-primary d-flex align-items-center gap-2">
          <FaPlus /> Add New Product
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        {stats.map((stat, idx) => (
          <div key={idx} className="col-md-3">
            <div className="card border-0 shadow-sm p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className={`bg-${stat.color} bg-opacity-10 text-${stat.color} p-3 rounded-circle`}>
                  {stat.icon}
                </div>
                <span className="text-success small fw-bold">+12%</span>
              </div>
              <h6 className="text-muted mb-1">{stat.title}</h6>
              <h3 className="fw-bold mb-0">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Product Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Product Management</h5>
          <div className="dropdown">
            <button className="btn btn-link text-muted p-0" data-bs-toggle="dropdown">
              <FaEllipsisV />
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><a className="dropdown-item" href="#">Export to CSV</a></li>
              <li><a className="dropdown-item" href="#">Bulk Edit</a></li>
            </ul>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="py-3">Category</th>
                <th className="py-3">Price</th>
                <th className="py-3">Rating</th>
                <th className="py-3 text-end px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td className="px-4 py-3">
                    <div className="d-flex align-items-center gap-3">
                      <img src={product.image} alt={product.title} className="rounded" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                      <div className="text-truncate" style={{ maxWidth: '200px' }}>{product.title}</div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="badge bg-light text-dark">{product.category}</span>
                  </td>
                  <td className="py-3 fw-bold">${product.price}</td>
                  <td className="py-3">
                    <div className="text-warning small d-flex align-items-center gap-1">
                      <FaChartLine size={12} /> {product.rating.rate}
                    </div>
                  </td>
                  <td className="py-3 text-end px-4">
                    <div className="d-flex justify-content-end gap-2">
                      <button className="btn btn-sm btn-outline-primary border-0">
                        <FaEdit />
                      </button>
                      <button className="btn btn-sm btn-outline-danger border-0" onClick={() => handleDelete(product.id)}>
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
