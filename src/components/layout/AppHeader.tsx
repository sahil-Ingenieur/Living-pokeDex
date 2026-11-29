import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../../hooks/useFavorites'
import { useCompare } from '../../context/CompareContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function AppHeader() {
  const { favorites } = useFavorites()
  const { selected } = useCompare()
  const { reduced, manualReduced, setManualReduced } = useReducedMotion()

  const navItems = [
    { to: '/', label: 'Pokédex' },
    { to: '/favorites', label: `Favorites (${favorites.length})` },
    { to: '/compare', label: `Compare (${selected.length})` }
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span className="pokeball-static" aria-hidden="true" />
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            Living Pokédex
          </span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'bg-white text-night-900'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            aria-pressed={manualReduced}
            onClick={() => setManualReduced(!manualReduced)}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {reduced ? 'Motion off' : 'Motion on'}
          </button>
        </nav>
      </div>
    </header>
  )
}
