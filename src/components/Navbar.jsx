import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    if (nextIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <NavLink 
          to="/" 
          className="text-2xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
          data-cursor-hover="true"
        >
          Ayoub<span className="text-indigo-500">.ED</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 hover:text-indigo-500 dark:hover:text-indigo-400 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-500' : 'text-slate-600 dark:text-slate-300'
                }`
              }
              data-cursor-hover="true"
            >
              {link.name}
            </NavLink>
          ))}
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            data-cursor-hover="true"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile menu and theme toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400 pointer-events-auto transition-colors"
            data-cursor-hover="true"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          
          <button
            className="p-2 text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-white pointer-events-auto transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            data-cursor-hover="true"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col space-y-6 px-6 py-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block text-lg font-medium transition-colors ${
                  isActive ? 'text-indigo-600 dark:text-indigo-500' : 'text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
