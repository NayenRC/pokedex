import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Props {
  id: number;
  name: string;
  image: string;
}

export const PokemonCard: React.FC<Props> = ({ id, name, image }) => {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="relative bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group border border-gray-100"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(id);
        }}
        className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-gray-50 transition-colors"
      >
        <Heart
          size={20}
          className={`${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'} transition-colors duration-300`}
        />
      </button>

      <Link to={`/pokemon/${id}`} className="block">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-8 -mt-8 z-0 opacity-50 group-hover:scale-110 transition-transform" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.img
            src={image}
            alt={name}
            className="w-32 h-32 object-contain drop-shadow-lg"
            whileHover={{ scale: 1.1 }}
          />
          <span className="text-gray-400 text-xs font-bold mt-2">#{id.toString().padStart(3, '0')}</span>
          <h3 className="text-lg font-bold capitalize text-gray-800 mt-1">{name}</h3>
        </div>
      </Link>
    </motion.div>
  );
};