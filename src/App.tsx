import { useEffect, useState } from 'react'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'
import type { Product } from './types'
import type { LoadStatus, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [query, setQuery] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data: ProductsResponse = await response.json()
        if (!ignore) {
          setProducts(data.products)
          setStatus('ready')
        }
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    void loadProducts()
    return () => {
      ignore = true
    }
  }, [])

  const needle = query.toLowerCase()
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(needle))

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-slate-900">Каталог товаров</h1>
      {status === 'ready' ? (
        <>
          <SearchForm onSearch={setQuery} />
          {visibleProducts.length > 0 ? (
            <ProductList products={visibleProducts} />
          ) : (
            <p className="rounded-lg bg-slate-100 p-4 text-slate-700">Ничего не найдено</p>
          )}
        </>
      ) : (
        <RequestState status={status} />
      )}
    </main>
  )
}
