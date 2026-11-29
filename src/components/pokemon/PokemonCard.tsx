import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { PokemonSummary } from '../../types/pokemon'
import { formatDexNumber, getTypeThemeFallback } from '../../utils/cardHelpers'
import { TypeBadge } from '../ui/TypeBadge'
import { useFavorites } from '../../hooks/useFavorites'
import { useCompare } from '../../context/CompareContext'

interface PokemonCardProps {
  pokemon: PokemonSummary
  index: number
  reduced: boolean
}

export function PokemonCard({ pokemon, index, reduced }: PokemonCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { isSelected, toggle } = useCompare()
  const favorite = isFavorite(pokemon.id)
  const selected = isSelected(pokemon.id)
  const primaryType = pokemon.types[0] ?? 'normal'
  const theme = getTypeThemeFallback(primaryType)

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : Math.min(index % 8, 4) * 0.05 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-night-800/70 shadow-card transition hover:-translate-y-1 hover:border-white/25 ${theme.glow}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-70`} aria-hidden="true" />

      <Link
        to={`/pokemon/${pokemon.id}`}
        className="relative flex flex-col items-center gap-3 px-5 pb-5 pt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="absolute left-4 top-4 text-xs font-semibold text-slate-400">
          {formatDexNumber(pokemon.id)}
        </span>

        <button
          type="button"
          aria-label={favorite ? `Remove ${pokemon.name} from favorites` : `Add ${pokemon.name} to favorites`}
          aria-pressed={favorite}
          onClick={(event) => {
            event.preventDefault()
            toggleFavorite(pokemon)
          }}
          className={`absolute right-4 top-4 rounded-full p-2 text-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            favorite ? 'text-dex-red' : 'text-slate-500 hover:text-white'
          }`}
        >
          {favorite ? '♥' : '♡'}
        </button>

        <div className="pokemon-float mt-4 h-28 w-28">
          {pokemon.artwork ? (
            <img
              src={pokemon.artwork}
              alt={pokemon.name}
              loading="lazy"
              className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/5 text-xs text-slate-500">
              No artwork
            </div>
          )}
        </div>

        <h3 className="font-display text-lg font-bold capitalize text-white">{pokemon.name}</h3>
        <div className="flex flex-wrap justify-center gap-1.5">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </Link>

      <button
        type="button"
        aria-pressed={selected}
        onClick={() => toggle(pokemon)}
        className={`relative w-full border-t border-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          selected ? 'bg-dex-blue/20 text-dex-blue' : 'text-slate-400 hover:bg-white/5 hover:text-white'
        }`}
      >
        {selected ? 'Selected for compare' : 'Add to compare'}
      </button>
    </motion.article>
  )
}
