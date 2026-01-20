export const API_BASE_URL = 'https://pokeapi.co/api/v2';

export const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-stone-600',
  ghost: 'bg-purple-800',
  dragon: 'bg-violet-600',
  steel: 'bg-slate-400',
  fairy: 'bg-pink-300',
};

export const STAT_COLORS: Record<string, string> = {
  hp: 'bg-green-400',
  'attack': 'bg-red-500',
  'defense': 'bg-orange-400',
  'special-attack': 'bg-pink-500',
  'special-defense': 'bg-indigo-400',
  'speed': 'bg-blue-400',
};

export const MAX_STATS = 255; // Approximate max base stat