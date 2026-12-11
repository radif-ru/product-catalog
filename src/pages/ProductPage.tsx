import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
}

/** Страница одного товара: ищет его по `id` из адреса в уже загруженном списке. */
export default function ProductPage({ products, status }: ProductPageProps) {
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
    <section className="flex flex-col gap-3 rounded-lg bg-white p-6 shadow-sm">
      <h2 className="break-words text-2xl font-semibold text-slate-900">{product.title}</h2>
      <p className="text-slate-600">Категория: {product.category}</p>
      <p className="text-lg font-medium text-slate-900">Цена: {product.price}</p>
      <Link className="font-medium text-blue-700 underline" to="/">
        Вернуться в каталог
      </Link>
    </section>
  )
}
