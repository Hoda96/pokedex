import React from "react";

interface PokemonCardProps {
    name: string;
    image: string;
    onClick: () => void;
    id: number;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ name, image, onClick, id }) => (
    <div onClick={onClick} className=" flex flex-col justify-between items-start p-4 h-60 bg-white shadow rounded-3xl  hover:shadow-lg cursor-pointer">
        <img src={image} alt={name} width={96} height={96} className=" mx-auto" />
        <div>
            <h3 className="text-left font-medium mt-2 capitalize">{name}</h3>
            <p className="text-xs text-slate-500">#{String(id).padStart(2, "0")}</p>
        </div>
    </div>
);

export default React.memo(PokemonCard);
