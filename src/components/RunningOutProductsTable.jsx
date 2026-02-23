import { useNavigate } from "react-router-dom"
import ProductsManagement from "../services/ProductsManagement"

export default function RunningOutProductsTable () {

  const { getRunningOutProducts } = ProductsManagement()
  const navigate = useNavigate()

  if (getRunningOutProducts().length === 0) {
    return <p>Não há produtos acabando</p>
  } else {
    return (
      <table>
        <thead>
          <tr>
            <th>Produtos acabando</th>
            <th>Qtd.</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {getRunningOutProducts().map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td><button onClick={() => navigate(`/products/${p.id}`)}>Ver</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
}