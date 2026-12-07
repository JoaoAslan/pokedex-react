export const TYPE_COLORS: Record<string, string> = {
	fire: '#ffa860',
	grass: '#77c471',
	bug: '#aecc64',
	dark: '#7c798a',
	dragon: '#6392c2',
	ground: '#e3946d',
	electric: '#ebdb86',
	fairy: '#e3b1df',
	fighting: '#8c4150',
	flying: '#bccbe8',
	ghost: '#959dcf',
	ice: '#a4ded4',
	normal: '#bbbdbb',
	poison: '#b98fc4',
	psychic: '#e3a6a3',
	rock: '#dbd1ab',
	steel: '#90c5d1',
	water: '#37a7f2',
	default: '#595761',
};

export const TYPE_BADGE_COLORS: Record<string, string> = {
	bug: '#83ac24',
	dark: '#45434b',
	dragon: '#1260af',
	electric: '#dfc63b',
	fire: '#ff8039',
	fairy: '#cf65c6',
	fighting: '#b8314c',
	flying: '#6c8cc4',
	ghost: '#505daa',
	grass: '#53ad4c',
	ground: '#ce7244',
	ice: '#7de2d1',
	normal: '#8f918e',
	poison: '#ae59c5',
	psychic: '#f37974',
	rock: '#bdab6b',
	steel: '#5695A3',
	water: '#2e8cd5',
};

export const POKEMON_GENERATIONS_BY_ID: Record<number, string> = {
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

export const POKEMON_GENERATIONS: string[] = Object.values(POKEMON_GENERATIONS_BY_ID);

export const POKEMON_TYPES_BY_ID: Record<number, string> = {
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
};

export const POKEMON_TYPES: string[] = Object.values(POKEMON_TYPES_BY_ID); 