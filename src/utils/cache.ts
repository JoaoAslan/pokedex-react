import { getListPokemons, getPokemonsByType, getPokemonsByGen } from '../services/pokeAPI';

const LIST_CACHE_TTL = 60 * 60 * 24 * 7;

export async function initPokemonListCache(): Promise<Record<string, number>> {
    const cached = readCache<Record<string, number>>('ALL_POKEMONS');
    if (cached) return cached;

    const listPokemons = await getListPokemons();
    writeCache<Record<string, number>>('ALL_POKEMONS', listPokemons, LIST_CACHE_TTL);

    return listPokemons;
}

export async function initPokemonTypeListCache(): Promise<Record<string, number[]>> {
    const cached = readCache<Record<string, number[]>>('POKEMONS_BY_TYPE');
    if (cached) return cached;

    const listPokemonsByType = await getPokemonsByType();
    writeCache<Record<string, number[]>>('POKEMONS_BY_TYPE', listPokemonsByType, LIST_CACHE_TTL);

    return listPokemonsByType;
}

export async function initPokmeonGenListCache(): Promise<Record<string, number[]>> {
    const cached = readCache<Record<string, number[]>>('POKEMONS_BY_GEN');
    if (cached) return cached;

    const listPokemonsByGen = await getPokemonsByGen();
    writeCache<Record<string, number[]>>('POKEMONS_BY_GEN', listPokemonsByGen, LIST_CACHE_TTL);


    return listPokemonsByGen;
}

type CacheItem<T> = {
    value: T,
    expiresAt?: number,
}

export function writeCache<T>(key: string, value: T, ttlInSeconds?: number): void {
    const item: CacheItem<T> = {
        value,
        expiresAt: 
            ttlInSeconds !== undefined ?
                Date.now() + ttlInSeconds * 1000 :
                undefined,
    };

    try {
        localStorage.setItem(key, JSON.stringify(item));
    }
    catch (err) {
        console.error(`Error on saving "${key}" in LocalStorage: `, err);
    }
}

export function readCache<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    try {
        const item: CacheItem<T> = JSON.parse(raw);

        if (item.expiresAt !== undefined && Date.now() > item.expiresAt) {
            localStorage.removeItem(key);
            return null;
        }

        return item.value;
    }
    catch (err) {
        localStorage.removeItem(key);
        return null;
    }
}