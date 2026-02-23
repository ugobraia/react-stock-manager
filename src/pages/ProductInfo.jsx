import { useLoaderData, useNavigate } from "react-router-dom"
import { formatDate, formatPrice} from "../utils/format"
import ProductsManagement from "../services/ProductsManagement"

export default function ProductInfo () {

  const product = useLoaderData()
  const { deleteProductByID } = ProductsManagement()
  const navigate = useNavigate()

  const handleDelete = () => {
    const deleted = deleteProductByID(product.id)
    if (deleted) {
      navigate('/products')
    }
  }

  return (
    <>
      <h2>{product.name}</h2>
      <button onClick={() => navigate(`/products/${product.id}/edit`)}>Atualizar</button>
      <button onClick={handleDelete}>Excluir</button>
      <button onClick={() => navigate('/products')}>Voltar</button>
      <div>
        <p>ID: {product.id}</p>
        <p>Quantidade: {product.quantity}</p>
        <p>Categoria: {product.category}</p>
        <p>Descrição: {product.description}</p>
        <p>Preço: {formatPrice(product.price)}</p>
        <p>Criado em: {formatDate(product.createdAt)}</p>
        <p>{product.updatedAt ? `Atualizado em: ${formatDate(product.updatedAt)}` : 'Não atualizado'}</p>
      </div>
    </>
  )
}