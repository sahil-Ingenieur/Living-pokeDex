import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { PokemonCard } from '../components/pokemon/PokemonCard'
import { EmptyState } from '../components/ui/EmptyState'

export function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()
  const { reduced } = useReducedMotion()

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Favorites</h1>
          <p className="mt-2 text-sm text-slate-400">
            Your saved Pokémon are stored locally in this browser.
          </p>
        </div>
        <Link
          to="/"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Browse Pokédex
        </Link>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Tap the heart on any Pokémon card or detail page to save it here."
          actionLabel="Find Pokémon"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((pokemon, index) => (
            <div key={pokemon.id} className="relative">
              <PokemonCard pokemon={pokemon} index={index} reduced={reduced} />
              <button
                type="button"
                onClick={() => removeFavorite(pokemon.id)}
                className="absolute bottom-16 right-4 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-red-400/50 hover:text-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
