import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">
              <span className="text-primary">E</span>-Commerce Store
            </h6>
            <p>
              Your one-stop destination for premium electronics, fashion, and lifestyle products. 
              Quality guaranteed.
            </p>
          </div>

          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">Products</h6>
            <p><Link to="/products" className="text-reset text-decoration-none">Electronics</Link></p>
            <p><Link to="/products" className="text-reset text-decoration-none">Fashion</Link></p>
            <p><Link to="/products" className="text-reset text-decoration-none">Home & Office</Link></p>
          </div>

          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold mb-4">Useful links</h6>
            <p><Link to="/dashboard" className="text-reset text-decoration-none">Your Account</Link></p>
            <p><Link to="/cart" className="text-reset text-decoration-none">Shopping Cart</Link></p>
            <p><Link to="/wishlist" className="text-reset text-decoration-none">Wishlist</Link></p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
            <h6 className="text-uppercase fw-bold mb-4">Contact</h6>
            <p><FaMapMarkerAlt className="me-2" /> New York, NY 10012, US</p>
            <p><FaEnvelope className="me-2" /> info@example.com</p>
            <p><FaPhone className="me-2" /> + 01 234 567 88</p>
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p>© 2024 Copyright: <Link to="/" className="text-reset fw-bold text-decoration-none">E-Commerce.com</Link></p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-end">
              <a href="#" className="text-reset me-4"><FaFacebook /></a>
              <a href="#" className="text-reset me-4"><FaTwitter /></a>
              <a href="#" className="text-reset me-4"><FaInstagram /></a>
              <a href="#" className="text-reset"><FaLinkedin /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
