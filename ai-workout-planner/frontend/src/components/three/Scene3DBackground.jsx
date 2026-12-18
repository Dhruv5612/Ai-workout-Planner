import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-screen interactive 3D WebGL spatial particle field & cyber horizon grid.
 * Runs at 60fps behind the UI with mouse parallax and clean GPU disposal.
 */
const Scene3DBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 28;
    camera.position.y = 2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // 1. 3D Spatial Particle Cloud (Cyan, Mint, Purple)
    const particleCount = 900;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#f4f4f5'), // Platinum White
      new THREE.Color('#a1a1aa'), // Brushed Titanium
      new THREE.Color('#e11d48'), // Ruby Crimson (subtle accent)
      new THREE.Color('#71717a'), // Graphite Zinc
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 95;
      positions[i3 + 1] = (Math.random() - 0.5) * 65;
      positions[i3 + 2] = (Math.random() - 0.5) * 65;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. 3D Perspective Titanium Grid
    const gridHelper = new THREE.GridHelper(120, 44, 0x3f3f46, 0x18181b);
    gridHelper.position.y = -15;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    scene.add(gridHelper);

    // 3. Subtle Floating Wireframe Polyhedra in Depth
    const icoGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x52525b,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const floatingIco = new THREE.Mesh(icoGeo, icoMat);
    floatingIco.position.set(-22, 8, -14);
    scene.add(floatingIco);

    const torusGeo = new THREE.TorusGeometry(3.6, 0.7, 12, 36);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xe11d48,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const floatingTorus = new THREE.Mesh(torusGeo, torusMat);
    floatingTorus.position.set(22, -4, -18);
    scene.add(floatingTorus);

    // Mouse Parallax State
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.028;
        particles.rotation.x = Math.sin(elapsed * 0.05) * 0.06;

        floatingIco.rotation.x = elapsed * 0.18;
        floatingIco.rotation.y = elapsed * 0.25;
        floatingIco.position.y = 8 + Math.sin(elapsed * 0.7) * 1.4;

        floatingTorus.rotation.x = elapsed * 0.22;
        floatingTorus.rotation.z = elapsed * 0.15;
        floatingTorus.position.y = -4 + Math.cos(elapsed * 0.6) * 1.4;

        camera.position.x += (targetMouseX * 2.5 - camera.position.x) * 0.035;
        camera.position.y += (2 - targetMouseY * 1.8 - camera.position.y) * 0.035;
        camera.lookAt(0, 0, -5);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleGeo.dispose();
      particleMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
};

export default Scene3DBackground;
