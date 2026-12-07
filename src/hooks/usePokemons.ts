import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPokemon } from '../services/pokeAPI';
import useOnScreen from './useOnScreen';
import type { Pokemon } from '../types/pokemon';
import { initPokemonListCache, initPokemonTypeListCache, initPokmeonGenListCache } from '../utils/cache';
import { POKEMON_TYPES, POKEMON_GENERATIONS } from '../constants/pokemonConstants';
import { getFilteredPokemonsIDs } from '../utils/filterPokemons';

const BATCH = 9;
function usePokemons() {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);

    const [allPokemons, setAllPokemons] = useState<Record<string, number>>({});
    const [pokemonsByType, setPokemonsByType] = useState<Record<string, number[]>>({});
    const [pokemonsByGen, setPokemonsByGen] = useState<Record<string, number[]>>({});

    useEffect(() => {
        Promise.all([
            initPokemonListCache(),
            initPokemonTypeListCache(),
            initPokmeonGenListCache(),
        ]).then(([listData, typeData, genData]) => {
            setAllPokemons(listData);
            setPokemonsByType(typeData);
            setPokemonsByGen(genData);
        });
    }, []);

    const [typesFiltered, setTypesFiltered] = useState<string[]>(POKEMON_TYPES);
    const [gensFiltered, setGensFiltered] = useState<string[]>(POKEMON_GENERATIONS);

    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debouncedSearch, setDebouncedSearch] = useState<string>('');

    const [loading, setLoading] = useState<boolean>(true);
    const [limit, setLimit] = useState<number>(9);        

    const { ref: sentinelRef, isIntersecting } = useOnScreen<HTMLDivElement>({
        rootMargin: '200px',
    });

    const matchedIds = useMemo(() => 
        getFilteredPokemonsIDs({ allPokemons, pokemonsByType, pokemonsByGen, typesFiltered, gensFiltered, searchTerm: debouncedSearch }),
        [allPokemons, pokemonsByType, pokemonsByGen, typesFiltered, gensFiltered, debouncedSearch]
    );

    const hasMore = limit < matchedIds.length;

    const idsToShow = useMemo(() => matchedIds.slice(0, limit), [matchedIds, limit]);

    const pokemonsVisible = pokemons.filter((p) => idsToShow.includes(p.id));

    const loadPokemons = useCallback(async (ids: number[]) => {
        if (ids.length === 0) return;
        try {
        setLoading(true);
        const promisses = ids.map((id) => getPokemon(id));
        const resolvedData = await Promise.all(promisses);

        setPokemons((prev) => {
            const onlyNewPokemons = resolvedData.filter((newer) => !prev.some((loaded) => loaded.id === newer.id));
            return [...prev, ...onlyNewPokemons].sort((a, b) => a.id - b.id);
        });
        } finally {
            setTimeout(() => setLoading(false), 100);
        }
    }, []);

    useEffect(() => {
        loadPokemons(Array.from({length: limit}, (_, i) => i + 1));
    }, []);

    useEffect(() => {
        const missingIds = idsToShow.filter((id) => !pokemons.some((p) => p.id === id));
        if (missingIds.length > 0) loadPokemons(missingIds);
    }, [pokemons, idsToShow]);

    useEffect(() => {
        if (isIntersecting && !loading && hasMore) {
            setLimit((prev) => prev + BATCH);
        }
    }, [isIntersecting, loading, hasMore]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 600);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    useEffect(() => {
        setLimit(BATCH);
    }, [debouncedSearch, typesFiltered, gensFiltered])

    const isWorking = loading || searchTerm !== debouncedSearch;
    const showLoading =
        Object.keys(allPokemons).length === 0 ||
        (pokemonsVisible.length === 0 && isWorking);

    return {
        pokemonsVisible,
        searchTerm,
        setSearchTerm,
        typesFiltered,
        setTypesFiltered,
        gensFiltered,
        setGensFiltered,
        showLoading,
        sentinelRef,
        hasMore,
    }
}

export default usePokemons;