import { useMemo, useState } from 'react'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import {
  fetchAllPokemon,
  fetchGenerationPokemonIds,
  fetchSummaries,
  fetchSummariesLimited,
  fetchTypePokemonIds
} from '../services/pokeapi'
import type { PokemonSummary, SortKey } from '../types/pokemon'
import { GENERATIONS } from '../utils/typeTheme'
import { useDebounce } from './useDebounce'

const PAGE_SIZE = 24
const STAT_SORT_LIMIT = 300

interface PokemonListEntry {
  id: number
  name: string
  url: string
}

export interface BrowseFilters {
  search: string
  type: string | null
  generation: number | null
  sort: SortKey
}

export function usePokemonBrowse() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState<string | null>(null)
  const [generation, setGeneration] = useState<number | null>(null)
  const [sort, setSort] = useState<SortKey>('number')
  const debouncedSearch = useDebounce(search)

  const allPokemonQuery = useQuery({
    queryKey: ['all-pokemon'],
    queryFn: fetchAllPokemon,
    staleTime: Number.POSITIVE_INFINITY
  })

  const typeQuery = useQuery({
    queryKey: ['type-ids', type],
    queryFn: () => fetchTypePokemonIds(type as string),
    enabled: Boolean(type),
    staleTime: Number.POSITIVE_INFINITY
  })

  const allPokemon = useMemo<PokemonListEntry[]>(
    () => (allPokemonQuery.data ?? []).map((entry) => ({ ...entry })),
    [allPokemonQuery.data]
  )

  const filteredIds = useMemo(() => {
    let entries = allPokemon

    if (type) {
      const typeIds = typeQuery.data
      if (!typeIds) return []
      const allowed = new Set(typeIds)
      entries = entries.filter((entry) => allowed.has(entry.id))
    }

    if (generation) {
      const range = GENERATIONS.find((item) => item.id === generation)
      if (range) {
        entries = entries.filter(
          (entry) => entry.id >= range.start && entry.id <= range.end
        )
      }
    }

    if (debouncedSearch.trim()) {
      const query = debouncedSearch.trim().toLowerCase()
      entries = entries.filter(
        (entry) =>
          entry.name.toLowerCase().includes(query) ||
          String(entry.id).includes(query)
      )
    }

    return entries.map((entry) => entry.id)
  }, [allPokemon, type, typeQuery.data, generation, debouncedSearch])

  const canUseStatSort = filteredIds.length > 0 && filteredIds.length <= STAT_SORT_LIMIT

  const statSortQuery = useQuery({
    queryKey: ['stat-sort', sort, filteredIds],
    queryFn: () => fetchSummariesLimited(filteredIds),
    enabled: sort === 'height' || sort === 'weight' || sort === 'statTotal',
    staleTime: 1000 * 60 * 30
  })

  const sortedIds = useMemo(() => {
    if (sort === 'height' || sort === 'weight' || sort === 'statTotal') {
      if (!canUseStatSort || !statSortQuery.data) return filteredIds
      const summaries = [...statSortQuery.data]
      summaries.sort((a, b) => {
        if (sort === 'height') return b.height - a.height
        if (sort === 'weight') return b.weight - a.weight
        return b.statTotal - a.statTotal
      })
      return summaries.map((summary) => summary.id)
    }

    if (sort === 'name') {
      const nameById = new Map(allPokemon.map((entry) => [entry.id, entry.name]))
      return [...filteredIds].sort((a, b) => {
        const nameA = nameById.get(a) ?? ''
        const nameB = nameById.get(b) ?? ''
        return nameA.localeCompare(nameB)
      })
    }

    return filteredIds
  }, [sort, canUseStatSort, statSortQuery.data, filteredIds, allPokemon])

  const pokemonQuery = useInfiniteQuery({
    queryKey: ['pokemon-page', sortedIds, sort],
    queryFn: ({ pageParam }) => {
      const start = pageParam as number
      const ids = sortedIds.slice(start, start + PAGE_SIZE)
      return fetchSummaries(ids).then((summaries) => ({
        summaries,
        nextOffset: start + PAGE_SIZE
      }))
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.nextOffset < sortedIds.length ? lastPage.nextOffset : undefined,
    enabled: sortedIds.length > 0,
    staleTime: 1000 * 60 * 30
  })

  const summaries = useMemo(
    () => pokemonQuery.data?.pages.flatMap((page) => page.summaries) ?? [],
    [pokemonQuery.data]
  )

  const resetFilters = () => {
    setSearch('')
    setType(null)
    setGeneration(null)
    setSort('number')
  }

  return {
    filters: { search, type, generation, sort },
    setSearch,
    setType,
    setGeneration,
    setSort,
    resetFilters,
    summaries,
    total: sortedIds.length,
    hasNextPage: pokemonQuery.hasNextPage,
    fetchNextPage: pokemonQuery.fetchNextPage,
    isFetchingNextPage: pokemonQuery.isFetchingNextPage,
    isLoading: allPokemonQuery.isLoading || pokemonQuery.isLoading,
    isError: allPokemonQuery.isError || pokemonQuery.isError,
    error: allPokemonQuery.error ?? pokemonQuery.error,
    refetch: () => {
      allPokemonQuery.refetch()
      pokemonQuery.refetch()
    },
    statSortLoading:
      (sort === 'height' || sort === 'weight' || sort === 'statTotal') &&
      statSortQuery.isLoading,
    statSortNote:
      (sort === 'height' || sort === 'weight' || sort === 'statTotal') && !canUseStatSort
        ? 'Apply a type or generation filter to sort by stats.'
        : null
  }
}
