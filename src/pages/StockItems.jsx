import { Link, Outlet } from "react-router-dom"
import AllProductsTable from "../components/AllProductsTable"

export default function StockItems () {
  return (
    <>
      <h2>Itens em estoque</h2>
      <Link to={'save_product'}><button>Novo item</button></Link>
      
      <AllProductsTable/>
    </>
  )
}