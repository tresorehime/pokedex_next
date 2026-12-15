import Image from "next/image";

const COUNT = 100;

interface Pokemon {
    id: number;
    name: string;
    sprites: {
        other: {
            "official-artwork": {
                front_default: string;
            };
        };
    };
}

async function fetchPokemon (id: number): Promise <Pokemon>{
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    if (!res.ok) {
        throw new Error(`Erreur lors du fetch du Pokémon ${id}`);
    }
    return await res.json();
}

export default async function PokemonList() {

    const ids: number[] = Array.from({ length: COUNT }, (_, i) => i + 1);

    const pokemons: Pokemon[] = await Promise.all(ids.map((id) => fetchPokemon(id)));

    return (
        <div className="pokedex">
            <h1 className="titre">Pokédex</h1>

            <div className="grille">
                {pokemons.map( (pokemon) => (
                    <div key={pokemon.name} className="carte">
            <span className="numero">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
                        <Image
                            src={pokemon.sprites.other["official-artwork"].front_default}
                            alt={pokemon.name}
                            width={96}
                            height={96}
                            className="image"
                        />
                        <p className="nom">{pokemon.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}