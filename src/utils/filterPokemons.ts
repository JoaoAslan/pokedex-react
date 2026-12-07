
type FilterPokemonIdsParams = {
  allPokemons: Record<string, number>;
  pokemonsByType: Record<string, number[]>;
  pokemonsByGen: Record<string, number[]>;
  typesFiltered: string[];
  gensFiltered: string[];
  searchTerm: string;
};

export function getFilteredPokemonsIDs({
    allPokemons,
    pokemonsByType,
    pokemonsByGen,
    typesFiltered,
    gensFiltered,
    searchTerm
}: FilterPokemonIdsParams): number[] {
    const typeIds = new Set(typesFiltered.flatMap((type) => pokemonsByType[type] ));
    const genIds = new Set(gensFiltered.flatMap((gen) => pokemonsByGen[gen]));
    const normalizedTerm = searchTerm.toLowerCase().trim();
    const matchedIds = Object.entries(allPokemons).filter(([name, id]) => {
        const term = (normalizedTerm) ? name.includes(normalizedTerm) || id.toString().includes(normalizedTerm) : true;
        const type = typeIds.has(id);
        const gen = genIds.has(id);

        return term && type && gen;
    })
    .map(([, id]) => id)
    .sort((a, b) => a - b);

    return matchedIds;
}