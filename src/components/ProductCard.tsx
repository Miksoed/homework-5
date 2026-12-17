import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 wrap-break-word">
      <h2 className="text-lg font-semibold">
        <Link to={`/products/${product.id}`} className="hover:underline">{product.title}</Link>
      </h2>
      <p className="text-slate-600">Категория: {product.category}</p>
      <p>Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className="mt-auto rounded-md border border-teal-700 px-3 py-2 text-teal-800"
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}
