
import Image from "next/image";
import { fetchPokemon } from "@/api/api";

const COUNT = 100;

export default async function PokemonList() {
    const ids = Array.from({ length: COUNT }, (_, i) => i + 1);
    const pokemons = await Promise.all(ids.map((id) => fetchPokemon(id)));

    return (
        <div className="pokedex">
            <h1 className="titre">Pokédex</h1>

            <div className="grille">
                {pokemons.map((pokemon) => (
                    <div key={pokemon.id} className="carte">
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