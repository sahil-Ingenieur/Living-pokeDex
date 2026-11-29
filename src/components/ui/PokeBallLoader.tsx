export function PokeBallLoader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <div className="pokeball-loader" aria-hidden="true" />
      <p className="text-sm font-medium text-slate-300">{label}...</p>
    </div>
  )
}
