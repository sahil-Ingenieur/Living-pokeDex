import { getTypeTheme } from '../../utils/typeTheme'

interface TypeBadgeProps {
  type: string
  size?: 'sm' | 'md'
}

export function TypeBadge({ type, size = 'sm' }: TypeBadgeProps) {
  const theme = getTypeTheme(type)
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold uppercase tracking-wide ${theme.chip} ${padding}`}
    >
      {theme.label}
    </span>
  )
}
