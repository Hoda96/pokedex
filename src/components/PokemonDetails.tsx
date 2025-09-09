import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { PokemonDetails as PokemonDetailsType } from '../types/type';
import Spinner from './Spinner';
import Error from './Error';
import { usePokemon } from '../context/PokemonContext';

export function PokemonDetail() {
    const { name } = useParams<{ name: string }>();
    const { state, setDetails } = usePokemon();
    const [localLoading, setLocalLoading] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);
    const detail = state.pokemonDetails[name!];

    useEffect(() => {
        if (!detail && name) {
            const fetchDetail = async () => {
                setLocalLoading(true);
                setLocalError(null);
                try {
                    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
                    if (!res.ok) throw new Error('خطا در دریافت جزئیات');
                    const json: PokemonDetailsType = await res.json();
                    setDetails({ [name]: json });
                } catch (err) {
                    setLocalError((err as Error).message);
                } finally {
                    setLocalLoading(false);
                }
            };
            fetchDetail();
        }
    }, [name, detail, setDetails]);

    if (localLoading || (!detail && !localError)) return <Spinner />;
    if (localError) return <Error message={localError} />;
    if (!detail) return null;

    return (
        <div className="container mx-auto p-4 bg-white rounded-lg shadow-md max-w-md">
            <img src={detail.sprites.front_default} alt={detail.name} className="w-48 h-48 mx-auto" />
            <h2 className="text-2xl font-bold text-center capitalize">{detail.name} (#{detail.id})</h2>
            <p className="text-center">
                نوع: {detail.types.map((t: { type: { name: any; }; }) => t.type.name).join(', ')}
            </p>
            <p className="text-center">قد: {detail.height / 10} متر</p>
            <p className="text-center">وزن: {detail.weight / 10} کیلوگرم</p>
            <div className="mt-4">
                <h3 className="font-bold">توانایی‌ها:</h3>
                <ul className="list-disc pl-6">
                    {detail.abilities.slice(0, 3).map((a) => (
                        <li key={a.ability.name} className="capitalize">
                            {a.ability.name} {a.is_hidden ? '(پنهان)' : ''}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}