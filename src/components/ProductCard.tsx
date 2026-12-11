import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

/** Карточка товара: название-ссылка на страницу товара, категория, цена без валюты и кнопка избранного. */
export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="break-words text-lg font-semibold text-slate-900">
        <Link className="text-blue-800 hover:underline" to={`/products/${product.id}`}>
          {product.title}
        </Link>
      </h3>
      <p className="text-sm text-slate-600">Категория: {product.category}</p>
      <p className="font-medium text-slate-900">Цена: {product.price}</p>
      <button
        className={
          isFavorite
            ? 'mt-auto self-start rounded-md border border-amber-600 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100'
            : 'mt-auto self-start rounded-md border border-blue-700 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50'
        }
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}
