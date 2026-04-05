import React from 'react';
import { motion } from 'framer-motion';

export const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 transition-all">
      <div className="relative w-24 h-24">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-t-4 border-l-4 border-primary-500 shadow-lg shadow-primary-500/20"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border-b-4 border-r-4 border-indigo-400 opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center font-black text-primary-500">
          AI
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 text-center space-y-2"
      >
        <p className="font-bold text-2xl tracking-tight text-gradient">Analyzing your document...</p>
        <p className="opacity-60 font-medium">Extracting key insights with Gemini AI</p>
      </motion.div>
    </div>
  );
};
