import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Phone, Search } from "lucide-react";
import AdminButton from "../components/AdminButton";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/catalog", label: "Products" },
    { path: "/services", label: "Services" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="navbar-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-icon">🚗</div>
            <div className="logo-text">
              <h1>THE DECARATE</h1>
              <span className="logo-sub">CAR ACCESSORIES</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className={`nav-links ${isOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${
                  location.pathname === item.path ? "active" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="nav-actions">
            <button className="search-btn">
              <Search size={20} />
            </button>
            <a href="tel:+1234567890" className="phone-btn">
              <Phone size={20} />
              <span>Call Now</span>
            </a>
            <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Admin Section */}
          <div className="nav-right">
            <button className="admin-login-btn">
              <span className="admin-icon">🔧</span>
              <span className="admin-text">Admin</span>
              <Link to="/admin/login" className="admin-link"></Link>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          transition: all 0.3s ease;
          border-bottom: 1px solid var(--border-light);
        }

        .navbar.scrolled {
          box-shadow: var(--shadow-lg);
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 0;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-icon {
          font-size: 32px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-text h1 {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-primary);
          margin: 0;
        }

        .logo-sub {
          font-size: 12px;
          color: var(--primary);
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          align-items: center;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          font-size: 16px;
          position: relative;
          padding: 8px 0;
          transition: color 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--primary);
        }

        .nav-link.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--gradient-primary);
          border-radius: 1px;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .search-btn,
        .cart-btn,
        .phone-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .search-btn:hover,
        .cart-btn:hover {
          background: var(--bg-tertiary);
          color: var(--primary);
        }

        .cart-btn {
          position: relative;
        }

        .cart-count {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--accent);
          color: white;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 10px;
          font-weight: 600;
        }

        .phone-btn {
          background: var(--gradient-primary);
          color: white;
          font-weight: 600;
        }

        .phone-btn:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 8px;
        }

        @media (max-width: 1024px) {
          .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px 0;
            gap: 0;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            max-height: 0;
            overflow: hidden;
            opacity: 0;
            transition: all 0.4s ease;
            z-index: 999;
          }

          .nav-links.open {
            max-height: 500px;
            opacity: 1;
            padding: 20px 0;
          }

          .nav-link {
            width: 100%;
            text-align: center;
            padding: 16px 30px;
            border-bottom: 1px solid var(--border-light);
            display: block;
            color: var(--text-secondary);
          }

          .nav-link:hover {
            background: var(--bg-tertiary);
            color: var(--primary);
          }

          .nav-link.active {
            background: rgba(59, 130, 246, 0.1);
            color: var(--primary);
          }

          .nav-link.active::after {
            display: none;
          }

          .nav-link:last-child {
            border-bottom: none;
          }

          .menu-toggle {
            display: block;
            z-index: 1000;
          }

          .phone-btn span {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .logo-text h1 {
            font-size: 20px;
          }

          .logo-text {
            display: none;
          }

          .logo {
            gap: 8px;
          }

          .nav-actions {
            gap: 10px;
          }

          .phone-btn {
            padding: 8px 12px;
          }

          .search-btn {
            padding: 6px;
          }

          .nav-link {
            padding: 14px 20px;
            font-size: 15px;
          }

          .nav-links.open {
            max-height: 400px;
          }

          .admin-login-btn {
            padding: 10px 12px;
            font-size: 12px;
          }

          .admin-text {
            display: none;
          }

          .admin-icon {
            font-size: 16px;
          }
        }

        .admin-login-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 24px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.2);
          min-width: 120px;
          justify-content: center;
        }

        .admin-login-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .admin-login-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(37, 99, 235, 0.3);
        }

        .admin-login-btn:hover::before {
          opacity: 1;
        }

        .admin-login-btn:hover .admin-icon {
          transform: rotate(15deg) scale(1.1);
        }

        .admin-login-btn:hover .admin-text {
          letter-spacing: 0.5px;
        }

        .admin-icon {
          font-size: 18px;
          transition: transform 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .admin-text {
          position: relative;
          z-index: 2;
          transition: letter-spacing 0.3s ease;
        }

        .admin-link {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 3;
          text-decoration: none;
          color: transparent;
        }

        /* Optional: Add a subtle pulse animation for attention */
        @keyframes adminPulse {
          0%,
          100% {
            box-shadow: 0 8px 25px rgba(37, 99, 235, 0.2);
          }
          50% {
            box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
          }
        }

        .admin-login-btn {
          animation: adminPulse 4s infinite;
        }

        /* If you want it to look like a "clear/glass" button instead, here's an alternative: */
        .admin-login-btn.clear {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .admin-login-btn.clear::before {
          background: rgba(255, 255, 255, 0.1);
        }

        .admin-login-btn.clear:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.3);
        }

        /* Dark theme version */
        .admin-login-btn.dark {
          background: linear-gradient(135deg, #1e293b, #334155);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .admin-login-btn.dark::before {
          background: linear-gradient(135deg, #0f172a, #1e293b);
        }

        /* Minimal version */
        .admin-login-btn.minimal {
          background: transparent;
          border: 2px solid #2563eb;
          color: #2563eb;
          box-shadow: none;
        }

        .admin-login-btn.minimal::before {
          background: #2563eb;
        }

        .admin-login-btn.minimal:hover {
          color: white;
          background: #2563eb;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
