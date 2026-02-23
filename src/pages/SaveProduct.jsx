import { useState, useEffect } from "react"
import ProductsManagement from "../services/ProductsManagement"
import { useNavigate, useLoaderData } from "react-router-dom"

export default function SaveProduct () {

  const { putNewProduct, updateProduct } = ProductsManagement()
  const navigate = useNavigate()
  const existingProduct = useLoaderData() // será null se for criação, ou o produto se for edição
  
  const isEditMode = !!existingProduct

  const [product, setProduct] = useState({
    name: '',
    quantity: '',
    price: '',
    category: '',
    description: ''
  })

  // Preenche o formulário com os dados do produto se estiver editando
  useEffect(() => {
    if (existingProduct) {
      setProduct({
        name: existingProduct.name || '',
        quantity: existingProduct.quantity || '',
        price: existingProduct.price || '',
        category: existingProduct.category || '',
        description: existingProduct.description || ''
      })
    }
  }, [existingProduct])
  
  function handleChange (ev) {
    setProduct({
      ...product,
      [ev.target.id.replace('product-', '')]: ev.target.value
    })
  }

  function handleSubmit (ev) {
    ev.preventDefault()
    const action = isEditMode ? 'atualizar' : 'salvar'
    const confirmation = confirm(`Você realmente deseja ${action} o produto abaixo?
      Nome: ${product.name}
      Quantidade: ${product.quantity}
      Preço: ${Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
      Categoria: ${product.category}
      Descrição: ${product.description}`)

    if (confirmation) {
      if (isEditMode) {
        updateProduct(existingProduct.id, product)
        alert('Produto atualizado com sucesso!\n\nVoltando à página anterior...')
      } else {
        putNewProduct(product)
        alert('Produto adicionado com sucesso!\n\nVoltando à página anterior...')
      }
      navigate('/products')
    } else {
      alert('Processo cancelado.')
    }
  }

  return (
    <>
    <h2>Novo produto</h2>
    <button onClick={() => navigate('/products')} >Voltar</button>
    <form onSubmit={handleSubmit}>
      <input 
        type="button" 
        hidden value={product.id}
      />
      <label htmlFor="product-name" >Nome:</label>
      <input 
        type="text" 
        id="product-name" 
        value={product.name} 
        onChange={handleChange}
        required
      />
      <label htmlFor="product-quantity">Quantidade</label>
      <input 
        type="number" 
        id="product-quantity" 
        step={1} 
        value={product.quantity} 
        onChange={handleChange}
        required
      />
      <label htmlFor="product-price">Preço</label>
      <input 
        type="number" 
        id="product-price" 
        value={product.price} 
        onChange={handleChange}
        required
      />
      <label htmlFor="product-category">Categoria</label>
      <select 
        name="product-category" 
        id="product-category"
        value={product.category}
        onChange={handleChange}
        required
      >
        <option value="">Selecione uma opção</option>
        <option value="games">Jogos</option>
        <option value="movies">Filmes</option>
        <option value="books">Livros</option>
        <option value="material">Materiais</option>
        <option value="console">Consoles</option>
      </select>

      <label htmlFor="product-description">Descrição</label>
      <textarea 
        name="product-description" 
        id="product-description" 
        rows={4}
        value={product.description}
        onChange={handleChange}  
      ></textarea>
      <button type="submit">{isEditMode ? 'Atualizar' : 'Salvar'}</button>
    </form>
    </>

  )
}