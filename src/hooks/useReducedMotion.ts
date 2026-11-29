import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useReducedMotion() {
  const [systemReduced, setSystemReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [manualReduced, setManualReduced] = useLocalStorage<boolean>(
    'living-pokedex:reduced-motion',
    false
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (event: MediaQueryListEvent) => setSystemReduced(event.matches)
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [])

  return {
    reduced: systemReduced || manualReduced,
    systemReduced,
    manualReduced,
    setManualReduced
  }
}
