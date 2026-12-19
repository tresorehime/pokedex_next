import 'server-only';
import type { PokeApi, Pokemon} from "@/interface/pokemon";

export class PokeApiError extends Error {
    constructor(message: string, public status?: number) {
        super(message);
        this.name = "PokeApiError";
    }
}

async function fetchPokemon (id: number | string): Promise <PokeApi>{
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    if (!res.ok) {
        throw new PokeApiError(`PokéAPI a répondu ${res.status}`, res.status);
    }
    return await res.json();
}

function toPokemon(raw: PokeApi): Pokemon {
    return {
        id: raw.id,
        name: raw.name,
        imageUrl:
            raw.sprites.other["official-artwork"].front_default ??
            raw.sprites.front_default,
        types: raw.types.map((t) => t.type.name),
        stats: raw.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
        height: raw.height / 10,
        weight: raw.weight / 10,
        abilities: raw.abilities.map((a) => a.ability.name),
    };
}

export async function getPokemonById(id: number | string): Promise<Pokemon> {
    const raw = await fetchPokemon(id);
    return toPokemon(raw);
}

export async function getPokemonList(count = 100): Promise<Pokemon[]> {
    const ids: number[] = Array.from({ length: count }, (_, i) => i + 1);
    const settled = Promise.allSettled(ids.map((id) => getPokemonById(id)));

    return (await settled)
        .filter((r): r is PromiseFulfilledResult<Pokemon> => r.status === "fulfilled")
        .map((r) => r.value);

}