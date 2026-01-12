import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar,
  CheckCircle,
  Car,
  User,
  MessageSquare
} from 'lucide-react'
import ContactForm from '../components/ContactForm'
import { openWhatsApp } from '../utils/whatsapp'

const Contact = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [bookingType, setBookingType] = useState('')
  const [bookingData, setBookingData] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const type = params.get('type')
    const id = params.get('id')
    const name = params.get('name')
    
    if (type) {
      setBookingType(type)
      
      if (type === 'service' && name) {
        setBookingData({
          type: 'service',
          name: decodeURIComponent(name),
          id: id
        })
      } else if (type === 'product' && name) {
        setBookingData({
          type: 'product',
          name: decodeURIComponent(name),
          id: id
        })
      } else if (type === 'booking') {
        setBookingData({
          type: 'general',
          name: 'General Consultation'
        })
      }
    }
  }, [location])

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Visit Our Showroom",
      details: ["123 Luxury Avenue", "Beverly Hills, CA 90210", "United States"]
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Mon-Fri: 9AM-6PM", "Sat: 10AM-4PM"]
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: ["sales@thedecarate.com", "support@thedecarate.com", "info@thedecarate.com"]
    },
    {
      icon: <Clock size={24} />,
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "Sunday: Closed"]
    }
  ]

  const services = [
    "Custom Installation",
    "Interior Detailing",
    "Exterior Wrapping",
    "Audio Systems",
    "Window Tinting",
    "Performance Upgrades"
  ]

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Get In Touch</h1>
            <p>Contact us for premium automotive services and consultations</p>
            
            {bookingData && (
              <div className="booking-banner">
                <div className="banner-content">
                  <CheckCircle size={24} />
                  <div>
                    <h3>Booking: {bookingData.name}</h3>
                    <p>We'll help you with your {bookingData.type === 'product' ? 'product installation' : 'service'}</p>
                  </div>
                </div>
                <button 
                  className="clear-booking"
                  onClick={() => {
                    navigate('/contact')
                    setBookingData(null)
                    setBookingType('')
                  }}
                >
                  Clear
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Reach out to us through any of these channels</p>
            
            <div className="info-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="info-card">
                  <div className="info-icon">{info.icon}</div>
                  <h3>{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i}>{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* WhatsApp Quick Contact */}
            <div className="whatsapp-section">
              <div className="whatsapp-card">
                <div className="whatsapp-card-icon">💬</div>
                <h3>Chat with Us on WhatsApp</h3>
                <p>Get instant support and quick responses</p>
                <button 
                  className="btn-whatsapp"
                  onClick={() => openWhatsApp({ message: 'Hello, I would like to know more about your services.' })}
                >
                  <span>Open WhatsApp Chat</span>
                </button>
              </div>
            </div>

            {/* Map Section */}
            <div className="map-section">
              <h3>Our Location</h3>
              <div className="map-container">
                <div className="map-placeholder">
                  <div className="map-overlay">
                    <h4>Visit Our Showroom</h4>
                    <p>Experience our premium services in person</p>
          
                    <button 
                      className="btn-directions"
                      onClick={() => window.open('https://maps.app.goo.gl/J1wVEnUBqTJy1Zjq8?g_st=aw', '_blank')}
                    >
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-header">
              <h2>
                {bookingData ? 'Book Your Appointment' : 'Send Us a Message'}
              </h2>
              <p>
                {bookingData 
                  ? `Fill out the form below to book your ${bookingData.name}`
                  : 'We\'ll respond within 24 hours'
                }
              </p>
            </div>

            {bookingData && (
              <div className="booking-summary">
                <div className="summary-header">
                  <Car size={20} />
                  <h4>Booking Summary</h4>
                </div>
                <div className="summary-content">
                  <div className="summary-item">
                    <span>Type:</span>
                    <span>{bookingData.type === 'product' ? 'Product Installation' : 'Service'}</span>
                  </div>
                  <div className="summary-item">
                    <span>Item:</span>
                    <span className="item-name">{bookingData.name}</span>
                  </div>
                  <div className="summary-item">
                    <span>Status:</span>
                    <span className="status pending">Pending Confirmation</span>
                  </div>
                </div>
              </div>
            )}

            {/* Service Selection */}
            {!bookingData && (
              <div className="service-selection">
                <h4>Select Service Type</h4>
                <div className="service-grid">
                  {services.map((service, index) => (
                    <button
                      key={index}
                      className={`service-btn ${bookingType === service ? 'active' : ''}`}
                      onClick={() => setBookingType(service)}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ContactForm bookingData={bookingData} bookingType={bookingType} />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Prefer to Call?</h2>
            <p>Speak directly with one of our experts</p>
            <div className="phone-number">
              <Phone size={32} />
              <a href="tel:+15551234567">+1 (555) 123-4567</a>
            </div>
            <p className="response-time">Average response time: 15 minutes</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          padding-top: 100px;
        }

        /* Hero Section */
        .contact-hero {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          padding: 80px 0;
          color: white;
          text-align: center;
        }

        .contact-hero h1 {
          font-size: 3.5rem;
          margin-bottom: 20px;
        }

        .contact-hero p {
          font-size: 1.2rem;
          color: #cbd5e1;
          max-width: 600px;
          margin: 0 auto 30px;
        }

        .booking-banner {
          background: linear-gradient(135deg, #10b981, #059669);
          padding: 20px 30px;
          border-radius: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 600px;
          margin: 30px auto 0;
          animation: slideDown 0.5s ease;
        }

        .banner-content {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .banner-content h3 {
          margin: 0 0 5px 0;
          font-size: 18px;
        }

        .banner-content p {
          margin: 0;
          color: rgba(255, 255, 255, 0.9);
          font-size: 14px;
        }

        .clear-booking {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          color: white;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .clear-booking:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Main Content */
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 60px;
          padding: 80px 0;
        }

        /* Contact Information */
        .contact-info h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
          color: var(--text-primary);
        }

        .contact-info > p {
          color: var(--text-secondary);
          margin-bottom: 40px;
          font-size: 1.1rem;
        }

        .info-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }

        .info-card {
          background: white;
          padding: 30px;
          border-radius: 16px;
          border: 1px solid var(--border-light);
          transition: all 0.3s ease;
        }

        .info-card:hover {
          border-color: var(--primary);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .info-icon {
          color: var(--primary);
          margin-bottom: 20px;
        }

        .info-card h3 {
          font-size: 18px;
          margin-bottom: 15px;
          color: var(--text-primary);
        }

        .info-card p {
          color: var(--text-secondary);
          margin-bottom: 8px;
          font-size: 14px;
        }

        .map-section {
          margin-top: 40px;
        }

        .map-section h3 {
          font-size: 1.8rem;
          margin-bottom: 20px;
          color: var(--text-primary);
        }

        .map-container {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .map-placeholder {
          height: 300px;
          background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
                      url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .map-overlay {
          text-align: center;
          color: white;
          padding: 30px;
        }

        .map-overlay h4 {
          font-size: 24px;
          margin-bottom: 10px;
        }

        .map-overlay p {
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 20px;
        }

        .btn-directions {
          padding: 12px 30px;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-directions:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }

        /* Contact Form Section */
        .contact-form-section {
          background: white;
          padding: 50px;
          border-radius: 24px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.1);
          border: 1px solid var(--border-light);
        }

        .form-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .form-header h2 {
          font-size: 2.2rem;
          margin-bottom: 15px;
          color: var(--text-primary);
        }

        .form-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .booking-summary {
          background: #f8fafc;
          padding: 25px;
          border-radius: 16px;
          margin-bottom: 30px;
          border: 1px solid var(--border-light);
        }

        .summary-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .summary-header h4 {
          margin: 0;
          color: var(--text-primary);
          font-size: 18px;
        }

        .summary-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .summary-item span:first-child {
          color: var(--text-secondary);
          font-weight: 500;
        }

        .summary-item span:last-child {
          color: var(--text-primary);
          font-weight: 600;
        }

        .item-name {
          color: var(--primary) !important;
        }

        .status.pending {
          color: #f59e0b;
          background: #fef3c7;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        .service-selection {
          margin-bottom: 30px;
        }

        .service-selection h4 {
          margin-bottom: 15px;
          color: var(--text-primary);
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .service-btn {
          padding: 12px 20px;
          background: #f8fafc;
          border: 2px solid var(--border-light);
          border-radius: 10px;
          color: var(--text-secondary);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .service-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .service-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        /* CTA Section */
        .contact-cta {
          padding: 80px 0;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: white;
          text-align: center;
        }

        .contact-cta h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }

        .contact-cta p {
          color: #cbd5e1;
          font-size: 1.1rem;
          margin-bottom: 30px;
        }

        .phone-number {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .phone-number a {
          font-size: 2rem;
          font-weight: 700;
          color: white;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .phone-number a:hover {
          color: #60a5fa;
        }

        .response-time {
          color: #94a3b8 !important;
          font-size: 0.9rem !important;
        }

        /* Animations */
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* WhatsApp Section */
        .whatsapp-section {
          margin: 50px 0;
          padding: 50px 30px;
          background: linear-gradient(135deg, rgba(37, 211, 102, 0.1) 0%, rgba(37, 211, 102, 0.05) 100%);
          border-radius: 16px;
          text-align: center;
        }

        .whatsapp-card {
          background: white;
          padding: 40px 30px;
          border-radius: 14px;
          border: 2px solid #25d366;
          box-shadow: 0 8px 24px rgba(37, 211, 102, 0.15);
          max-width: 500px;
          margin: 0 auto;
        }

        .whatsapp-card-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .whatsapp-card h3 {
          font-size: 1.8rem;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .whatsapp-card p {
          color: var(--text-secondary);
          font-size: 1rem;
          margin-bottom: 25px;
          line-height: 1.6;
        }

        .btn-whatsapp {
          background: linear-gradient(135deg, #25d366, #20ba5a);
          color: white;
          padding: 14px 40px;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .btn-whatsapp:hover {
          background: linear-gradient(135deg, #20ba5a, #1aa850);
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(37, 211, 102, 0.3);
        }

        .btn-whatsapp:active {
          transform: translateY(-1px);
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .contact-form-section {
            padding: 40px 30px;
          }
        }

        @media (max-width: 768px) {
          .contact-hero h1 {
            font-size: 2.5rem;
          }

          .info-cards {
            grid-template-columns: 1fr;
          }

          .service-grid {
            grid-template-columns: 1fr;
          }

          .phone-number a {
            font-size: 1.5rem;
          }

          .booking-banner {
            flex-direction: column;
            gap: 15px;
            text-align: left;
            align-items: flex-start;
          }

          .whatsapp-section {
            margin: 40px 0;
            padding: 30px 16px;
          }

          .whatsapp-card {
            padding: 30px 20px;
          }

          .whatsapp-card-icon {
            font-size: 3rem;
            margin-bottom: 16px;
          }

          .whatsapp-card h3 {
            font-size: 1.5rem;
            margin-bottom: 10px;
          }

          .whatsapp-card p {
            font-size: 0.95rem;
            margin-bottom: 20px;
          }

          .btn-whatsapp {
            padding: 12px 30px;
            font-size: 0.95rem;
            width: 100%;
          }
        }

      `}</style>
    </div>
  )
}

export default Contact