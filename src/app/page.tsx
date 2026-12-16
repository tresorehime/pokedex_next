import { getPokemonList } from "@/logique/PokeApi";
import PokemonCatalog from "@/page/PokemonCatalog";

export default async function Home() {
  const pokemons = await getPokemonList(100);

  return (
      <main>
        <PokemonCatalog pokemons={pokemons} />
      </main>
  );
}