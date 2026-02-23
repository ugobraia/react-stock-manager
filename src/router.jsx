import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
import Dashboard from "./pages/Dashboard";
import StockItems from "./pages/StockItems";
import SaveProduct from "./pages/SaveProduct";
import loadProduct from "./loaders/product";
import ProductInfo from "./pages/ProductInfo";

const router = createBrowserRouter ([
  {
    path: '/',
    element: <RootLayout/>,
    children: [
      {
        index: true,
        element: <Dashboard/>
      },
      {
        path: 'products',
        element: <StockItems/>,
      },
      {
        path: 'products/:productId',
        element: <ProductInfo/>,
        loader: loadProduct
      },
      {
        path: 'products/:productId/edit',
        element: <SaveProduct/>,
        loader: loadProduct
      },
      {
        path: 'products/save_product',
        element: <SaveProduct/>
      }
    ]
  }
])

export default router