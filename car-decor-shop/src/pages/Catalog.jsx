import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Truck,
  Shield,
  CheckCircle,
  Award,
  Users,
  Star,
  Clock
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../components/ProductContext'
import { categories } from '../data/products'

const Catalog = () => {
  const location = useLocation()
  const { products } = useProducts()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  // Get category from URL if present
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const category = params.get('category')
    if (category) {
      setSelectedCategory(category)
    }
  }, [location])

  // Filter products by category
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

  // Calculate category counts
  const categoryCounts = categories.map(category => ({
    ...category,
    count: products.filter(p => p.category === category.name).length
  }))

  return (
    <div className="catalog-page">
      {/* Hero Section */}
      <section className="catalog-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Premium Automotive Products</h1>
            <p>Explore our curated collection of high-end automotive accessories and enhancement solutions</p>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <Award size={32} />
              <div>
                <h3>Premium Quality</h3>
                <p>OEM-Grade Materials</p>
              </div>
            </div>
            <div className="stat-item">
              <CheckCircle size={32} />
              <div>
                <h3>Expert Installation</h3>
                <p>Certified Technicians</p>
              </div>
            </div>
            <div className="stat-item">
              <Users size={32} />
              <div>
                <h3>10,000+</h3>
                <p>Successful Installations</p>
              </div>
            </div>
            <div className="stat-item">
              <Clock size={32} />
              <div>
                <h3>5-Year</h3>
                <p>Warranty Coverage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        <div className="catalog-content">
          {/* Category Navigation */}
          <nav className="category-nav">
            <div className="category-header">
              <h2>Product Categories</h2>
              <p>Browse our premium product collections</p>
            </div>
            
            <div className="category-list">
              <button
                className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                <div className="category-icon">✨</div>
                <div className="category-info">
                  <h3>All Products</h3>
                  <p>Complete Collection</p>
                </div>
                <span className="category-count">{products.length} items</span>
              </button>

              {categoryCounts.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.name ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <div className="category-icon">{category.icon}</div>
                  <div className="category-info">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                  <span className="category-count">{category.count} items</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Products Area */}
          <main className="products-area">
            {/* Section Header */}
            <div className="section-header">
              <div className="header-left">
                <h2>
                  {selectedCategory === 'all' ? 'Our Premium Collection' : `${selectedCategory} Products`}
                </h2>
                <p className="product-count">
                  Showing {filteredProducts.length} premium products
                </p>
              </div>
              
              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="Grid View"
                >
                  <span className="grid-icon"></span>
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="List View"
                >
                  <span className="list-icon"></span>
                </button>
              </div>
            </div>

            {/* Products Display */}
            <div className={`products-display ${viewMode}`}>
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                />
              ))}
            </div>

            {/* No Products Message */}
            {filteredProducts.length === 0 && (
              <div className="no-products">
                <div className="no-products-content">
                  <div className="icon">🚗</div>
                  <h3>No products in this category</h3>
                  <p>Please select a different category or check back soon for new additions</p>
                  <button 
                    className="browse-all-btn"
                    onClick={() => setSelectedCategory('all')}
                  >
                    Browse All Products
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Features Banner */}
      <section className="features-section">
        <div className="container">
          <div className="features-header">
            <h2>Why Choose Our Products?</h2>
            <p>Premium quality and expert craftsmanship in every detail</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Award size={32} />
              </div>
              <h3>Premium Quality</h3>
              <p>All products are made with OEM-grade materials and undergo rigorous quality testing</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>5-Year Warranty</h3>
              <p>Comprehensive warranty coverage on all products with expert installation</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <CheckCircle size={32} />
              </div>
              <h3>Expert Installation</h3>
              <p>Professional installation by factory-trained, certified technicians</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3>Personal Service</h3>
              <p>Custom consultation and personalized service for every client</p>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="consultation-cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Interested in Our Products?</h2>
              <p>Schedule a consultation with our experts to learn more about our premium automotive solutions</p>
              
              <div className="cta-benefits">
                <div className="benefit">
                  <CheckCircle size={20} />
                  <span>Free Product Consultation</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={20} />
                  <span>Custom Recommendations</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={20} />
                  <span>Professional Installation</span>
                </div>
              </div>
            </div>
            
            <div className="cta-action">
              <Link to="/contact?type=consultation" className="consultation-btn">
                <span>Schedule Consultation</span>
                <span className="arrow">→</span>
              </Link>
              <p className="cta-note">Contact us for pricing and availability</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .catalog-page {
          padding-top: 100px;
          background: #f8fafc;
        }

        /* Hero Section */
        .catalog-hero {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          padding: 100px 0;
          color: white;
          text-align: center;
        }

        .catalog-hero h1 {
          font-size: 3.5rem;
          margin-bottom: 20px;
          font-weight: 800;
          line-height: 1.1;
        }

        .catalog-hero p {
          font-size: 1.2rem;
          color: #cbd5e1;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stats Banner */
        .stats-banner {
          padding: 60px 0;
          background: white;
          border-bottom: 1px solid #e2e8f0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 25px;
          background: #f8fafc;
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .stat-item:hover {
          transform: translateY(-5px);
          background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .stat-item svg {
          color: #2563eb;
          flex-shrink: 0;
        }

        .stat-item h3 {
          font-size: 1.5rem;
          color: #1e293b;
          margin: 0 0 5px 0;
          font-weight: 700;
        }

        .stat-item p {
          color: #64748b;
          margin: 0;
          font-size: 14px;
          font-weight: 500;
        }

        /* Main Layout */
        .catalog-content {
          padding: 60px 0 100px;
        }

        /* Category Navigation */
        .category-nav {
          margin-bottom: 60px;
        }

        .category-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .category-header h2 {
          font-size: 2.5rem;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .category-header p {
          color: #64748b;
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .category-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .category-btn {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 25px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
          width: 100%;
        }

        .category-btn:hover {
          border-color: #2563eb;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.1);
        }

        .category-btn.active {
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          border-color: #2563eb;
          color: white;
        }

        .category-btn.active .category-info h3,
        .category-btn.active .category-info p,
        .category-btn.active .category-count {
          color: white;
        }

        .category-icon {
          font-size: 32px;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border-radius: 12px;
        }

        .category-btn.active .category-icon {
          background: rgba(255, 255, 255, 0.2);
        }

        .category-info {
          flex: 1;
        }

        .category-info h3 {
          font-size: 18px;
          color: #1e293b;
          margin: 0 0 5px 0;
          font-weight: 600;
        }

        .category-info p {
          font-size: 14px;
          color: #64748b;
          margin: 0;
          line-height: 1.4;
        }

        .category-count {
          font-size: 12px;
          padding: 6px 12px;
          background: #f1f5f9;
          border-radius: 20px;
          color: #64748b;
          font-weight: 600;
        }

        /* Products Area */
        .products-area {
          background: white;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          padding-bottom: 30px;
          border-bottom: 2px solid #f1f5f9;
        }

        .header-left h2 {
          font-size: 2.2rem;
          color: #1e293b;
          margin: 0 0 10px 0;
          font-weight: 700;
        }

        .product-count {
          color: #64748b;
          font-size: 1rem;
          margin: 0;
        }

        .view-toggle {
          display: flex;
          gap: 8px;
          background: #f8fafc;
          padding: 8px;
          border-radius: 12px;
        }

        .view-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .view-btn.active {
          background: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .grid-icon, .list-icon {
          display: block;
          width: 20px;
          height: 20px;
          background: #94a3b8;
        }

        .grid-icon {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .grid-icon::before,
        .grid-icon::after {
          content: '';
          display: block;
          background: currentColor;
        }

        .list-icon {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .list-icon::before,
        .list-icon::after {
          content: '';
          display: block;
          height: 4px;
          background: currentColor;
        }

        .list-icon::before {
          width: 100%;
        }

        .list-icon::after {
          width: 60%;
        }

        .view-btn.active .grid-icon,
        .view-btn.active .list-icon {
          background: #2563eb;
        }

        /* Products Display */
        .products-display.grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 30px;
        }

        .products-display.list {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .no-products {
          padding: 80px 40px;
          text-align: center;
        }

        .no-products-content {
          max-width: 500px;
          margin: 0 auto;
        }

        .no-products .icon {
          font-size: 60px;
          margin-bottom: 20px;
        }

        .no-products h3 {
          font-size: 1.8rem;
          color: #1e293b;
          margin-bottom: 15px;
        }

        .no-products p {
          color: #64748b;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .browse-all-btn {
          padding: 15px 40px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .browse-all-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(37, 99, 235, 0.2);
        }

        /* Features Section */
        .features-section {
          padding: 100px 0;
          background: white;
        }

        .features-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .features-header h2 {
          font-size: 2.5rem;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .features-header p {
          color: #64748b;
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .feature-card {
          padding: 40px 30px;
          background: #f8fafc;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .feature-card:hover {
          border-color: #2563eb;
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(37, 99, 235, 0.1);
        }

        .feature-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          color: white;
        }

        .feature-card h3 {
          font-size: 20px;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 600;
        }

        .feature-card p {
          color: #64748b;
          line-height: 1.6;
          margin: 0;
        }

        /* Consultation CTA */
        .consultation-cta {
          padding: 100px 0;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: white;
        }

        .cta-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .cta-text h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          font-weight: 700;
        }

        .cta-text p {
          color: #cbd5e1;
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .cta-benefits {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e2e8f0;
        }

        .benefit svg {
          color: #10b981;
          flex-shrink: 0;
        }

        .cta-action {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }

        .consultation-btn {
          padding: 20px 40px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          transition: all 0.3s ease;
        }

        .consultation-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(245, 158, 11, 0.3);
          gap: 20px;
        }

        .arrow {
          font-size: 20px;
        }

        .cta-note {
          color: #94a3b8;
          font-size: 14px;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .cta-content {
            gap: 40px;
          }
        }

        @media (max-width: 992px) {
          .catalog-hero h1 {
            font-size: 2.8rem;
          }
          
          .cta-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
          
          .cta-action {
            align-items: center;
          }
          
          .category-list {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .catalog-hero {
            padding: 80px 0;
          }
          
          .catalog-hero h1 {
            font-size: 2.2rem;
          }
          
          .category-list {
            grid-template-columns: 1fr;
          }
          
          .features-header h2,
          .category-header h2 {
            font-size: 2rem;
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          
          .header-left h2 {
            font-size: 1.8rem;
          }
          
          .products-area {
            padding: 30px 20px;
          }
          
          .products-display.grid {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .category-btn {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  )
}

export default Catalog