import { pokeApi } from '../api/pokeApi.adapter.ts';
import type { PokemonDetail, PokemonListResponse } from '../interfaces/pokeapi-response.interface';

const BASE_URL = 'https://pokeapi.co/api/v2';

export interface Pokemon {
  id:          number;
  name:        string;
  image:       string;
  types:       string[];
  discovered:  boolean;
}

export const loadPokemonList = async (): Promise<Pokemon[]> => {
  const { results } = await pokeApi.get<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=151`
  );

  const pokemonList: Pokemon[] = results.map(({ name, url }) => {
    const id = extractIdFromUrl(url);
    return {
      id,
      name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      types: [],
      discovered: false,
    };
  });

  return pokemonList;
};

export const discoverPokemon = async (
  name: string,
  list: Pokemon[]
): Promise<Pokemon[]> => {
  const { types } = await pokeApi.get<PokemonDetail>(
    `${BASE_URL}/pokemon/${name.toLowerCase()}`
  );

  const typeNames = types.map(({ type }) => type.name);

  return list.map((pokemon) => {
    if (pokemon.name === name.toLowerCase()) {
      return { ...pokemon, types: typeNames, discovered: true };
    }
    return pokemon;
  });
};

const extractIdFromUrl = (url: string): number => {
  const parts = url.split('/');
  return parseInt(parts[parts.length - 2]);
};