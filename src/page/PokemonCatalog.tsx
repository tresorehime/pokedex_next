"use client";

import { useState } from "react";
import { Props } from  "@/interface/Props"
import PokemonCard from "./PokemonCard";
import SearchBar from "./SearchBar";
import "./PokemonCatalog.css";



export default function PokemonCatalog({ pokemons }: Props) {
    const [search, setSearch] = useState("");

    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="catalog-page">

            <header className="navbar">
                <h1 className="logo">Poké<span>Mart.</span></h1>

                <p className="navbar-description">
                    Discover your favorite Pokémon
                </p>
            </header>

            <section className="hero">
                <span className="hero-label">
                    YOUR POKÉMON COLLECTION
                </span>

                <h2>
                    Find your favorite
                    <span> Pokémon.</span>
                </h2>

                <p>
                    Explore the Pokémon universe and discover
                    your next favorite companion.
                </p>

                <SearchBar
                    value={search}
                    onChange={setSearch}
                />
            </section>

            <section className="catalog-section">

                <div className="catalog-heading">
                    <h3>Explore Pokémon</h3>

                    <span>
                        {filteredPokemons.length} Pokémon found
                    </span>
                </div>

                {filteredPokemons.length > 0 ? (
                    <div className="pokemon-grid">
                        {filteredPokemons.map((pokemon) => (
                            <PokemonCard
                                key={pokemon.id}
                                pokemon={pokemon}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-result">
                        <h3>No Pokémon found!</h3>
                        <p>Try another Pokémon name.</p>
                    </div>
                )}

            </section>
        </div>
    );
}
