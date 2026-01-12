// components/AdminButton.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../components/AuthContext.jsx'
import { Settings, LogOut, ChevronDown, User, LogIn } from 'lucide-react'

const AdminButton = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)

  if (!isAuthenticated) {
    return (
      <Link to="/admin/login" className="profile-login-btn" title="Login to Admin">
        <img src="https://via.placeholder.com/32/cccccc/cccccc?text=User" alt="Profile" className="profile-avatar-img" />
      </Link>
    )
  }

  return (
    <div className="admin-user-menu">
      <button 
        className="admin-user-btn"
        onClick={() => setShowDropdown(!showDropdown)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
      >
        <div className="user-avatar">
          <User size={18} />
        </div>
        <span className="user-name">{user?.name}</span>
        <ChevronDown size={16} />
      </button>
      
      {showDropdown && (
        <div className="admin-dropdown">
          <div className="dropdown-header">
            <div className="dropdown-avatar">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="dropdown-user-info">
              <h4>{user?.name}</h4>
              <p>Administrator</p>
            </div>
          </div>
          
          <div className="dropdown-menu">
            <Link to="/admin/dashboard" className="dropdown-item">
              <Settings size={16} />
              <span>Dashboard</span>
            </Link>
            <Link to="/admin/products" className="dropdown-item">
              <span>Products</span>
            </Link>
            <Link to="/admin/services" className="dropdown-item">
              <span>Services</span>
            </Link>
            <button className="dropdown-item logout" onClick={logout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .profile-login-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #f1f5f9;
          border: 2px solid #e2e8f0;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.2s ease;
          cursor: pointer;
          padding: 0;
          overflow: hidden;
        }

        .profile-login-btn:hover {
          border-color: #cbd5e1;
          box-shadow: 0 4px 12px rgba(51, 65, 85, 0.1);
          transform: scale(1.05);
        }

        .profile-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .admin-user-menu {
          position: relative;
        }

        .admin-user-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          color: #475569;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 180px;
        }

        .admin-user-btn:hover {
          background: #e2e8f0;
          border-color: #cbd5e1;
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .user-name {
          flex: 1;
          text-align: left;
        }

        .admin-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 10px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          border: 1px solid #e2e8f0;
          width: 280px;
          z-index: 1000;
          overflow: hidden;
        }

        .dropdown-header {
          padding: 20px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
        }

        .dropdown-avatar {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 15px;
        }

        .dropdown-user-info h4 {
          margin: 0 0 5px 0;
          font-size: 16px;
        }

        .dropdown-user-info p {
          margin: 0;
          font-size: 13px;
          opacity: 0.8;
        }

        .dropdown-menu {
          padding: 10px;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          color: #475569;
          text-decoration: none;
          border-radius: 10px;
          transition: all 0.2s ease;
          font-weight: 500;
          width: 100%;
          border: none;
          background: none;
          cursor: pointer;
          font-size: 14px;
        }

        .dropdown-item:hover {
          background: #f8fafc;
          color: #2563eb;
        }

        .dropdown-item.logout {
          color: #dc2626;
        }

        .dropdown-item.logout:hover {
          background: #fee2e2;
        }

        .dropdown-item svg {
          width: 16px;
          height: 16px;
        }
      `}</style>
    </div>
  )
}

export default AdminButton