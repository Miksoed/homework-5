import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { PageProps } from '../types'

export default function CatalogPage({ products, isLoading, hasError, ...favorites }: PageProps) {
  const [query, setQuery] = useState('')
  const found = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {isLoading || hasError ? (
        <RequestState isLoading={isLoading} />
      ) : found.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        <ProductList products={found} {...favorites} />
      )}
    </>
  )
}
