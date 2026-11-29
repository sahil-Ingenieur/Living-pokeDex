import { useEffect, useRef } from 'react'
import type { PokemonSummary } from '../../types/pokemon'
import { PokemonCard } from './PokemonCard'

interface PokemonGridProps {
  pokemon: PokemonSummary[]
  reduced: boolean
  hasNextPage: boolean
  isFetchingNextPage: boolean
  onLoadMore: () => void
}

export function PokemonGrid({
  pokemon,
  reduced,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore
}: PokemonGridProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingNextPage) {
          onLoadMore()
        }
      },
      { rootMargin: '400px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, onLoadMore])

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pokemon.map((entry, index) => (
          <PokemonCard key={entry.id} pokemon={entry} index={index} reduced={reduced} />
        ))}
      </div>

      <div ref={sentinelRef} className="h-10" aria-hidden="true" />

      {isFetchingNextPage ? (
        <p className="py-6 text-center text-sm text-slate-400">Loading more Pokémon...</p>
      ) : null}
    </div>
  )
}
