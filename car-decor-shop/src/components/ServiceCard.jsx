import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Award, CheckCircle, ArrowRight, Users } from 'lucide-react'

const ServiceCard = ({ service }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="service-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="service-header">
        <div className="service-icon">{service.icon}</div>
        <div className="service-badge">{service.badge}</div>
      </div>
      
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>
      
      <div className="service-features">
        {service.features.slice(0, 3).map((feature, index) => (
          <div key={index} className="feature">
            <CheckCircle size={16} />
            <span>{feature}</span>
          </div>
        ))}
      </div>
      
      <div className="service-details">
        <div className="detail">
          <Clock size={16} />
          <span>{service.duration}</span>
        </div>
        <div className="detail">
          <Users size={16} />
          <span>Expert Team</span>
        </div>
        <div className="detail">
          <Award size={16} />
          <span>Warranty</span>
        </div>
      </div>
      
      <div className="service-actions">
        <Link 
          to={`/contact?type=service&id=${service.id}&name=${encodeURIComponent(service.title)}`}
          className="book-btn"
        >
          <Calendar size={18} />
          Book Appointment
        </Link>
        <Link to="/services" className="learn-more">
          Learn More
          <ArrowRight size={16} />
        </Link>
      </div>
      
      <div className={`service-overlay ${isHovered ? 'visible' : ''}`}></div>

      <style jsx>{`
        .service-card {
          background: rgba(255, 255, 255, 0.95);
          border-radius: 20px;
          padding: 35px;
          position: relative;
          overflow: hidden;
          border: 2px solid rgba(226, 232, 240, 0.5);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(10px);
        }

        .service-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: var(--primary);
          box-shadow: 0 30px 60px rgba(37, 99, 235, 0.15);
        }

        .service-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.05), rgba(59, 130, 246, 0.02));
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .service-overlay.visible {
          opacity: 1;
        }

        .service-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 25px;
        }

        .service-icon {
          font-size: 40px;
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 10px 20px rgba(37, 99, 235, 0.2);
          transition: all 0.3s ease;
        }

        .service-card:hover .service-icon {
          transform: rotate(10deg) scale(1.1);
        }

        .service-badge {
          padding: 8px 16px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          font-size: 12px;
          font-weight: 700;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          box-shadow: 0 5px 15px rgba(245, 158, 11, 0.3);
        }

        .service-title {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin: 0 0 15px 0;
          line-height: 1.3;
          background: linear-gradient(45deg, #1e293b, #334155);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .service-description {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 25px;
          flex-grow: 1;
          font-size: 15px;
        }

        .service-features {
          margin-bottom: 25px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          font-size: 14px;
          color: #475569;
        }

        .feature svg {
          color: #10b981;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .service-card:hover .feature svg {
          transform: scale(1.2);
        }

        .service-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 25px;
          padding-bottom: 25px;
          border-bottom: 1px solid rgba(226, 232, 240, 0.5);
        }

        .detail {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
          font-size: 12px;
          color: #64748b;
          transition: all 0.3s ease;
        }

        .service-card:hover .detail {
          transform: translateY(-3px);
        }

        .detail svg {
          color: #2563eb;
          width: 24px;
          height: 24px;
        }

        .service-price {
          margin-bottom: 25px;
        }

        .price {
          display: block;
          font-size: 36px;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 5px;
          line-height: 1;
          background: linear-gradient(45deg, #2563eb, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .price-note {
          font-size: 14px;
          color: #94a3b8;
          font-weight: 500;
        }

        .service-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: auto;
        }

        .book-btn {
          padding: 16px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s ease;
          text-decoration: none;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .book-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(37, 99, 235, 0.3);
          gap: 15px;
        }

        .book-btn::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            to right,
            transparent 0%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 100%
          );
          transform: rotate(30deg);
          transition: transform 0.6s ease;
        }

        .book-btn:hover::after {
          transform: translateX(100%) rotate(30deg);
        }

        .learn-more {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s ease;
          font-size: 14px;
          padding: 8px;
          border-radius: 8px;
        }

        .learn-more:hover {
          gap: 12px;
          background: rgba(37, 99, 235, 0.1);
          padding: 8px 16px;
        }

        @media (max-width: 768px) {
          .service-card {
            padding: 25px;
          }

          .service-header {
            flex-direction: column;
            gap: 15px;
            align-items: center;
            text-align: center;
          }

          .service-icon {
            width: 60px;
            height: 60px;
            font-size: 32px;
          }

          .service-title {
            font-size: 20px;
          }

          .service-details {
            grid-template-columns: repeat(2, 1fr);
          }

          .price {
            font-size: 32px;
          }

          .book-btn {
            padding: 14px;
            font-size: 15px;
          }
        }

        @media (max-width: 480px) {
          .service-card {
            padding: 20px;
          }

          .service-details {
            grid-template-columns: 1fr;
          }

          .service-features .feature {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  )
}

export default ServiceCard