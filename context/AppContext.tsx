import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState } from '../types';

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isGameCompleted, setIsGameCompleted] = useState<boolean>(() => {
    const saved = localStorage.getItem('isGameCompleted');
    return saved === 'true';
  });

  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('isGameCompleted', isGameCompleted.toString());
  }, [isGameCompleted]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const completeGame = () => setIsGameCompleted(true);
  const resetGame = () => setIsGameCompleted(false);

  return (
    <AppContext.Provider value={{ isGameCompleted, favorites, toggleFavorite, completeGame, resetGame }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
