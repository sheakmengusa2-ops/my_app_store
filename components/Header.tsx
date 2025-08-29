
import React from 'react';

interface HeaderProps {
  onAddNew: () => void;
  isAdminMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ onAddNew, isAdminMode }) => {
  return (
    <header className="py-4 px-4 md:px-8 border-b border-slate-700/50 bg-slate-900/70 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
         <div className="flex flex-col sm:flex-row sm:items-center">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Digital App Store
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 sm:ml-4 sm:mt-1">Powered by Gemini</p>
         </div>
         {isAdminMode && (
           <button 
              onClick={onAddNew}
              className="bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-opacity-75 text-sm"
              aria-label="Add new app"
            >
              Add New App
            </button>
         )}
      </div>
    </header>
  );
};

export default Header;
