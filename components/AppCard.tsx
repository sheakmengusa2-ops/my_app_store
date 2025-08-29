
import React from 'react';
import { AppInfo } from '../types';

interface AppCardProps {
  app: AppInfo;
  onEdit: () => void;
  onDelete: () => void;
  isAdminMode: boolean;
}

const AppCard: React.FC<AppCardProps> = ({ app, onEdit, onDelete, isAdminMode }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg p-6 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/10 hover:border-cyan-500/50">
      <div className="flex-grow">
        <div className="text-6xl mb-4 text-center">{app.icon}</div>
        <h3 className="text-xl font-bold text-gray-100 mb-2 truncate">{app.name}</h3>
        <p className="text-slate-400 text-sm mb-4 h-20 overflow-hidden">{app.description}</p>
      </div>
      <div className="flex-shrink-0 mt-auto">
        <div className="flex justify-between items-center mb-4 min-h-[26px]">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-900/50 px-2 py-1 rounded-full">
            {app.category}
          </span>
          {isAdminMode && (
            <div className="flex items-center space-x-2">
              <button onClick={onEdit} className="text-slate-400 hover:text-white transition-colors text-xs" aria-label={`Edit ${app.name}`}>Edit</button>
              <span className="text-slate-600">|</span>
              <button onClick={onDelete} className="text-red-500 hover:text-red-400 transition-colors text-xs" aria-label={`Delete ${app.name}`}>Delete</button>
            </div>
          )}
        </div>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-light text-white">
            ${app.price.toFixed(2)}
          </p>
          <button className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
