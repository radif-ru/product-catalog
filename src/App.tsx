import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product } from './types'
import type { LoadStatus, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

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

  function toggleFavorite(id: number) {
    setFavoriteIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const shared = { products, status, favoriteIds, onToggleFavorite: toggleFavorite }

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-4 sm:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Каталог товаров</h1>
        <Navigation favoritesCount={favoriteIds.length} />
      </header>
      <Routes>
        <Route path="/" element={<CatalogPage {...shared} />} />
        <Route path="/favorites" element={<FavoritesPage {...shared} />} />
        <Route path="/products/:id" element={<ProductPage {...shared} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}
