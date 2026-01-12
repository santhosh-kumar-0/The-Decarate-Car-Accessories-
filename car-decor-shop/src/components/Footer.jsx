import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="logo">
              <span className="logo-icon">🚗</span>
              <div>
                <h3>THE DECARATE</h3>
                <p className="logo-sub">Car Accessories</p>
              </div>
            </div>
            <p className="company-description">
              Transforming vehicles into works of art since 2012. 
              Premium car accessories and professional installation services.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/catalog">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li>Custom Installation</li>
              <li>Interior Detailing</li>
              <li>Exterior Wrapping</li>
              <li>Audio Systems</li>
              <li>Window Tinting</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul className="contact-info">
              <li>
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <Mail size={18} />
                <span>info@thedecarate.com</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>123 Luxury Ave, Beverly Hills, CA 90210</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 The Decarate car accessories . All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-premium);
          color: var(--text-primary);
          padding: 80px 0 30px;
          border-top: 1px solid var(--border-light);
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }

        .footer-section h4 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 20px;
          color: var(--text-primary);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .logo-icon {
          font-size: 32px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo h3 {
          font-size: 24px;
          margin: 0;
        }

        .logo-sub {
          font-size: 12px;
          color: var(--primary);
          font-weight: 600;
          letter-spacing: 1px;
        }

        .company-description {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .social-links {
          display: flex;
          gap: 15px;
        }

        .social-links a {
          width: 40px;
          height: 40px;
          background: var(--bg-tertiary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .social-links a:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-3px);
        }

        .footer-section ul {
          list-style: none;
        }

        .footer-section ul li {
          margin-bottom: 12px;
        }

        .footer-section ul li a {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section ul li a:hover {
          color: var(--primary);
        }

        .contact-info li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 15px;
        }

        .contact-info svg {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-bottom {
          padding-top: 30px;
          border-top: 1px solid var(--border-light);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-bottom p {
          color: var(--text-light);
          font-size: 14px;
        }

        .legal-links {
          display: flex;
          gap: 20px;
        }

        .legal-links a {
          color: var(--text-light);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .legal-links a:hover {
          color: var(--primary);
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer