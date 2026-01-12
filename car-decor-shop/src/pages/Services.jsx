import { useState } from 'react'
import { Clock, Award, Users, CheckCircle, Calendar, MapPin, Phone, ChevronLeft, ChevronRight } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import { useProducts } from '../components/ProductContext'
import { getGalleryFile } from '../utils/indexedDB'
import { testimonials, stats } from '../data/testimonials'
import cardImage from '../assets/card.jpeg'

// Gallery Item Component for loading files from IndexedDB
const GalleryItemComponent = ({ item, isYoutubeUrl, isLocalFile, getFileUrl }) => {
  const [fileUrl, setFileUrl] = useState(null)
  const [loading, setLoading] = useState(isLocalFile)

  if (isLocalFile && !fileUrl && loading) {
    getFileUrl(item).then(url => {
      setFileUrl(url)
      setLoading(false)
    }).catch(err => {
      console.error('Error loading file:', err)
      setLoading(false)
    })
  }

  const displayUrl = isLocalFile ? fileUrl : item.url

  return (
    <div className={`gallery-item ${item.type === 'image' ? 'gallery-img' : 'gallery-video'}`}>
      {item.type === 'image' ? (
        <div className="gallery-image-wrapper">
          {displayUrl ? (
            <>
              <img src={displayUrl} alt={item.title} />
              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#f0f0f0' }}>
              Loading...
            </div>
          )}
        </div>
      ) : isYoutubeUrl ? (
        <>
          <div className="video-wrapper">
            <iframe
              src={item.url}
              title={item.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="video-label">
            <span>{item.title}</span>
          </div>
        </>
      ) : (
        <>
          <div className="local-video-wrapper">
            {displayUrl ? (
              <video 
                controls 
                preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              >
                <source src={displayUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#000', color: '#fff' }}>
                Loading video...
              </div>
            )}
          </div>
          <div className="video-label">
            <span>{item.title}</span>
          </div>
        </>
      )}
    </div>
  )
}

const Services = () => {
  const { services, gallery } = useProducts()
  const [fileCache, setFileCache] = useState({})
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0)

  const handleNextGallery = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % gallery.length)
  }

  const handlePrevGallery = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }

  const getFileUrl = async (item) => {
    // If already cached, return cached URL
    if (fileCache[item.url]) {
      return fileCache[item.url]
    }

    // If it's a local file (stored in IndexedDB)
    if (item.isLocal) {
      try {
        const fileData = await getGalleryFile(item.url)
        if (fileData) {
          // Convert ArrayBuffer to Blob then to URL
          const blob = new Blob([fileData])
          const url = URL.createObjectURL(blob)
          setFileCache(prev => ({ ...prev, [item.url]: url }))
          return url
        }
      } catch (error) {
        console.error('Error loading file:', error)
      }
    }

    // If it's a direct URL or YouTube, return as is
    return item.url
  }

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Premium Automotive Services</h1>
            <p className="hero-description">
              Expert installation and customization services performed by certified technicians 
              using only premium materials and equipment.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <Users size={32} />
              <div>
                <h3>{stats.totalReviews.toLocaleString()}+</h3>
                <p>Satisfied Clients</p>
              </div>
            </div>
            <div className="stat-card">
              <Award size={32} />
              <div>
                <h3>{stats.averageRating}/5</h3>
                <p>Service Excellence</p>
              </div>
            </div>
            <div className="stat-card">
              <CheckCircle size={32} />
              <div>
                <h3>{stats.repeatCustomers}%</h3>
                <p>Client Retention</p>
              </div>
            </div>
            <div className="stat-card">
              <Clock size={32} />
              <div>
                <h3>{stats.responseTime}</h3>
                <p>Response Time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-list">
        <div className="container">
          <div className="section-header">
            <h2>Our Service Portfolio</h2>
            <p>Comprehensive range of premium automotive enhancement services</p>
          </div>

          {/* Services Grid - No filters or shopping elements */}
          <div className="services-grid">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Service Process</h2>
            <p>Our systematic approach to delivering exceptional results</p>
          </div>
          
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Initial Consultation</h3>
              <p>Comprehensive discussion to understand your vision and requirements</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Design & Planning</h3>
              <p>Detailed planning with our design experts for optimal solutions</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Professional Installation</h3>
              <p>Skilled execution by certified technicians using premium materials</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Quality Assurance</h3>
              <p>Rigorous quality checks and post-service support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Capabilities Section */}
      <section className="capabilities-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Capabilities</h2>
            <p>What sets our service workshop apart</p>
          </div>
          
          <div className="capabilities-grid">
            <div className="capability-card">
              <div className="capability-icon">
                <Award size={32} />
              </div>
              <h3>Certified Expertise</h3>
              <p>Factory-trained technicians with industry certifications and extensive experience</p>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">
                <CheckCircle size={32} />
              </div>
              <h3>Premium Materials</h3>
              <p>Using only OEM-grade and premium aftermarket components</p>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">
                <Clock size={32} />
              </div>
              <h3>Advanced Equipment</h3>
              <p>State-of-the-art tools and technology for precision work</p>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">
                <Users size={32} />
              </div>
              <h3>Custom Solutions</h3>
              <p>Tailored services to meet specific client requirements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Work Gallery</h2>
            <p>Showcase of our professional installation and customization projects</p>
          </div>

          {gallery.length > 0 ? (
            <div className="gallery-carousel">
              <div className="carousel-container">
                {gallery.length > 0 && (
                  <GalleryItemComponent 
                    item={gallery[currentGalleryIndex]} 
                    isYoutubeUrl={gallery[currentGalleryIndex].url && gallery[currentGalleryIndex].url.includes('youtube.com')}
                    isLocalFile={gallery[currentGalleryIndex].isLocal}
                    getFileUrl={getFileUrl}
                  />
                )}
              </div>

              {gallery.length > 1 && (
                <>
                  <button 
                    className="carousel-btn prev-btn"
                    onClick={handlePrevGallery}
                    title="Previous"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    className="carousel-btn next-btn"
                    onClick={handleNextGallery}
                    title="Next"
                  >
                    <ChevronRight size={32} />
                  </button>

                  <div className="carousel-indicators">
                    {gallery.map((_, index) => (
                      <button
                        key={index}
                        className={`indicator ${index === currentGalleryIndex ? 'active' : ''}`}
                        onClick={() => setCurrentGalleryIndex(index)}
                        title={`Go to item ${index + 1}`}
                      />
                    ))}
                  </div>

                  <div className="carousel-counter">
                    {currentGalleryIndex + 1} / {gallery.length}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="empty-gallery">
              <p>Gallery items will appear here. Add items from the admin dashboard.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Client Experiences</h2>
            <p>Testimonials from our valued clients</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Visit Our Workshop</h2>
              <p>Experience our premium services firsthand at our state-of-the-art facility</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <MapPin size={24} />
                  <div>
                    <h4>Location</h4>
                    <p>123 Premium Avenue, Automotive District</p>
                    <p>Luxury City, LC 12345</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <Phone size={24} />
                  <div>
                    <h4>Contact</h4>
                    <p>Phone: (555) 123-4567</p>
                    <p>Email: services@premiumautomotive.com</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <Clock size={24} />
                  <div>
                    <h4>Hours</h4>
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 4:00 PM</p>
                    <p>Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-visual">
              <div className="workshop-image">
                <div className="image-overlay">
                  <img src={cardImage} alt="DeCarate Car Accessories" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .services-page {
          padding-top: 100px;
        }

        /* Hero Section */
        .services-hero {
          padding: 100px 0;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          text-align: center;
          color: white;
        }

        .hero-title {
          font-size: 3.5rem;
          color: white;
          margin-bottom: 20px;
          font-weight: 800;
        }

        .hero-description {
          font-size: 1.2rem;
          color: #cbd5e1;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stats Section */
        .stats-section {
          padding: 80px 0;
          background: white;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 30px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border-color: #2563eb;
        }

        .stat-card svg {
          color: #2563eb;
          flex-shrink: 0;
        }

        .stat-card h3 {
          font-size: 2rem;
          color: #1e293b;
          margin: 0 0 5px 0;
          font-weight: 700;
        }

        .stat-card p {
          color: #64748b;
          margin: 0;
          font-weight: 500;
        }

        /* Services List */
        .services-list {
          padding: 100px 0;
          background: #f8fafc;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-header h2 {
          font-size: 2.5rem;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .section-header p {
          color: #64748b;
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }

        /* Process Section */
        .process-section {
          padding: 100px 0;
          background: white;
        }

        .process-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }

        .step {
          text-align: center;
          padding: 30px;
        }

        .step-number {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: 700;
          margin: 0 auto 30px;
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.2);
        }

        .step h3 {
          font-size: 22px;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 600;
        }

        .step p {
          color: #64748b;
          line-height: 1.6;
        }

        /* Capabilities Section */
        .capabilities-section {
          padding: 100px 0;
          background: #f8fafc;
        }

        .capabilities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .capability-card {
          background: white;
          padding: 40px 30px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .capability-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border-color: #2563eb;
        }

        .capability-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          color: white;
        }

        .capability-card h3 {
          font-size: 20px;
          color: #1e293b;
          margin-bottom: 15px;
          font-weight: 600;
        }

        .capability-card p {
          color: #64748b;
          line-height: 1.6;
        }

        /* Gallery Section */
        .gallery-section {
          padding: 100px 0;
          background: #f8fafc;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
        }

        /* Carousel Styles */
        .gallery-carousel {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 40px;
          padding: 40px 0;
        }

        .carousel-container {
          position: relative;
          width: 100%;
          max-width: 800px;
        }

        .gallery-item {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
        }

        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(37, 99, 235, 0.9);
          border: none;
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
          font-size: 0;
        }

        .carousel-btn:hover {
          background: rgba(37, 99, 235, 1);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
        }

        .carousel-btn svg {
          font-size: 32px;
        }

        .prev-btn {
          left: -80px;
        }

        .next-btn {
          right: -80px;
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #cbd5e1;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator:hover {
          background: #94a3b8;
          transform: scale(1.2);
        }

        .indicator.active {
          background: #2563eb;
          width: 32px;
          border-radius: 6px;
        }

        .carousel-counter {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.6);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
        }

        .gallery-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }

        .empty-gallery {
          text-align: center;
          padding: 80px 40px;
          color: #64748b;
          font-size: 18px;
        }

        /* Image Gallery Items */
        .gallery-img {
          background: white;
          aspect-ratio: 3/2;
        }

        .gallery-image-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
        }

        .gallery-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .gallery-item:hover .gallery-image-wrapper img {
          transform: scale(1.1);
        }

        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }

        .gallery-overlay span {
          color: white;
          font-size: 18px;
          font-weight: 600;
          text-align: center;
          padding: 20px;
        }

        /* Video Gallery Items */
        .gallery-video {
          background: white;
          aspect-ratio: 16/9;
          padding: 0;
        }

        .video-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .video-wrapper iframe {
          width: 100%;
          height: 100%;
          border: none;
          border-radius: 12px;
        }

        .local-video-wrapper {
          width: 100%;
          height: 100%;
          position: relative;
          background: #000;
        }

        .local-video-wrapper video {
          display: block;
        }

        .video-label {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
          padding: 30px 20px 20px;
          display: flex;
          align-items: flex-end;
          height: 80px;
        }

        .video-label span {
          color: white;
          font-weight: 600;
          font-size: 16px;
        }

        @media (max-width: 1200px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .carousel-btn {
            width: 50px;
            height: 50px;
          }

          .prev-btn {
            left: -70px;
          }

          .next-btn {
            right: -70px;
          }

          .carousel-btn svg {
            font-size: 24px;
          }
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .gallery-carousel {
            gap: 20px;
            padding: 20px 0;
          }

          .carousel-btn {
            position: static;
            width: 48px;
            height: 48px;
            margin: 0 10px;
          }

          .carousel-btn svg {
            font-size: 20px;
          }

          .carousel-indicators {
            margin-top: 20px;
          }

          .carousel-counter {
            top: 10px;
            right: 10px;
            padding: 6px 12px;
            font-size: 12px;
          }

          .gallery-img,
          .gallery-video {
            aspect-ratio: auto;
          }

          .gallery-img {
            min-height: 300px;
          }

          .gallery-video {
            min-height: 250px;
          }

          .video-label {
            height: 60px;
            padding: 20px 15px 15px;
          }

          .video-label span {
            font-size: 14px;
          }
        }

        @media (max-width: 640px) {
          .gallery-grid {
            gap: 15px;
          }

          .gallery-img {
            min-height: 250px;
          }

          .gallery-video {
            min-height: 200px;
          }

          .gallery-overlay span {
            font-size: 14px;
            padding: 15px;
          }
        }

        /* Testimonials */
        .testimonials-section {
          padding: 100px 0;
          background: white;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }

        /* Contact Section */
        .contact-section {
          padding: 100px 0;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: white;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .contact-info h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          font-weight: 700;
        }

        .contact-info p {
          font-size: 1.1rem;
          color: #cbd5e1;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .contact-item {
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }

        .contact-item svg {
          color: #60a5fa;
          flex-shrink: 0;
          margin-top: 5px;
        }

        .contact-item h4 {
          font-size: 18px;
          margin-bottom: 8px;
          color: white;
          font-weight: 600;
        }

        .contact-item p {
          margin: 0;
          color: #cbd5e1;
          font-size: 15px;
          line-height: 1.5;
        }

        .contact-visual {
          position: relative;
          height: 400px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 3px solid #2563eb;
          background: white;
        }

        .workshop-image {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        .image-overlay img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 16px;
        }

        @media (max-width: 992px) {
          .contact-content {
            grid-template-columns: 1fr;
          }
          
          .contact-visual {
            height: 300px;
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .services-grid,
          .testimonials-grid {
            grid-template-columns: 1fr;
          }

          .capabilities-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .stat-card {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .capabilities-grid {
            grid-template-columns: 1fr;
          }
          
          .process-steps {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default Services