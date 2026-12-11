import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

/** Карточка товара: название, категория, цена без валюты и ссылка на страницу товара. */
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="break-words text-lg font-semibold text-slate-900">
        <Link className="hover:text-blue-700 hover:underline" to={`/products/${product.id}`}>
          {product.title}
        </Link>
      </h3>
      <p className="text-sm text-slate-600">Категория: {product.category}</p>
      <p className="font-medium text-slate-900">Цена: {product.price}</p>
    </article>
  )
}
