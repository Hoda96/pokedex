import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";
import type { PokemonListItem, PokemonDetails } from "../types/type";
import { useFetchData } from "../hook/useFetchPokemon";
import SearchBar from "../components/Search";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/Error";
import Header from "../components/Header";
import { Link } from "react-router-dom";

function Home() {
    const [offset, setOffset] = useState(0);
    const [pokemons, setPokemons] = useState<PokemonDetails[]>([]);
    const [query, setQuery] = useState("");
    const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null);

    const { data, loading, error } = useFetchData<{ results: PokemonListItem[] }>(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);


    useEffect(() => {
        if (!data) return;
        Promise.all(
            data.results.map(p =>
                fetch(p.url)
                    .then(res => res.json())
            )
        ).then(setPokemons);
    }, [data]);


    function handleOnSearch(search: string) {
        const q = search.trim().toLowerCase();
        setQuery(q);
    }
    const filteredPokemons = pokemons.filter(p => p.name.includes(query));

    return (
        <>
            <Header />
            <div className="p-4 bg-slate-100">
                <SearchBar onSearch={handleOnSearch} />
                <div className="flex justify-center gap-16 mt-4">
                    <button
                        onClick={() => setOffset(prev => Math.max(prev - 20, 0))}
                        className="p-2 w-32 bg-red-500 rounded-3xl text-white disabled:opacity-50"
                        disabled={offset === 0}
                    >previous</button>
                    <button
                        onClick={() => setOffset(prev => prev + 20)}
                        className="p-2 w-32 bg-green-500 rounded-3xl text-white"
                    >next</button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 mx-8 gap-4 my-4">
                    {filteredPokemons.map(p => (
                        <Link
                            key={p.name}
                            to={`/pokeman/${p.name}`}
                            className="block"
                        >
                            <PokemonCard
                                key={p.id}
                                name={p.name}
                                image={p.sprites.front_default}
                                onClick={() => setSelectedPokemon(p)}
                                id={p.id}
                            />
                        </Link>
                    ))}
                </div>

                {/* Errors and Loading */}
                {loading && <Spinner />}
                {error && <ErrorMessage message={error} />}

                {/* Modal */}
                <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
            </div>
        </>
    );
};

export default Home;

