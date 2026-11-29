import type { PokemonSummary } from '../../types/pokemon'
import { getTypeTheme } from '../../utils/typeTheme'

interface TypeAmbienceProps {
  pokemon: PokemonSummary
  reduced: boolean
}

export function TypeAmbience({ pokemon, reduced }: TypeAmbienceProps) {
  const primary = pokemon.types[0] ?? 'normal'
  const theme = getTypeTheme(primary)
  const effectClass = `ambience-${primary}`

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] ${theme.gradient}`} aria-hidden="true">
      <div className={`absolute inset-0 ${reduced ? '' : effectClass}`} />
      <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
    </div>
  )
}
