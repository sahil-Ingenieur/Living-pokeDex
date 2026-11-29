interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-white/10 bg-night-800/60 px-8 py-14 text-center">
      <div className="pokeball-static" aria-hidden="true" />
      <h2 className="font-display text-xl font-bold text-white">{title}</h2>
      <p className="text-sm text-slate-400">{description}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="rounded-full bg-dex-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dex-red"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
