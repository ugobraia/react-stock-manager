import { useNavigate } from "react-router-dom";
import ProductsManagement from "../services/ProductsManagement";

export default function AllProductsTable () {

  const { products, deleteProductByID } = ProductsManagement()
  const navigate = useNavigate()

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Em estoque</th>
          <th>Categoria</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => {
          return (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.category}</td>
              <td>
                <button onClick={() => navigate(`/products/${p.id}`)}>Ver</button>
                <button onClick={() => navigate(`/products/${p.id}/edit`)}>Atualizar</button>
                <button onClick={() => deleteProductByID(p.id)}>Excluir</button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}