import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
}

/** Каталог с поиском по названию в уже загруженном списке. */
export default function CatalogPage({ products, status }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  if (status !== 'ready') return <RequestState status={status} />

  const needle = query.toLowerCase()
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(needle))

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-xl font-semibold text-slate-900">Каталог</h2>
      <SearchForm onSearch={setQuery} />
      {visibleProducts.length > 0 ? (
        <ProductList products={visibleProducts} />
      ) : (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-700">Ничего не найдено</p>
      )}
    </section>
  )
}
