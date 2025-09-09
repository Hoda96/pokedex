import { createContext, useContext, useState, type ReactNode } from 'react';
import type { PokemonListResponse, PokemonDetails } from '../types/type';

type State = {
    currentUrl: string;
    searchQuery: string;
    pokemonDetails: Record<string, PokemonDetails>;
    list?: PokemonListResponse;
    loading: boolean;
    error: string | null;
};

const initialState: State = {
    currentUrl: 'https://pokeapi.co/api/v2/pokemon?limit=20',
    searchQuery: '',
    pokemonDetails: {},
    loading: false,
    error: null,
};

type PokemonContextType = {
    state: State;
    setCurrentUrl: (url: string) => void;
    setSearchQuery: (query: string) => void;
    setList: (list: PokemonListResponse) => void;
    setDetails: (details: Record<string, PokemonDetails>) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    fetchPokemonDetails: (name: string) => Promise<void>;
};

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

function PokemonProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<State>(initialState);

    const setCurrentUrl = (url: string) => setState((prev) => ({ ...prev, currentUrl: url }));
    const setSearchQuery = (query: string) => setState((prev) => ({ ...prev, searchQuery: query }));
    const setList = (list: PokemonListResponse) => setState((prev) => ({ ...prev, list }));
    const setDetails = (newDetails: Record<string, PokemonDetails>) =>
        setState((prev) => ({ ...prev, pokemonDetails: { ...prev.pokemonDetails, ...newDetails } }));
    const setLoading = (loading: boolean) => setState((prev) => ({ ...prev, loading }));
    const setError = (error: string | null) => setState((prev) => ({ ...prev, error }));

    // تابع برای دریافت جزئیات یک پوکمون خاص
    const fetchPokemonDetails = async (name: string) => {
        // اگر پوکمون از قبل وجود دارد، نیازی به fetch نیست
        if (state.pokemonDetails[name]) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

            if (!response.ok) {
                throw new Error(`Pokemon not found: ${name}`);
            }

            const data = await response.json();
            setDetails({ [name]: data });
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <PokemonContext.Provider
            value={{
                state,
                setCurrentUrl,
                setSearchQuery,
                setList,
                setDetails,
                setLoading,
                setError,
                fetchPokemonDetails
            }}
        >
            {children}
        </PokemonContext.Provider>
    );
}

function usePokemon(): PokemonContextType {
    const context = useContext(PokemonContext);
    if (!context) throw new Error('usePokemon must be used within PokemonProvider');
    return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { usePokemon, PokemonProvider };