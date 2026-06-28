import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Maximize2, Search, X, MessageSquare, ArrowLeftRight } from 'lucide-react';
import { products, CATEGORIES } from '../data/products';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const navigate = useNavigate();

  // Flatten all product images with metadata
  const galleryItems = products.flatMap((p) =>
    (p.images || []).map((img, idx) => ({
      id: `${p.id}-img-${idx}`,
      src: img,
      category: p.category,
      productName: p.name,
      product: p
    }))
  );

  // Filter items
  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const handleInquiry = (item) => {
    closeLightbox();
    navigate('/contact', { state: { prefillProduct: `${item.category} - ${item.productName}` } });
  };

  return (
    <div className="gallery-page" style={{ paddingBottom: '6rem' }}>
      
      {/* Header */}
      <section 
        style={{
          background: 'linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-navy-light) 100%)',
          padding: '4rem 0',
          color: 'white',
          textAlign: 'center',
          borderBottom: '3px solid var(--accent-gold)'
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>Visual Product Gallery</h1>
          <p style={{ color: '#cbd5e1', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            Inspect high-resolution patterns, uniforms weaves, and accessories stitching close up.
          </p>
        </div>
      </section>

      <div className="container" style={{ marginTop: '4rem' }}>
        
        {/* Category Filter Menu */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '0.75rem', 
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}
        >
          <button 
            className={`btn btn-sm ${activeFilter === 'All' ? 'btn-gold' : 'btn-secondary'}`}
            onClick={() => setActiveFilter('All')}
          >
            All Items
          </button>
          {Object.values(CATEGORIES).map((cat) => (
            <button 
              key={cat}
              className={`btn btn-sm ${activeFilter === cat ? 'btn-gold' : 'btn-secondary'}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className="gallery-card card animate-fade-in"
              onClick={() => openLightbox(idx)}
            >
              <div className="gallery-img-container">
                <img 
                  src={item.src} 
                  alt={item.productName} 
                  className="gallery-img"
                  onError={(e) => {
                    e.target.src = '/Images/Website Logo/Header Logo.png';
                    e.target.style.objectFit = 'contain';
                    e.target.style.padding = '1rem';
                  }}
                />
                
                {/* Hover Caption Overlay */}
                <div className="gallery-hover-overlay">
                  <Maximize2 size={24} color="#ffffff" style={{ marginBottom: '0.5rem' }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 600, textTransform: 'uppercase' }}>
                    {item.category}
                  </span>
                  <h4 style={{ color: 'white', fontSize: '1.1rem', fontWeight: 600 }}>{item.productName}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Slideshow Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close viewer">
            <X size={28} />
          </button>

          {/* Left Navigation */}
          <button 
            className="lightbox-nav-btn prev-btn" 
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            aria-label="Previous image"
          >
            ‹
          </button>

          {/* Image Display */}
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredItems[lightboxIndex].src} 
              alt="Lightbox view" 
              className="lightbox-main-img"
              onError={(e) => {
                e.target.src = '/Images/Website Logo/Header Logo.png';
              }}
            />
            
            {/* Meta details footer panel */}
            <div className="lightbox-meta">
              <div>
                <span className="badge-gold" style={{ fontSize: '0.75rem', marginBottom: '0.25rem', display: 'inline-block' }}>
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
                  {filteredItems[lightboxIndex].productName}
                </h3>
              </div>
              <button 
                onClick={() => handleInquiry(filteredItems[lightboxIndex])} 
                className="btn btn-gold btn-sm"
                style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <MessageSquare size={14} />
                <span>Inquire About This Pattern</span>
              </button>
            </div>
          </div>

          {/* Right Navigation */}
          <button 
            className="lightbox-nav-btn next-btn" 
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            aria-label="Next image"
          >
            ›
          </button>

        </div>
      )}

      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .gallery-card {
          cursor: pointer;
          border-radius: var(--radius-md) !important;
        }

        .gallery-img-container {
          position: relative;
          height: 280px;
          overflow: hidden;
          background-color: #f1f5f9;
        }

        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition-slow);
        }

        .gallery-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(11, 30, 54, 0.85);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-normal);
          padding: 1.5rem;
          text-align: center;
        }

        .gallery-card:hover .gallery-img {
          transform: scale(1.1);
        }

        .gallery-card:hover .gallery-hover-overlay {
          opacity: 1;
        }

        /* Lightbox Overlay Styles */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(11, 30, 54, 0.98);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.25s ease-out;
        }

        .lightbox-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          z-index: 2010;
          transition: var(--transition-fast);
        }

        .lightbox-close:hover {
          color: var(--accent-gold-bright);
        }

        .lightbox-content {
          max-width: 80%;
          max-height: 80vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .lightbox-main-img {
          max-width: 100%;
          max-height: 70vh;
          object-fit: contain;
          border: 3px solid var(--accent-gold);
          border-radius: var(--radius-sm);
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          background-color: white;
        }

        .lightbox-meta {
          width: 100%;
          background: rgba(11, 30, 54, 0.9);
          border: 1px solid rgba(197, 168, 128, 0.3);
          border-radius: var(--radius-md);
          margin-top: 1rem;
          padding: 1.25rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .lightbox-nav-btn {
          background: transparent;
          border: none;
          color: white;
          font-size: 5rem;
          cursor: pointer;
          padding: 2rem;
          z-index: 2010;
          transition: var(--transition-fast);
          user-select: none;
        }

        .lightbox-nav-btn:hover {
          color: var(--accent-gold-bright);
        }

        @media (max-width: 768px) {
          .lightbox-nav-btn {
            font-size: 3rem;
            padding: 0.5rem;
          }
          .lightbox-content {
            max-width: 95%;
          }
          .lightbox-meta {
            padding: 1rem;
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }
        }
      `}</style>

    </div>
  );
}
