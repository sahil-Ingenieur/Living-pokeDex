import { Link } from 'react-router-dom'
import { useCompare } from '../context/CompareContext'
import { useFavorites } from '../hooks/useFavorites'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { PokemonCard } from '../components/pokemon/PokemonCard'
import { TypeBadge } from '../components/ui/TypeBadge'
import { EmptyState } from '../components/ui/EmptyState'
import { formatHeight, formatWeight } from '../services/pokeapi'
import { getTypeTheme } from '../utils/typeTheme'

export function ComparePage() {
  const { selected, clear, toggle } = useCompare()
  const { favorites } = useFavorites()
  const { reduced } = useReducedMotion()

  if (selected.length === 0) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <h1 className="mb-2 font-display text-3xl font-extrabold text-white sm:text-4xl">Compare</h1>
        <p className="mb-8 text-sm text-slate-400">
          Select two Pokémon from the Pokédex or your favorites to compare their stats.
        </p>
        <EmptyState
          title="Choose two Pokémon"
          description="Use the compare action on any Pokémon card to build a comparison."
          actionLabel="Browse Pokédex"
        />
      </main>
    )
  }

  const [first, second] = selected

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Compare</h1>
          <p className="mt-2 text-sm text-slate-400">
            {first.name} versus {second.name}
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Clear comparison
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {[first, second].map((pokemon) => {
          const theme = getTypeTheme(pokemon.types[0] ?? 'normal')
          return (
            <section
              key={pokemon.id}
              className={`rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8 ${theme.glow}`}
            >
              <div className="flex items-center gap-4">
                {pokemon.artwork ? (
                  <img src={pokemon.artwork} alt={pokemon.name} className="h-20 w-20 object-contain" />
                ) : null}
                <div>
                  <p className="text-xs font-semibold text-slate-400">#{pokemon.id}</p>
                  <h2 className="font-display text-xl font-bold capitalize text-white">{pokemon.name}</h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pokemon.types.map((type) => (
                      <TypeBadge key={type} type={type} />
                    ))}
                  </div>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Height</dt>
                  <dd className="mt-1 font-semibold text-white">{formatHeight(pokemon.height)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Weight</dt>
                  <dd className="mt-1 font-semibold text-white">{formatWeight(pokemon.weight)}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <span>Base stat total</span>
                  <span className="text-slate-200">{pokemon.statTotal}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-dex-gold via-dex-red to-dex-blue"
                    style={{ width: `${Math.min(100, Math.round((pokemon.statTotal / 720) * 100))}%` }}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/pokemon/${pokemon.id}`}
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night-900 transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  View details
                </Link>
                <button
                  type="button"
                  onClick={() => toggle(pokemon)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Replace
                </button>
              </div>
            </section>
          )
        })}
      </div>

      {favorites.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-lg font-bold text-white">Quick add from favorites</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.slice(0, 8).map((pokemon, index) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} index={index} reduced={reduced} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}
