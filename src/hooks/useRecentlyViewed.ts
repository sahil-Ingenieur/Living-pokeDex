import type { PokemonSummary } from '../types/pokemon'
import { useLocalStorage } from './useLocalStorage'

const MAX_ITEMS = 12

export function useRecentlyViewed() {
  const [recent, setRecent] = useLocalStorage<PokemonSummary[]>(
    'living-pokedex:recent',
    []
  )

  const track = (pokemon: PokemonSummary) => {
    setRecent((current) => {
      const filtered = current.filter((entry) => entry.id !== pokemon.id)
      return [pokemon, ...filtered].slice(0, MAX_ITEMS)
    })
  }

  const clear = () => setRecent([])

  return { recent, track, clear }
}
