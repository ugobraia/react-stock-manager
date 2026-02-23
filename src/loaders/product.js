import { getProductByIdFromStorage } from "../utils/storage"

export default function loadProduct ({ params }) {
  const { productId } = params
  return getProductByIdFromStorage(productId)
}