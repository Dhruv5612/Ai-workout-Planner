import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './SharedHeader.css';
import { useAuth } from '../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';

const easeOutExpo = [0.22, 1, 0.36, 1];

const SharedHeader = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigationItems = [
    { path: '/planner', name: 'Planner' },
    { path: '/exercises', name: 'Exercises' },
    { path: '/tools', name: 'AI Tools' },
    { path: '/articles', name: 'Articles' },
    { path: '/pricing', name: 'Pricing' },
  ];

  return (
    <header className={`synthora-shared-header ${scrolled ? 'is-scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
      <div className="synthora-shared-topbar">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
        >
          <Link className="synthora-logo" to="/" aria-label="Planfit home">
            <svg className="synthora-logo__mark" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#fff"
                fillRule="evenodd"
                d="M0 12a12 12 0 1 0 24 0a12 12 0 1 0-24 0ZM10.9 6.8Q12.4 11 16.6 12.5Q12.4 14 10.9 18.2Q9.4 14 5.2 12.5Q9.4 11 10.9 6.8ZM14.8 8a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z"
              />
            </svg>
            <span className="synthora-logo__word">Planfit</span>
          </Link>
        </motion.div>

        <nav className="synthora-nav" aria-label="Primary">
          <motion.ul
            className="synthora-nav__links"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.57, delay: 0.12, ease: easeOutExpo }}
          >
            {navigationItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={isActive ? 'synthora-nav-active' : ''}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </motion.ul>
        </nav>

        <motion.div
          className="synthora-shared-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.48, delay: 0.21, ease: easeOutExpo }}
        >
          {!user ? (
            <Link className="synthora-login" to="/login">
              <span>Log in</span>
              <svg viewBox="0 0 17 18" fill="none" stroke="#fff" strokeWidth="1.3" aria-hidden="true">
                <circle cx="8.5" cy="6.25" r="4.1" />
                <path d="M1.2 17.3A7.3 4.3 0 0 1 15.8 17.3" strokeLinecap="round" />
              </svg>
            </Link>
          ) : (
            <div className="synthora-login">
              <ProfileDropdown />
            </div>
          )}
        </motion.div>

        <button
          className="synthora-menu-toggle"
          type="button"
          aria-expanded={mobileMenuOpen ? 'true' : 'false'}
          aria-controls="synthora-shared-mobile-menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span></span>
          <b className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Menu'}</b>
        </button>
      </div>

      <div className="synthora-menu-panel" id="synthora-shared-mobile-menu">
        <ul>
          {navigationItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} onClick={() => setMobileMenuOpen(false)}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <hr />
        {!user ? (
          <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
            Log in
            <svg viewBox="0 0 17 18" fill="none" stroke="#fff" strokeWidth="1.3" width="18" height="19" aria-hidden="true">
              <circle cx="8.5" cy="6.25" r="4.1" />
              <path d="M1.2 17.3A7.3 4.3 0 0 1 15.8 17.3" strokeLinecap="round" />
            </svg>
          </Link>
        ) : (
          <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
            Profile
          </Link>
        )}
      </div>
    </header>
  );
};

export default SharedHeader;
