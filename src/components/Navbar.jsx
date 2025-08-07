import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT ME' },
    { path: '/projects', label: 'PROJECTS' },
    { path: '/skills', label: 'SERVICES' },
    { path: '/contact', label: 'CONTACT' }
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 z-50 py-4">
      <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
           
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-blue-400">BALSAM</span>
          <span className="text-2xl font-black text-white">DEEB</span>
        </div>
        
        <div className="flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-white no-underline font-bold text-sm tracking-wider transition-all duration-300 hover:text-blue-400 ${location.pathname === item.path ? 'text-blue-400' : ''} ${location.pathname === item.path ? 'relative after:content-[""] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-0.5 after:bg-blue-400' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        
        <Link to="/contact" className="bg-blue-400 text-white py-3 px-6 rounded-full no-underline font-black text-sm transition-all duration-300 hover:bg-blue-500 hover:-translate-y-0.5">
          LET'S TALK
        </Link>
      </div>
    </nav>
  );
};

export default Navbar; 