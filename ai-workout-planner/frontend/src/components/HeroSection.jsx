import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';
import './HeroSection.css';

const easeOutExpo = [0.22, 1, 0.36, 1];

const HeroSection = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`synthora-hero ${menuOpen ? 'menu-open' : ''}`} id="top">
      <div className="synthora-hero__floor" aria-hidden="true"></div>
      <div className="synthora-hero__glow" aria-hidden="true">
        <video
          ref={videoRef}
          className={videoReady ? 'is-on' : ''}
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6ad9485f-ab40-444b-bd3c-40dcb9bd0e2f.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
        />
      </div>

      <div className="synthora-stage">
        <div className="synthora-topbar">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.04, ease: easeOutExpo }}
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
              <li><Link to="/planner">Planner</Link></li>
              <li><Link to="/exercises">Exercises</Link></li>
              <li><Link to="/tools">AI Tools</Link></li>
              <li><Link to="/articles">Articles</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
            </motion.ul>
          </nav>

          <motion.div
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
            aria-expanded={menuOpen ? 'true' : 'false'}
            aria-controls="synthora-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <b className="sr-only">{menuOpen ? 'Close menu' : 'Menu'}</b>
          </button>
        </div>

        <div className="synthora-menu-panel" id="synthora-mobile-menu">
          <ul>
            <li><Link to="/planner" onClick={() => setMenuOpen(false)}>Planner</Link></li>
            <li><Link to="/exercises" onClick={() => setMenuOpen(false)}>Exercises</Link></li>
            <li><Link to="/tools" onClick={() => setMenuOpen(false)}>AI Tools</Link></li>
            <li><Link to="/articles" onClick={() => setMenuOpen(false)}>Articles</Link></li>
            <li><Link to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link></li>
          </ul>
          <hr />
          {!user ? (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Log in
              <svg viewBox="0 0 17 18" fill="none" stroke="#fff" strokeWidth="1.3" width="18" height="19" aria-hidden="true">
                <circle cx="8.5" cy="6.25" r="4.1" />
                <path d="M1.2 17.3A7.3 4.3 0 0 1 15.8 17.3" strokeLinecap="round" />
              </svg>
            </Link>
          ) : (
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          )}
        </div>

        <main className="synthora-content">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 48% 0 48% round 100px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0% 0% round 100px)' }}
            transition={{ duration: 0.56, delay: 0.28, ease: easeOutExpo }}
          >
            <Link className="synthora-badge" to="/pricing">
              <span className="synthora-badge__new">New</span>
              <span className="synthora-badge__text">Simple Pricing</span>
              <svg className="synthora-badge__sun" viewBox="0 0 9 9" aria-hidden="true">
                <g fill="var(--c-sun)">
                  <circle cx="4.5" cy="4.5" r="2.4" />
                  <circle cx="7.9" cy="4.5" r="0.7" />
                  <circle cx="6.904" cy="6.904" r="0.7" />
                  <circle cx="4.5" cy="7.9" r="0.7" />
                  <circle cx="2.096" cy="6.904" r="0.7" />
                  <circle cx="1.1" cy="4.5" r="0.7" />
                  <circle cx="2.096" cy="2.096" r="0.7" />
                  <circle cx="4.5" cy="1.1" r="0.7" />
                  <circle cx="6.904" cy="2.096" r="0.7" />
                </g>
              </svg>
            </Link>
          </motion.div>

          <motion.h1
            className="synthora-hero__title"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 10 }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
            transition={{ duration: 0.92, delay: 0.46, ease: easeOutExpo }}
          >
            Empowering your fitness with practical AI workouts
          </motion.h1>

          <motion.p
            className="synthora-hero__lede"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.57, delay: 0.95, ease: easeOutExpo }}
          >
            We help lifters design, track and smash personalized training splits with adaptive AI coaching and macro-tuned nutrition.
          </motion.p>

          <div className="synthora-cta">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 1.15, ease: easeOutExpo }}
            >
              <Link className="synthora-btn synthora-btn--solid" to="/tools">
                Start Free
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 1.25, ease: easeOutExpo }}
            >
              <Link className="synthora-btn synthora-btn--glass" to="/planner">
                <svg viewBox="0 0 11 11" aria-hidden="true">
                  <path
                    fill="#fff"
                    fillRule="evenodd"
                    d="M0 5.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0ZM4.2 3.4L7.8 5.5L4.2 7.6Z"
                  />
                </svg>
                <span>Open Planner</span>
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    </header>
  );
};

export default HeroSection;
