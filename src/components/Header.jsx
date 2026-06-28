import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, FileText } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggle = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleGetQuoteClick = () => {
    closeMenu();
    navigate('/contact', { state: { prefillSubject: 'Bulk Quote Inquiry' } });
  };

  return (
    <header className="app-header">
      <div className="container header-container">
        
        {/* Logo Section */}
        <Link to="/" className="logo-wrapper" onClick={closeMenu}>
          <img 
            src="/Images/Website Logo/Header Logo.png" 
            alt="TieBazaar Logo" 
            className="logo-img"
            onError={(e) => {
              // Fallback if logo fails
              e.target.style.display = 'none';
            }}
          />
          <span className="logo-text">TieBazaar</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            About Us
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Products
          </NavLink>
          <NavLink to="/bulk-orders" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Bulk Orders
          </NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Contact Us
          </NavLink>
        </nav>

        {/* Desktop CTA Action Panel */}
        <div className="header-ctas">
          <a href="tel:+919761844652" className="btn btn-secondary btn-sm" style={{ display: 'flex', gap: '0.4rem', border: '1px solid var(--accent-gold)' }}>
            <Phone size={16} />
            <span>Call Now</span>
          </a>
          <button onClick={handleGetQuoteClick} className="btn btn-gold btn-sm">
            <FileText size={16} />
            <span>Get Quote</span>
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <button className="mobile-toggle" onClick={handleToggle} aria-label="Toggle navigation menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Drawer Panel */}
      <nav className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          About Us
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          Products
        </NavLink>
        <NavLink to="/bulk-orders" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          Bulk Orders
        </NavLink>
        <NavLink to="/gallery" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          Gallery
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'} onClick={closeMenu}>
          Contact Us
        </NavLink>
        
        <div className="mobile-ctas">
          <a href="tel:+919761844652" className="btn btn-secondary btn-sm" onClick={closeMenu} style={{ display: 'flex', gap: '0.5rem', border: '1px solid var(--accent-gold)' }}>
            <Phone size={16} />
            <span>Call Now</span>
          </a>
          <button onClick={handleGetQuoteClick} className="btn btn-gold btn-sm" style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
            <FileText size={16} />
            <span>Get Quote</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
