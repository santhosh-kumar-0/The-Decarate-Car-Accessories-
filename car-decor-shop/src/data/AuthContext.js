// context/AuthContext.js
import { createContext, useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  // Check if user is logged in on initial load
  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    const userData = localStorage.getItem('adminUser')
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Hardcoded admin credentials (in production, use environment variables)
    if (email === 'admin@premiumauto.com' && password === 'Admin@1234') {
      const userData = {
        id: 1,
        email,
        name: 'Administrator',
        role: 'admin',
        permissions: ['manage_products', 'manage_services', 'manage_content', 'view_analytics']
      }
      
      const token = 'admin_jwt_token_' + Date.now()
      
      localStorage.setItem('adminToken', token)
      localStorage.setItem('adminUser', JSON.stringify(userData))
      setUser(userData)
      
      return { success: true, user: userData }
    }
    
    return { success: false, message: 'Invalid credentials' }
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    setUser(null)
    navigate('/')
  }

  const updateProfile = (data) => {
    const updatedUser = { ...user, ...data }
    localStorage.setItem('adminUser', JSON.stringify(updatedUser))
    setUser(updatedUser)
    return { success: true, user: updatedUser }
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      updateProfile,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}