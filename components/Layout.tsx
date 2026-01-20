import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Heart, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Layout: React.FC = () => {
    const { resetGame } = useApp();

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <main className="max-w-5xl mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        <Outlet />
        
        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-5xl mx-auto bg-white border-t border-gray-100 px-6 py-4 flex justify-around items-center z-50 backdrop-blur-lg bg-white/90">
          <NavLink 
            to="/" 
            className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Dex</span>
          </NavLink>
          
          <div className="w-16 h-16 bg-red-500 rounded-full -mt-10 border-4 border-gray-50 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
             <NavLink to="/" className="w-full h-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full border-2 border-red-200" />
             </NavLink>
          </div>

          <NavLink 
            to="/favorites" 
            className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Heart size={24} />
            <span className="text-xs font-medium">Team</span>
          </NavLink>
        </nav>

        {/* Temporary Reset Button for Demo */}
        <button 
            onClick={resetGame}
            className="fixed top-4 right-4 z-50 p-2 bg-gray-900/10 hover:bg-gray-900/20 rounded-full text-xs text-gray-500"
            title="Reset Game (Dev)"
        >
            <Settings size={16} />
        </button>

      </main>
    </div>
  );
};