import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Truck, 
  Award, 
  Star, 
  ChevronRight,
  Play,
  Calendar,
  Users,
  CheckCircle,
  TrendingUp,
  Zap,
  Globe,
  Heart,
  MousePointerClick,
  Clock,
  ChevronLeft,
  ChevronRight as ChevronRightIcon
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import ServiceCard from '../components/ServiceCard'
import Newsletter from '../components/Newsletter'
import { products } from '../data/products'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [featuredServices, setFeaturedServices] = useState([])
  const [scrollY, setScrollY] = useState(0)
  const [activeSlide, setActiveSlide] = useState(0)
  const [activeCarSlide, setActiveCarSlide] = useState(0)
  const videoRef = useRef(null)
  const testimonialRef = useRef(null)
  const carouselRef = useRef(null)

  const carImages = [
    "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=2000&q=80",
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=2000&q=80",
    "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=2000&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80"
  ]

  useEffect(() => {
    // Get featured products and services
    setFeaturedProducts(products.slice(0, 4))
    setFeaturedServices(services.slice(0, 3))

    // Handle scroll for parallax effects
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    
    // Auto rotate testimonial slides
    const testimonialInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    // Auto rotate carousel slides
    const carouselInterval = setInterval(() => {
      setActiveCarSlide((prev) => (prev + 1) % carImages.length)
    }, 4000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(testimonialInterval)
      clearInterval(carouselInterval)
    }
  }, [])

  const handleCarSlidePrev = () => {
    setActiveCarSlide((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  const handleCarSlideNext = () => {
    setActiveCarSlide((prev) => (prev + 1) % carImages.length)
  }

  const stats = [
    { value: '10,000+', label: 'Vehicles Enhanced', icon: '🚗' },
    { value: '4.9', label: 'Average Rating', icon: '⭐' },
    { value: '98%', label: 'Customer Satisfaction', icon: '😊' },
    { value: '50+', label: 'Awards Won', icon: '🏆' }
  ]

  const features = [
    { icon: <Shield />, title: '5-Year Warranty', desc: 'Industry-leading warranty coverage', color: '#2563eb' },
    { icon: <Truck />, title: 'Free Installation', desc: 'Professional installation included', color: '#10b981' },
    { icon: <Sparkles />, title: 'Premium Materials', desc: 'Only the finest quality materials', color: '#f59e0b' },
    { icon: <Award />, title: 'Certified Experts', desc: 'Factory-trained technicians', color: '#8b5cf6' }
  ]

  const handleTestimonialPrev = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleTestimonialNext = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <div className="home-page">
      {/* Hero Section with Carousel Background */}
      <section className="hero-section">
        {/* Carousel Background */}
        <div className="carousel-background">
          {carImages.map((image, index) => (
            <div 
              key={index}
              className={`carousel-slide ${index === activeCarSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
          <div className="carousel-overlay"></div>
        </div>

        Floating Tags
        <div className="floating-tags-container">
          {/* <div className="floating-tag tag-1">
            <TrendingUp size={16} />
            <span>#1 Rated</span>
          </div>
          <div className="floating-tag tag-2">
            <Award size={16} />
            <span></span>
          </div> */}
          {/* <div className="floating-tag tag-3">
            <Shield size={16} />
            <span>5Y Warranty</span>
          </div> */}
        </div>

        {/* Carousel Controls */}
        <div className="carousel-controls">
          <button className="carousel-btn prev" onClick={handleCarSlidePrev}>
            <ChevronLeft size={24} />
          </button>
          <div className="carousel-dots">
            {carImages.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === activeCarSlide ? 'active' : ''}`}
                onClick={() => setActiveCarSlide(index)}
              />
            ))}
          </div>
          <button className="carousel-btn next" onClick={handleCarSlideNext}>
            <ChevronRightIcon size={24} />
          </button>
        </div>

        {/* Main Content */}
        <div className="container">
          <div className="hero-content">
            {/* Left Column - Text Content */}
            <div className="hero-text">
              {/* Animated Badge */}
              <div className="hero-badge animate-fade-in">
                <Sparkles size={16} />
                <span>PREMIUM SINCE 2012</span>
              </div>

              {/* Main Title */}
              <h1 className="hero-title">
                <span className="title-line">Transform Your With Premium Luxury</span>
              </h1>

              {/* Description */}
              <p className="hero-description">
                Where cutting-edge technology meets unparalleled craftsmanship. 
                Elevate every journey with our premium automotive enhancement solutions.
              </p>

              {/* CTA Buttons */}
              <div className="hero-actions">
                <Link to="/catalog" className="btn-primary btn-glow">
                  <MousePointerClick size={20} />
                  <span>Explore Collection</span>
                  <ArrowRight size={20} />
                </Link>
                <Link to="/contact?type=booking" className="btn-secondary">
                  <Calendar size={20} />
                  <span>Book Consultation</span>
                </Link>
                {/* <button className="btn-outline">
                  <Play size={20} />
                  <span>Watch Story</span>
                </button> */}
              </div>

              {/* Stats */}
              <div className="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item" style={{ '--delay': `${index * 0.1}s` }}>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                    <div className="stat-icon">{stat.icon}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="trust-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="trust-icon" style={{ background: feature.color }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="trust-glow" style={{ background: feature.color }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="products-showcase">
        <div className="container">
          <div className="section-header">
            <div className="header-left">
              <h2 className="section-title">
                <span className="title-accent">Featured</span> Products
              </h2>
              <p className="section-subtitle">
                Curated collection of premium automotive accessories
              </p>
            </div>
            <Link to="/catalog" className="view-all-btn">
              <span>View All Products</span>
              <ChevronRight size={20} />
            </Link>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="product-wrapper"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <ProductCard product={product} compact={index > 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Parallax */}
      <section className="services-parallax">
        <div 
          className="parallax-layer layer-1" 
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        ></div>
        <div 
          className="parallax-layer layer-2" 
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Premium <span className="title-accent">Services</span>
            </h2>
            <p className="section-subtitle">
              Expert installation and customization by certified professionals
            </p>
          </div>

          <div className="services-grid">
            {featuredServices.map((service, index) => (
              <div 
                key={service.id} 
                className="service-wrapper"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Customer <span className="title-accent">Stories</span>
            </h2>
            <p className="section-subtitle">
              What our clients say about their transformation
            </p>
          </div>

          <div className="testimonials-container" ref={testimonialRef}>
            <div className="testimonial-slider">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`testimonial-slide ${index === activeSlide ? 'active' : ''}`}
                  data-aos="fade-up"
                >
                  <div className="testimonial-card">
                    <div className="testimonial-header">
                      <img src={testimonial.avatar} alt={testimonial.name} />
                      <div>
                        <h4>{testimonial.name}</h4>
                        <p>{testimonial.car}</p>
                      </div>
                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={18} fill="#fbbf24" />
                        ))}
                      </div>
                    </div>
                    <div className="testimonial-content">
                      <div className="quote-icon">"</div>
                      <p className="testimonial-text">{testimonial.comment}</p>
                    </div>
                    <div className="testimonial-footer">
                      <div className="service-tag">{testimonial.service}</div>
                      <div className="date">{testimonial.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="slider-controls">
              <button className="control-btn prev" onClick={handleTestimonialPrev}>
                <ChevronLeft size={24} />
              </button>
              <div className="slider-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === activeSlide ? 'active' : ''}`}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
              <button className="control-btn next" onClick={handleTestimonialNext}>
                <ChevronRightIcon size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive CTA */}
      <section className="cta-interactive">
        <div className="container">
          <div className="cta-content">
            <div className="cta-left">
              <h2>Ready for Transformation?</h2>
              <p>
                Book a free design consultation with our experts and 
                visualize your dream car in 3D
              </p>
              
              <div className="cta-features">
                <div className="feature">
                  <CheckCircle size={20} />
                  <span>Free 3D Visualization</span>
                </div>
                <div className="feature">
                  <CheckCircle size={20} />
                  <span>Custom Design Proposal</span>
                </div>
                <div className="feature">
                  <CheckCircle size={20} />
                  <span>Flexible Payment Plans</span>
                </div>
              </div>
              
              <Link to="/contact?type=booking" className="btn-cta">
                <Calendar size={24} />
                <span>Book Your Design Session</span>
                <ArrowRight size={24} />
              </Link>
            </div>
            
            <div className="cta-right">
              <div className="animation-container">
                <div className="rotating-disc">
                  <div className="disc disc-1"></div>
                  <div className="disc disc-2"></div>
                  <div className="disc disc-3"></div>
                  <div className="center-car">
                    <img 
                      src={carImages[activeCarSlide]}
                      alt="Car Transformation" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  )
}

export default Home

const styles = `
.home-page {
  overflow-x: hidden;
  background: #ffffff;
}

/* Hero Section with Carousel Background */
.hero-section {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 120px 0 80px;
}

/* Carousel Background */
.carousel-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.carousel-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  transition: opacity 1.5s ease-in-out;
  animation: backgroundZoom 20s linear infinite;
}

.carousel-slide.active {
  opacity: 1;
  animation-play-state: running;
}

.carousel-slide:nth-child(1) {
  animation-delay: 0s;
}
.carousel-slide:nth-child(2) {
  animation-delay: 5s;
}
.carousel-slide:nth-child(3) {
  animation-delay: 10s;
}
.carousel-slide:nth-child(4) {
  animation-delay: 15s;
}

.carousel-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.85) 0%,
    rgba(15, 23, 42, 0.75) 50%,
    rgba(15, 23, 42, 0.8) 100%
  );
  z-index: 2;
}

/* Floating Tags */
.floating-tags-container {
  position: absolute;
  top: 40%;
  right: 5%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 10;
}

.floating-tag {
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 50px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  animation: floatTag 6s ease-in-out infinite;
  white-space: nowrap;
}

.tag-1 {
  animation-delay: 0s;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.3), rgba(59, 130, 246, 0.2));
}

.tag-2 {
  animation-delay: 2s;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(251, 191, 36, 0.2));
}

.tag-3 {
  animation-delay: 4s;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(52, 211, 153, 0.2));
}

.floating-tag svg {
  flex-shrink: 0;
}

/* Carousel Controls */
.carousel-controls {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 40px;
  z-index: 10;
}

.carousel-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.carousel-btn:hover {
  background: #2563eb;
  border-color: #2563eb;
  transform: scale(1.1);
}

.carousel-dots {
  display: flex;
  gap: 12px;
}

.carousel-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.carousel-dot.active {
  background: #2563eb;
  border-color: #2563eb;
  transform: scale(1.2);
}

.carousel-dot:hover {
  background: #3b82f6;
}

/* Main Content */
.hero-content {
  position: relative;
  z-index: 3;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}

.hero-text {
  color: white;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 12px 24px;
  border-radius: 50px;
  margin-bottom: 40px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: fadeIn 1s ease-out;
}

.hero-badge svg {
  color: #f59e0b;
}

.hero-badge span {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  color: white;
  text-transform: uppercase;
}

.hero-title {
  font-size: 4.5rem;
  line-height: 1.1;
  margin-bottom: 30px;
  font-weight: 800;
  position: relative;
  display: inline-block;
}

.title-line {
  display: block;
  margin-bottom: 5px;
}

.title-line.highlight {
  background: linear-gradient(45deg, #60a5fa, #3b82f6, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: gradientShift 3s ease-in-out infinite alternate;
  position: relative;
}

.title-line.highlight::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: #60a5fa;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.typing-text {
  position: relative;
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid #60a5fa;
  animation: typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite;
}

.hero-description {
  font-size: 1.4rem;
  color: #cbd5e1;
  line-height: 1.8;
  margin-bottom: 50px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  padding: 0 20px;
}

.hero-description::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(to bottom, #60a5fa, #3b82f6);
  border-radius: 2px;
}

.hero-description::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(to bottom, #8b5cf6, #ec4899);
  border-radius: 2px;
}

/* CTA Buttons */
.hero-actions {
  display: flex;
  gap: 20px;
  margin-bottom: 60px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
}

.btn-primary, .btn-secondary, .btn-outline, .btn-cta, .view-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 18px 36px;
  border-radius: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: none;
  font-size: 16px;
  position: relative;
  overflow: hidden;
}

.btn-primary {
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: white;
  box-shadow: 0 15px 40px rgba(37, 99, 235, 0.3);
}

.btn-primary.btn-glow {
  animation: pulse-glow 2s infinite;
}

.btn-primary:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 25px 50px rgba(37, 99, 235, 0.4);
  gap: 15px;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
  transform: translateY(-5px);
}

.btn-outline {
  background: transparent;
  color: #cbd5e1;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.btn-outline:hover {
  color: #2563eb;
  border-color: #2563eb;
  transform: translateY(-5px);
}

/* Stats */
.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  max-width: 800px;
  margin: 0 auto;
  animation: fadeInUp 0.8s ease-out;
}

.stat-item {
  padding: 30px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  animation: statSlideIn 0.6s ease-out;
  animation-delay: var(--delay);
  text-align: center;
}

.stat-item:hover {
  transform: translateY(-5px);
  border-color: #2563eb;
  background: rgba(37, 99, 235, 0.2);
}

.stat-value {
  font-size: 2.2rem;
  font-weight: 800;
  color: white;
  margin-bottom: 10px;
  line-height: 1;
}

.stat-label {
  font-size: 15px;
  color: #cbd5e1;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.stat-icon {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 28px;
  opacity: 0.3;
  animation: float 6s ease-in-out infinite;
  animation-delay: var(--delay);
}

/* Trust Section */
.trust-section {
  padding: 100px 0;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  position: relative;
  overflow: hidden;
}

.trust-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  position: relative;
  z-index: 2;
}

.trust-card {
  background: white;
  padding: 50px 40px;
  border-radius: 25px;
  border: 2px solid #f1f5f9;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center;
}

.trust-card:hover {
  transform: translateY(-10px);
  border-color: transparent;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.1);
}

.trust-icon {
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 32px;
  margin: 0 auto 30px;
  position: relative;
  z-index: 2;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.trust-card:hover .trust-icon {
  transform: rotate(15deg) scale(1.1);
}

.trust-glow {
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  border-radius: 30px;
  filter: blur(20px);
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: 1;
}

.trust-card:hover .trust-glow {
  opacity: 0.3;
}

.trust-card h3 {
  font-size: 22px;
  color: #1e293b;
  margin-bottom: 15px;
  font-weight: 700;
  position: relative;
  z-index: 2;
}

.trust-card p {
  color: #64748b;
  line-height: 1.6;
  font-size: 16px;
  position: relative;
  z-index: 2;
}

/* Products Showcase */
.products-showcase {
  padding: 120px 0;
  background: white;
  position: relative;
}

.products-showcase::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 60px;
  flex-wrap: wrap;
  gap: 20px;
}

.header-left {
  flex: 1;
}

.section-title {
  font-size: 3.5rem;
  color: #1e293b;
  margin-bottom: 15px;
  font-weight: 800;
  position: relative;
  display: inline-block;
}

.title-accent {
  background: linear-gradient(45deg, #2563eb, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #2563eb, #3b82f6);
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #64748b;
  max-width: 600px;
  line-height: 1.6;
}

.view-all-btn {
  padding: 16px 32px;
  background: transparent;
  color: #2563eb;
  border: 2px solid #2563eb;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
}

.view-all-btn:hover {
  background: #2563eb;
  color: white;
  gap: 15px;
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(37, 99, 235, 0.2);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}

.product-wrapper {
  transition: transform 0.3s ease;
}

.product-wrapper:hover {
  transform: translateY(-10px);
}

/* Services Parallax */
.services-parallax {
  padding: 120px 0;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
}

.parallax-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.1;
  z-index: 1;
}

.layer-1 {
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="2" fill="%232563eb"/></svg>') repeat;
  background-size: 200px 200px;
}

.layer-2 {
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M0,50 Q25,25 50,50 T100,50" stroke="%232563eb" fill="none" stroke-width="0.5"/></svg>') repeat;
  background-size: 100px 100px;
  opacity: 0.05;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
  position: relative;
  z-index: 2;
}

.service-wrapper {
  transition: transform 0.3s ease;
}

.service-wrapper:hover {
  transform: translateY(-10px);
}

/* Testimonials Section */
.testimonials-section {
  padding: 120px 0;
  background: white;
  position: relative;
  overflow: hidden;
}

.testimonials-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
}

.testimonials-container {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.testimonial-slider {
  position: relative;
  height: 400px;
  overflow: hidden;
}

.testimonial-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transform: translateX(100px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.testimonial-slide.active {
  opacity: 1;
  transform: translateX(0);
  pointer-events: all;
}

.testimonial-card {
  background: white;
  padding: 50px;
  border-radius: 30px;
  border: 2px solid #f1f5f9;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.05);
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  border-color: #2563eb;
  transform: translateY(-10px);
  box-shadow: 0 40px 80px rgba(37, 99, 235, 0.1);
}

.testimonial-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.testimonial-header img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f1f5f9;
}

.testimonial-header h4 {
  margin: 0;
  color: #1e293b;
  font-size: 20px;
  font-weight: 700;
}

.testimonial-header p {
  margin: 5px 0 0 0;
  color: #64748b;
  font-size: 14px;
}

.rating {
  margin-left: auto;
  display: flex;
  gap: 2px;
}

.testimonial-content {
  flex: 1;
  position: relative;
  padding: 0 40px;
}

.quote-icon {
  position: absolute;
  top: -30px;
  left: 0;
  font-size: 80px;
  color: #2563eb;
  opacity: 0.1;
  font-family: serif;
  line-height: 1;
}

.testimonial-text {
  color: #475569;
  line-height: 1.6;
  font-size: 18px;
  font-style: italic;
  margin: 0;
}

.testimonial-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid #f1f5f9;
}

.service-tag {
  background: #dbeafe;
  color: #2563eb;
  padding: 10px 25px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
}

.date {
  color: #94a3b8;
  font-size: 14px;
  font-weight: 500;
}

/* Slider Controls */
.slider-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
  padding: 0 20px;
}

.control-btn {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: white;
  border: 2px solid #e2e8f0;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
  transform: scale(1.1);
}

.slider-dots {
  display: flex;
  gap: 10px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #e2e8f0;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.dot.active {
  background: #2563eb;
  transform: scale(1.2);
}

.dot:hover {
  background: #94a3b8;
}

/* Interactive CTA */
.cta-interactive {
  padding: 120px 0;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  position: relative;
  overflow: hidden;
}

.cta-interactive::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.cta-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  position: relative;
  z-index: 2;
}

.cta-left h2 {
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: white;
  font-weight: 800;
  line-height: 1.1;
}

.cta-left p {
  font-size: 1.2rem;
  color: #cbd5e1;
  margin-bottom: 40px;
  line-height: 1.6;
}

.cta-features {
  margin-bottom: 40px;
}

.cta-features .feature {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  color: #e2e8f0;
  font-size: 18px;
}

.cta-features .feature svg {
  color: #10b981;
  flex-shrink: 0;
}

.btn-cta {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
  padding: 25px 50px;
  font-size: 20px;
  font-weight: 700;
  border-radius: 15px;
  box-shadow: 0 30px 60px rgba(245, 158, 11, 0.3);
  border: none;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 15px;
}

.btn-cta:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 50px 100px rgba(245, 158, 11, 0.4);
  gap: 20px;
}

.animation-container {
  width: 100%;
  height: 400px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rotating-disc {
  position: relative;
  width: 300px;
  height: 300px;
  animation: rotate 20s linear infinite;
}

.disc {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.1);
  animation: pulse-ring 4s ease-in-out infinite;
}

.disc-2 {
  width: 80%;
  height: 80%;
  top: 10%;
  left: 10%;
  animation-delay: 1s;
}

.disc-3 {
  width: 60%;
  height: 60%;
  top: 20%;
  left: 20%;
  animation-delay: 2s;
}

.center-car {
  position: absolute;
  top: 25%;
  left: 25%;
  width: 50%;
  height: 50%;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
  border: 3px solid rgba(255, 255, 255, 0.2);
}

.center-car img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.center-car:hover img {
  transform: scale(1.1);
}

/* Animations */
@keyframes backgroundZoom {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes floatTag {
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(-15px) translateX(5px);
  }
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes typing {
  from { width: 0 }
  to { width: 100% }
}

@keyframes blink-caret {
  from, to { border-color: transparent }
  50% { border-color: #60a5fa }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 15px 40px rgba(37, 99, 235, 0.3);
  }
  50% {
    box-shadow: 0 15px 40px rgba(37, 99, 235, 0.6);
  }
}

@keyframes statSlideIn {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.95);
    opacity: 0.5;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

/* Responsive */
@media (max-width: 1200px) {
  .hero-content {
    padding: 0 30px;
  }

  .hero-stats {
    grid-template-columns: repeat(2, 1fr);
    max-width: 600px;
  }

  .cta-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 60px;
  }

  .cta-features {
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
  }
}

@media (max-width: 992px) {
  .hero-title {
    font-size: 3.5rem;
  }

  .section-title {
    font-size: 2.8rem;
  }

  .floating-tags-container {
    display: none;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-slider {
    height: 450px;
  }
}

@media (max-width: 768px) {
  .container, .hero-content {
    padding: 0 20px;
  }

  .hero-title {
    font-size: 2.8rem;
  }

  .section-title {
    font-size: 2.2rem;
  }

  .hero-description {
    font-size: 1.2rem;
    padding: 0 15px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-primary,
  .btn-secondary,
  .btn-outline {
    justify-content: center;
    text-align: center;
  }

  .hero-stats {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .carousel-controls {
    bottom: 40px;
    gap: 20px;
  }

  .carousel-btn {
    width: 40px;
    height: 40px;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-card {
    padding: 30px;
  }

  .testimonial-slider {
    height: 500px;
  }

  .slider-controls {
    flex-direction: column;
    gap: 20px;
  }

  .btn-cta {
    padding: 20px 30px;
    font-size: 18px;
  }

  .animation-container {
    height: 300px;
  }

  .rotating-disc {
    width: 250px;
    height: 250px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2.2rem;
  }

  .section-title {
    font-size: 1.8rem;
  }

  .hero-badge {
    padding: 10px 20px;
    font-size: 12px;
  }

  .hero-description {
    font-size: 1.1rem;
  }

  .trust-grid,
  .products-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-header {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }

  .rating {
    margin: 10px auto 0;
  }

  .testimonial-footer {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .carousel-controls {
    gap: 10px;
  }

  .carousel-dots {
    gap: 6px;
  }

  .carousel-dot {
    width: 8px;
    height: 8px;
  }

  .hero-stats .stat-value {
    font-size: 1.8rem;
  }
}
`

const styleSheet = document.createElement("style")
styleSheet.textContent = styles
document.head.appendChild(styleSheet)