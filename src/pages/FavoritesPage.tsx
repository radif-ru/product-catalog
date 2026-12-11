/** Избранное: появится вместе с общим состоянием избранного. */
export default function FavoritesPage() {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-xl font-semibold text-slate-900">Избранное</h2>
      <p className="rounded-lg bg-slate-100 p-4 text-slate-700">В избранном пока ничего нет</p>
    </section>
  )
}
