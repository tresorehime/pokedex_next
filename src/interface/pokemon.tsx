export interface PokeApi {
    id: number,
    name: string,
    base_experience: number | null;
    sprites: {
        front_default: string | null;
        other: {
            "official-artwork": {
                front_default: string | null;
            };
        };
    };
    types: { slot: number; type: { name: string } }[];
    stats: { base_stat: number; stat: { name: string } }[];
}

export interface PokemonStat {
    name: string;
    value: number;
}

export interface Pokemon {
    id: number;
    name: string;
    imageUrl: string | null;
    price: number;
    types: string[];
    stats: PokemonStat[];
}
