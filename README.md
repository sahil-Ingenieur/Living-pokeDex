# Living Pokedex

A living, animated Pokedex built with React, TypeScript, Tailwind CSS, TanStack Query, Framer Motion, and PokeAPI.

## Features

- Browse the complete National Pokedex with responsive cards and infinite scroll.
- Search by name or Pokedex number.
- Filter by type and generation.
- Sort by number, name, height, weight, or base stat total.
- Detailed Pokemon pages with stats, abilities, flavor text, and evolution chains.
- Sprite Theater with Cinematic, Animated, Retro, and Shiny modes.
- Automatic selection of the best available animated sprite, with static fallback.
- Type-based ambient effects and universal idle motion.
- Hand-crafted living showcases for iconic Pokemon, including Charizard and Dragonite.
- Favorites and recently viewed Pokemon persisted in localStorage.
- Compare mode for two Pokemon.
- Random Pokemon discovery.
- Reduced-motion support.

## Tech stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- TanStack Query
- Framer Motion
- React Router
- PokeAPI REST v2

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

```bash
npm run dev       # Start the development server
npm run build     # Type-check and build for production
npm run preview   # Preview the production build
```

## Environment variables

No environment variables are required. PokeAPI is a free, public API and does not require an API key.

## Folder structure

```text
src/
  components/
    layout/
    pokemon/
    ui/
  context/
  hooks/
  pages/
  services/
  types/
  utils/
  App.tsx
  index.css
  main.tsx
```

## Data source

Pokemon data, artwork, and sprites are provided by PokeAPI: https://pokeapi.co/

Animated sprite sources integrated by the app include Showdown, Generation V, Generation VII, Let's Go Pikachu/Eevee, and Generation IX Champions assets where available. Not every Pokemon has every animated variant, so the app falls back gracefully to official artwork or static sprites.
