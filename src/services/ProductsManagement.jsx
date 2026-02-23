import { useEffect, useState } from "react"
import { getProductsFromStorage, saveProductsToStorage } from "../utils/storage"
import { formatPrice } from "../utils/format"

export default function ProductsManagement () {
  const [products, setProducts] = useState(() => {
    return getProductsFromStorage()
  })

  useEffect(() => {
    saveProductsToStorage(products)
  }, [products])

  const getProductById = (productId) => {
    return products.find(p => p.id === productId)
  }

  const putNewProduct = (product) => {
    const newProduct = {
      ...product,
      id: (((1+Math.random())*0x10000)|0).toString(16).substring(1),
      createdAt: Date.now()
    }
    console.log(newProduct)
    setProducts(currentState => [...currentState, newProduct])
    console.log(products)
  }

  const updateProduct = (id, updatedProduct) => {
    setProducts(currentState => 
      currentState.map(p => 
        p.id === id 
          ? { ...p, ...updatedProduct, updatedAt: Date.now() }
          : p
      )
    )
  }

  const deleteProductByID = (id) => {
    const product = getProductById(id)
    
    if (!product) {
      alert('Produto não encontrado.')
      return false
    }

    const confirmation = confirm(`Gostaria mesmo de deletar o seguinte produto?
      Nome: ${product.name}
      Quantidade: ${product.quantity}
      Preço: ${formatPrice(product.price)}
      Categoria: ${product.category}
      Descrição: ${product.description}`)

    if (!confirmation) {
      alert('Exclusão cancelada.')
      return false
    } else {
      setProducts(currentState => currentState.filter(p => p.id !== id))
      alert('Produto excluído com sucesso.')
      return true
    }
  }

  const getCategories = () => {
    return products.reduce((acc, p) => {
      const found = acc.find(c => c.category === p.category)
      if (found) {
        found.quantity++
      } else {
        acc.push({
          category: p.category,
          quantity: 1
        })
      }
      return acc
    }, [])
  }

  const getTotalProducts = () => {
    return products.length
  }

  const getRecentProducts = () => {
    const now = Date.now()
    return products.filter(p => {
      return now - p.createdAt < 864000000 // 10 dias
    })
  }

  const getRunningOutProducts = () => {
    return products.filter(p => {
      return p.quantity <= 10
    })
  }

  return { products, setProducts, putNewProduct, updateProduct, getCategories, getTotalProducts, getRecentProducts, getRunningOutProducts, getProductById, deleteProductByID }
}
