const STORAGE_KEY = "react-stock-products"

export function getProductsFromStorage() {
  const storedProducts = localStorage.getItem(STORAGE_KEY)
  return storedProducts ? JSON.parse(storedProducts) : []
}

export function saveProductsToStorage(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function getProductByIdFromStorage(productId) {
  const products = getProductsFromStorage()
  return products.find(p => p.id === productId)
}

