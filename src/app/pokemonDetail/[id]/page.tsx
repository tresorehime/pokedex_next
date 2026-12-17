import Image from "next/image";
import Link from "next/link";
import { getPokemonById } from "@/logique/PokeApi";
import { capitalize, formatId } from "@/logique/Format";
import "./pokemonDetail.css";

interface PageProps {
    params: Promise<{ id: string }>;
}


const MAX_STAT = 255;

export default async function PokemonDetailPage({ params }: PageProps) {
    const { id } = await params;
    const pokemon = await getPokemonById(id);

    return (
        <main className="detail-page">
            <div className="detail-container">

                <Link href="/" className="detail-back">← Back to catalog</Link>

                {/* Bannière : infos à gauche, image à droite */}
                <section className="detail-header">

                    <div className="detail-main-info">
                        <span className="detail-id">{formatId(pokemon.id)}</span>
                        <h1>{capitalize(pokemon.name)}</h1>

                        <div className="detail-types">
                            {pokemon.types.map((type) => (
                                <span key={type}>{capitalize(type)}</span>
                            ))}
                        </div>
                    </div>

                    <div className="detail-image-box">
                        {pokemon.imageUrl && (
                            <Image
                                src={pokemon.imageUrl}
                                alt={pokemon.name}
                                width={400}
                                height={400}
                                priority
                                className="detail-image"
                            />
                        )}
                    </div>

                </section>

                {/* Tuiles : taille, poids, capacités */}
                <section className="detail-facts">
                    <div className="fact-card">
                        <span className="fact-label">Height</span>
                        <span className="fact-value">{pokemon.height} m</span>
                    </div>

                    <div className="fact-card">
                        <span className="fact-label">Weight</span>
                        <span className="fact-value">{pokemon.weight} kg</span>
                    </div>

                    <div className="fact-card">
                        <span className="fact-label">Abilities</span>
                        <span className="fact-value">
              {pokemon.abilities
                  .map((ability) => capitalize(ability.replace("-", " ")))
                  .join(", ")}
            </span>
                    </div>
                </section>

                {/* Statistiques */}
                <section className="detail-stats">
                    <h2>Base stats</h2>

                    {pokemon.stats.map((stat) => (
                        <div key={stat.name} className="stat-row">
              <span className="stat-name">
                {capitalize(stat.name.replace("-", " "))}
              </span>
                            <span className="stat-value">{stat.value}</span>

                            <div className="stat-track">
                                <div
                                    className="stat-fill"
                                    style={{ width: `${Math.min(100, (stat.value / MAX_STAT) * 100)}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </section>

            </div>
        </main>
    );
}