import React from "react";
import type { PokemonDetails } from "../types/type";

interface ModalProps {
    pokemon: PokemonDetails | null;
    onClose: () => void;
}

const PokemonModal: React.FC<ModalProps> = ({ pokemon, onClose }) => {
    if (!pokemon) return null;

    const types = pokemon.types.map(t => t.type.name);
    const abilities = pokemon.abilities.slice(0, 4);

    return (
        <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-80 max-w-sm relative border border-gray-200">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-xl font-bold text-gray-500 hover:text-gray-700 hover:cursor-pointer"
                >
                    &times;
                </button>

                <div className="flex flex-col items-center">
                    {/* Pokemon Img  */}
                    <img
                        src={pokemon.sprites.front_default}
                        alt={pokemon.name}
                        width={96}
                        height={96}
                        className="mx-auto object-contain"
                    />

                    {/* Pokemon Details */}
                    <div className="flex items-baseline justify-center gap-2 mt-2">
                        <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
                        <span className="text-blue-600 font-semibold">
                            #{String(pokemon.id).padStart(3, "0")}
                        </span>
                    </div>

                    {/*  Types */}
                    <div className="w-full flex justify-between gap-2 mt-3">
                        <p className="text-sm">Type</p>
                        <div>

                            {types.map((type, index) => (
                                <span
                                    key={index}
                                    className={`px-3 py-1 mx-0.5 rounded-full text-xs font-medium ${type === "fire"
                                        ? "bg-red-100 text-red-800"
                                        : "bg-blue-100 text-blue-800"
                                        }`}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </span>
                            ))}
                        </div>

                    </div>

                    {/* Weight and Height*/}
                    <div className="w-full mt-5 border-t border-gray-200 pt-4">
                        <div className="flex flex-col justify-between">
                            <div className=" flex justify-between text-center">
                                <p className="text-sm">Height</p>
                                <p >{(pokemon.height / 10).toFixed(1)} m</p>
                            </div>
                            <div className="flex justify-between text-center">
                                <p className="text-sm">Weight</p>
                                <p >{(pokemon.weight / 10).toFixed(1)} kg</p>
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
                                        checked={ability.is_hidden ? index === 2 : index !== 2}
                                        readOnly
                                        className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                                    />
                                    <span className="ml-2 text-gray-700 capitalize">
                                        {ability.ability.name}
                                        {ability.is_hidden && " (Hidden)"}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PokemonModal;