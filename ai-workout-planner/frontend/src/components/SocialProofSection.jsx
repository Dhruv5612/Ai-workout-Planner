import React from 'react';
import { ScrollReveal3D, StaggerGrid, StaggerItem, Tilt3DCard } from './motion/MotionPrimitives';
import './SocialProofSection.css';

const SocialProofSection = () => {
  return (
    <section className="spatial-proof-section">
      <div className="spatial-proof-container">
        <ScrollReveal3D>
          <div className="proof-header-block">
            <div className="genz-pill pink">
              <span>✦ GLOBAL FIT FAM • 100+ COUNTRIES</span>
            </div>
            <h2 className="proof-headline">
              Crushing Limits & Fueling Gains <span className="holo-pink">Worldwide</span>
            </h2>
            <p className="proof-sub">
              Real progress backed by millions of reps, data-driven overload, and AI coaching.
            </p>
          </div>
        </ScrollReveal3D>

        <StaggerGrid className="spatial-stats-grid" staggerDelay={0.12}>
          <StaggerItem>
            <Tilt3DCard maxTilt={10} glareColor="rgba(212, 175, 55, 0.2)">
              <div className="stat-glass-card glass-panel">
                <div className="stat-icon-wrap depth-layer-2">⚡</div>
                <div className="stat-number holo-aurora depth-layer-1">80M+</div>
                <div className="stat-label">Workouts Logged</div>
                <p className="stat-detail">Personalized routines executed with precision form</p>
              </div>
            </Tilt3DCard>
          </StaggerItem>

          <StaggerItem>
            <Tilt3DCard maxTilt={10} glareColor="rgba(212, 175, 55, 0.22)">
              <div className="stat-glass-card glass-panel active-highlight">
                <div className="stat-badge-top depth-layer-2">🔥 VIRAL ON TIKTOK</div>
                <div className="stat-icon-wrap depth-layer-2">🚀</div>
                <div className="stat-number holo-text depth-layer-1">1.2M+</div>
                <div className="stat-label">Active Lifters</div>
                <p className="stat-detail">Daily streaks maintained across all fitness levels</p>
              </div>
            </Tilt3DCard>
          </StaggerItem>

          <StaggerItem>
            <Tilt3DCard maxTilt={10} glareColor="rgba(16, 185, 129, 0.22)">
              <div className="stat-glass-card glass-panel">
                <div className="stat-icon-wrap depth-layer-2">⭐</div>
                <div className="stat-number holo-text depth-layer-1">4.9 / 5</div>
                <div className="stat-label">Community Rating</div>
                <p className="stat-detail">Over 75,000+ verified five-star gym rat reviews</p>
              </div>
            </Tilt3DCard>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
};

export default SocialProofSection;
