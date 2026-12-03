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

  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status}: Error on fetching data: list of all pokemons`);
  
  const data = await res.json();
  const record = data['results'].reduce((acc: Record<string, number>, value: Record<string, string>) => {
    acc[value.name] = Number(value.url.split("/").filter(Boolean).pop());
    return acc;
  }, {});
  return record;
}

const pokemonTypes: Record<number, string> = {
  1: "normal",
  2: "fighting",
  3: "flying",
  4: "poison",
  5: "ground",
  6: "rock",
  7: "bug",
  8: "ghost",
  9: "steel",
  10: "fire",
  11: "water",
  12: "grass",
  13: "electric",
  14: "psychic",
  15: "ice",
  16: "dragon",
  17: "dark",
  18: "fairy",
  19: "stellar",
  10001: "unknown"
};

export async function getPokemonsByType(): Promise<Record<string, number[]>> {
  const id_types = Array.from({length: 18}, (_, i) => i+1);

  const entries = await Promise.all(
    id_types.map(async (id: number) => {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${id}`);
      if (!res.ok) throw new Error(`${res.status}: Error on fetching data: list of ${pokemonTypes[id]} pokemons`);
      const data = await res.json();
      const ids = data.pokemon.map((value: any) => Number(value.pokemon.url.split("/").filter(Boolean).pop()));
      return [pokemonTypes[id], ids] as const;
    })
  );

  return Object.fromEntries(entries);
}

const pokemonGenerations: Record<number, string> = {
  1: "kanto",
  2: "johto",
  3: "hoenn",
  4: "sinnoh",
  5: "unova",
  6: "kalos",
  7: "alola",
  8: "galar",
  9: "paldea"
};

export async function getPokemonsByGen(): Promise<Record<string, number[]>> {
  const id_gen = Array.from({length: 9}, (_, i) => i+1);

  const entries = await Promise.all(
    id_gen.map(async (id: number) => {
      const res = await fetch(`https://pokeapi.co/api/v2/generation/${id}`);
      if (!res.ok) throw new Error(`${res.status}: Error on fetching data: list of ${pokemonGenerations[id]} pokemons`);
      const data = await res.json();
      const ids = data.pokemon_species.map((value: any) => Number(value.url.split("/").filter(Boolean).pop()));
      return [pokemonGenerations[id], ids] as const;
    })
  );

  return Object.fromEntries(entries);
}
