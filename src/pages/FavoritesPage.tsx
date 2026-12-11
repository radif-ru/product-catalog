import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

/** Избранное: те же карточки, что и в каталоге, в порядке добавления. */
export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  if (status !== 'ready') return <RequestState status={status} />

  const favorites = favoriteIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => product !== undefined)

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-xl font-semibold text-slate-900">Избранное</h2>
      {favorites.length > 0 ? (
        <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      ) : (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-700">В избранном пока ничего нет</p>
      )}
    </section>
  )
}
