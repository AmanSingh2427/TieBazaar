import React from 'react';
import { ShieldCheck, Target, Eye, Settings, Truck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="about-page">
      
      {/* Page Header */}
      <section 
        style={{
          background: 'linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-navy-light) 100%)',
          padding: '5rem 0',
          color: 'white',
          textAlign: 'center',
          borderBottom: '3px solid var(--accent-gold)'
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '1rem' }}>About TieBazaar</h1>
          <p style={{ color: 'var(--accent-gold)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
            Learn more about our heritage in institutional clothing and uniform accessory manufacturing.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
          
          <div>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>Our Heritage</span>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary-navy)' }}>
              India's Leading Name in Uniform Accessories
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
              Founded with a commitment to excellence, TieBazaar.com has grown to become India's trusted manufacturer and supplier of school uniforms and uniform accessories. Based in India, we own and operate advanced weaving and assembly units specializing in high-frequency school accessories.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
              We serve over 500+ schools, colleges, educational trusts, and wholesale uniform dealers across the Indian subcontinent. By removing middlemen, we provide premium quality products directly from our factories to institutional doorsteps at highly competitive prices.
            </p>
            <Link to="/contact" className="btn btn-gold">
              Contact Our Sales Team
            </Link>
          </div>

          <div style={{ position: 'relative' }}>
            <div 
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: '4px solid var(--accent-gold)',
                height: '420px'
              }}
            >
              <img 
                src="/Images/Socks/Sock_Collection.webp" 
                alt="Factory and fabrics" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Overlay Stat */}
            <div 
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                backgroundColor: 'var(--primary-navy)',
                color: 'white',
                padding: '1.5rem 2.5rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                borderLeft: '4px solid var(--accent-gold)'
              }}
            >
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--accent-gold-bright)', lineHeight: '1' }}>15+</div>
              <div style={{ fontSize: '0.85rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Years of Excellence</div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          
          {/* Mission */}
          <div className="card" style={{ padding: '3rem', backgroundColor: 'var(--bg-white)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div 
              style={{
                width: '60px',
                height: '60px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(30, 64, 175, 0.08)',
                color: 'var(--secondary-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Target size={30} />
            </div>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-navy)' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
              To supply premium, durable, and highly uniform school dress lines and customized neckwear directly to institutions across India, ensuring unmatched neatness, consistent school color codes, and comfortable all-day wear.
            </p>
          </div>

          {/* Vision */}
          <div className="card" style={{ padding: '3rem', backgroundColor: 'var(--bg-white)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div 
              style={{
                width: '60px',
                height: '60px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(197, 168, 128, 0.15)',
                color: 'var(--accent-gold-bright)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Eye size={30} />
            </div>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-navy)' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
              To lead India's school branding clothing market by manufacturing fabrics that blend longevity with style, while building digital platforms that simplify complex bulk procurement for school management teams.
            </p>
          </div>

        </div>
      </section>

      {/* Manufacturing & Bulk Expertise */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          
          <div className="section-header">
            <h2>Manufacturing Capabilities & Expertise</h2>
            <p>Our centralized manufacturing hubs feature automated cutting, high-density embroidery weaving, and quality checking units.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ color: 'var(--accent-gold-bright)', flexShrink: 0 }}>
                <Settings size={32} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Advanced Jacquard Weaving</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
                  Our specialized jacquard loom lines produce intricate patterns and sharp school emblem motifs directly on ties and pocket squares with zero color fading.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ color: 'var(--accent-gold-bright)', flexShrink: 0 }}>
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Double-Locked Seam Integrity</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
                  School clothing faces rigorous daily wear. We reinforce collars, belt loops, and pockets with lock-stitches to prevent threads from loosening.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ color: 'var(--accent-gold-bright)', flexShrink: 0 }}>
                <Truck size={32} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-navy)' }}>Integrated Bulk Distribution</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
                  We separate, group, label, and pack packages by class size, facilitating easy sorting and distribution inside the school's inventory rooms.
                </p>
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div 
            style={{ 
              marginTop: '5rem',
              backgroundColor: 'var(--primary-navy)',
              color: 'white',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              textAlign: 'center',
              gap: '2rem'
            }}
            className="stats-container"
          >
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-gold-bright)', marginBottom: '0.25rem' }}>5,000+</div>
              <div style={{ fontSize: '0.9rem', color: '#94A3B8' }}>Daily Tie Capacity</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-gold-bright)', marginBottom: '0.25rem' }}>500+</div>
              <div style={{ fontSize: '0.9rem', color: '#94A3B8' }}>Schools Supplied</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-gold-bright)', marginBottom: '0.25rem' }}>100%</div>
              <div style={{ fontSize: '0.9rem', color: '#94A3B8' }}>Custom Dyed Matches</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-gold-bright)', marginBottom: '0.25rem' }}>24/7</div>
              <div style={{ fontSize: '0.9rem', color: '#94A3B8' }}>B2B Client Support</div>
            </div>
          </div>

        </div>
      </section>
      
      <style>{`
        @media (max-width: 768px) {
          .about-page .container {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .stats-container {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
            padding: 2rem !important;
          }
        }
      `}</style>

    </div>
  );
}
