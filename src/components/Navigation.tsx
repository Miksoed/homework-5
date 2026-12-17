import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap gap-6 p-4 font-medium">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'text-teal-700 underline' : 'text-slate-600')}>
          Каталог
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'text-teal-700 underline' : 'text-slate-600')}>
          Избранное ({favoritesCount})
        </NavLink>
      </div>
    </nav>
  )
}
