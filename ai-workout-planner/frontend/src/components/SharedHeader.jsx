import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './SharedHeader.css';
import { useAuth } from '../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';

const SharedHeader = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { user, isPremium } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { path: '/articles', name: 'Articles' },
    { path: '/exercises', name: 'Exercises' },
    { path: '/tools', name: 'AI Tools', hot: true }
  ];

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className={`spatial-shared-header ${scrolled ? 'header-scrolled' : ''}`}
    >
      <nav className="spatial-shared-dock">
        <Link to="/" className="spatial-shared-logo">
          <motion.span
            className="logo-sparkle"
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            ✦
          </motion.span>
          <span className="logo-text">Planfit</span>
          <span className="logo-genz-badge">AI 3D</span>
        </Link>

        <button
          className="spatial-shared-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          <span className={`burger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`burger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`burger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`spatial-shared-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {navigationItems.map(item => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`spatial-shared-item ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{ position: 'relative' }}
              >
                <span>{item.name}</span>
                {item.hot && <span className="nav-hot-dot"></span>}
                {isActive && (
                  <motion.div
                    layoutId="shared-header-active-pill"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '9999px',
                      background: 'rgba(16, 185, 129, 0.12)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
              </Link>
            );
          })}

          <div className="spatial-shared-actions">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/pricing"
                className={`spatial-plan-btn ${isPremium() ? 'premium-active-glow' : 'get-plan-glow'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{isPremium() ? '✦ Pro Active' : '⚡ Get Pro Plan'}</span>
              </Link>
            </motion.div>

            {!user ? (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/login"
                  className="spatial-shared-signin"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Sign in</span>
                </Link>
              </motion.div>
            ) : (
              <div className="spatial-shared-profile">
                <ProfileDropdown />
              </div>
            )}
          </div>
        </div>
      </nav>
    </motion.header>
  );
};

export default SharedHeader;
