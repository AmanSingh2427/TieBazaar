import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Award, Shield, Truck, Settings, Layers, BadgePercent, 
  ArrowRight, Landmark, GraduationCap, Users, ShieldCheck,
  Star, Quote, Phone, Send, FileSpreadsheet
} from 'lucide-react';
import { products, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import InquiryForm from '../components/InquiryForm';

export default function Home() {
  const [activeTab, setActiveTab] = useState(CATEGORIES.NECK_TIES);
  const navigate = useNavigate();

  // Filter featured products based on category tab
  const featuredList = products.filter(
    (p) => p.featured && p.category === activeTab
  );

  const categoriesData = [
    {
      name: CATEGORIES.NECK_TIES,
      description: 'Elegant Zip, Silk, Patterned and Skinny tie collections.',
      image: '/Images/Nack Tie/Solid Silk Tie Set/SPT-02_320x416.jpg',
      link: '/products?category=Neck%20Ties'
    },
    {
      name: CATEGORIES.BOW_TIES,
      description: 'Pre-tied and self-tie bow ties in solid satin and velvet.',
      image: '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-235Final1_320x320.jpg',
      link: '/products?category=Bow%20Ties'
    },
    {
      name: CATEGORIES.SCHOOL_UNIFORMS,
      description: 'Breathable shirts, trousers, pleated tunics, blazers & activewear.',
      image: '/Images/School Dress/resized-Amity Summer Girls Tunic - Class 1 to 3-1646809007238.webp',
      link: '/products?category=School%20Uniforms'
    },
    {
      name: CATEGORIES.SCHOOL_BELTS,
      description: 'Premium elasticized belts with custom embossed buckles.',
      image: '/Images/School Dress/resized-AIS_Unisex_Belt-1646807527419.webp',
      link: '/products?category=School%20Belts'
    },
    {
      name: CATEGORIES.SCHOOL_SOCKS,
      description: 'Reinforced heel & toe combed cotton school socks.',
      image: '/Images/Socks/Sock_Collection.webp',
      link: '/products?category=School%20Socks'
    },
    {
      name: CATEGORIES.POCKET_SQUARES,
      description: 'Hand-rolled silk and microfiber squares for formal dress.',
      image: '/Images/Pocket Squares/PSQ-210Gold_320x480.jpg',
      link: '/products?category=Pocket%20Squares'
    }
  ];

  const whyChooseUsData = [
    {
      icon: <Award size={36} color="var(--accent-gold-bright)" />,
      title: 'Premium Quality',
      desc: 'Double-stitched seams, anti-pilling fabrics, and deep colorfastness properties suitable for high-frequency washing.'
    },
    {
      icon: <Settings size={36} color="var(--accent-gold-bright)" />,
      title: 'Custom Branding',
      desc: 'Expert embroidery and metal buckle engraving to display your school logo or crest with pristine precision.'
    },
    {
      icon: <Layers size={36} color="var(--accent-gold-bright)" />,
      title: 'Bulk Manufacturing',
      desc: 'High-speed assembly units capable of manufacturing thousands of units per week to fulfill institutional scales.'
    },
    {
      icon: <Truck size={36} color="var(--accent-gold-bright)" />,
      title: 'Timely Delivery',
      desc: 'Optimized batch packaging and logistics coordination to guarantee delivery before academic sessions begin.'
    },
    {
      icon: <Shield size={36} color="var(--accent-gold-bright)" />,
      title: 'PAN India Supply',
      desc: 'Strong cargo and freight relationships supporting shipping and tracking to remote schools and dealers across India.'
    },
    {
      icon: <BadgePercent size={36} color="var(--accent-gold-bright)" />,
      title: 'Competitive Pricing',
      desc: 'Direct-from-manufacturer wholesale quotes without distributor markups, maximizing institutional budgets.'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Share Requirements',
      desc: 'Submit your custom measurements, logo files, fabric choices, and quantity parameters.'
    },
    {
      num: '02',
      title: 'Receive Quotation',
      desc: 'Our procurement team sends you a structured custom B2B estimate matching your volume.'
    },
    {
      num: '03',
      title: 'Sample Approval',
      desc: 'We manufacture and ship physical pre-production samples for style and fabric confirmation.'
    },
    {
      num: '04',
      title: 'Manufacturing',
      desc: 'Our high-capacity textile mills commence batch production, maintaining rigorous ISO checks.'
    },
    {
      num: '05',
      title: 'Delivery',
      desc: 'Tightly packed, sorted, and labeled cartons are shipped directly to your school or warehouse.'
    }
  ];

  const industries = [
    { icon: <GraduationCap size={40} />, title: 'Schools', desc: 'Pre-primary to senior high school uniform sets, custom ties, house activity socks, and school belts.' },
    { icon: <Landmark size={40} />, title: 'Colleges', desc: 'Graduation gowns, university blazers, custom club pocket squares, and official logo ties.' },
    { icon: <Users size={40} />, title: 'Uniform Dealers', desc: 'Wholesale batch supplies with customizable packaging labels for local uniform retailers.' },
    { icon: <ShieldCheck size={40} />, title: 'Corporate Clients', desc: 'Corporate neckties, security force shirts, and matching neckwear for hospitality personnel.' }
  ];

  const testimonials = [
    {
      quote: "TieBazaar has been our uniform accessories partner for 5 years. The custom gold-embossed belts and jacquard neckties are highly durable. Parents are very satisfied with the color retention.",
      name: "Fr. Augustine Joseph",
      role: "Principal",
      org: "St. Xavier's Secondary School, Kolkata"
    },
    {
      quote: "As a large uniform dealer in North India, finding reliable bulk suppliers is challenging. TieBazaar's MOQ pricing, low lead times, and dispatch packaging makes them highly professional to work with.",
      name: "Raman Bhatia",
      role: "Managing Director",
      org: "Bhatia Uniform Emporium, New Delhi"
    },
    {
      quote: "The pre-tied zipper ties supplied by TieBazaar solved our uniform neatness issues for younger kids. The zipper mechanism is robust and the microfiber fabric is extremely easy to wash.",
      name: "Mrs. Shalini Mehta",
      role: "Procurement Lead",
      org: "Silver Crest International School, Pune"
    }
  ];

  return (
    <div className="home-page">
      
      {/* 1. Hero Section */}
      <section 
        className="hero-section"
        style={{
          background: 'linear-gradient(135deg, rgba(11, 30, 54, 0.98) 0%, rgba(15, 43, 76, 0.95) 100%), url("/Images/Socks/Sock_Collection.webp") center/cover no-repeat',
          padding: '8rem 0',
          color: 'white',
          borderBottom: '4px solid var(--accent-gold)'
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="badge-gold animate-fade-in-up" style={{ marginBottom: '1.5rem', color: 'var(--accent-gold-bright)' }}>
            DIRECT FROM MANUFACTURER
          </div>
          <h1 
            className="animate-fade-in-up" 
            style={{ 
              fontSize: '3.5rem', 
              color: 'white', 
              maxWidth: '900px', 
              marginBottom: '1.5rem',
              lineHeight: '1.15',
              fontFamily: 'var(--font-headers)'
            }}
          >
            India's Trusted School Uniform & Tie Manufacturer
          </h1>
          <p 
            className="animate-fade-in-up" 
            style={{ 
              fontSize: '1.25rem', 
              color: '#cbd5e1', 
              maxWidth: '750px', 
              marginBottom: '3rem',
              lineHeight: '1.6' 
            }}
          >
            Premium Neck Ties, Bow Ties, Uniforms, Belts, Socks & Accessories for Schools, Institutions, and Wholesalers across India.
          </p>
          
          <div className="animate-fade-in-up" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-gold">
              <span>Get Bulk Quote</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/products" className="btn btn-secondary">
              Explore Product Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Why Choose TieBazaar */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Why Choose TieBazaar</h2>
            <p>Our commitment to custom design, bulk manufacturing capacity, and high-frequency usage ensures your school represents elegance.</p>
          </div>

          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
              gap: '2.5rem' 
            }}
          >
            {whyChooseUsData.map((item, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '2.5rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '1rem',
                  borderTop: '4px solid var(--accent-gold)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {item.icon}
                  <h3 style={{ fontSize: '1.35rem' }}>{item.title}</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Categories Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Product Categories</h2>
            <p>We manufacture institutional wear across six primary segments, catering to diverse age groups and design specifications.</p>
          </div>

          <div className="category-grid">
            {categoriesData.map((cat, idx) => (
              <div 
                key={idx} 
                className="category-card card"
                onClick={() => navigate(cat.link)}
              >
                <div className="category-img-wrapper">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="category-img"
                    onError={(e) => {
                      e.target.src = '/Images/Website Logo/Header Logo.png';
                      e.target.style.objectFit = 'contain';
                      e.target.style.padding = '2rem';
                    }}
                  />
                  <div className="category-overlay">
                    <h3>{cat.name}</h3>
                    <p>{cat.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Neckwear</h2>
            <p>Explore our trending B2B tie assemblies. Select a tab below to switch between categories.</p>
          </div>

          {/* Navigation Tabs */}
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '1rem', 
              marginBottom: '3rem',
              borderBottom: '2px solid #e2e8f0',
              paddingBottom: '1rem'
            }}
          >
            <button 
              className={`btn btn-sm ${activeTab === CATEGORIES.NECK_TIES ? 'btn-gold' : 'btn-secondary'}`}
              onClick={() => setActiveTab(CATEGORIES.NECK_TIES)}
            >
              Neck Ties
            </button>
            <button 
              className={`btn btn-sm ${activeTab === CATEGORIES.BOW_TIES ? 'btn-gold' : 'btn-secondary'}`}
              onClick={() => setActiveTab(CATEGORIES.BOW_TIES)}
            >
              Bow Ties
            </button>
          </div>

          {/* Featured Grid */}
          <div className="product-grid">
            {featuredList.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/products" className="btn btn-dark">
              <span>View All Products</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Bulk Order Process */}
      <section className="section-padding" style={{ background: 'var(--primary-navy)', color: 'white' }}>
        <div className="container">
          <div className="section-header" style={{ color: 'white' }}>
            <h2 style={{ color: 'white' }}>Our Bulk Order Process</h2>
            <p style={{ color: '#94A3B8' }}>A structured, transparent manufacturing timeline designed to deliver bulk orders on schedule.</p>
          </div>

          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1.5rem',
              position: 'relative'
            }}
          >
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="step-card" 
                style={{ 
                  background: 'rgba(255, 255, 255, 0.04)', 
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  zIndex: 2
                }}
              >
                <div style={{ fontSize: '3rem', fontFamily: 'var(--font-headers)', fontWeight: 800, color: 'var(--accent-gold)', lineHeight: 1 }}>
                  {step.num}
                </div>
                <h3 style={{ color: 'white', fontSize: '1.15rem' }}>{step.title}</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', lineHeight: '1.5' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Industries We Serve */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Industries We Serve</h2>
            <p>Our catalog is optimized for high-volume custom production across diverse education and corporate sectors.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {industries.map((item, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '2.5rem', 
                  textAlign: 'center', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '1rem' 
                }}
              >
                <div 
                  style={{ 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: 'var(--radius-full)', 
                    backgroundColor: 'rgba(11, 30, 54, 0.05)',
                    color: 'var(--primary-navy)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.4rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="section-padding" style={{ background: '#f1f5f9' }}>
        <div className="container">
          <div className="section-header">
            <h2>Partner Feedback</h2>
            <p>Hear from institutional buyers, principals, and uniform dealers who rely on TieBazaar.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {testimonials.map((item, idx) => (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '2.5rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--bg-white)'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.2rem', color: '#F59E0B' }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F59E0B" />)}
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', position: 'relative' }}>
                    <Quote size={28} color="rgba(197, 168, 128, 0.3)" style={{ flexShrink: 0, position: 'absolute', top: '-10px', left: '-5px' }} />
                    <p style={{ color: 'var(--text-dark)', fontStyle: 'italic', fontSize: '0.95rem', textIndent: '20px', lineHeight: 1.6 }}>
                      {item.quote}
                    </p>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-navy)' }}>{item.name}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {item.role}, <span style={{ color: 'var(--accent-gold-bright)' }}>{item.org}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Inquiry Form Section */}
      <section id="bulk-quote-form" className="section-padding">
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="section-header" style={{ marginBottom: '3.5rem' }}>
            <h2>Get a Free Sample & Estimate</h2>
            <p>Need custom designs or fabric samples? Share your requirements with us and a sales executive will connect shortly.</p>
          </div>
          
          <InquiryForm />
        </div>
      </section>

    </div>
  );
}
