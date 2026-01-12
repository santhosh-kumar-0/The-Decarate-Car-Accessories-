import { useState } from 'react'
import { Send } from 'lucide-react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    console.log('Subscribed:', email)
    setIsSubscribed(true)
    setEmail('')
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <div className="newsletter-section">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for exclusive offers and updates</p>
          </div>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="subscribe-btn">
                <Send size={20} />
                Subscribe
              </button>
            </div>
            {isSubscribed && (
              <div className="success-message">
                Thank you for subscribing!
              </div>
            )}
          </form>
        </div>
      </div>

      <style jsx>{`
        .newsletter-section {
          padding: 60px 0;
          background: var(--bg-tertiary);
        }

        .newsletter-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .newsletter-text h3 {
          font-size: 28px;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .newsletter-text p {
          color: var(--text-secondary);
          max-width: 400px;
        }

        .newsletter-form {
          flex: 1;
          max-width: 500px;
        }

        .input-group {
          display: flex;
          gap: 10px;
        }

        .input-group input {
          flex: 1;
          padding: 15px 20px;
          border: 2px solid var(--border-light);
          border-radius: 10px;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .input-group input:focus {
          outline: none;
          border-color: var(--primary);
        }

        .subscribe-btn {
          background: var(--gradient-primary);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .subscribe-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .success-message {
          margin-top: 10px;
          color: var(--secondary);
          font-weight: 600;
          animation: fadeInUp 0.3s ease;
        }

        @media (max-width: 768px) {
          .newsletter-content {
            flex-direction: column;
            text-align: center;
          }

          .input-group {
            flex-direction: column;
          }

          .subscribe-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  )
}

export default Newsletter