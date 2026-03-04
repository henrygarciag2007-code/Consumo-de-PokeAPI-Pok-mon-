export interface PokemonDetail {
  id: number;
  name: string;
  sprites: Sprites;
  types: PokemonType[];
}

export interface Sprites {
  front_default: string;
}

export interface PokemonType {
  slot: number;
  type: TypeInfo;
}

export interface TypeInfo {
  name: string;
}

export interface PokemonListResponse {
  count: number;
  next: string;
  previous: null;
  results: PokemonResult[];
}

export interface PokemonResult {
  name: string;
  url: string;
}

export const PI = 3.14; 

export const PI_CHECK = 1;