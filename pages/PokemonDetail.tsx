import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Ruler, Weight, Heart } from 'lucide-react';
import { getPokemonDetails } from '../services/pokeService';
import { PokemonDetail as PokemonDetailType } from '../types';
import { TYPE_COLORS, STAT_COLORS, MAX_STATS } from '../constants';
import { TypeBadge } from '../components/TypeBadge';
import { Loading } from '../components/Loading';
import { useApp } from '../context/AppContext';

export const PokemonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useApp();
  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getPokemonDetails(id);
        setPokemon(data);
      } catch (error) {
        console.error(error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  if (loading || !pokemon) return <Loading />;

  const mainType = pokemon.types[0].type.name;
  const bgColor = TYPE_COLORS[mainType];
  const isFavorite = favorites.includes(pokemon.id);

  return (
    <div className={`min-h-screen ${bgColor} transition-colors duration-500`}>
      {/* Header */}
      <div className="p-6 pb-0 flex justify-between items-center text-white relative z-20">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft size={28} />
        </button>
        <button 
          onClick={() => toggleFavorite(pokemon.id)}
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <Heart size={28} className={isFavorite ? 'fill-white text-white' : 'text-white'} />
        </button>
      </div>

      <div className="px-6 pt-4 flex justify-between items-end relative z-20">
        <div>
          <h1 className="text-4xl font-extrabold text-white capitalize drop-shadow-md">
            {pokemon.name}
          </h1>
          <div className="flex gap-2 mt-2">
            {pokemon.types.map((t) => (
              <span key={t.type.name} className="px-3 py-1 bg-white/30 backdrop-blur-md rounded-full text-white text-sm font-bold capitalize">
                {t.type.name}
              </span>
            ))}
          </div>
        </div>
        <span className="text-white font-bold text-xl opacity-80">
          #{pokemon.id.toString().padStart(3, '0')}
        </span>
      </div>

      {/* Main Image */}
      <div className="relative h-64 flex justify-center z-20 mt-4">
        <motion.img
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          src={pokemon.sprites.other['official-artwork'].front_default}
          alt={pokemon.name}
          className="h-full object-contain drop-shadow-2xl z-20"
        />
        <div className="absolute bottom-0 w-full text-center text-white/20 font-black text-9xl -z-10 overflow-hidden select-none">
          {pokemon.name}
        </div>
      </div>

      {/* Details Card */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-[2.5rem] min-h-[calc(100vh-350px)] p-8 pb-24 mt-[-20px] relative z-10"
      >
        {/* Physical Stats */}
        <div className="flex justify-around mb-8">
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-400 text-sm flex items-center gap-1"><Weight size={16}/> Weight</span>
            <span className="font-bold text-lg text-slate-800">{pokemon.weight / 10} kg</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-400 text-sm flex items-center gap-1"><Ruler size={16}/> Height</span>
            <span className="font-bold text-lg text-slate-800">{pokemon.height / 10} m</span>
          </div>
        </div>

        {/* Base Stats */}
        <h3 className="text-xl font-bold text-slate-800 mb-6">Base Stats</h3>
        <div className="space-y-4">
          {pokemon.stats.map((s) => (
            <div key={s.stat.name} className="flex items-center gap-4">
              <span className="w-24 text-gray-500 text-sm font-medium capitalize truncate">
                {s.stat.name.replace('special-', 'Sp. ')}
              </span>
              <span className="w-8 text-slate-800 font-bold text-sm text-right">{s.base_stat}</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.base_stat / MAX_STATS) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${STAT_COLORS[s.stat.name] || 'bg-gray-500'}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Abilities */}
        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">Abilities</h3>
        <div className="flex flex-wrap gap-2">
            {pokemon.abilities.map(a => (
                <span key={a.ability.name} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-slate-700 font-medium capitalize text-sm">
                    {a.ability.name.replace('-', ' ')}
                    {a.is_hidden && <span className="ml-1 text-xs text-gray-400">(Hidden)</span>}
                </span>
            ))}
        </div>
      </motion.div>
    </div>
  );
};