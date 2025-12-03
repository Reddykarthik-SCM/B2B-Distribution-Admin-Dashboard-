import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { MenuIcon } from '../icons';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname.split('/')[1] || 'dashboard';
    return t(path.charAt(0).toUpperCase() + path.slice(1));
  };
  
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(true)} className="text-gray-500 focus:outline-none md:hidden">
          <MenuIcon className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-semibold text-gray-800 ml-2 md:ml-0">{getPageTitle()}</h1>
      </div>

      <div className="flex items-center">
        <div className="relative">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'en' | 'te')}
            className="appearance-none w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-primary"
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
