import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ZoomIn, MessageSquare, Info, X } from 'lucide-react';
import InquiryForm from './InquiryForm';

export default function ProductCard({ product }) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const navigate = useNavigate();

  const openDetails = () => {
    setActiveImgIndex(0);
    setIsDetailOpen(true);
  };
  const closeDetails = () => setIsDetailOpen(false);

  const openInquiry = () => {
    setIsDetailOpen(false); // Close details if open
    setIsInquiryOpen(true);
  };
  const closeInquiry = () => setIsInquiryOpen(false);

  const handleQuickInquiry = () => {
    navigate('/contact', { state: { prefillProduct: `${product.category} - ${product.name}` } });
  };

  const activeImage = product.images && product.images[activeImgIndex] 
    ? product.images[activeImgIndex] 
    : '/Images/Website Logo/Header Logo.png'; // default fallback

  return (
    <>
      <div className="card product-card animate-fade-in">
        
        {/* Product Image Section */}
        <div className="product-image-container">
          <img 
            src={product.images?.[0] || '/Images/Website Logo/Header Logo.png'} 
            alt={product.name} 
            className="product-img"
            onError={(e) => {
              e.target.src = '/Images/Website Logo/Header Logo.png';
              e.target.style.objectFit = 'contain';
              e.target.style.padding = '2rem';
            }}
          />
          {/* Zoom Overlay on Hover */}
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(11, 30, 54, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0,
              transition: 'var(--transition-fast)',
              cursor: 'pointer'
            }}
            className="zoom-overlay"
            onClick={openDetails}
          >
            <ZoomIn size={32} color="#ffffff" />
          </div>
        </div>

        {/* Product Meta Info */}
        <div className="product-info">
          <span className="product-cat">{product.category}</span>
          <h4 className="product-title">{product.name}</h4>
          <p className="product-desc">{product.description}</p>
          
          {product.specifications?.['Min Order (MOQ)'] && (
            <div className="product-moq">
              <strong>MOQ:</strong> {product.specifications['Min Order (MOQ)']}
            </div>
          )}

          {/* Action Buttons */}
          <div className="product-actions">
            <button onClick={openDetails} className="btn btn-secondary btn-sm" style={{ display: 'flex', gap: '0.25rem', padding: '0.5rem' }}>
              <Info size={14} />
              <span>Details</span>
            </button>
            <button onClick={openInquiry} className="btn btn-gold btn-sm" style={{ display: 'flex', gap: '0.25rem', padding: '0.5rem' }}>
              <MessageSquare size={14} />
              <span>Inquire</span>
            </button>
          </div>
        </div>

      </div>

      {/* 1. Product Details Lightbox Modal */}
      {isDetailOpen && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails} aria-label="Close modal">
              <X size={20} />
            </button>

            <div className="modal-body-grid">
              {/* Product Gallery Pane */}
              <div className="modal-gallery-pane">
                <div className="modal-active-img-wrapper">
                  <img 
                    src={activeImage} 
                    alt={`${product.name} view`} 
                    className="modal-active-img"
                    onError={(e) => {
                      e.target.src = '/Images/Website Logo/Header Logo.png';
                    }}
                  />
                </div>
                {/* Thumbnails */}
                {product.images && product.images.length > 1 && (
                  <div className="modal-thumbnails">
                    {product.images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt="Thumbnail"
                        className={`modal-thumb ${index === activeImgIndex ? 'active' : ''}`}
                        onClick={() => setActiveImgIndex(index)}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Product Specification Pane */}
              <div className="modal-info-pane">
                <span className="badge-gold" style={{ alignSelf: 'flex-start' }}>{product.category}</span>
                <h2 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>{product.name}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{product.description}</p>
                
                <h3 style={{ fontSize: '1.25rem', marginTop: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                  Technical Specifications
                </h3>
                <table className="spec-table">
                  <tbody>
                    {Object.entries(product.specifications || {}).map(([key, val]) => (
                      <tr key={key}>
                        <td className="spec-label">{key}</td>
                        <td className="spec-value">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button onClick={openInquiry} className="btn btn-gold" style={{ flexGrow: 1 }}>
                    Request Custom Quote
                  </button>
                  <button onClick={handleQuickInquiry} className="btn btn-whatsapp" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    WhatsApp Us
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. Direct Inquiry Modal */}
      {isInquiryOpen && (
        <div className="modal-overlay" onClick={closeInquiry}>
          <div className="modal-content" style={{ maxWidth: '650px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeInquiry} aria-label="Close modal">
              <X size={20} />
            </button>
            <InquiryForm 
              defaultProduct={`${product.category} - ${product.name}`} 
              onCancel={closeInquiry} 
            />
          </div>
        </div>
      )}

      <style>{`
        .product-image-container:hover .zoom-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </>
  );
}
