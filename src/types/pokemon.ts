export interface NamedApiResource {
  name: string
  url: string
}

export interface PokemonTypeSlot {
  slot: number
  type: NamedApiResource
}

export interface PokemonStat {
  base_stat: number
  stat: NamedApiResource
}

export interface PokemonAbility {
  ability: NamedApiResource
  is_hidden: boolean
  slot: number
}

export interface PokemonSprites {
  front_default: string | null
  front_shiny: string | null
  other?: Record<string, unknown>
  versions?: Record<string, unknown>
}

export interface PokemonDetail {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonTypeSlot[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  sprites: PokemonSprites
  species: NamedApiResource
}

export interface PokemonSummary {
  id: number
  name: string
  types: string[]
  artwork: string | null
  sprite: string | null
  height: number
  weight: number
  statTotal: number
}

export interface SpeciesDetail {
  id: number
  name: string
  flavor_text_entries: Array<{
    flavor_text: string
    language: NamedApiResource
    version: NamedApiResource
  }>
  evolution_chain: {
    url: string
  }
}

export interface EvolutionNode {
  species: NamedApiResource
  evolves_to: EvolutionNode[]
}

export interface EvolutionChain {
  id: number
  chain: EvolutionNode
}

export type SpriteMode = 'cinematic' | 'animated' | 'retro' | 'shiny'

export interface SpriteAsset {
  url: string
  label: string
  kind: 'animated' | 'static' | 'artwork'
  shiny: boolean
}

export type SortKey = 'number' | 'name' | 'height' | 'weight' | 'statTotal'
