import type {
  EvolutionChain,
  NamedApiResource,
  PokemonDetail,
  PokemonSprites,
  PokemonSummary,
  SpriteAsset,
  SpeciesDetail
} from '../types/pokemon'

const API = 'https://pokeapi.co/api/v2'
export const MAX_DEX_ID = 1025

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new ApiError(`Request failed with status ${response.status}`, response.status)
  }
  return (await response.json()) as T
}

export function idFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean)
  const value = Number(parts[parts.length - 1])
  return Number.isFinite(value) ? value : 0
}

interface PokemonListResponse {
  count: number
  results: NamedApiResource[]
}

export async function fetchAllPokemon(): Promise<NamedApiResource[]> {
  const data = await getJson<PokemonListResponse>(`${API}/pokemon?limit=100000&offset=0`)
  const seen = new Set<number>()

  return data.results
    .map((entry) => ({ ...entry, id: idFromUrl(entry.url) }))
    .filter((entry) => entry.id >= 1 && entry.id <= MAX_DEX_ID)
    .filter((entry) => {
      if (seen.has(entry.id)) return false
      seen.add(entry.id)
      return true
    })
    .sort((a, b) => a.id - b.id)
}

export async function fetchPokemonDetail(idOrName: number | string): Promise<PokemonDetail> {
  return getJson<PokemonDetail>(`${API}/pokemon/${idOrName}`)
}

export async function fetchSpecies(id: number): Promise<SpeciesDetail> {
  return getJson<SpeciesDetail>(`${API}/pokemon-species/${id}`)
}

export async function fetchEvolutionChain(url: string): Promise<EvolutionChain> {
  return getJson<EvolutionChain>(url)
}

export async function fetchTypePokemonIds(typeName: string): Promise<number[]> {
  const data = await getJson<{ pokemon: Array<{ pokemon: NamedApiResource }> }>(
    `${API}/type/${typeName}`
  )
  return data.pokemon
    .map((entry) => idFromUrl(entry.pokemon.url))
    .filter((id) => id >= 1 && id <= MAX_DEX_ID)
}

export async function fetchGenerationPokemonIds(generation: number): Promise<number[]> {
  const data = await getJson<{ pokemon_species: NamedApiResource[] }>(
    `${API}/generation/${generation}`
  )
  return data.pokemon_species
    .map((entry) => idFromUrl(entry.url))
    .filter((id) => id >= 1 && id <= MAX_DEX_ID)
}

function pickString(source: unknown, keys: string[]): string | null {
  let current: unknown = source

  for (const key of keys) {
    if (typeof current !== 'object' || current === null) return null
    current = (current as Record<string, unknown>)[key]
  }

  return typeof current === 'string' && current.length > 0 ? current : null
}

interface AnimatedSource {
  keys: string[]
  label: string
  shinyKeys?: string[]
}

const ANIMATED_SOURCES: AnimatedSource[] = [
  {
    keys: ['other', 'showdown', 'front_default'],
    label: 'Showdown',
    shinyKeys: ['other', 'showdown', 'front_shiny']
  },
  {
    keys: ['versions', 'generation-v', 'black-white', 'animated', 'front_default'],
    label: 'Gen V',
    shinyKeys: ['versions', 'generation-v', 'black-white', 'animated', 'front_shiny']
  },
  {
    keys: ['versions', 'generation-ix', 'champions', 'front_default'],
    label: 'Gen IX'
  }
]

export interface SpriteAssets {
  animated: SpriteAsset[]
  artwork: string | null
  retro: string | null
  shiny: string | null
}

export function getSpriteAssets(sprites: PokemonSprites): SpriteAssets {
  const animated: SpriteAsset[] = []

  for (const source of ANIMATED_SOURCES) {
    const url = pickString(sprites, source.keys)
    if (url) {
      animated.push({ url, label: source.label, kind: 'animated', shiny: false })
    }

    if (source.shinyKeys) {
      const shinyUrl = pickString(sprites, source.shinyKeys)
      if (shinyUrl) {
        animated.push({
          url: shinyUrl,
          label: `${source.label} Shiny`,
          kind: 'animated',
          shiny: true
        })
      }
    }
  }

  const artwork =
    pickString(sprites, ['other', 'official-artwork', 'front_default']) ??
    pickString(sprites, ['other', 'home', 'front_default']) ??
    sprites.front_default

  const retro =
    pickString(sprites, ['versions', 'generation-i', 'red-blue', 'front_default']) ??
    pickString(sprites, ['versions', 'generation-iii', 'emerald', 'front_default']) ??
    sprites.front_default

  const shiny =
    pickString(sprites, ['other', 'showdown', 'front_shiny']) ??
    pickString(sprites, ['versions', 'generation-v', 'black-white', 'animated', 'front_shiny']) ??
    sprites.front_shiny

  return { animated, artwork, retro, shiny }
}

export function buildSummary(detail: PokemonDetail): PokemonSummary {
  const assets = getSpriteAssets(detail.sprites)

  return {
    id: detail.id,
    name: detail.name,
    types: detail.types.map((slot) => slot.type.name),
    artwork: assets.artwork,
    sprite: detail.sprites.front_default,
    height: detail.height,
    weight: detail.weight,
    statTotal: detail.stats.reduce((total, stat) => total + stat.base_stat, 0)
  }
}

export async function fetchSummaries(ids: number[]): Promise<PokemonSummary[]> {
  const details = await Promise.all(ids.map((id) => fetchPokemonDetail(id)))
  return details.map(buildSummary)
}

export async function fetchSummariesLimited(
  ids: number[],
  concurrency = 12,
  onProgress?: (loaded: number, total: number) => void
): Promise<PokemonSummary[]> {
  const results: PokemonSummary[] = []
  let cursor = 0
  let loaded = 0

  async function worker(): Promise<void> {
    while (cursor < ids.length) {
      const index = cursor
      cursor += 1
      const detail = await fetchPokemonDetail(ids[index])
      results.push(buildSummary(detail))
      loaded += 1
      onProgress?.(loaded, ids.length)
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, ids.length) }, () => worker())
  await Promise.all(workers)

  return results
}

export function formatHeight(height: number): string {
  return `${(height / 10).toFixed(1)} m`
}

export function formatWeight(weight: number): string {
  return `${(weight / 10).toFixed(1)} kg`
}

export function formatDexNumber(id: number): string {
  return `#${String(id).padStart(4, '0')}`
}
