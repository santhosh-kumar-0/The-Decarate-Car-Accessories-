// In your main App.js or routing setup
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './components/AuthContext'
import { ProductProvider } from './components/ProductContext'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Services from './pages/Services'
import Contact from './pages/Contact'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return <div>Loading...</div>
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />
  }
  
  return children
}

// Layout wrapper component
function AppLayout() {
  const location = useLocation()
  const isDashboard = location.pathname.startsWith('/admin/dashboard')
  
  return (
    <>
      {!isDashboard && <Navbar />}
      
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      
      {!isDashboard && <Footer />}
    </>
  )
}

// In your main App component
function App() {
  return (
    <Router>
      <AuthProvider>
        <ProductProvider>
          <div className="app">
            <AppLayout />
          </div>
        </ProductProvider>
      </AuthProvider>
    </Router>
  )
}

export default App