import { useNavigate } from 'react-router-dom'
import { FilterBar } from '../components/pokemon/FilterBar'
import { PokemonGrid } from '../components/pokemon/PokemonGrid'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { PokeBallLoader } from '../components/ui/PokeBallLoader'
import { usePokemonBrowse } from '../hooks/usePokemonBrowse'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { MAX_DEX_ID } from '../services/pokeapi'

export function HomePage() {
  const navigate = useNavigate()
  const browse = usePokemonBrowse()
  const { recent } = useRecentlyViewed()
  const { reduced } = useReducedMotion()

  const surpriseMe = () => {
    const id = Math.floor(Math.random() * MAX_DEX_ID) + 1
    navigate(`/pokemon/${id}`)
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <section className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-night-800/60 p-6 shadow-card sm:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-dex-gold">
              A living archive
            </p>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Explore every Pokémon
            </h1>
            <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              Search the complete National Pokédex, inspect animated battle sprites, compare
              favorites, and discover hand-crafted living showcases for iconic Pokémon.
            </p>
          </div>

          <button
            type="button"
            onClick={surpriseMe}
            className="self-start rounded-full bg-dex-red px-6 py-3 text-sm font-bold text-white shadow-glow-red transition hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dex-red"
          >
            Surprise me
          </button>
        </div>

        <FilterBar
          search={browse.filters.search}
          type={browse.filters.type}
          generation={browse.filters.generation}
          sort={browse.filters.sort}
          onSearchChange={browse.setSearch}
          onTypeChange={browse.setType}
          onGenerationChange={browse.setGeneration}
          onSortChange={browse.setSort}
          onReset={browse.resetFilters}
        />

        {browse.statSortNote ? (
          <p className="text-xs text-amber-300">{browse.statSortNote}</p>
        ) : null}
      </section>

      {recent.length > 0 ? (
        <section className="mb-8" aria-label="Recently viewed">
          <h2 className="mb-3 font-display text-lg font-bold text-white">Recently viewed</h2>
          <div className="flex flex-wrap gap-2">
            {recent.map((pokemon) => (
              <button
                key={pokemon.id}
                type="button"
                onClick={() => navigate(`/pokemon/${pokemon.id}`)}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-night-800/70 px-3 py-2 text-sm capitalize text-slate-200 transition hover:border-white/30 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {pokemon.artwork ?? pokemon.sprite ? (
                  <img
                    src={pokemon.artwork ?? pokemon.sprite ?? ''}
                    alt=""
                    className="h-7 w-7 object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="pokeball-static" aria-hidden="true" />
                )}
                {pokemon.name}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {browse.isLoading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <PokeBallLoader label="Preparing the Pokédex" />
        </div>
      ) : browse.isError ? (
        <ErrorState onRetry={browse.refetch} />
      ) : browse.summaries.length === 0 ? (
        <EmptyState
          title="No Pokémon found"
          description="Try a different name, Pokédex number, type, or generation."
          actionLabel="Reset filters"
          onAction={browse.resetFilters}
        />
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Showing {browse.summaries.length} of {browse.total} Pokémon
            </p>
            {browse.statSortLoading ? (
              <p className="text-sm text-slate-400">Sorting by stats...</p>
            ) : null}
          </div>

          <PokemonGrid
            pokemon={browse.summaries}
            reduced={reduced}
            hasNextPage={Boolean(browse.hasNextPage)}
            isFetchingNextPage={browse.isFetchingNextPage}
            onLoadMore={() => {
              void browse.fetchNextPage()
            }}
          />
        </>
      )}
    </main>
  )
}
