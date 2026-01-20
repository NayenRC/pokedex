import React from 'react';
import { motion } from 'framer-motion';

export const Loading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <motion.div
        className="w-16 h-16 border-4 border-red-500 border-t-red-500 border-r-red-500 border-b-white border-l-white rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-4 text-gray-500 font-medium animate-pulse">Catching data...</p>
    </div>
  );
};