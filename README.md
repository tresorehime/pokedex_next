# PokéMart

Boutique de Pokémon construite avec **Next.js** et **TypeScript**. Les données et les images officielles viennent de la [PokéAPI](https://pokeapi.co/).

Le projet est né d'un simple Pokédex, transformé progressivement en une vitrine moderne : catalogue, recherche instantanée et page de détails.

## Fonctionnalités

- **Catalogue** : grille responsive des 100 premiers Pokémon (image officielle, numéro, nom, types)
- **Recherche** : filtrage par nom en direct, sans rechargement de la page
- **Page de détails** : image en grand, numéro, nom, types, taille, poids, capacités et statistiques de base
- **Gestion des erreurs** : l'appel à l'API échoue proprement si la PokéAPI ne répond pas

## Technologies

| Outil | Rôle |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router) | Framework, routage par dossiers |
| TypeScript (TSX) | Typage des données et des composants |
| [PokéAPI](https://pokeapi.co/) | Source des données et des images |
| CSS classique | Mise en forme, un fichier par composant |

## Installation

Prérequis : [Node.js](https://nodejs.org/) installé.

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd pokedex-next

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande | Action |
|---|---|
| `npm run dev` | Lance le site en mode développement |
| `npm run build` | Compile le projet et vérifie les types TypeScript |
| `npm run start` | Lance la version compilée |
| `npm run lint` | Analyse le code avec ESLint |

## Structure du projet

```
src/
├── app/                          # Routes du site (une adresse = un dossier)
│   ├── layout.tsx                # Structure commune à toutes les pages
│   ├── page.tsx                  # Accueil : récupère les Pokémon et affiche le catalogue
│   └── pokemonDetail/[id]/       # Page de détails (adresse : /pokemonDetail/25)
│       ├── page.tsx
│       └── PokemonDetail.css
├── page/                         # Composants visuels du catalogue
│   ├── PokemonCatalog.tsx        # Client Component : état de la recherche et filtrage
│   ├── PokemonCard.tsx           # Carte d'un Pokémon
│   └── SearchBar.tsx             # Barre de recherche
├── logique/                      # Logique, sans affichage
│   ├── PokeApi.tsx               # Appels à la PokéAPI (côté serveur uniquement)
│   └── Format.ts                 # Mise en forme (#025, majuscules...)
└── interface/                    # Interfaces TypeScript
    └── pokemon.ts                # Forme des données (réponse brute de l'API et modèle utilisé par le site)
```

## Choix techniques

- **Server Components par défaut** : les données sont récupérées côté serveur, ce qui limite le JavaScript envoyé au navigateur.
- **Client Component seulement quand c'est nécessaire** : uniquement `PokemonCatalog`, car la recherche a besoin d'un état (`useState`).
- **Séparation des responsabilités** : `logique/` récupère et prépare les données, `page/` les affiche, `interface/` décrit leur forme.
- **Données épurées** : la réponse brute de la PokéAPI est transformée par `toPokemon()` en un objet simple, pour que les composants n'aient jamais à connaître le format de l'API.
- **`server-only`** : `PokeApi.tsx` ne peut pas être importé par erreur dans un Client Component. Le build échoue dans ce cas.
- **Route dynamique** : le dossier `[id]` capte l'identifiant dans l'adresse. Avec la version actuelle de Next.js, `params` est une Promise (`await params`).
- **Images distantes** : les domaines autorisés pour `next/image` sont déclarés dans `next.config.ts`.

## Workflow Git

Une branche par fonctionnalité (`feature/...`), des commits courts suivant la convention `feat:` / `fix:` / `style:` / `chore:`, puis une Pull Request vers `main`.

## Idées pour la suite

- Page « Pokémon introuvable » pour les identifiants inexistants
- États de chargement (`loading.tsx`) et page d'erreur (`error.tsx`)
- Panier

## Crédits

Données et images : [PokéAPI](https://pokeapi.co/). Pokémon et leurs noms sont des marques de Nintendo, Game Freak et Creatures Inc. Ce projet est un exercice d'apprentissage sans but commercial.