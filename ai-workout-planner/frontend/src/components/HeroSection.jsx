import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero3DCore from './three/Hero3DCore';
import { Tilt3DCard, MagneticMotion } from './motion/MotionPrimitives';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="spatial-hero">
      {/* Ambient background glows */}
      <div className="hero-ambient-glow glow-cyan"></div>
      <div className="hero-ambient-glow glow-purple"></div>
      <div className="hero-ambient-glow glow-pink"></div>

      <div className="spatial-hero-container">
        {/* Left Column: Staggered Motion Typography & Magnetic Actions */}
        <motion.div
          className="spatial-hero-text"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          <motion.div
            className="genz-pill"
            variants={{
              hidden: { opacity: 0, y: 18, scale: 0.92 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 220, damping: 20 } },
            }}
          >
            <span className="pill-dot"></span>
            <span>NEXT-GEN 3D AI FITNESS 2.0 ✦ LOCKED IN</span>
          </motion.div>

          <motion.h1
            className="spatial-hero-title"
            variants={{
              hidden: { opacity: 0, y: 28, rotateX: 12 },
              visible: { opacity: 1, y: 0, rotateX: 0, transition: { type: 'spring', stiffness: 170, damping: 22 } },
            }}
          >
            Hyper-Personalized <br />
            <span className="holo-aurora">AI Workouts</span> Built <br />
            For Your Gains.
          </motion.h1>

          <motion.p
            className="spatial-hero-sub"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            Say goodbye to boring templates. Our neural fitness engine crafts adaptive daily splits, real-time rep guidance, and macro-tuned meals tailored to your exact gym gear and vibe. Zero fluff. Pure results.
          </motion.p>

          <motion.div
            className="spatial-hero-cta-group"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 22 } },
            }}
          >
            <MagneticMotion>
              <Link to="/tools" className="spatial-btn-primary">
                <span>⚡ Generate AI Split</span>
                <span className="btn-arrow">→</span>
              </Link>
            </MagneticMotion>
            <MagneticMotion>
              <Link to="/pricing" className="spatial-btn-glass">
                <span>✦ Get Pro Plan</span>
              </Link>
            </MagneticMotion>
          </motion.div>

          <motion.div
            className="hero-proof-strip"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
          >
            <div className="avatar-group">
              <span className="avatar-pill">🔥</span>
              <span className="avatar-pill">⚡</span>
              <span className="avatar-pill">💪</span>
              <span className="avatar-pill">🎯</span>
            </div>
            <div className="proof-text">
              <strong>1,000,000+</strong> lifters leveling up worldwide • <span className="highlight-tag">4.9 ★ Rating</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Real 3D WebGL Core + Interactive 3D Tilt Glass Hub */}
        <motion.div
          className="spatial-hero-visual"
          initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.15 }}
        >
          {/* Real-time Three.js WebGL Core behind the glass card */}
          <Hero3DCore />

          {/* Main Spatial 3D Tilt Glass Card */}
          <Tilt3DCard maxTilt={12} glareColor="rgba(0, 245, 255, 0.22)">
            <div className="spatial-hub-card glass-panel" style={{ position: 'relative', zIndex: 2 }}>
              <div className="hub-card-header depth-layer-1">
                <div className="hub-status-pill">
                  <span className="status-blink"></span>
                  <span>AI TRAINER ACTIVE</span>
                </div>
                <span className="hub-time">DAY 14 / 30</span>
              </div>

              <div className="hub-exercise-preview depth-layer-2">
                <div className="exercise-icon-badge">🏋️‍♂️</div>
                <div className="exercise-info">
                  <h4>Incline Dumbbell Press</h4>
                  <p>Chest & Front Delts • Hypertrophy Split</p>
                </div>
                <span className="genz-pill purple">SET 3 / 4</span>
              </div>

              <div className="hub-metric-row depth-layer-1">
                <div className="metric-box">
                  <span className="metric-label">WEIGHT</span>
                  <span className="metric-val">28 <small>kg</small></span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">TARGET REPS</span>
                  <span className="metric-val">10 <small>reps</small></span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">FORM ACCURACY</span>
                  <span className="metric-val neon-accent">99.4%</span>
                </div>
              </div>

              <div className="hub-ai-quote depth-layer-1">
                <span className="ai-sparkle">✦</span>
                <p>“Slight pause at the stretch. Control the eccentric phase for max chest activation.”</p>
              </div>
            </div>
          </Tilt3DCard>

          {/* Floating Spatial Satellite Card 1 */}
          <motion.div
            className="spatial-floating-tag tag-streak glass-panel"
            animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ zIndex: 3 }}
          >
            <span className="tag-emoji">🔥</span>
            <div>
              <strong>7 Day Streak</strong>
              <small>Locked in • +250 XP</small>
            </div>
          </motion.div>

          {/* Floating Spatial Satellite Card 2 */}
          <motion.div
            className="spatial-floating-tag tag-macros glass-panel"
            animate={{ y: [0, 10, 0], rotate: [0, -1.5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            style={{ zIndex: 3 }}
          >
            <span className="tag-emoji">🥑</span>
            <div>
              <strong>Macros Synced</strong>
              <small>185g Protein • Target Hit</small>
            </div>
          </motion.div>

          {/* Floating Spatial Satellite Card 3 */}
          <motion.div
            className="spatial-floating-tag tag-bpm glass-panel"
            animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
            transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            style={{ zIndex: 3 }}
          >
            <span className="tag-emoji">⚡</span>
            <div>
              <strong>Peak Intensity</strong>
              <small>Zone 4 • 640 kcal burnt</small>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
