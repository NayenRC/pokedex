import { API_BASE_URL } from '../constants';
import { PokemonDetail, PokemonListResponse } from '../types';

export const getPokemonList = async (limit = 20, offset = 0): Promise<PokemonListResponse> => {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) throw new Error('Failed to fetch pokemon list');
  return response.json();
};

export const getPokemonDetails = async (nameOrId: string | number): Promise<PokemonDetail> => {
  const response = await fetch(`${API_BASE_URL}/pokemon/${nameOrId}`);
  if (!response.ok) throw new Error('Failed to fetch pokemon details');
  return response.json();
};

// Helper to get ID from URL
export const getIdFromUrl = (url: string): number => {
  const parts = url.split('/');
  return parseInt(parts[parts.length - 2], 10);
};

// Get a random pokemon ID between 1 and 151 (Gen 1)
export const getRandomPokemonId = (): number => {
  return Math.floor(Math.random() * 151) + 1;
};
