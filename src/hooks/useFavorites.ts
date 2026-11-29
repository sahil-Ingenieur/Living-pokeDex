import type { PokemonSummary } from '../types/pokemon'
import { useLocalStorage } from './useLocalStorage'

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<PokemonSummary[]>(
    'living-pokedex:favorites',
    []
  )

  const isFavorite = (id: number) => favorites.some((pokemon) => pokemon.id === id)

  const toggleFavorite = (pokemon: PokemonSummary) => {
    setFavorites((current) =>
      current.some((entry) => entry.id === pokemon.id)
        ? current.filter((entry) => entry.id !== pokemon.id)
        : [pokemon, ...current]
    )
  }

  const removeFavorite = (id: number) => {
    setFavorites((current) => current.filter((entry) => entry.id !== id))
  }

  return { favorites, isFavorite, toggleFavorite, removeFavorite }
}
