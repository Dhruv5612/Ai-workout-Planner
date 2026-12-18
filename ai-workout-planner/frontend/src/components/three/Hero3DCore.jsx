import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL Neural Fitness Core rendered in the Hero section.
 * Features a glowing TorusKnot, orbiting gyroscopic rings, and mouse-reactive 3D rotation.
 */
const Hero3DCore = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xd4af37, 6.5, 22);
    goldLight.position.set(4, 4, 5);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 5.0, 22);
    emeraldLight.position.set(-4, -3, 4);
    scene.add(emeraldLight);

    // Group for mouse interaction
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner Brushed Onyx & Champagne Gold TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.36, 140, 28);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0x3b2804,
      metalness: 0.88,
      roughness: 0.18,
      wireframe: false,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // Wireframe outer shell (Emerald Jade)
    const wireGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Orbiting Gyro Ring 1
    const ring1Geo = new THREE.TorusGeometry(2.7, 0.025, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.58,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    // Orbiting Gyro Ring 2 (Emerald Jade)
    const ring2Geo = new THREE.TorusGeometry(3.05, 0.022, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.52,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    coreGroup.add(ring2);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      knotMesh.rotation.x = t * 0.45;
      knotMesh.rotation.y = t * 0.6;

      wireMesh.rotation.y = -t * 0.25;
      wireMesh.rotation.z = t * 0.15;

      ring1.rotation.z = t * 0.5;
      ring1.rotation.y = Math.sin(t * 0.4) * 0.3;

      ring2.rotation.x = -t * 0.38;
      ring2.rotation.z = t * 0.2;

      coreGroup.rotation.y += (mouseX * 0.6 - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (mouseY * 0.4 - coreGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-60px',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.72,
      }}
    />
  );
};

export default Hero3DCore;
