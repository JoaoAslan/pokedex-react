import type { Pokemon } from '../types/pokemon';

import { readCache, writeCache } from '../utils/cache';

const pendingRequests = new Map<number, Promise<Pokemon>>();
const CACHE_TTL_SECONDS = 60 * 60 * 24;
export async function getPokemon(id: number): Promise<Pokemon> {
  const cache_key = `pokemon_${id}`;

  const cached = readCache<Pokemon>(cache_key);
  if (cached) return cached;

  const inFlight = pendingRequests.get(id);
  if (inFlight) return inFlight;

  const request = (async () => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) throw new Error(`${res.status}: Error on fetching data: ${id}`);

    const data = await res.json();

    const pokemon: Pokemon = {
      id: data.id,
      name: data.name,
      sprite: data.sprites.other['official-artwork'].front_default,
      types: data.types.map((t: any) => t.type.name),
    };

    writeCache(cache_key, pokemon, CACHE_TTL_SECONDS);
    return pokemon;
  })().finally(() => {
    pendingRequests.delete(id);
  });

  pendingRequests.set(id, request);
  return request;
}

export async function getListPokemons(): Promise<Record<string, number>> {
  const url = `https://pokeapi.co/api/v2/pokemon/?limit=1025`;
  const options = {
    method: "GET",
  }

  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`${res.status}: Error on fetching data: list of all pokemons`);
  
  const data = await res.json();
  const record = data['results'].reduce((acc: Record<string, number>, value: Record<string, string>) => {
    acc[value.name] = Number(value.url.split("/").filter(Boolean).pop());
    return acc;
  }, {});
  return record;
}
