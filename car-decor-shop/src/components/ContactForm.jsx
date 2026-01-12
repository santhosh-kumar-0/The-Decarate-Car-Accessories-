import { useState } from 'react'
import { Send, User, Phone, Mail, Car, MessageSquare, Check } from 'lucide-react'
import { openWhatsApp } from '../utils/whatsapp'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    carModel: '',
    subject: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Send to WhatsApp
      const result = openWhatsApp({
        ownerPhone: '923055555555', // Owner's WhatsApp number
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        carModel: formData.carModel,
        service: formData.subject,
        message: formData.message
      })

      if (result.success) {
        console.log('Form submitted and sent to WhatsApp:', formData)
        setIsSubmitted(true)
        
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          carModel: '',
          subject: '',
          message: ''
        })
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="contact-form-container">
      {isSubmitted && (
        <div className="success-message">
          <Check size={24} />
          <div>
            <h4>Thank You!</h4>
            <p>Your message has been sent successfully. We'll contact you within 24 hours.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-header">
          <h3>Get In Touch</h3>
          <p>Fill out the form below and our team will contact you shortly</p>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">
              <User size={16} />
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <Mail size={16} />
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              <Phone size={16} />
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+1 (555) 123-4567"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="carModel">
              <Car size={16} />
              Car Model *
            </label>
            <input
              type="text"
              id="carModel"
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              required
              placeholder="e.g., BMW X5 2023"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            >
              <option value="">Select a subject</option>
              <option value="general">General Inquiry</option>
              <option value="sales">Product Sales</option>
              <option value="service">Service Booking</option>
              <option value="support">Technical Support</option>
              <option value="quote">Request Quote</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">
            <MessageSquare size={16} />
            Your Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Please describe your requirements in detail..."
            disabled={isSubmitting}
          />
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <div className="spinner"></div>
              Sending...
            </>
          ) : (
            <>
              <Send size={20} />
              Send Message
            </>
          )}
        </button>
      </form>

      <style jsx>{`
        .contact-form-container {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .success-message {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 30px;
          display: flex;
          align-items: flex-start;
          gap: 15px;
          animation: slideDown 0.5s ease;
        }

        .success-message h4 {
          margin: 0 0 5px 0;
          font-size: 18px;
        }

        .success-message p {
          margin: 0;
          opacity: 0.9;
          font-size: 14px;
        }

        .contact-form {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid var(--border-light);
        }

        .form-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .form-header h3 {
          font-size: 28px;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .form-header p {
          color: var(--text-secondary);
          font-size: 16px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-bottom: 25px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          font-weight: 600;
          color: var(--text-primary);
          font-size: 14px;
        }

        .form-group label svg {
          color: var(--primary);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 15px 20px;
          border: 2px solid var(--border-light);
          border-radius: 10px;
          font-size: 16px;
          font-family: 'Inter', sans-serif;
          transition: all 0.3s ease;
          background: var(--bg-secondary);
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-group input:disabled,
        .form-group select:disabled,
        .form-group textarea:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .form-group textarea {
          resize: vertical;
          min-height: 150px;
        }

        .submit-btn {
          width: 100%;
          padding: 18px;
          background: var(--gradient-primary);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s ease;
          margin-top: 20px;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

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

        @media (max-width: 768px) {
          .contact-form {
            padding: 30px 20px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .form-header h3 {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  )
}

export default ContactForm