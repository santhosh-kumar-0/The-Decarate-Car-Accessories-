import { useState } from 'react'
import { MessageCircle, X, Send, Car } from 'lucide-react'

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carModel: '',
    serviceType: '',
    message: ''
  })

  const serviceOptions = [
    'Interior Customization',
    'Exterior Styling',
    'Performance Upgrades',
    'Lighting Systems',
    'Audio Installation',
    'Window Tinting',
    'Paint Protection',
    'Custom Wrapping'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Format WhatsApp message
    const whatsappMessage = `
*NEW CUSTOMER INQUIRY - THE DECARATE*
===============================
👤 *Name:* ${formData.name}
📱 *Phone:* ${formData.phone}
📧 *Email:* ${formData.email}
🚗 *Car Model:* ${formData.carModel}
🔧 *Service Required:* ${formData.serviceType}
💬 *Message:*
${formData.message}
===============================
Sent from THE DECARATE Website
    `.trim()

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    
    // Your WhatsApp number (replace with actual business number)
    const whatsappNumber = '1234567890' // Format: countrycode+number
    
    // Open WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      carModel: '',
      serviceType: '',
      message: ''
    })
    
    // Close modal
    setIsOpen(false)
    
    // Show success message
    alert('Opening WhatsApp to send your inquiry...')
  }

  return (
    <>
      {/* Floating WhatsApp Button */}
      <button 
        className="whatsapp-float"
        onClick={() => setIsOpen(true)}
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="pulse-dot"></span>
      </button>

      {/* WhatsApp Modal */}
      {isOpen && (
        <div className="whatsapp-modal-overlay">
          <div className="whatsapp-modal">
            <div className="modal-header">
              <div className="header-content">
                <div className="header-icon">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <h3>Contact THE DECARATE</h3>
                  <p>We'll respond within 15 minutes</p>
                </div>
              </div>
              <button 
                className="close-modal"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="whatsapp-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">WhatsApp Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="carModel">Car Model & Year *</label>
                <div className="input-with-icon">
                  <Car size={20} />
                  <input
                    type="text"
                    id="carModel"
                    value={formData.carModel}
                    onChange={(e) => setFormData({...formData, carModel: e.target.value})}
                    required
                    placeholder="e.g., BMW X5 2023"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Service Required *</label>
                <div className="service-grid">
                  {serviceOptions.map((service, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`service-option ${formData.serviceType === service ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, serviceType: service})}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows="4"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <button type="submit" className="submit-btn">
                <Send size={20} />
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          border: none;
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 999;
          box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4);
          transition: all 0.3s ease;
        }

        .whatsapp-float:hover {
          transform: scale(1.1) rotate(10deg);
          box-shadow: 0 15px 40px rgba(37, 211, 102, 0.6);
        }

        .pulse-dot {
          position: absolute;
          top: -5px;
          right: -5px;
          width: 15px;
          height: 15px;
          background: #25D366;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .whatsapp-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1001;
          padding: 20px;
        }

        .whatsapp-modal {
          background: white;
          border-radius: 20px;
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-xl);
          animation: fadeInUp 0.3s ease-out;
        }

        .modal-header {
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: white;
          padding: 30px;
          border-radius: 20px 20px 0 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .header-icon {
          background: white;
          padding: 10px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header-icon svg {
          color: #25D366;
        }

        .modal-header h3 {
          font-size: 24px;
          margin-bottom: 5px;
        }

        .modal-header p {
          opacity: 0.9;
          font-size: 14px;
        }

        .close-modal {
          background: rgba(255, 255, 255, 0.2);
          border: none;
          color: white;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-modal:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: rotate(90deg);
        }

        .whatsapp-form {
          padding: 30px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: var(--text-primary);
          font-size: 14px;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid var(--border-light);
          border-radius: 10px;
          font-size: 16px;
          transition: all 0.3s ease;
          background: var(--bg-secondary);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .input-with-icon {
          position: relative;
        }

        .input-with-icon svg {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }

        .input-with-icon input {
          padding-left: 45px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 10px;
        }

        .service-option {
          padding: 12px;
          background: var(--bg-secondary);
          border: 2px solid var(--border-light);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
        }

        .service-option:hover {
          border-color: var(--primary-light);
          color: var(--primary);
        }

        .service-option.selected {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
          font-weight: 600;
        }

        .submit-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4);
        }

        @media (max-width: 640px) {
          .whatsapp-float {
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .service-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  )
}

export default WhatsAppButton