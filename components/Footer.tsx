
import React from 'react';

interface FooterProps {
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
}

const Footer: React.FC<FooterProps> = ({ isAdminMode, onToggleAdminMode }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-12 py-6 px-4 md:px-8 border-t border-slate-700/50 text-center">
      <div className="container mx-auto">
        <p className="text-sm text-slate-500">
          &copy; {currentYear} Digital App Store. All rights reserved.
        </p>
        <div className="mt-4">
          <button
            onClick={onToggleAdminMode}
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors duration-300 font-medium"
            aria-label="Toggle admin mode"
          >
            {isAdminMode ? 'Exit Admin Mode' : 'Admin Login'}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
