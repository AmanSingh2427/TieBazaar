import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, HelpCircle, Layers, Palette, Truck, FileCheck, ShieldAlert } from 'lucide-react';

export default function BulkOrders() {
  const steps = [
    { title: '1. Requirement & Design', desc: 'Share your school color codes, exact logos, and quantity metrics. We create digital pattern designs.' },
    { title: '2. Prototyping & Sampling', desc: 'We build physical samples using our premium yarn cards and ship them to your committee for evaluation.' },
    { title: '3. Bulk Production', desc: 'Upon sample approval, our factory starts high-speed jacquard weaving and uniform stitching.' },
    { title: '4. Packaging & dispatch', desc: 'Cartons are sorted by size/class labels, double-sealed to avoid moisture, and dispatched via trusted freight.' }
  ];

  const fabrics = [
    { name: 'Jacquard Microfiber', use: 'Neck Ties & Bow Ties', desc: 'Highly durable, crisp texture, wrinkle-resistant and holds shape during extensive school usage.' },
    { name: 'Combed Poly-Cotton (PV)', use: 'School Shirts', desc: 'Soft breathability of cotton combined with the shape retention and easy-iron ease of polyester.' },
    { name: 'Reinforced Combed Cotton', use: 'School Socks', desc: 'Long-staple cotton fibers mixed with high-elasticity spandex to prevent sagging and heel wear.' },
    { name: 'Nylon Elastic webbing', use: 'School Belts', desc: 'Heavyweight ribbed weave supporting continuous stretching without breaking or fraying.' }
  ];

  const faqs = [
    { q: 'What is the Minimum Order Quantity (MOQ)?', a: 'Our standard MOQ is 100 units for neckties and pocket squares, 100 sets for uniforms, and 250 units for custom belts/socks. Small initial batches for new schools can be negotiated.' },
    { q: 'Can you match our exact school color shades?', a: 'Yes. We match standard Pantone color codes or analyze physical fabric samples sent to our laboratory to guarantee a 100% color match.' },
    { q: 'How long does physical sampling take?', a: 'Once design layouts are locked, manufacturing and shipping physical pre-production samples takes 7 to 10 working days.' },
    { q: 'Do you ship to remote regions in India?', a: 'Absolutely. We partner with national cargo networks like BlueDart, TCI, and Delhivery to ship uniform boxes across all states and union territories in India.' }
  ];

  return (
    <div className="bulk-orders-page" style={{ paddingBottom: '6rem' }}>
      
      {/* Banner */}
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
          <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '1rem' }}>Bulk & Institutional Orders</h1>
          <p style={{ color: 'var(--accent-gold)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
            Custom manufacturing solutions, Pantone color matching, and logistics for schools and uniform dealers.
          </p>
        </div>
      </section>

      {/* Intro Metrics */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>B2B Enterprise</span>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary-navy)' }}>
              Streamlined School Procurement
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
              We understand that uniform procurement is a major logistical process. School administrators and committee leads require top-tier fabric consistency, reliable MOQs, and absolute delivery before school sessions restart.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
              TieBazaar provides tailored B2B client desks. We handle your designs, prepare samples for parents/committee reviews, verify stitching resilience, and sort bulk containers class-wise, saving your logistics teams time.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold">Request Custom Sample</Link>
              <Link to="/products" className="btn btn-secondary">Browse Fabric Specs</Link>
            </div>
          </div>

          {/* Quick specs box */}
          <div className="card" style={{ padding: '3rem', borderLeft: '6px solid var(--accent-gold)', backgroundColor: 'var(--bg-light)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Our B2B Capabilities</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--secondary-blue)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>Custom dyed yarns to match Pantone references</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--secondary-blue)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>Custom label and size tagging inside shirts & ties</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--secondary-blue)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>Free high-resolution digital layout proofs</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="var(--secondary-blue)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>Individual moisture-sealed poly-bag packaging</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Materials & Yarn specs */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Textile & Fabric Material Selections</h2>
            <p>We source long-staple yarns and durable fibers to withstand the active routine of school environments.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {fabrics.map((fabric, idx) => (
              <div key={idx} className="card" style={{ padding: '2.5rem', backgroundColor: 'var(--bg-white)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge-gold" style={{ fontSize: '0.75rem' }}>{fabric.use}</span>
                </div>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--primary-navy)' }}>{fabric.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: '1.6' }}>{fabric.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline steps */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Procurement Timeline</h2>
            <p>From custom mockups to shipping logistics, we streamline every step of order processing.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '2.5rem', 
                  borderTop: '4px solid var(--secondary-blue)',
                  backgroundColor: 'var(--bg-light)' 
                }}
              >
                <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Answers to common B2B and institutional sourcing queries.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {faqs.map((faq, idx) => (
              <div key={idx} className="card" style={{ padding: '2rem', backgroundColor: 'var(--bg-white)' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <HelpCircle size={22} color="var(--accent-gold-bright)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)' }}>{faq.q}</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', paddingLeft: '2.25rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <div 
          style={{ 
            background: 'var(--primary-navy)', 
            color: 'white', 
            borderRadius: 'var(--radius-lg)', 
            padding: '4rem 2rem', 
            textAlign: 'center',
            border: '2px solid var(--accent-gold)'
          }}
        >
          <h2 style={{ color: 'white', fontSize: '2.25rem', marginBottom: '1rem' }}>Partner with TieBazaar.com</h2>
          <p style={{ color: '#cbd5e1', maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem' }}>
            Ensure your students have premium apparel that holds its shape and color. Request a call back from our B2B desks.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">Inquire Now</Link>
            <a href="tel:+919761844652" className="btn btn-secondary">Call +91 97618 44652</a>
          </div>
        </div>
      </section>

    </div>
  );
}
