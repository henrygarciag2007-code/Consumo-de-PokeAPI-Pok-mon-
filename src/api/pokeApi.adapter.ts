import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';

export interface HttpAdapter {
  get<T>(url: string): Promise<T>;
}

export class PokeApiAdapter implements HttpAdapter {
  async get<T>(url: string): Promise<T> {
    const { data } = await axios.get<T>(url);
    return data;
  }
}

export const pokeApi = new PokeApiAdapter();

export const getPokemonList = async () => {
  const data = await pokeApi.get<any>(`${BASE_URL}/pokemon?limit=151`);
  return data;
};