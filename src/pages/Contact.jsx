import React from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import InquiryForm from '../components/InquiryForm';

export default function Contact() {
  const location = useLocation();

  // Read pre-filled query states from router navigation
  const prefillProduct = location.state?.prefillProduct || location.state?.prefillSubject || '';

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      "Hello TieBazaar Team! I am visiting your catalog website and would like to request information regarding bulk ordering."
    );
    window.open(`https://wa.me/919761844652?text=${text}`, '_blank');
  };

  return (
    <div className="contact-page" style={{ paddingBottom: '6rem' }}>
      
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
          <h1 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>Contact Our Sales Team</h1>
          <p style={{ color: '#cbd5e1', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            We're here to assist you with order estimates, fabric design proofs, and delivery metrics.
          </p>
        </div>
      </section>

      {/* Grid: Contact Info Panels + Form */}
      <div className="container" style={{ marginTop: '4rem' }}>
        <div className="contact-grid-layout">
          
          {/* 1. Left Contact Information Panels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Direct contact cards */}
            <div className="card" style={{ padding: '2.5rem', borderLeft: '5px solid var(--accent-gold)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary-navy)' }}>Institutional Sales Office</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <MapPin size={22} color="var(--accent-gold-bright)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Address</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                      Shop no. 1052, 2nd floor, Pan Mandi, Sadar Bazar, Delhi - 110006
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Phone size={22} color="var(--accent-gold-bright)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Direct Call</h4>
                    <a href="tel:+919761844652" style={{ color: 'var(--secondary-blue)', fontWeight: 600, fontSize: '0.95rem' }}>
                      +91 97618 44652
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Mail size={22} color="var(--accent-gold-bright)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Email Address</h4>
                    <a href="mailto:info@tiebazaar.com" style={{ color: 'var(--secondary-blue)', fontWeight: 600, fontSize: '0.95rem' }}>
                      info@tiebazaar.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Clock size={22} color="var(--accent-gold-bright)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Business Hours</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                      Monday - Saturday: 9:30 AM - 6:30 PM (IST)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA Card */}
            <div 
              className="card" 
              style={{ 
                padding: '2.5rem', 
                backgroundColor: 'var(--primary-navy)', 
                color: 'white',
                border: '1px solid rgba(197, 168, 128, 0.2)'
              }}
            >
              <h3 style={{ fontSize: '1.4rem', color: 'white', marginBottom: '0.75rem' }}>Need Immediate Support?</h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.925rem', marginBottom: '1.75rem', lineHeight: '1.5' }}>
                Chat directly with our wholesale order coordinator on WhatsApp for immediate custom design layouts.
              </p>
              <button 
                onClick={handleWhatsAppChat} 
                className="btn btn-whatsapp" 
                style={{ width: '100%', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}
              >
                <MessageSquare size={18} />
                <span>Chat on WhatsApp</span>
              </button>
            </div>

            {/* Google Map Mockup Frame */}
            <div 
              className="card" 
              style={{ 
                height: '280px', 
                overflow: 'hidden', 
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#e2e8f0',
                border: '1px solid rgba(0,0,0,0.1)'
              }}
            >
              {/* Customized visual mockup vector background representing map */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at 70% 30%, #f1f5f9 20%, #e2e8f0 60%, #cbd5e1 90%)',
                  opacity: 0.95
                }}
              />
              {/* Graphic street grid representation */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.04) 2px, transparent 2px)',
                  backgroundSize: '24px 24px'
                }}
              />
              
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, padding: '2rem' }}>
                <MapPin size={48} color="#EF4444" style={{ margin: '0 auto 1rem', display: 'block', filter: 'drop-shadow(0px 3px 6px rgba(0,0,0,0.25))' }} />
                <h4 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>Find Us on Google Maps</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Pan Mandi, Sadar Bazar, Delhi - 110006
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'inline-flex', backgroundColor: 'var(--bg-white)', borderColor: 'var(--primary-navy)', color: 'var(--primary-navy)' }}
                >
                  Open Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* 2. Right Inquiry Form */}
          <div id="contact-form-wrapper">
            <InquiryForm defaultProduct={prefillProduct} />
          </div>

        </div>
      </div>

      <style>{`
        .contact-grid-layout {
          display: grid;
          grid-template-columns: 1.1fr 1.3fr;
          gap: 4rem;
          align-items: start;
        }

        @media (max-width: 900px) {
          .contact-grid-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>

    </div>
  );
}
