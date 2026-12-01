import type { Pokemon } from '../types/pokemon';

export async function getPokemon(identifier: number | string): Promise<Pokemon> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${identifier}`);
  if (!res.ok) {
    throw new Error(`${res.status}: Error on fetching data: ${identifier}`);
  }

  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.other['official-artwork'].front_default,
    types: data.types.map((t: any) => t.type.name),
  };
}
