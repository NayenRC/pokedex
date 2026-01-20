import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PokemonCard } from '../components/PokemonCard';
import { getPokemonDetails } from '../services/pokeService';
import { Loading } from '../components/Loading';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SimplePokemon {
  id: number;
  name: string;
  image: string;
}

export const Favorites: React.FC = () => {
  const { favorites } = useApp();
  const [favoritePokemon, setFavoritePokemon] = useState<SimplePokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (favorites.length === 0) {
        setFavoritePokemon([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const promises = favorites.map(id => getPokemonDetails(id));
        const results = await Promise.all(promises);
        
        const mapped = results.map(p => ({
          id: p.id,
          name: p.name,
          image: p.sprites.other['official-artwork'].front_default,
        }));
        
        setFavoritePokemon(mapped);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [favorites]);

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2">My Team</h1>
        <p className="text-gray-500">Your favorite Pokémon collection.</p>
      </div>

      {favoritePokemon.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {favoritePokemon.map((p) => (
            <PokemonCard key={p.id} {...p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="text-gray-300 w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-gray-700 mb-2">No Favorites Yet</h2>
          <p className="text-gray-500 max-w-xs mb-6">
            Go explore the Pokédex and add some Pokémon to your team!
          </p>
          <Link 
            to="/" 
            className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-200 hover:bg-red-600 transition-colors"
          >
            Explore Pokémon
          </Link>
        </div>
      )}
    </div>
  );
};