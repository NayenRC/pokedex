import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { getPokemonList, getIdFromUrl } from '../services/pokeService';
import { PokemonCard } from '../components/PokemonCard';
import { Loading } from '../components/Loading';

interface SimplePokemon {
  id: number;
  name: string;
  image: string;
}

export const Home: React.FC = () => {
  const [pokemon, setPokemon] = useState<SimplePokemon[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<SimplePokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPokemon = async (reset = false) => {
    try {
      if (reset) setLoading(true);
      else setLoadingMore(true);

      const currentOffset = reset ? 0 : offset;
      const data = await getPokemonList(50, currentOffset);
      
      const newPokemon = data.results.map((p) => {
        const id = getIdFromUrl(p.url);
        return {
          id,
          name: p.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        };
      });

      const updatedList = reset ? newPokemon : [...pokemon, ...newPokemon];
      setPokemon(updatedList);
      setOffset(currentOffset + 50);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchPokemon(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredPokemon(pokemon);
    } else {
      const lower = search.toLowerCase();
      setFilteredPokemon(pokemon.filter(p => p.name.includes(lower) || p.id.toString() === lower));
    }
  }, [search, pokemon]);

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <div className="mb-8 relative">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2">Pokédex</h1>
        <p className="text-gray-500 mb-6">Search for Pokémon by name or using the National Pokédex number.</p>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredPokemon.map((p) => (
          <PokemonCard key={`${p.id}-${p.name}`} {...p} />
        ))}
      </div>

      {!search && (
        <div className="mt-12 text-center">
          <button
            onClick={() => fetchPokemon(false)}
            disabled={loadingMore}
            className="px-8 py-3 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-700 disabled:opacity-50 transition-colors shadow-lg"
          >
            {loadingMore ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
};