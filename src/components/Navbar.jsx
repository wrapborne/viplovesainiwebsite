import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Menu, X, Star } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.agentRecruitment'), path: '/agent-recruitment' },
    { name: t('nav.bimaSakhi'), path: '/bima-sakhi-yojana', isNew: true },
    { name: t('nav.clientServices'), path: '/client-services' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  const changeLanguage = (lng) => {
    // --- DEBUG CHECKPOINT ---
    console.log(`Button clicked! Attempting to change language to: ${lng}`);
    i18n.changeLanguage(lng);
  };

  const LanguageSwitcher = () => (
    <div className="flex items-center space-x-2 text-sm">
      <button 
        onClick={() => changeLanguage('en')} 
        className={`px-2 py-1 rounded-md transition-colors ${i18n.language === 'en' ? 'font-bold text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        EN
      </button>
      <span className="text-gray-300">|</span>
      <button 
        onClick={() => changeLanguage('hi')} 
        className={`px-2 py-1 rounded-md transition-colors ${i18n.language === 'hi' ? 'font-bold text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        HI
      </button>
    </div>
  );

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <img src="/vip1x1.png" alt="Viplove Saini LIC Logo" className="w-10 h-10" />
            </div>
            <div>
              <span className="text-xl font-bold text-blue-600">Viplove Saini</span>
              <p className="text-xs text-gray-600">LIC Development Officer</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                  isActive(item.path) ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.name}
                {item.isNew && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                {isActive(item.path) && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <LanguageSwitcher />
          </div>

          <div className="md:hidden flex items-center gap-4">
             <LanguageSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200"
          >
            <div className="py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive(item.path) ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                  {item.isNew && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;