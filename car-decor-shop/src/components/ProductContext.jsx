import { createContext, useContext, useState, useEffect } from 'react'
import { products as defaultProducts } from '../data/products'
import { services as defaultServices } from '../data/services'

const ProductContext = createContext()

export const useProducts = () => useContext(ProductContext)

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [services, setServices] = useState([])
  const [gallery, setGallery] = useState([])
  const [loading, setLoading] = useState(true)

  // Load products, services and gallery on initial load
  useEffect(() => {
    const storedProducts = localStorage.getItem('adminProducts')
    const storedServices = localStorage.getItem('adminServices')
    const storedGallery = localStorage.getItem('adminGallery')
    
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts))
    } else {
      setProducts(defaultProducts)
    }
    
    if (storedServices) {
      setServices(JSON.parse(storedServices))
    } else {
      setServices(defaultServices)
    }

    if (storedGallery) {
      setGallery(JSON.parse(storedGallery))
    } else {
      setGallery([])
    }
    
    setLoading(false)
  }, [])

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('adminProducts', JSON.stringify(products))
    }
  }, [products, loading])

  // Save services to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('adminServices', JSON.stringify(services))
    }
  }, [services, loading])

  // Save gallery to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('adminGallery', JSON.stringify(gallery))
    }
  }, [gallery, loading])

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product,
      rating: 5,
      reviews: 0,
      createdAt: new Date().toISOString()
    }
    setProducts([...products, newProduct])
    return newProduct
  }

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id))
  }

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p))
  }

  const addService = (service) => {
    const newService = {
      id: Date.now(),
      ...service,
      rating: 5,
      reviews: 0,
      createdAt: new Date().toISOString()
    }
    setServices([...services, newService])
    return newService
  }

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id))
  }

  const updateService = (id, updatedService) => {
    setServices(services.map(s => s.id === id ? { ...s, ...updatedService } : s))
  }

  const addGalleryItem = (item) => {
    const newItem = {
      id: Date.now(),
      ...item,
      createdAt: new Date().toISOString()
    }
    setGallery([...gallery, newItem])
    return newItem
  }

  const deleteGalleryItem = (id) => {
    setGallery(gallery.filter(g => g.id !== id))
  }

  const updateGalleryItem = (id, updatedItem) => {
    setGallery(gallery.map(g => g.id === id ? { ...g, ...updatedItem } : g))
  }

  return (
    <ProductContext.Provider value={{
      products,
      services,
      gallery,
      loading,
      addProduct,
      deleteProduct,
      updateProduct,
      addService,
      deleteService,
      updateService,
      addGalleryItem,
      deleteGalleryItem,
      updateGalleryItem
    }}>
      {children}
    </ProductContext.Provider>
  )
}
