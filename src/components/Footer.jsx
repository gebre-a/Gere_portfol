import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-800/50 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">
              <span className="text-blue-400">G</span>ebrekidan Alemayehu
            </h3>
            <p className="text-gray-400">Data Scientist & Network Engineer</p>
          </div>
          
          <div className="flex justify-center items-center gap-2 text-gray-400 mb-6">
            <span>Made with</span>
            <Heart className="text-red-400" size={16} fill="currentColor" />
            <span>by Gebrekidan Alemayehu</span>
          </div>
          
          <div className="flex justify-center mb-6">
            <button
              onClick={scrollToTop}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-colors duration-300 hover:transform hover:scale-110"
            >
              <ArrowUp size={20} />
            </button>
          </div>
          
          <div className="text-gray-500 text-sm">
            <p>&copy; 2024 Gebrekidan Alemayehu. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;