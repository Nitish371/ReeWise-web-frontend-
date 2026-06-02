import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Layers, Bookmark } from 'lucide-react';

const BottomNavbar = () => {
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);

  // Map pathnames to active index
  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') {
      setActiveIndex(0);
    } else if (path === '/decks') {
      setActiveIndex(1);
    } else if (path === '/myspace') {
      setActiveIndex(2);
    }
  }, [location]);

  return (
    <nav className="bottom-nav-container">
      {/* Sliding Background Indicator Pillaar */}
      <div 
        className="nav-indicator" 
        style={{
          width: '33.33%',
          left: 0,
          top: 0,
          bottom: 0,
          height: '100%',
          backgroundColor: 'transparent',
          transform: `translateX(${activeIndex * 100}%)`,
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px'
        }}
      >
        <div style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(15, 23, 42, 0.05)',
          borderRadius: '30px'
        }}></div>
      </div>

      {/* Nav items */}
      <NavLink 
        to="/" 
        className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}
      >
        <Home 
          strokeWidth={1.8} 
          fill={activeIndex === 0 ? 'currentColor' : 'none'} 
        />
      </NavLink>

      <NavLink 
        to="/decks" 
        className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}
      >
        <Layers 
          strokeWidth={1.8} 
          fill={activeIndex === 1 ? 'currentColor' : 'none'} 
        />
      </NavLink>

      <NavLink 
        to="/myspace" 
        className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}
      >
        <Bookmark 
          strokeWidth={1.8} 
          fill={activeIndex === 2 ? 'currentColor' : 'none'} 
        />
      </NavLink>
    </nav>
  );
};

export default BottomNavbar;
