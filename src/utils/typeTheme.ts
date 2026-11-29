export interface TypeTheme {
  label: string
  chip: string
  text: string
  glow: string
  ring: string
  gradient: string
}

export const TYPE_THEMES: Record<string, TypeTheme> = {
  normal: {
    label: 'Normal',
    chip: 'bg-stone-500/20 text-stone-200 border-stone-400/30',
    text: 'text-stone-200',
    glow: 'shadow-[0_0_60px_-15px_rgba(168,162,158,0.55)]',
    ring: 'ring-stone-400/40',
    gradient: 'from-stone-500/25 via-stone-700/10 to-transparent'
  },
  fire: {
    label: 'Fire',
    chip: 'bg-orange-500/20 text-orange-200 border-orange-400/30',
    text: 'text-orange-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(249,115,22,0.6)]',
    ring: 'ring-orange-400/40',
    gradient: 'from-orange-500/30 via-red-600/10 to-transparent'
  },
  water: {
    label: 'Water',
    chip: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
    text: 'text-sky-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(56,189,248,0.6)]',
    ring: 'ring-sky-400/40',
    gradient: 'from-sky-500/30 via-blue-600/10 to-transparent'
  },
  electric: {
    label: 'Electric',
    chip: 'bg-yellow-400/20 text-yellow-200 border-yellow-300/30',
    text: 'text-yellow-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(250,204,21,0.6)]',
    ring: 'ring-yellow-300/40',
    gradient: 'from-yellow-400/30 via-amber-500/10 to-transparent'
  },
  grass: {
    label: 'Grass',
    chip: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    text: 'text-emerald-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(16,185,129,0.6)]',
    ring: 'ring-emerald-400/40',
    gradient: 'from-emerald-500/30 via-teal-600/10 to-transparent'
  },
  ice: {
    label: 'Ice',
    chip: 'bg-cyan-300/20 text-cyan-100 border-cyan-300/30',
    text: 'text-cyan-100',
    glow: 'shadow-[0_0_70px_-15px_rgba(103,232,249,0.6)]',
    ring: 'ring-cyan-300/40',
    gradient: 'from-cyan-300/25 via-sky-500/10 to-transparent'
  },
  fighting: {
    label: 'Fighting',
    chip: 'bg-red-600/20 text-red-200 border-red-400/30',
    text: 'text-red-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(239,68,68,0.6)]',
    ring: 'ring-red-400/40',
    gradient: 'from-red-600/30 via-rose-700/10 to-transparent'
  },
  poison: {
    label: 'Poison',
    chip: 'bg-fuchsia-600/20 text-fuchsia-200 border-fuchsia-400/30',
    text: 'text-fuchsia-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(217,70,239,0.6)]',
    ring: 'ring-fuchsia-400/40',
    gradient: 'from-fuchsia-600/30 via-purple-700/10 to-transparent'
  },
  ground: {
    label: 'Ground',
    chip: 'bg-amber-700/25 text-amber-200 border-amber-500/30',
    text: 'text-amber-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(217,119,6,0.6)]',
    ring: 'ring-amber-500/40',
    gradient: 'from-amber-700/30 via-stone-700/10 to-transparent'
  },
  flying: {
    label: 'Flying',
    chip: 'bg-indigo-400/20 text-indigo-200 border-indigo-300/30',
    text: 'text-indigo-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(129,140,248,0.6)]',
    ring: 'ring-indigo-300/40',
    gradient: 'from-indigo-400/30 via-sky-600/10 to-transparent'
  },
  psychic: {
    label: 'Psychic',
    chip: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
    text: 'text-pink-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(236,72,153,0.6)]',
    ring: 'ring-pink-400/40',
    gradient: 'from-pink-500/30 via-fuchsia-600/10 to-transparent'
  },
  bug: {
    label: 'Bug',
    chip: 'bg-lime-500/20 text-lime-200 border-lime-400/30',
    text: 'text-lime-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(132,204,22,0.6)]',
    ring: 'ring-lime-400/40',
    gradient: 'from-lime-500/30 via-emerald-600/10 to-transparent'
  },
  rock: {
    label: 'Rock',
    chip: 'bg-yellow-800/30 text-yellow-200 border-yellow-600/30',
    text: 'text-yellow-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(180,83,9,0.6)]',
    ring: 'ring-yellow-600/40',
    gradient: 'from-yellow-800/35 via-stone-700/10 to-transparent'
  },
  ghost: {
    label: 'Ghost',
    chip: 'bg-violet-600/20 text-violet-200 border-violet-400/30',
    text: 'text-violet-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(139,92,246,0.6)]',
    ring: 'ring-violet-400/40',
    gradient: 'from-violet-600/30 via-indigo-700/10 to-transparent'
  },
  dragon: {
    label: 'Dragon',
    chip: 'bg-indigo-600/25 text-indigo-200 border-indigo-400/30',
    text: 'text-indigo-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(99,102,241,0.65)]',
    ring: 'ring-indigo-400/40',
    gradient: 'from-indigo-600/35 via-blue-700/10 to-transparent'
  },
  dark: {
    label: 'Dark',
    chip: 'bg-slate-700/40 text-slate-200 border-slate-500/30',
    text: 'text-slate-200',
    glow: 'shadow-[0_0_70px_-15px_rgba(100,116,139,0.6)]',
    ring: 'ring-slate-500/40',
    gradient: 'from-slate-700/40 via-slate-900/10 to-transparent'
  },
  steel: {
    label: 'Steel',
    chip: 'bg-slate-400/20 text-slate-100 border-slate-300/30',
    text: 'text-slate-100',
    glow: 'shadow-[0_0_70px_-15px_rgba(148,163,184,0.6)]',
    ring: 'ring-slate-300/40',
    gradient: 'from-slate-400/25 via-slate-600/10 to-transparent'
  },
  fairy: {
    label: 'Fairy',
    chip: 'bg-pink-400/20 text-pink-100 border-pink-300/30',
    text: 'text-pink-100',
    glow: 'shadow-[0_0_70px_-15px_rgba(244,114,182,0.6)]',
    ring: 'ring-pink-300/40',
    gradient: 'from-pink-400/30 via-rose-500/10 to-transparent'
  }
}

export function getTypeTheme(type: string): TypeTheme {
  return TYPE_THEMES[type] ?? TYPE_THEMES.normal
}

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy'
] as const

export const GENERATIONS = [
  { id: 1, label: 'Gen I', start: 1, end: 151 },
  { id: 2, label: 'Gen II', start: 152, end: 251 },
  { id: 3, label: 'Gen III', start: 252, end: 386 },
  { id: 4, label: 'Gen IV', start: 387, end: 493 },
  { id: 5, label: 'Gen V', start: 494, end: 649 },
  { id: 6, label: 'Gen VI', start: 650, end: 721 },
  { id: 7, label: 'Gen VII', start: 722, end: 809 },
  { id: 8, label: 'Gen VIII', start: 810, end: 905 },
  { id: 9, label: 'Gen IX', start: 906, end: 1025 }
]

export const LIVING_POKEMON_IDS = [1, 4, 6, 7, 25, 94, 133, 143, 149, 150, 249]
