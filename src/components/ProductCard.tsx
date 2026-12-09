import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

/** Карточка товара: название, категория и цена без валюты. */
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="break-words text-lg font-semibold text-slate-900">{product.title}</h3>
      <p className="text-sm text-slate-600">Категория: {product.category}</p>
      <p className="font-medium text-slate-900">Цена: {product.price}</p>
    </article>
  )
}
