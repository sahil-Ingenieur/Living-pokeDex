import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-16 sm:px-6">
      <EmptyState
        title="Page not found"
        description="This route does not exist in the Pokédex."
        actionLabel="Return to Pokédex"
      />
      <div className="mt-6 text-center">
        <Link to="/" className="text-sm font-semibold text-dex-blue hover:underline">
          Go home
        </Link>
      </div>
    </main>
  )
}
