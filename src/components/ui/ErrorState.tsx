interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function ErrorState({
  title = 'The Pokédex lost signal',
  description = 'We could not reach PokéAPI. Check your connection and try again.',
  onRetry
}: ErrorStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-red-500/20 bg-red-950/30 px-8 py-14 text-center">
      <div className="pokeball-static pokeball-error" aria-hidden="true" />
      <h2 className="font-display text-xl font-bold text-white">{title}</h2>
      <p className="text-sm text-slate-300">{description}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night-900 transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Try again
        </button>
      ) : null}
    </div>
  )
}
