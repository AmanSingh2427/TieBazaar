import React, { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { products, CATEGORIES, SUB_CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Category state (linked to SearchParams)
  const categoryParam = searchParams.get('category') || 'All';
  const subcategoryParam = searchParams.get('subcategory') || 'All';

  // Products filter output list
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Sync parameters and inputs on search change
  useEffect(() => {
    let result = products;

    // Filter by Category
    if (categoryParam !== 'All') {
      result = result.filter(p => p.category === categoryParam);
    }

    // Filter by Subcategory (Men / Kids Collection)
    if (subcategoryParam !== 'All') {
      result = result.filter(p => 
        p.subcategories && p.subcategories.includes(subcategoryParam)
      );
    }

    // Filter by Search Input
    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        p => 
          p.name.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
  }, [categoryParam, subcategoryParam, searchTerm]);

  // Set category query param helper
  const handleCategorySelect = (categoryName) => {
    const params = { category: categoryName };
    // Clear subcategory if switching main category
    setSearchParams(params);
  };

  // Set subcategory query param helper
  const handleSubcategorySelect = (subName) => {
    const params = { category: categoryParam, subcategory: subName };
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSearchParams({});
  };

  // Determine if active category has subcategories
  const showSubcategories = 
    categoryParam === CATEGORIES.NECK_TIES || 
    categoryParam === CATEGORIES.BOW_TIES;

  return (
    <div className="products-page" style={{ paddingBottom: '6rem' }}>
      
      {/* Page Banner */}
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
          <h1 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>B2B Product Catalog</h1>
          <p style={{ color: '#cbd5e1', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            Browse our catalog, request quote estimates, or order custom fabrics with logos.
          </p>
        </div>
      </section>

      {/* Main Grid: Sidebar + Product Grid */}
      <div className="container" style={{ marginTop: '4rem' }}>
        <div className="catalog-layout">
          
          {/* 1. Sidebar Filters */}
          <aside className="catalog-sidebar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
              <Filter size={18} color="var(--primary-navy)" />
              <h3 style={{ fontSize: '1.25rem' }}>Filter Categories</h3>
            </div>

            {/* Category Accordion / Menu */}
            <ul className="sidebar-cat-list">
              <li>
                <button 
                  className={`sidebar-cat-btn ${categoryParam === 'All' ? 'active' : ''}`}
                  onClick={() => handleCategorySelect('All')}
                >
                  <span>All Categories</span>
                  <ChevronRight size={16} />
                </button>
              </li>
              {Object.values(CATEGORIES).map((cat) => (
                <li key={cat}>
                  <button 
                    className={`sidebar-cat-btn ${categoryParam === cat ? 'active' : ''}`}
                    onClick={() => handleCategorySelect(cat)}
                  >
                    <span>{cat}</span>
                    <ChevronRight size={16} />
                  </button>
                </li>
              ))}
            </ul>

            {/* Subcategories (Men/Kids Selection) */}
            {showSubcategories && (
              <div style={{ marginTop: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                  <SlidersHorizontal size={16} color="var(--primary-navy)" />
                  <h4 style={{ fontSize: '1rem' }}>Collection Type</h4>
                </div>
                <ul className="sidebar-cat-list">
                  <li>
                    <button 
                      className={`sidebar-cat-btn sub-cat-btn ${subcategoryParam === 'All' ? 'active' : ''}`}
                      onClick={() => handleSubcategorySelect('All')}
                    >
                      All Collections
                    </button>
                  </li>
                  {Object.values(SUB_CATEGORIES).map((sub) => (
                    <li key={sub}>
                      <button 
                        className={`sidebar-cat-btn sub-cat-btn ${subcategoryParam === sub ? 'active' : ''}`}
                        onClick={() => handleSubcategorySelect(sub)}
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Clean Filter trigger */}
            {(categoryParam !== 'All' || subcategoryParam !== 'All' || searchTerm) && (
              <button 
                onClick={clearFilters} 
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: '2.5rem' }}
              >
                Clear All Filters
              </button>
            )}
          </aside>

          {/* 2. Products Section (Search + Grid) */}
          <section className="catalog-content">
            
            {/* Search and results summary */}
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                gap: '1.5rem',
                marginBottom: '2.5rem',
                flexWrap: 'wrap'
              }}
            >
              {/* Search Field */}
              <div 
                style={{ 
                  position: 'relative', 
                  flexGrow: 1, 
                  maxWidth: '450px' 
                }}
              >
                <Search 
                  size={18} 
                  color="var(--text-muted)" 
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} 
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search catalog by name or pattern..."
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem 0.85rem 2.75rem',
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--bg-white)',
                    outline: 'none',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                />
              </div>

              {/* Counter */}
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                Showing <strong style={{ color: 'var(--primary-navy)' }}>{filteredProducts.length}</strong> products
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div 
                style={{ 
                  textAlign: 'center', 
                  padding: '5rem 2rem', 
                  backgroundColor: 'var(--bg-white)', 
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px dashed #cbd5e1'
                }}
              >
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products found</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  We couldn't find matches for "{searchTerm}". Try checking your spelling or clearing filters.
                </p>
                <button onClick={clearFilters} className="btn btn-gold">
                  Reset Search & Filters
                </button>
              </div>
            )}

          </section>

        </div>
      </div>

      <style>{`
        .catalog-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 3.5rem;
          align-items: start;
        }

        .catalog-sidebar {
          background-color: var(--bg-white);
          padding: 2rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 110px;
          border: 1px solid rgba(0,0,0,0.03);
        }

        .sidebar-cat-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .sidebar-cat-btn {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          cursor: pointer;
          font-family: var(--font-headers);
          font-weight: 500;
          color: var(--text-muted);
          border-radius: var(--radius-md);
          font-size: 0.95rem;
          transition: var(--transition-fast);
          text-align: left;
        }

        .sidebar-cat-btn:hover {
          background-color: var(--bg-light);
          color: var(--primary-navy);
        }

        .sidebar-cat-btn.active {
          background-color: var(--primary-navy);
          color: white !important;
        }

        .sub-cat-btn {
          font-size: 0.875rem;
          padding: 0.6rem 1rem;
          justify-content: flex-start;
        }

        .sub-cat-btn.active {
          background-color: var(--accent-gold);
          color: var(--primary-navy) !important;
        }

        @media (max-width: 1024px) {
          .catalog-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .catalog-sidebar {
            position: relative;
            top: 0;
          }
        }
      `}</style>

    </div>
  );
}
