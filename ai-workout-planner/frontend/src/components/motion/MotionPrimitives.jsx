import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Interactive 3D perspective tilt card with cursor-tracking neon spotlight.
 */
export const Tilt3DCard = ({
  children,
  className = '',
  style = {},
  maxTilt = 10,
  glareColor = 'rgba(255, 255, 255, 0.08)',
  onClick,
  ...props
}) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="tilt-3d-wrapper">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          position: 'relative',
          ...style,
        }}
        whileHover={{ scale: 1.018, z: 18 }}
        whileTap={{ scale: 0.988 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className={`tilt-3d-card ${className}`}
        {...props}
      >
        {/* Dynamic cursor-tracking 3D specular glare */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            zIndex: 1,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.25s ease',
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(420px circle at ${x} ${y}, ${glareColor}, transparent 65%)`
            ),
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};

/**
 * 3D scroll-triggered reveal container with depth & perspective.
 */
export const ScrollReveal3D = ({
  children,
  className = '',
  style = {},
  delay = 0,
  yOffset = 36,
  rotateXDeg = 10,
}) => {
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        initial={{
          opacity: 0,
          y: yOffset,
          rotateX: rotateXDeg,
          scale: 0.96,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
        }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          type: 'spring',
          stiffness: 160,
          damping: 22,
          delay,
        }}
        style={{ transformStyle: 'preserve-3d', ...style }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Staggered grid container & item for 3D card lists.
 */
export const StaggerGrid = ({ children, className = '', style = {}, staggerDelay = 0.07 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '', style = {} }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 28, scale: 0.95, rotateX: 8 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: { type: 'spring', stiffness: 200, damping: 22 },
      },
    }}
    style={{ transformStyle: 'preserve-3d', ...style }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Tactile spring-physics magnetic button wrapper.
 */
export const MagneticMotion = ({ children, className = '', style = {}, strength = 0.22 }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, display: 'inline-block', ...style }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Page-level Synthora + 3D depth transition wrapper used with AnimatePresence.
 */
export const PageTransition3D = ({ children }) => (
  <motion.div
    className="synthora-page-animate"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    style={{ width: '100%' }}
  >
    {children}
  </motion.div>
);
