export async function fetchPokemon(id) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
        next: { revalidate: 3600 }, // cache 1h (les données Pokémon ne changent pas)
    });
    if (!res.ok) throw new Error(`Erreur Pokémon ${id}`);
    return res.json();
}