import DashboardStats from "../components/DashboardStats";
import RecentProductsTable from "../components/RecentProductsTable";
import RunningOutProductsTable from "../components/RunningOutProductsTable";
import ProductsManagement from "../services/ProductsManagement";

export default function Dashboard () {
  const { getCategories, getTotalProducts, getRecentProducts, getRunningOutProducts } = ProductsManagement()

  return (
    <>
      <div className="dashboard-info">
        <DashboardStats text={'Diversidade de produtos'} 
        value={getCategories().length}/>
        <DashboardStats text={'Inventário total'} 
        value={getTotalProducts()}/>
        <DashboardStats text={'Produtos recentes'} 
        value={getRecentProducts().length}/>
        <DashboardStats text={'Produtos acabando'} 
        value={getRunningOutProducts().length}/>
      </div>

      <hr />

      <div className="dashboard-tables">
        <RecentProductsTable/>
        <hr />
        <RunningOutProductsTable/>
      </div>
    </>
  )
}