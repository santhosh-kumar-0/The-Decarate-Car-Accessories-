// components/AdminLogin.jsx
import { useState } from 'react'
import { useAuth } from '../components/AuthContext.jsx'
import { Lock, Mail, AlertCircle } from 'lucide-react'

const AdminLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = login(email, password)
    
    if (result.success) {
      window.location.href = '/admin/dashboard'
    } else {
      setError(result.message)
    }
    
    setLoading(false)
  }

  return (
    <div className="admin-login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo">
            <span className="logo-icon">🔧</span>
            <span className="logo-text">The Decarate Car Accessories</span>
          </div>
          <h1>Admin Login</h1>
          <p>Enter your credentials to access the dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label>
              <Mail size={18} />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Enter the Email account'
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={18} />
              <span>Password</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='Enter the password'
              required
            />
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>

          
        </form>

        <div className="login-footer">
          <p>For authorized personnel only. Unauthorized access is prohibited.</p>
        </div>
      </div>

      <style jsx>{`
        .admin-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          padding: 20px;
        }

        .login-container {
          width: 100%;
          max-width: 420px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
          padding: 40px;
        }

        .login-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
        }

        .logo-icon {
          font-size: 32px;
        }

        .logo-text {
          background: linear-gradient(45deg, #2563eb, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .login-header h1 {
          font-size: 28px;
          color: #1e293b;
          margin-bottom: 10px;
          font-weight: 700;
        }

        .login-header p {
          color: #64748b;
          font-size: 15px;
          line-height: 1.5;
        }

        .login-form {
          margin-bottom: 30px;
        }

        .error-message {
          background: #fee2e2;
          color: #dc2626;
          padding: 12px 15px;
          border-radius: 10px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
          color: #475569;
          font-weight: 500;
          font-size: 14px;
        }

        .form-group label svg {
          color: #64748b;
        }

        .form-group input {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 15px;
          transition: all 0.2s ease;
          background: #f8fafc;
        }

        .form-group input:focus {
          outline: none;
          border-color: #2563eb;
          background: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .login-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 10px;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-info {
          margin-top: 30px;
          padding: 20px;
          background: #f1f5f9;
          border-radius: 10px;
          text-align: center;
        }

        .info-note {
          color: #475569;
          font-size: 13px;
          line-height: 1.5;
          margin: 0;
        }

        .info-note strong {
          color: #1e293b;
        }

        .login-footer {
          text-align: center;
          padding-top: 30px;
          border-top: 1px solid #e2e8f0;
        }

        .login-footer p {
          color: #94a3b8;
          font-size: 12px;
          margin: 0;
          line-height: 1.4;
        }

        @media (max-width: 480px) {
          .login-container {
            padding: 30px 25px;
          }
          
          .login-header h1 {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  )
}

export default AdminLogin