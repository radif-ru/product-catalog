import { useEffect, useState } from 'react'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import type { Product } from './types'
import type { LoadStatus, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')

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

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-slate-900">Каталог товаров</h1>
      {status === 'ready' ? (
        <ProductList products={products} />
      ) : (
        <RequestState status={status} />
      )}
    </main>
  )
}
