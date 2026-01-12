// components/AdminDashboard.jsx
import { useState } from 'react'
import { useAuth } from '../components/AuthContext'
import { useProducts } from './ProductContext'
import { saveGalleryFile, deleteGalleryFile } from '../utils/indexedDB'
import { 
  LogOut, 
  PlusCircle, 
  Package, 
  Settings, 
  Users, 
  BarChart3,
  Edit3,
  Trash2,
  Image as ImageIcon,
  DollarSign,
  CheckCircle,
  XCircle,
  Video,
  Camera
} from 'lucide-react'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const { products, services, gallery, addProduct, addService, deleteProduct, deleteService, updateProduct, updateService, addGalleryItem, deleteGalleryItem } = useProducts()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showProductForm, setShowProductForm] = useState(false)
  const [showServiceForm, setShowServiceForm] = useState(false)
  const [showGalleryForm, setShowGalleryForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [editingService, setEditingService] = useState(null)

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    description: '',
    image: '',
    features: ['Premium Quality', '5-Year Warranty']
  })

  const [newService, setNewService] = useState({
    title: '',
    description: '',
    duration: '',
    image: '',
    features: []
  })

  const [newGalleryItem, setNewGalleryItem] = useState({
    title: '',
    type: 'image',
    url: '',
    description: ''
  })

  const handleProductSubmit = (e) => {
    e.preventDefault()
    if (editingProduct) {
      updateProduct(editingProduct.id, newProduct)
      setEditingProduct(null)
    } else {
      addProduct(newProduct)
    }
    setNewProduct({
      name: '',
      category: '',
      description: '',
      image: '',
      features: ['Premium Quality', '5-Year Warranty']
    })
    setShowProductForm(false)
  }

  const handleServiceSubmit = (e) => {
    e.preventDefault()
    if (editingService) {
      updateService(editingService.id, newService)
      setEditingService(null)
    } else {
      addService(newService)
    }
    setNewService({
      title: '',
      description: '',
      duration: '',
      image: '',
      features: []
    })
    setShowServiceForm(false)
  }

  const openProductEdit = (product) => {
    setEditingProduct(product)
    setNewProduct({
      name: product.name,
      category: product.category,
      description: product.description,
      image: product.image,
      features: product.features || ['Premium Quality', '5-Year Warranty']
    })
    setShowProductForm(true)
  }

  const openServiceEdit = (service) => {
    setEditingService(service)
    setNewService({
      title: service.title,
      description: service.description,
      duration: service.duration,
      image: service.image,
      features: service.features || []
    })
    setShowServiceForm(true)
  }

  const closeProductForm = () => {
    setShowProductForm(false)
    setEditingProduct(null)
    setNewProduct({
      name: '',
      category: '',
      description: '',
      image: '',
      features: ['Premium Quality', '5-Year Warranty']
    })
  }

  const closeServiceForm = () => {
    setShowServiceForm(false)
    setEditingService(null)
    setNewService({
      title: '',
      description: '',
      duration: '',
      image: '',
      features: []
    })
  }

  const handleGallerySubmit = (e) => {
    e.preventDefault()
    if (newGalleryItem.title && newGalleryItem.url) {
      addGalleryItem(newGalleryItem)
      setNewGalleryItem({
        title: '',
        type: 'image',
        url: '',
        description: ''
      })
      setShowGalleryForm(false)
    } else {
      alert('Please fill in all required fields')
    }
  }

  const closeGalleryForm = () => {
    setShowGalleryForm(false)
    setNewGalleryItem({
      title: '',
      type: 'image',
      url: '',
      description: ''
    })
  }

  const handleGalleryFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (limit to 100MB)
      if (file.size > 100 * 1024 * 1024) {
        alert('File size must be less than 100MB')
        return
      }

      const reader = new FileReader()
      reader.onload = async (event) => {
        try {
          const fileId = `gallery_${Date.now()}`
          // Store file data in IndexedDB
          const saved = await saveGalleryFile(fileId, event.target.result)
          
          if (saved) {
            setNewGalleryItem({
              ...newGalleryItem,
              url: fileId, // Store file ID instead of data URL
              isLocal: true
            })
          } else {
            alert('Failed to upload file. Please try again.')
          }
        } catch (error) {
          console.error('Upload error:', error)
          alert('Error uploading file. Please try again.')
        }
      }
      reader.readAsArrayBuffer(file)
    }
  }

  const storeFileInIndexedDB = (fileName, fileData) => {
    const request = indexedDB.open('GalleryDB', 1)
    
    request.onerror = () => {
      console.error('IndexedDB error:', request.error)
    }
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains('files')) {
        db.createObjectStore('files', { keyPath: 'id', autoIncrement: true })
      }
    }
    
    request.onsuccess = () => {
      const db = request.result
      const transaction = db.transaction(['files'], 'readwrite')
      const objectStore = transaction.objectStore('files')
      objectStore.add({ fileName, fileData, timestamp: Date.now() })
    }
  }

  const getFileFromIndexedDB = (fileName) => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('GalleryDB', 1)
      
      request.onsuccess = () => {
        const db = request.result
        const transaction = db.transaction(['files'], 'readonly')
        const objectStore = transaction.objectStore('files')
        const query = objectStore.getAll()
        
        query.onsuccess = () => {
          const file = query.result.find(f => f.fileName === fileName)
          resolve(file ? file.fileData : null)
        }
      }
      
      request.onerror = () => reject(request.error)
    })
  }

  const renderDashboard = () => (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#3b82f6' }}>
            <Package size={24} />
          </div>
          <div className="stat-info">
            <h3>{products.length}</h3>
            <p>Total Products</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#10b981' }}>
            <Settings size={24} />
          </div>
          <div className="stat-info">
            <h3>{services.length}</h3>
            <p>Total Services</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f59e0b' }}>
            <Users size={24} />
          </div>
          <div className="stat-info">
            <h3>1,234</h3>
            <p>Visitors Today</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#8b5cf6' }}>
            <BarChart3 size={24} />
          </div>
          <div className="stat-info">
            <h3>98%</h3>
            <p>Satisfaction Rate</p>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon success">
              <PlusCircle size={18} />
            </div>
            <div className="activity-content">
              <p>New product added: <strong>Carbon Fiber Spoiler</strong></p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon success">
              <PlusCircle size={18} />
            </div>
            <div className="activity-content">
              <p>New service added: <strong>Custom Wrap Installation</strong></p>
              <span className="activity-time">5 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderProducts = () => (
    <div className="products-management">
      <div className="section-header">
        <h2>Products Management</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowProductForm(true)}
        >
          <PlusCircle size={18} />
          Add New Product
        </button>
      </div>

      {showProductForm && (
        <div className="form-modal">
          <div className="form-modal-content">
            <div className="form-header">
              <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button 
                className="close-btn"
                onClick={() => closeProductForm()}
              >
                <XCircle size={20} />
              </button>
            </div>
            <form onSubmit={handleProductSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    placeholder="Enter product name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Interior Decor">Interior Decor</option>
                    <option value="Exterior Styling">Exterior Styling</option>
                    <option value="Performance Parts">Performance Parts</option>
                    <option value="Lighting Systems">Lighting Systems</option>
                    <option value="Audio Systems">Audio Systems</option>
                    <option value="Custom Wrapping">Custom Wrapping</option>
                    <option value="Protection">Protection</option>
                    <option value="Electronics">Electronics</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="text"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    placeholder="Enter product description"
                    rows="4"
                    required
                  ></textarea>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => closeProductForm()}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckCircle size={18} />
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="products-list">
        {products.length === 0 ? (
          <div className="empty-state">
            <Package size={48} />
            <h4>No products added yet</h4>
            <p>Start by adding your first product</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                {product.image && (
                  <img src={product.image} alt={product.name} className="product-image" />
                )}
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-category">{product.category}</p>
                </div>
                <div className="product-actions">
                  <button 
                    className="action-btn edit"
                    onClick={() => openProductEdit(product)}
                    title="Edit product"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={() => deleteProduct(product.id)}
                    title="Delete product"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const renderServices = () => (
    <div className="services-management">
      <div className="section-header">
        <h2>Services Management</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowServiceForm(true)}
        >
          <PlusCircle size={18} />
          Add New Service
        </button>
      </div>

      {showServiceForm && (
        <div className="form-modal">
          <div className="form-modal-content">
            <div className="form-header">
              <h3>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
              <button 
                className="close-btn"
                onClick={() => closeServiceForm()}
              >
                <XCircle size={20} />
              </button>
            </div>
            <form onSubmit={handleServiceSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Service Title</label>
                  <input
                    type="text"
                    value={newService.title}
                    onChange={(e) => setNewService({...newService, title: e.target.value})}
                    placeholder="Enter service title"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={newService.duration}
                    onChange={(e) => setNewService({...newService, duration: e.target.value})}
                    placeholder="e.g., 2-3 hours"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="text"
                    value={newService.image}
                    onChange={(e) => setNewService({...newService, image: e.target.value})}
                    placeholder="https://example.com/service.jpg"
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    value={newService.description}
                    onChange={(e) => setNewService({...newService, description: e.target.value})}
                    placeholder="Enter service description"
                    rows="4"
                    required
                  ></textarea>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => closeServiceForm()}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckCircle size={18} />
                  {editingService ? 'Update Service' : 'Add Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="services-list">
        {services.length === 0 ? (
          <div className="empty-state">
            <Settings size={48} />
            <h4>No services added yet</h4>
            <p>Start by adding your first service</p>
          </div>
        ) : (
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-info">
                  <h4>{service.title}</h4>
                  <p className="service-duration">Duration: {service.duration}</p>
                  <p className="service-description">{service.description}</p>
                </div>
                <div className="service-actions">
                  <button 
                    className="action-btn edit"
                    onClick={() => openServiceEdit(service)}
                    title="Edit service"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={() => deleteService(service.id)}
                    title="Delete service"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const renderGallery = () => (
    <div className="gallery-management">
      <div className="section-header">
        <h2>Gallery Management</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowGalleryForm(true)}
        >
          <PlusCircle size={18} />
          Add Gallery Item
        </button>
      </div>

      {showGalleryForm && (
        <div className="form-container">
          <div className="form-header">
            <h3>Add New Gallery Item</h3>
            <button 
              className="close-btn"
              onClick={() => closeGalleryForm()}
            >
              ×
            </button>
          </div>
          <form onSubmit={handleGallerySubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Type *</label>
                <select
                  value={newGalleryItem.type}
                  onChange={(e) => setNewGalleryItem({...newGalleryItem, type: e.target.value})}
                  required
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={newGalleryItem.title}
                  onChange={(e) => setNewGalleryItem({...newGalleryItem, title: e.target.value})}
                  placeholder="e.g., Interior Customization"
                  required
                />
              </div>
            </div>
            <div className="form-group full-width">
              <label>Upload {newGalleryItem.type === 'image' ? 'Image' : 'Video'} *</label>
              <div className="file-upload-wrapper">
                <input
                  type="file"
                  id="gallery-file-input"
                  onChange={handleGalleryFileUpload}
                  accept={newGalleryItem.type === 'image' ? 'image/*' : 'video/*'}
                  required={!newGalleryItem.url}
                />
                <label htmlFor="gallery-file-input" className="file-upload-label">
                  <div className="file-upload-content">
                    {newGalleryItem.url ? (
                      <>
                        <CheckCircle size={32} />
                        <span>File selected ✓</span>
                      </>
                    ) : (
                      <>
                        {newGalleryItem.type === 'image' ? <ImageIcon size={32} /> : <Video size={32} />}
                        <span>Click to upload {newGalleryItem.type}</span>
                        <small>or drag and drop</small>
                      </>
                    )}
                  </div>
                </label>
              </div>
              <small>
                {newGalleryItem.type === 'image' 
                  ? 'Supported formats: JPG, PNG, GIF (max 100MB)'
                  : 'Supported formats: MP4, WebM, Ogg (max 100MB)'}
              </small>
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                value={newGalleryItem.description}
                onChange={(e) => setNewGalleryItem({...newGalleryItem, description: e.target.value})}
                placeholder="Optional description"
                rows="3"
              ></textarea>
            </div>
            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => closeGalleryForm()}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                <CheckCircle size={18} />
                Add to Gallery
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="gallery-list">
        {gallery.length === 0 ? (
          <div className="empty-state">
            <Camera size={48} />
            <h4>No gallery items yet</h4>
            <p>Start by adding images or videos of your work</p>
          </div>
        ) : (
          <div className="gallery-grid-admin">
            {gallery.map(item => (
              <div key={item.id} className="gallery-item-card">
                <div className="gallery-preview">
                  {item.type === 'image' ? (
                    <img src={item.url} alt={item.title} />
                  ) : (
                    <div className="video-placeholder">
                      <Video size={40} />
                      <span>{item.title}</span>
                    </div>
                  )}
                  <div className="item-type-badge">{item.type}</div>
                </div>
                <div className="gallery-info">
                  <h4>{item.title}</h4>
                  <p className="url-text">{item.url}</p>
                  {item.description && <p className="description">{item.description}</p>}
                </div>
                <div className="gallery-actions">
                  <button 
                    className="action-btn delete"
                    onClick={async () => {
                      // Delete from IndexedDB if it's a local file
                      if (item.isLocal) {
                        await deleteGalleryFile(item.url)
                      }
                      deleteGalleryItem(item.id)
                    }}
                    title="Delete item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <span className="logo-icon">🔧</span>
            <span className="logo-text"> Admin</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={20} />
            <span>Products</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            <Settings size={20} />
            <span>Services</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            <Camera size={20} />
            <span>Gallery</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="user-details">
              <h4>{user?.name}</h4>
              <p>Admin</p>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <header className="admin-header">
          <h1>
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'products' && 'Products Management'}
            {activeTab === 'services' && 'Services Management'}
            {activeTab === 'gallery' && 'Gallery Management'}
            {activeTab === 'settings' && 'Settings'}
          </h1>
          <div className="header-actions">
            <div className="welcome-message">
              Welcome back, <strong>{user?.name}</strong>
            </div>
          </div>
        </header>

        <div className="content-area">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'services' && renderServices()}
          {activeTab === 'gallery' && renderGallery()}
          {activeTab === 'settings' && (
            <div className="settings-container">
              <h2>Website Settings</h2>
              <p>Configure your website settings here.</p>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        .admin-dashboard {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
        }

        /* Sidebar Styles */
        .admin-sidebar {
          width: 260px;
          background: white;
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          position: fixed;
          height: 100vh;
          left: 0;
          top: 0;
        }

        .sidebar-header {
          padding: 30px 25px;
          border-bottom: 1px solid #e2e8f0;
        }

        .admin-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 18px;
          color: #1e293b;
        }

        .logo-icon {
          font-size: 24px;
        }

        .logo-text {
          background: linear-gradient(45deg, #2563eb, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .sidebar-nav {
          flex: 1;
          padding: 25px 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 15px 25px;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          font-size: 15px;
          font-weight: 500;
        }

        .nav-item:hover {
          background: #f1f5f9;
          color: #2563eb;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(37, 99, 235, 0.1) 0%, rgba(37, 99, 235, 0.05) 100%);
          color: #2563eb;
          border-right: 3px solid #2563eb;
        }

        .nav-item:nth-child(1):hover {
          color: #3b82f6;
        }

        .nav-item:nth-child(1).active {
          color: #3b82f6;
          border-right-color: #3b82f6;
          background: linear-gradient(90deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%);
        }

        .nav-item:nth-child(2):hover {
          color: #10b981;
        }

        .nav-item:nth-child(2).active {
          color: #10b981;
          border-right-color: #10b981;
          background: linear-gradient(90deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%);
        }

        .nav-item:nth-child(3):hover {
          color: #f59e0b;
        }

        .nav-item:nth-child(3).active {
          color: #f59e0b;
          border-right-color: #f59e0b;
          background: linear-gradient(90deg, rgba(245, 158, 11, 0.15) 0%, rgba(245, 158, 11, 0.05) 100%);
        }

        .nav-item:nth-child(4):hover {
          color: #8b5cf6;
        }

        .nav-item:nth-child(4).active {
          color: #8b5cf6;
          border-right-color: #8b5cf6;
          background: linear-gradient(90deg, rgba(139, 92, 246, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%);
        }

        .sidebar-footer {
          padding: 25px;
          border-top: 1px solid #e2e8f0;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .user-avatar {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 18px;
        }

        .user-details h4 {
          margin: 0 0 5px 0;
          font-size: 15px;
          color: #1e293b;
        }

        .user-details p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
        }

        .logout-btn {
          width: 100%;
          padding: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #f1f5f9;
          border: none;
          border-radius: 10px;
          color: #64748b;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background: #fee2e2;
          color: #dc2626;
        }

        /* Main Content Styles */
        .admin-content {
          flex: 1;
          margin-left: 260px;
          padding: 0;
          min-height: 100vh;
        }

        .admin-header {
          background: white;
          padding: 25px 40px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .admin-header h1 {
          margin: 0;
          font-size: 28px;
          color: #1e293b;
          font-weight: 700;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .welcome-message {
          color: #64748b;
          font-size: 15px;
        }

        .welcome-message strong {
          color: #2563eb;
        }

        .content-area {
          padding: 40px;
        }

        /* Dashboard Styles */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 25px;
          margin-bottom: 40px;
        }

        .stat-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 25px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border-color: #2563eb;
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .stat-info h3 {
          margin: 0 0 8px 0;
          font-size: 32px;
          color: #1e293b;
          font-weight: 700;
        }

        .stat-info p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
        }

        .recent-activity {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 30px;
        }

        .recent-activity h3 {
          margin: 0 0 25px 0;
          font-size: 20px;
          color: #1e293b;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          padding: 15px;
          background: #f8fafc;
          border-radius: 12px;
        }

        .activity-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .activity-icon.success {
          background: #d1fae5;
          color: #10b981;
        }

        .activity-content {
          flex: 1;
        }

        .activity-content p {
          margin: 0 0 5px 0;
          color: #475569;
          font-size: 14px;
        }

        .activity-content strong {
          color: #1e293b;
        }

        .activity-time {
          color: #94a3b8;
          font-size: 12px;
        }

        /* Products/Services Management */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .section-header h2 {
          margin: 0;
          font-size: 24px;
          color: #1e293b;
        }

        .btn-primary {
          padding: 12px 24px;
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.2);
        }

        .btn-secondary {
          padding: 12px 24px;
          background: #f1f5f9;
          color: #475569;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-secondary:hover {
          background: #e2e8f0;
        }

        /* Form Modal */
        .form-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .form-modal-content {
          background: white;
          border-radius: 20px;
          width: 100%;
          max-width: 700px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px;
          border-bottom: 1px solid #e2e8f0;
        }

        .form-header h3 {
          margin: 0;
          font-size: 22px;
          color: #1e293b;
        }

        .close-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 5px;
          transition: color 0.2s ease;
        }

        .close-btn:hover {
          color: #64748b;
        }

        form {
          padding: 30px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          margin-bottom: 8px;
          color: #475569;
          font-weight: 500;
          font-size: 14px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 12px 15px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 15px;
          transition: all 0.2s ease;
          background: #f8fafc;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #2563eb;
          background: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          padding-top: 30px;
          border-top: 1px solid #e2e8f0;
        }

        /* Products/Services Lists */
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          background: white;
          border: 2px dashed #e2e8f0;
          border-radius: 16px;
        }

        .empty-state svg {
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .empty-state h4 {
          margin: 0 0 10px 0;
          color: #475569;
        }

        .empty-state p {
          margin: 0;
          color: #94a3b8;
        }

        .products-grid,
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .product-card,
        .service-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 20px;
          transition: all 0.2s ease;
        }

        .product-card:hover,
        .service-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
          border-color: #2563eb;
        }

        .product-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .product-info h4,
        .service-info h4 {
          margin: 0 0 8px 0;
          font-size: 16px;
          color: #1e293b;
        }

        .product-category,
        .service-duration {
          color: #64748b;
          font-size: 13px;
          margin: 0 0 5px 0;
        }

        .product-price,
        .service-price {
          color: #2563eb;
          font-weight: 600;
          font-size: 18px;
          margin: 0 0 10px 0;
        }

        .service-description {
          color: #64748b;
          font-size: 14px;
          line-height: 1.4;
          margin: 0 0 15px 0;
        }

        .product-actions,
        .service-actions {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          padding: 8px 12px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .action-btn.edit {
          background: #dbeafe;
          color: #2563eb;
        }

        .action-btn.edit:hover {
          background: #bfdbfe;
        }

        .action-btn.delete {
          background: #fee2e2;
          color: #dc2626;
        }

        .action-btn.delete:hover {
          background: #fecaca;
        }

        /* File Upload Styles */
        .file-upload-wrapper {
          position: relative;
          margin-bottom: 10px;
        }

        #gallery-file-input {
          display: none;
        }

        .file-upload-label {
          display: block;
          cursor: pointer;
        }

        .file-upload-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px;
          background: linear-gradient(135deg, #f0f9ff 0%, #f5f3ff 100%);
          border: 2px dashed #3b82f6;
          border-radius: 12px;
          transition: all 0.3s ease;
          gap: 10px;
          color: #2563eb;
        }

        .file-upload-label:hover .file-upload-content {
          background: linear-gradient(135deg, #e0f2fe 0%, #ede9fe 100%);
          border-color: #1d4ed8;
        }

        .file-upload-content svg {
          color: #2563eb;
        }

        .file-upload-content span {
          font-weight: 600;
          font-size: 16px;
          color: #1e293b;
        }

        .file-upload-content small {
          color: #64748b;
          font-size: 12px;
        }

        /* Settings */
        .settings-container {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 30px;
        }

        .settings-container h2 {
          margin: 0 0 10px 0;
          color: #1e293b;
        }

        .settings-container p {
          color: #64748b;
          margin: 0;
        }

        @media (max-width: 1200px) {
          .admin-sidebar {
            width: 80px;
          }
          
          .admin-sidebar .logo-text,
          .admin-sidebar .nav-item span,
          .admin-sidebar .user-details,
          .admin-sidebar .logout-btn span {
            display: none;
          }
          
          .admin-content {
            margin-left: 80px;
          }
          
          .admin-logo,
          .nav-item,
          .logout-btn {
            justify-content: center;
          }
          
          .sidebar-header {
            padding: 25px 15px;
          }
          
          .sidebar-nav {
            padding: 20px 0;
          }
          
          .nav-item {
            padding: 15px;
          }
          
          .sidebar-footer {
            padding: 20px 15px;
          }
          
          .user-info {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .admin-header {
            padding: 20px;
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .content-area {
            padding: 20px;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .products-grid,
          .services-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Gallery Management Styles */
        .gallery-management {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .gallery-management .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          gap: 20px;
        }

        .gallery-management .section-header h2 {
          margin: 0;
          font-size: 24px;
          color: #1e293b;
          font-weight: 700;
        }

        .gallery-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .gallery-grid-admin {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 25px;
        }

        .gallery-item-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .gallery-item-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          border-color: #2563eb;
        }

        .gallery-preview {
          position: relative;
          width: 100%;
          height: 200px;
          background: #f1f5f9;
          overflow: hidden;
        }

        .gallery-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .video-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
          color: white;
          gap: 10px;
          font-weight: 600;
        }

        .item-type-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(37, 99, 235, 0.9);
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .gallery-info {
          padding: 20px;
        }

        .gallery-info h4 {
          margin: 0 0 10px 0;
          color: #1e293b;
          font-size: 16px;
          font-weight: 600;
        }

        .url-text {
          color: #64748b;
          font-size: 12px;
          word-break: break-all;
          margin: 0 0 8px 0;
          max-height: 40px;
          overflow: hidden;
        }

        .gallery-info .description {
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.5;
          margin: 0;
        }

        .gallery-actions {
          padding: 0 20px 20px;
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        }

        .gallery-actions .action-btn {
          padding: 8px 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .action-btn.delete {
          background: #fee2e2;
          color: #dc2626;
        }

        .action-btn.delete:hover {
          background: #fecaca;
        }
      `}</style>
    </div>
  )
}

export default AdminDashboard