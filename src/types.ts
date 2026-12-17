export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export interface ProductsResponse {
  products: Product[]
}

export interface FavoritesProps {
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export interface PageProps extends FavoritesProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
}
