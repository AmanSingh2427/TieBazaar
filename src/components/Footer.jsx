import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="container">
        
        {/* Footer Top Grid */}
        <div className="footer-top">
          
          {/* Brand Info */}
          <div className="footer-info">
            <Link to="/">
              <img 
                src="/Images/Website Logo/Footer Logo.png" 
                alt="TieBazaar Logo" 
                className="footer-logo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </Link>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>
              India's premium manufacturer and wholesaler of school uniforms, uniform ties, custom institutional belts, socks, and formal accessories. Providing top-tier quality and PAN India supply chain compliance.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--accent-gold-bright)', fontSize: '0.9rem', fontWeight: 600 }}>
              <ShieldCheck size={18} />
              <span>ISO 9001:2015 Certified Manufacturer</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link-item">Home</Link></li>
              <li><Link to="/about" className="footer-link-item">About Us</Link></li>
              <li><Link to="/bulk-orders" className="footer-link-item">Bulk Orders</Link></li>
              <li><Link to="/gallery" className="footer-link-item">Gallery</Link></li>
              <li><Link to="/contact" className="footer-link-item">Contact Us</Link></li>
            </ul>
          </div>

          {/* Product Categories Links */}
          <div>
            <h3 className="footer-heading">Product Lines</h3>
            <ul className="footer-links">
              <li><Link to="/products?category=Neck%20Ties" className="footer-link-item">Neck Ties</Link></li>
              <li><Link to="/products?category=Bow%20Ties" className="footer-link-item">Bow Ties</Link></li>
              <li><Link to="/products?category=School%20Uniforms" className="footer-link-item">School Uniforms</Link></li>
              <li><Link to="/products?category=School%20Belts" className="footer-link-item">School Belts</Link></li>
              <li><Link to="/products?category=School%20Socks" className="footer-link-item">School Socks</Link></li>
              <li><Link to="/products?category=Pocket%20Squares" className="footer-link-item">Pocket Squares</Link></li>
            </ul>
          </div>

          {/* Institutional Contact Details */}
          <div>
            <h3 className="footer-heading">Headquarters</h3>
            <div>
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>Shop no. 1052, 2nd floor, Pan Mandi, Sadar Bazar, Delhi - 110006</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} />
                <a href="tel:+919761844652" className="hover-underline">+91 97618 44652</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} />
                <a href="mailto:info@tiebazaar.com" className="hover-underline">info@tiebazaar.com</a>
              </div>
              <div className="footer-contact-item">
                <Clock size={18} />
                <span>Mon - Sat: 9:30 AM - 6:30 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Metadata */}
        <div className="footer-bottom">
          <p>© {currentYear} TieBazaar. All rights reserved.</p>
          <p style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>
            Powered by <a href="https://tiebazaar.com" style={{ textDecoration: 'underline' }}>TieBazaar.com</a>
          </p>
        </div>

      </div>
    </footer>
  );
}
