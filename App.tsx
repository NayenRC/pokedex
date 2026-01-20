import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Favorites } from './pages/Favorites';
import { PokemonDetail } from './pages/PokemonDetail';
import { MiniGame } from './components/MiniGame';

const AppContent: React.FC = () => {
  const { isGameCompleted } = useApp();

  // If game is not completed, show the mini-game (Onboarding)
  if (!isGameCompleted) {
    return <MiniGame />;
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="favorites" element={<Favorites />} />
        </Route>
        {/* Detail page outside Layout to allow full screen design */}
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;