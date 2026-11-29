import type { SortKey } from '../../types/pokemon'
import { GENERATIONS, POKEMON_TYPES } from '../../utils/typeTheme'

interface FilterBarProps {
  search: string
  type: string | null
  generation: number | null
  sort: SortKey
  onSearchChange: (value: string) => void
  onTypeChange: (value: string | null) => void
  onGenerationChange: (value: number | null) => void
  onSortChange: (value: SortKey) => void
  onReset: () => void
}

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'number', label: 'Pokédex number' },
  { value: 'name', label: 'Name' },
  { value: 'height', label: 'Height' },
  { value: 'weight', label: 'Weight' },
  { value: 'statTotal', label: 'Base stat total' }
]

export function FilterBar({
  search,
  type,
  generation,
  sort,
  onSearchChange,
  onTypeChange,
  onGenerationChange,
  onSortChange,
  onReset
}: FilterBarProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-night-800/70 p-4 shadow-card sm:p-5">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
        <label className="sr-only" htmlFor="pokemon-search">
          Search Pokémon
        </label>
        <input
          id="pokemon-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name or number"
          className="w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-dex-blue focus:outline-none focus:ring-2 focus:ring-dex-blue/40"
        />

        <label className="sr-only" htmlFor="type-filter">
          Filter by type
        </label>
        <select
          id="type-filter"
          value={type ?? ''}
          onChange={(event) => onTypeChange(event.target.value || null)}
          className="w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white focus:border-dex-blue focus:outline-none focus:ring-2 focus:ring-dex-blue/40"
        >
          <option value="">All types</option>
          {POKEMON_TYPES.map((option) => (
            <option key={option} value={option}>
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="generation-filter">
          Filter by generation
        </label>
        <select
          id="generation-filter"
          value={generation ?? ''}
          onChange={(event) => onGenerationChange(event.target.value ? Number(event.target.value) : null)}
          className="w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white focus:border-dex-blue focus:outline-none focus:ring-2 focus:ring-dex-blue/40"
        >
          <option value="">All generations</option>
          {GENERATIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="sort-filter">
          Sort Pokémon
        </label>
        <select
          id="sort-filter"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortKey)}
          className="w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-sm text-white focus:border-dex-blue focus:outline-none focus:ring-2 focus:ring-dex-blue/40"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-white/25 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
