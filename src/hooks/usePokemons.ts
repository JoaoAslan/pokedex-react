import { useCallback, useEffect, useState } from 'react';
import { getPokemon } from '../services/pokeAPI';
import useOnScreen from './useOnScreen';
import type { Pokemon } from '../types/pokemon';

const BATCH = 9;
const ID_LIMIT = 1025;

function usePokemons() {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [lastIndex, setLastIndex] = useState<number>(10);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [searching, setSearching] = useState<boolean>(false);

    const { ref: sentinelRef, isIntersecting } = useOnScreen<HTMLDivElement>({
        rootMargin: '200px',
    });

    const loadPokemons = useCallback(async (ids: number[], first:boolean=false) => {
    if (ids.length === 0) return;
    try {
      setLoading(true);
      const promisses = ids.map((id) => getPokemon(id));
      const resolvedData = await Promise.all(promisses);

      setPokemons((prev) => {
        if (first) return resolvedData;
        const onlyNewPokemons = resolvedData.filter((newer) => !prev.some((loaded) => loaded.id === newer.id));
        return [...prev, ...onlyNewPokemons].sort((a, b) => a.id - b.id);
      });
    } finally {
      setLoading(false);
    }
  }, []);

    const handleLoadMore = useCallback(() => {
        if (!hasMore || lastIndex > ID_LIMIT) {
            setHasMore(false);
            return;
        }

        const remaining = ID_LIMIT - lastIndex + 1;
        const arrayLength = Math.min(remaining, BATCH);
        const newIds = Array.from({length: arrayLength}, (_, i) => i + lastIndex);

        if (lastIndex + arrayLength > ID_LIMIT) setHasMore(false);

        setLastIndex((prev) => prev + arrayLength);
        loadPokemons(newIds);

    }, [hasMore, lastIndex, loadPokemons]);

    const normalizedSearch = searchTerm.toLowerCase().trim();
    const pokemonsVisible = pokemons.filter((p) => {
        return (
        p.name.includes(normalizedSearch) ||
        p.id.toString().includes(normalizedSearch)
        );
    });

    // Busca inicial
    useEffect(() => {
        loadPokemons([1, 2, 3, 4, 5, 6, 7, 8, 9], true);
    }, []);

    // Scroll Infinito
    useEffect(() => {
        if (isIntersecting && !loading && hasMore && !normalizedSearch) {
        handleLoadMore();
        }
    }, [isIntersecting, loading, hasMore, normalizedSearch, handleLoadMore]);

    // Busca pelo termo
    useEffect(() => {
        const term = searchTerm.toLowerCase().trim();
        if (!term) {
        setSearching(false);
        return;
        }
        setSearching(true);
        const inputDelay = setTimeout(async () => {
        try {
            const pokemon = await getPokemon(term);
            setPokemons((prev) =>
            prev.some((p) => p.id === pokemon.id)
                ? prev
                : [...prev, pokemon]
            );
        } catch (err) {
            console.error(`Error on searching term ${searchTerm}: ${err}`);
        } finally {
            setSearching(false);
        }
        }, 600);
        return () => clearTimeout(inputDelay);
    }, [searchTerm]);

    const showLoading =
        (loading && pokemons.length === 0) ||
        (searching);

    return {
        pokemonsVisible,
        searchTerm,
        setSearchTerm,
        showLoading,
        hasMore,
        sentinelRef,
    }
}

export default usePokemons;