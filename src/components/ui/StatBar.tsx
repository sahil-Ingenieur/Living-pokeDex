import { motion } from 'framer-motion'

interface StatBarProps {
  label: string
  value: number
  max?: number
  reduced: boolean
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed'
}

export function StatBar({ label, value, max = 255, reduced }: StatBarProps) {
  const percent = Math.min(100, Math.round((value / max) * 100))
  const displayLabel = STAT_LABELS[label] ?? label

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-400">
        <span>{displayLabel}</span>
        <span className="text-slate-200">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-dex-gold via-dex-red to-dex-blue"
          initial={reduced ? false : { width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: reduced ? 0 : 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
