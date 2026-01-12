// IndexedDB utility for storing large gallery files

export const initializeDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('GalleryDB', 1)
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains('galleryFiles')) {
        db.createObjectStore('galleryFiles', { keyPath: 'id' })
      }
    }
  })
}

export const saveGalleryFile = async (fileId, fileData) => {
  try {
    const db = await initializeDB()
    const transaction = db.transaction(['galleryFiles'], 'readwrite')
    const objectStore = transaction.objectStore('galleryFiles')
    
    return new Promise((resolve, reject) => {
      const request = objectStore.put({
        id: fileId,
        data: fileData,
        timestamp: Date.now()
      })
      
      request.onsuccess = () => resolve(true)
      request.onerror = () => reject(request.error)
    })
  } catch (error) {
    console.error('Error saving file to IndexedDB:', error)
    return false
  }
}

export const getGalleryFile = async (fileId) => {
  try {
    const db = await initializeDB()
    const transaction = db.transaction(['galleryFiles'], 'readonly')
    const objectStore = transaction.objectStore('galleryFiles')
    
    return new Promise((resolve, reject) => {
      const request = objectStore.get(fileId)
      
      request.onsuccess = () => {
        if (request.result) {
          resolve(request.result.data)
        } else {
          resolve(null)
        }
      }
      request.onerror = () => reject(request.error)
    })
  } catch (error) {
    console.error('Error retrieving file from IndexedDB:', error)
    return null
  }
}

export const deleteGalleryFile = async (fileId) => {
  try {
    const db = await initializeDB()
    const transaction = db.transaction(['galleryFiles'], 'readwrite')
    const objectStore = transaction.objectStore('galleryFiles')
    
    return new Promise((resolve, reject) => {
      const request = objectStore.delete(fileId)
      
      request.onsuccess = () => resolve(true)
      request.onerror = () => reject(request.error)
    })
  } catch (error) {
    console.error('Error deleting file from IndexedDB:', error)
    return false
  }
}

export const clearAllGalleryFiles = async () => {
  try {
    const db = await initializeDB()
    const transaction = db.transaction(['galleryFiles'], 'readwrite')
    const objectStore = transaction.objectStore('galleryFiles')
    
    return new Promise((resolve, reject) => {
      const request = objectStore.clear()
      
      request.onsuccess = () => resolve(true)
      request.onerror = () => reject(request.error)
    })
  } catch (error) {
    console.error('Error clearing files from IndexedDB:', error)
    return false
  }
}
