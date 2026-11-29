import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CompareProvider } from './context/CompareContext'
import { AppHeader } from './components/layout/AppHeader'
import { HomePage } from './pages/HomePage'
import { PokemonDetailPage } from './pages/PokemonDetailPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { ComparePage } from './pages/ComparePage'
import { NotFoundPage } from './pages/NotFoundPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CompareProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-night-950 text-slate-100">
            <AppHeader />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </CompareProvider>
    </QueryClientProvider>
  )
}
