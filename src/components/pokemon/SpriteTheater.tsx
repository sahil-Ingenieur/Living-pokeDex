import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { PokemonDetail, PokemonSummary, SpriteMode } from '../../types/pokemon'
import { getSpriteAssets } from '../../services/pokeapi'
import { getTypeTheme } from '../../utils/typeTheme'
import { TypeAmbience } from './TypeAmbience'
import { LivingShowcase, isLivingPokemon } from './LivingShowcase'

interface SpriteTheaterProps {
  pokemon: PokemonSummary
  detail: PokemonDetail
  reduced: boolean
}

const MODES: Array<{ id: SpriteMode; label: string }> = [
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'animated', label: 'Animated' },
  { id: 'retro', label: 'Retro' },
  { id: 'shiny', label: 'Shiny' }
]

export function SpriteTheater({ pokemon, detail, reduced }: SpriteTheaterProps) {
  const [mode, setMode] = useState<SpriteMode>('cinematic')
  const assets = useMemo(() => getSpriteAssets(detail.sprites), [detail.sprites])
  const primary = pokemon.types[0] ?? 'normal'
  const theme = getTypeTheme(primary)

  const bestAnimated = assets.animated.find((asset) => !asset.shiny) ?? null
  const shinyAnimated = assets.animated.find((asset) => asset.shiny) ?? null

  const imageUrl =
    mode === 'cinematic'
      ? assets.artwork
      : mode === 'animated'
        ? bestAnimated?.url ?? assets.artwork
        : mode === 'retro'
          ? assets.retro
          : shinyAnimated?.url ?? assets.shiny ?? assets.artwork

  const animatedAvailable = Boolean(bestAnimated)
  const shinyAvailable = Boolean(shinyAnimated || assets.shiny)

  return (
    <section
      className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-night-800/70 p-6 shadow-card sm:p-8 ${theme.glow}`}
      aria-label={`${pokemon.name} sprite theater`}
    >
      <TypeAmbience pokemon={pokemon} reduced={reduced} />
      <LivingShowcase pokemon={pokemon} reduced={reduced} />

      <div className="relative flex flex-col items-center gap-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {MODES.map((option) => {
            const disabled =
              (option.id === 'animated' && !animatedAvailable) ||
              (option.id === 'shiny' && !shinyAvailable)

            return (
              <button
                key={option.id}
                type="button"
                disabled={disabled}
                aria-pressed={mode === option.id}
                onClick={() => setMode(option.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  mode === option.id
                    ? 'bg-white text-night-900'
                    : 'border border-white/15 text-slate-300 hover:border-white/35 hover:text-white'
                } ${disabled ? 'cursor-not-allowed opacity-40' : ''}`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        <motion.div
          key={`${pokemon.id}-${mode}`}
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
          className={`pokemon-float relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 ${theme.ring} rounded-full ring-1`}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${pokemon.name} ${mode} sprite`}
              className={`max-h-full max-w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] ${
                mode === 'retro' ? 'retro-sprite' : ''
              }`}
            />
          ) : (
            <p className="text-sm text-slate-400">No sprite available</p>
          )}
        </motion.div>

        <p className="text-center text-xs text-slate-400">
          {mode === 'animated' && !animatedAvailable
            ? 'No animated battle sprite is available for this Pokémon.'
            : mode === 'shiny' && !shinyAvailable
              ? 'No shiny variant is available for this Pokémon.'
              : mode === 'animated'
                ? `Animated sprite source: ${bestAnimated?.label ?? 'PokéAPI'}`
                : mode === 'cinematic' && isLivingPokemon(pokemon.id)
                  ? 'Living Pokédex showcase with a custom type-inspired scene.'
                  : 'High-resolution official artwork from PokéAPI.'}
        </p>
      </div>
    </section>
  )
}
