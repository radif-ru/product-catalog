import { NavLink } from 'react-router-dom'

/** Классы ссылки: активная выделена, остальные — обычный цвет ссылки. */
function linkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'rounded-md bg-blue-700 px-3 py-1.5 font-medium text-white'
    : 'rounded-md px-3 py-1.5 font-medium text-blue-700 hover:bg-blue-50'
}

/** Навигация между каталогом и избранным. */
export default function Navigation() {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Основная навигация">
      <NavLink to="/" end className={linkClass}>
        Каталог
      </NavLink>
      <NavLink to="/favorites" className={linkClass}>
        Избранное
      </NavLink>
    </nav>
  )
}
