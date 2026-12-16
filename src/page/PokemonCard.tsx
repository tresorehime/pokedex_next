
import Image from "next/image";
import Link from "next/link";
import type { PokemonCardProps } from "@/interface/PokemonCardProps";
import {
    formatId,
    capitalize,
    formatPrice
} from "@/logique/Format";

import "./PokemonCard.css";



export default function PokemonCard({ pokemon }: PokemonCardProps) {

    return (
        <Link href={`/pokemon/${pokemon.id}`} className="pokemon-link">

            <article className="pokemon-card">

                <div className="card-top">
                    <span className="pokemon-id">
                        {formatId(pokemon.id)}
                    </span>

                    <span className="card-category">
                        Pokémon
                    </span>
                </div>

                <div className="pokemon-image">
                    {pokemon.imageUrl && (
                        <Image
                            src={pokemon.imageUrl}
                            alt={pokemon.name}
                            width={180}
                            height={180}
                            className="pokemon-img"
                        />
                    )}
                </div>

                <div className="card-content">

                    <h3>{capitalize(pokemon.name)}</h3>

                    <div className="pokemon-types">
                        {pokemon.types.map((type) => (
                            <span key={type}>
                                {capitalize(type)}
                            </span>
                        ))}
                    </div>

                    <div className="card-bottom">
                        <span className="pokemon-price">
                            {formatPrice(pokemon.price)}
                        </span>

                        <span className="view-details">
                            View →
                        </span>
                    </div>

                </div>

            </article>

        </Link>
    );
}
