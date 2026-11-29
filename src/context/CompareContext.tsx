import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { PokemonSummary } from '../types/pokemon'

interface CompareContextValue {
  selected: PokemonSummary[]
  toggle: (pokemon: PokemonSummary) => void
  clear: () => void
  isSelected: (id: number) => boolean
}

const CompareContext = createContext<CompareContextValue | null>(null)

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<PokemonSummary[]>([])

  const value = useMemo<CompareContextValue>(
    () => ({
      selected,
      toggle: (pokemon) => {
        setSelected((current) => {
          const exists = current.some((entry) => entry.id === pokemon.id)
          if (exists) return current.filter((entry) => entry.id !== pokemon.id)
          if (current.length >= 2) return [current[1], pokemon]
          return [...current, pokemon]
        })
      },
      clear: () => setSelected([]),
      isSelected: (id) => selected.some((entry) => entry.id === id)
    }),
    [selected]
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare must be used within CompareProvider')
  }
  return context
}
