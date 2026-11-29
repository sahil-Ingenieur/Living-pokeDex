import type { PokemonSummary } from '../../types/pokemon'
import { LIVING_POKEMON_IDS } from '../../utils/typeTheme'

interface LivingShowcaseProps {
  pokemon: PokemonSummary
  reduced: boolean
}

interface EffectConfig {
  className: string
  particles: number
  particleClass: string
}

const EFFECTS: Record<number, EffectConfig> = {
  1: { className: 'effect-grass', particles: 10, particleClass: 'particle-leaf' },
  4: { className: 'effect-fire', particles: 12, particleClass: 'particle-ember' },
  6: { className: 'effect-fire effect-charizard', particles: 18, particleClass: 'particle-ember' },
  7: { className: 'effect-water', particles: 12, particleClass: 'particle-bubble' },
  25: { className: 'effect-electric', particles: 14, particleClass: 'particle-spark' },
  94: { className: 'effect-ghost', particles: 10, particleClass: 'particle-shadow' },
  133: { className: 'effect-fairy', particles: 10, particleClass: 'particle-glow' },
  143: { className: 'effect-normal', particles: 8, particleClass: 'particle-glow' },
  149: { className: 'effect-dragon effect-dragonite', particles: 14, particleClass: 'particle-wind' },
  150: { className: 'effect-psychic', particles: 12, particleClass: 'particle-ring' },
  249: { className: 'effect-flying', particles: 14, particleClass: 'particle-wind' }
}

export function isLivingPokemon(id: number): boolean {
  return LIVING_POKEMON_IDS.includes(id)
}

export function LivingShowcase({ pokemon, reduced }: LivingShowcaseProps) {
  const effect = EFFECTS[pokemon.id]

  if (!effect || reduced) return null

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] ${effect.className}`} aria-hidden="true">
      {Array.from({ length: effect.particles }).map((_, index) => (
        <span
          key={index}
          className={`absolute ${effect.particleClass}`}
          style={{
            left: `${8 + ((index * 37) % 84)}%`,
            top: `${20 + ((index * 53) % 70)}%`,
            animationDelay: `${(index % 8) * 0.35}s`
          }}
        />
      ))}
    </div>
  )
}
