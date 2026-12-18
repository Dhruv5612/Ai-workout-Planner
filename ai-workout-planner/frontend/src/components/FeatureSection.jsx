import React from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal3D, Tilt3DCard } from './motion/MotionPrimitives';
import './FeatureSection.css';

const FeatureSection = ({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  videoSrc,
  reverse = false
}) => {
  return (
    <section className={`spatial-feature-section ${reverse ? 'reverse' : ''}`}>
      <div className="spatial-feature-container">
        <ScrollReveal3D yOffset={45} rotateXDeg={8}>
          <Tilt3DCard maxTilt={6} glareColor="rgba(157, 78, 221, 0.16)">
            <div className="spatial-feature-card glass-panel">
              <div className="feature-text-block depth-layer-1">
                <div className="genz-pill">
                  <span>✦ {subtitle}</span>
                </div>
                <h2 className="feature-heading">{title}</h2>
                <p className="feature-desc">{description}</p>

                <div className="feature-highlights">
                  <motion.div className="highlight-pill" whileHover={{ x: 6 }}>
                    <span className="pill-check">✓</span>
                    <span>Hyper-Adaptive Neural Engine</span>
                  </motion.div>
                  <motion.div className="highlight-pill" whileHover={{ x: 6 }}>
                    <span className="pill-check">✓</span>
                    <span>Spatial 3D Motion Analysis</span>
                  </motion.div>
                  <motion.div className="highlight-pill" whileHover={{ x: 6 }}>
                    <span className="pill-check">✓</span>
                    <span>Calibrated Progressive Overload</span>
                  </motion.div>
                </div>
              </div>

              <div className="feature-visual-block depth-layer-2">
                <div className="spatial-media-pod">
                  <div className="pod-shine"></div>
                  {videoSrc ? (
                    <video
                      title={imageAlt}
                      playsInline
                      muted
                      autoPlay
                      loop
                      className="spatial-feature-media"
                      src={videoSrc}
                    />
                  ) : (
                    <img
                      className="spatial-feature-media"
                      src={imageSrc}
                      alt={imageAlt}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <motion.div
                    className="media-floating-chip"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span className="chip-sparkle">✦</span>
                    <span>AI OPTIMIZED</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </ScrollReveal3D>
      </div>
    </section>
  );
};

export default FeatureSection;
