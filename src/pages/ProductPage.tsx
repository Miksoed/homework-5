import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import RequestState from '../components/RequestState'
import type { PageProps } from '../types'

export default function ProductPage({ products, isLoading, hasError, favoriteIds, onToggleFavorite }: PageProps) {
  const { id } = useParams()
  if (isLoading || hasError) return <RequestState isLoading={isLoading} />

  const product = products.find((item) => String(item.id) === id)

  return (
    <div className="max-w-md">
      {product ? (
        <ProductCard
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <h1 className="text-2xl font-bold">Товар не найден</h1>
      )}
      <Link to="/" className="mt-4 inline-block text-teal-700 underline">Вернуться в каталог</Link>
    </div>
  )
}
