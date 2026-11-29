import { Link } from 'react-router-dom'
import type { EvolutionNode } from '../../types/pokemon'
import { idFromUrl } from '../../services/pokeapi'

interface EvolutionChainProps {
  chain: EvolutionNode
}

function flattenChain(node: EvolutionNode, depth = 0): Array<{ id: number; name: string; depth: number }> {
  const id = idFromUrl(node.species.url)
  const current = [{ id, name: node.species.name, depth }]
  const children = node.evolves_to.flatMap((child) => flattenChain(child, depth + 1))
  return [...current, ...children]
}

export function EvolutionChain({ chain }: EvolutionChainProps) {
  const stages = flattenChain(chain)

  if (stages.length <= 1) {
    return <p className="text-sm text-slate-400">This Pokémon does not evolve.</p>
  }

  return (
    <ol className="flex flex-wrap items-center gap-3">
      {stages.map((stage, index) => (
        <li key={stage.id} className="flex items-center gap-3">
          <Link
            to={`/pokemon/${stage.id}`}
            className="rounded-2xl border border-white/10 bg-night-800/70 px-4 py-3 text-sm font-semibold capitalize text-white transition hover:border-white/30 hover:bg-night-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {stage.name}
          </Link>
          {index < stages.length - 1 ? (
            <span aria-hidden="true" className="text-slate-500">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
