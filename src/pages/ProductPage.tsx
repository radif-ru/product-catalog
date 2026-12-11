import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

/** Страница одного товара: ищет его по `id` из адреса в уже загруженном списке, без новых запросов. */
export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'ready') return <RequestState status={status} />

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Товар не найден</h2>
        <Link className="font-medium text-blue-700 underline" to="/">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-slate-900">Товар</h2>
      <div className="max-w-xl">
        <ProductCard
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      </div>
      <Link className="font-medium text-blue-700 underline" to="/">
        Вернуться в каталог
      </Link>
    </section>
  )
}
