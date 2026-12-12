# Pokédex Next

Une liste des 100 premiers Pokémon, construite avec **Next.js** (App Router). Chaque carte affiche le numéro, l'image officielle et le nom du Pokémon, dans une grille centrée de 4 colonnes.

Ce projet est la migration d'un Pokédex écrit en React (`useState` + `useEffect`) vers Next.js, où les données sont récupérées côté serveur.

## Fonctionnalités

- Récupération de 100 Pokémon depuis [PokeAPI](https://pokeapi.co/)
- Affichage en grille responsive : 4 colonnes, 2 sur petit écran
- Écran de chargement automatique (`loading.js`)
- Images optimisées avec `next/image`
- Cache des requêtes pendant 1 heure
- Effet de survol sur les cartes

## Technologies

- [Next.js](https://nextjs.org/) 16 (App Router)
- React
- CSS classique (`globals.css`)
- [PokeAPI](https://pokeapi.co/) (API publique, sans clé)

## Prérequis

- [Node.js](https://nodejs.org/) 20.9 ou plus récent
- npm (installé avec Node.js)

## Installation

```bash
git clone https://github.com/tresorehime/pokedex_next.git
cd pokedex_next
npm install
```

## Lancer le projet

```bash
npm run dev
```

Ouvre ensuite [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## Scripts disponibles

| Commande        | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Lance le serveur de développement        |
| `npm run build` | Crée la version de production            |
| `npm run start` | Lance la version de production           |
| `npm run lint`  | Vérifie le code avec ESLint              |

## Structure du projet

```
pokedex-next/
├── public/
├── src/
│   ├── app/
│   │   ├── layout.js        # Structure commune, importe globals.css
│   │   ├── page.js          # Page d'accueil, affiche le Pokédex
│   │   ├── loading.js       # Écran de chargement
│   │   └── globals.css      # Tout le style de l'application
│   ├── api/
│   │   └── api.js           # Fonction fetchPokemon
│   └── component/
│       └── pokedex.js       # Composant PokemonList
├── next.config.ts           # Autorise les images de PokeAPI
├── package.json
└── tsconfig.json            # Alias @ vers src/
```

## Comment ça marche

1. `page.js` affiche le composant `PokemonList`.
2. `PokemonList` est un **Server Component** asynchrone : il appelle `fetchPokemon` pour les 100 identifiants avec `Promise.all`, ce qui garde l'ordre des Pokémon.
3. Pendant ce temps, Next.js affiche automatiquement `loading.js`.
4. Le HTML est envoyé au navigateur avec les données déjà dedans, sans `useState` ni `useEffect`.

## Configuration des images

Les images viennent de `raw.githubusercontent.com`. Ce domaine doit être autorisé dans `next.config.ts` :

```ts
images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "raw.githubusercontent.com",
      pathname: "/PokeAPI/sprites/**",
    },
  ],
},
```

Après toute modification de ce fichier, redémarre `npm run dev`.

## Pistes d'amélioration

- Page de détail `/pokedex/[id]` (types, taille, poids)
- Barre de recherche et filtre par type
- Pagination ou chargement progressif au-delà de 100 Pokémon
- Mode clair / sombre

## Auteur

Anthonia, étudiante à HEI (Haute École d'Informatique).

## Remerciements

Les données et les images viennent de [PokeAPI](https://pokeapi.co/). Pokémon et ses personnages appartiennent à Nintendo, Game Freak et The Pokémon Company ; ce projet est réalisé à but pédagogique.
