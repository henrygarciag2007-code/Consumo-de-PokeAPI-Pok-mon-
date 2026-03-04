// Lógica principal de la Pokedex

import './style.css';
import type { Pokemon } from './data/pokemon.data';
import { loadPokemonList, discoverPokemon } from './data/pokemon.data';

let pokemonList: Pokemon[] = [];

const renderPokemonList = (list: Pokemon[]) => {
  const container = document.querySelector<HTMLDivElement>('#pokemon-grid')!;

  container.innerHTML = list.map(({ id, name, image, types, discovered }) => `
    <div class="pokemon-card ${discovered ? 'discovered' : 'undiscovered'}">
      <img src="${image}" alt="${name}" />
      <p class="pokemon-name">${name}</p>
      ${discovered
        ? `<p class="pokemon-types">${types.join(' | ')}</p>`
        : `<p class="pokemon-types">???</p>`
      }
    </div>
  `).join('');
};

const handleSearch = async () => {
  const input = document.querySelector<HTMLInputElement>('#search-input')!;
  const name = input.value.trim().toLowerCase();

  if (!name) return;

  try {
    pokemonList = await discoverPokemon(name, pokemonList);
    renderPokemonList(pokemonList);
    input.value = '';
  } catch (error) {
    alert(`No se encontró el pokémon: ${name}`);
  }
};

const init = async () => {
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <h1>🔴 Pokédex</h1>
    <div class="search-container">
      <input id="search-input" type="text" placeholder="Busca un pokémon..." />
      <button id="search-btn">Descubrir</button>
    </div>
    <div id="pokemon-grid"></div>
  `;

  document.querySelector('#search-btn')!
    .addEventListener('click', handleSearch);

  document.querySelector('#search-input')!
    .addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') handleSearch();
    });

  pokemonList = await loadPokemonList();
  renderPokemonList(pokemonList);
};

init();