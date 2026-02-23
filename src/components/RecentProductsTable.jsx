import { useNavigate } from "react-router-dom"
import ProductsManagement from "../services/ProductsManagement"

export default function RecentProductsTable () {

  const { getRecentProducts } = ProductsManagement()
  const navigate = useNavigate()

  if (getRecentProducts().length === 0) {
    return <p>Não há produtos recentes</p>
  } else {
    return (
      <table>
        <thead>
          <tr>
            <th>Produtos recentes</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {getRecentProducts().map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td><button onClick={() => navigate(`/products/${p.id}`)}>Ver</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
}