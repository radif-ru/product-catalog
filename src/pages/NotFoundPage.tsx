import { Link } from 'react-router-dom'

/** Экран для неизвестного адреса. */
export default function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Маршрут не найден</h2>
      <p className="text-slate-600">Такой страницы в каталоге нет. Проверьте адрес или откройте каталог.</p>
      <Link className="font-medium text-blue-700 underline" to="/">
        Перейти в каталог
      </Link>
    </section>
  )
}
