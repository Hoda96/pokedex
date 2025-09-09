import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { usePokemon } from "../context/PokemonContext";

const PokemonDetails: React.FC = () => {
    const { name } = useParams<{ name: string }>();
    const { state, fetchPokemonDetails } = usePokemon();

    const pokemon = name ? state.pokemonDetails[name] : null;

    useEffect(() => {
        if (name && !pokemon) {
            fetchPokemonDetails(name);
        }
    }, [name, pokemon, fetchPokemonDetails]);

    if (state.loading) {
        return (
            <div className="min-h-screen bg-gray-100 flex justify-center items-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading Pokemon details...</p>
                </div>
            </div>
        );
    }

    if (state.error || !pokemon) {
        return (
            <div className="min-h-screen bg-gray-100 flex justify-center items-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Error</h2>
                    <p className="text-gray-600 mt-2">{state.error || "Pokemon not found"}</p>
                    <Link
                        to="/"
                        className="mt-4 inline-block text-blue-600 hover:underline font-medium"
                    >
                        &larr; Back to Pokedex
                    </Link>
                </div>
            </div>
        );
    }

    const types = pokemon.types.map(t => t.type.name);
    const abilities = pokemon.abilities.slice(0, 4);

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="container mx-auto px-4">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm mx-auto border border-gray-200">
                    {/* دکمه بازگشت */}
                    <Link
                        to="/"
                        className="inline-block mb-4 text-blue-600 hover:underline font-medium"
                    >
                        &larr; Back to Pokedex
                    </Link>

                    <div className="flex flex-col items-center">
                        {/* Pokemon Image */}
                        <img
                            src={pokemon.sprites.front_default || "/placeholder.png"}
                            alt={pokemon.name}
                            width={96}
                            height={96}
                            className="mx-auto object-contain"
                        />

                        {/* Pokemon Name and ID */}
                        <div className="flex items-baseline justify-center gap-2 mt-2">
                            <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
                            <span className="text-blue-600 font-semibold">
                                #{String(pokemon.id).padStart(3, "0")}
                            </span>
                        </div>

                        {/* Types */}
                        <div className="w-full flex justify-between items-center gap-2 mt-3">
                            <p className="text-sm font-medium">Type</p>
                            <div>
                                {types.map((type, index) => (
                                    <span
                                        key={index}
                                        className={`px-3 py-1 mx-0.5 rounded-full text-xs font-medium ${type === "fire"
                                            ? "bg-red-100 text-red-800"
                                            : type === "flying"
                                                ? "bg-blue-100 text-blue-800"
                                                : "bg-gray-100 text-gray-800"
                                            }`}
                                    >
                                        {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Weight and Height */}
                        <div className="w-full mt-5 border-t border-gray-200 pt-4">
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm font-medium">Height</p>
                                    <p className="font-semibold">{(pokemon.height / 10).toFixed(1)} m</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className="text-sm font-medium">Weight</p>
                                    <p className="font-semibold">{(pokemon.weight / 10).toFixed(1)} kg</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full my-4 border-t border-gray-300"></div>

                        {/* Abilities */}
                        <div className="w-full">
                            <h3 className="font-bold text-lg mb-3">Abilities</h3>
                            <div className="space-y-2">
                                {abilities.map((ability, index) => (
                                    <div key={index} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            // منطق چک باکس‌ها را بر اساس نام ability تنظیم کنید
                                            checked={
                                                (ability.ability.name === "blaze" && index === 1) ||
                                                (ability.ability.name === "solar-power" && ability.is_hidden)
                                            }
                                            readOnly
                                            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                                        />
                                        <span className="ml-2 text-gray-700 capitalize">
                                            {ability.ability.name.replace("-", " ")}
                                            {ability.is_hidden && " (Hidden)"}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PokemonDetails;