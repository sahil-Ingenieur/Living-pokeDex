import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { SpriteTheater } from '../components/pokemon/SpriteTheater'
import { EvolutionChain } from '../components/pokemon/EvolutionChain'
import { StatBar } from '../components/ui/StatBar'
import { TypeBadge } from '../components/ui/TypeBadge'
import { ErrorState } from '../components/ui/ErrorState'
import { PokeBallLoader } from '../components/ui/PokeBallLoader'
import { useFavorites } from '../hooks/useFavorites'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useCompare } from '../context/CompareContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import {
  buildSummary,
  fetchEvolutionChain,
  fetchPokemonDetail,
  fetchSpecies,
  formatDexNumber,
  formatHeight,
  formatWeight
} from '../services/pokeapi'
import { getTypeTheme } from '../utils/typeTheme'

export function PokemonDetailPage() {
  const { id } = useParams()
  const pokemonId = Number(id)
  const { reduced } = useReducedMotion()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { track } = useRecentlyViewed()
  const { isSelected, toggle } = useCompare()

  const detailQuery = useQuery({
    queryKey: ['pokemon-full', pokemonId],
    queryFn: () => fetchPokemonDetail(pokemonId),
    enabled: Number.isFinite(pokemonId) && pokemonId > 0,
    staleTime: 1000 * 60 * 30
  })

  const speciesQuery = useQuery({
    queryKey: ['pokemon-species', pokemonId],
    queryFn: () => fetchSpecies(pokemonId),
    enabled: Number.isFinite(pokemonId) && pokemonId > 0,
    staleTime: 1000 * 60 * 30
  })

  const evolutionQuery = useQuery({
    queryKey: ['evolution-chain', speciesQuery.data?.evolution_chain.url],
    queryFn: () => fetchEvolutionChain(speciesQuery.data?.evolution_chain.url as string),
    enabled: Boolean(speciesQuery.data?.evolution_chain.url),
    staleTime: 1000 * 60 * 30
  })

  const detail = detailQuery.data
  const pokemon = detail ? buildSummary(detail) : null

  useEffect(() => {
    if (pokemon) track(pokemon)
  }, [pokemon, track])

  if (detailQuery.isLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-4">
        <PokeBallLoader label="Scanning Pokédex" />
      </main>
    )
  }

  if (detailQuery.isError || !detail || !pokemon) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-4">
        <ErrorState
          title="Pokémon not found"
          description="This Pokédex entry is unavailable. Return to the grid and try another Pokémon."
          onRetry={() => {
            void detailQuery.refetch()
          }}
        />
      </main>
    )
  }

  const primaryType = pokemon.types[0] ?? 'normal'
  const theme = getTypeTheme(primaryType)
  const flavor = speciesQuery.data?.flavor_text_entries.find(
    (entry) => entry.language.name === 'en'
  )
  const favorite = isFavorite(pokemon.id)
  const selected = isSelected(pokemon.id)

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        ← Back to Pokédex
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          <SpriteTheater pokemon={pokemon} detail={detail} reduced={reduced} />
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.1 }}
          className="flex flex-col gap-6"
        >
          <div className="rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8">
            <p className="text-sm font-semibold text-slate-400">{formatDexNumber(pokemon.id)}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold capitalize text-white sm:text-4xl">
              {pokemon.name}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {detail.types.map((slot) => (
                <TypeBadge key={slot.type.name} type={slot.type.name} size="md" />
              ))}
            </div>

            {flavor ? (
              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {flavor.flavor_text.replace(/\s+/g, ' ')}
              </p>
            ) : (
              <p className="mt-5 text-sm text-slate-500">No Pokédex entry available.</p>
            )}

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Height</dt>
                <dd className="mt-1 font-semibold text-white">{formatHeight(detail.height)}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Weight</dt>
                <dd className="mt-1 font-semibold text-white">{formatWeight(detail.weight)}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                aria-pressed={favorite}
                onClick={() => toggleFavorite(pokemon)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  favorite
                    ? 'bg-dex-red text-white hover:bg-red-500'
                    : 'border border-white/15 text-slate-200 hover:border-white/35 hover:text-white'
                }`}
              >
                {favorite ? '♥ Favorited' : '♡ Add to favorites'}
              </button>

              <button
                type="button"
                aria-pressed={selected}
                onClick={() => toggle(pokemon)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  selected
                    ? 'bg-dex-blue text-white'
                    : 'border border-white/15 text-slate-200 hover:border-white/35 hover:text-white'
                }`}
              >
                {selected ? 'In comparison' : 'Compare'}
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8">
            <h2 className="mb-4 font-display text-lg font-bold text-white">Base stats</h2>
            <div className="grid gap-4">
              {detail.stats.map((stat) => (
                <StatBar
                  key={stat.stat.name}
                  label={stat.stat.name}
                  value={stat.base_stat}
                  reduced={reduced}
                />
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8">
            <h2 className="mb-4 font-display text-lg font-bold text-white">Abilities</h2>
            <ul className="flex flex-wrap gap-2">
              {detail.abilities.map((ability) => (
                <li
                  key={ability.ability.name}
                  className="rounded-full border border-white/10 bg-night-900/70 px-3 py-1.5 text-xs font-semibold capitalize text-slate-200"
                >
                  {ability.ability.name.replace(/-/g, ' ')}
                  {ability.is_hidden ? ' (hidden)' : ''}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8">
            <h2 className="mb-4 font-display text-lg font-bold text-white">Evolution</h2>
            {evolutionQuery.isLoading ? (
              <p className="text-sm text-slate-400">Loading evolution chain...</p>
            ) : evolutionQuery.isError ? (
              <p className="text-sm text-slate-400">Evolution data is unavailable.</p>
            ) : evolutionQuery.data ? (
              <EvolutionChain chain={evolutionQuery.data.chain} />
            ) : (
              <p className="text-sm text-slate-400">No evolution data available.</p>
            )}
          </div>
        </motion.div>
      </div>
    </main>
  )
}
