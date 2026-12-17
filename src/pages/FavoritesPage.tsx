import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { PageProps } from '../types'

export default function FavoritesPage({ products, isLoading, hasError, ...favorites }: PageProps) {
  const selected = products.filter((product) => favorites.favoriteIds.includes(product.id))

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      {isLoading || hasError ? (
        <RequestState isLoading={isLoading} />
      ) : selected.length === 0 ? (
        <p>В избранном пока ничего нет</p>
      ) : (
        <ProductList products={selected} {...favorites} />
      )}
    </>
  )
}
