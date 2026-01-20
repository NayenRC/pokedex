import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPokemonDetails, getRandomPokemonId } from '../services/pokeService';
import { PokemonDetail } from '../types';
import { useApp } from '../context/AppContext';
import { Trophy, HelpCircle, ArrowRight } from 'lucide-react';

export const MiniGame: React.FC = () => {
  const { completeGame } = useApp();
  const [targetPokemon, setTargetPokemon] = useState<PokemonDetail | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [gameState, setGameState] = useState<'loading' | 'playing' | 'success'>('loading');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    startNewRound();
  }, []);

  const startNewRound = async () => {
    setGameState('loading');
    try {
      // Fetch target
      const targetId = getRandomPokemonId();
      const target = await getPokemonDetails(targetId);

      // Fetch 3 wrong options
      const wrongOptions = [];
      while (wrongOptions.length < 3) {
        const randomId = getRandomPokemonId();
        if (randomId !== targetId) {
          const wrong = await getPokemonDetails(randomId);
          wrongOptions.push(wrong.name);
        }
      }

      const allOptions = [...wrongOptions, target.name].sort(() => Math.random() - 0.5);
      
      setTargetPokemon(target);
      setOptions(allOptions);
      setGameState('playing');
    } catch (error) {
      console.error(error);
    }
  };

  const handleGuess = (guess: string) => {
    setSelectedOption(guess);
    if (guess === targetPokemon?.name) {
      setGameState('success');
    } else {
      // Incorrect feedback could be added here, currently just stays in playing state
      // but showing visual feedback
      setTimeout(() => setSelectedOption(null), 1000); // Reset selection to allow retry
    }
  };

  if (gameState === 'loading' || !targetPokemon) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500 to-red-700">
        <div className="animate-spin text-white">
          <HelpCircle size={48} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500 to-red-700 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Security Check</h1>
          <p className="text-gray-400">Prove you're a true Trainer!</p>
        </div>

        {/* Game Area */}
        <div className="p-8 flex flex-col items-center">
          <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
             <div className="absolute inset-0 bg-gray-100 rounded-full opacity-50 blur-xl"></div>
            <motion.img
              key={targetPokemon.id}
              src={targetPokemon.sprites.other['official-artwork'].front_default}
              alt="Who's that pokemon?"
              className={`w-48 h-48 object-contain z-10 transition-all duration-700 ${
                gameState === 'success' ? 'brightness-100 filter-none scale-110' : 'brightness-0 contrast-200'
              }`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            />
            {gameState === 'playing' && (
              <div className="absolute top-0 text-slate-900 font-bold text-xl animate-bounce">
                Who's that Pokémon?
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {gameState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center w-full"
              >
                <div className="flex justify-center mb-4">
                  <Trophy className="text-yellow-400 w-16 h-16" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 capitalize mb-2">
                  It's {targetPokemon.name}!
                </h2>
                <p className="text-gray-500 mb-8">Access Granted</p>
                <button
                  onClick={completeGame}
                  className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-200"
                >
                  Enter Pokédex <ArrowRight size={20} />
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-2 gap-4 w-full">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleGuess(option)}
                    className={`p-4 rounded-xl font-bold capitalize text-sm transition-all duration-200 border-2
                      ${selectedOption === option && option !== targetPokemon.name 
                        ? 'bg-red-100 border-red-500 text-red-700' 
                        : 'bg-gray-50 border-transparent hover:bg-gray-100 text-gray-700'
                      }
                    `}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};