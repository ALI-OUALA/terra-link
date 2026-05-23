import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

export const CanvasMatrix = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const container = mountRef.current;
    if (!container) return;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const baseZ = 22;
    camera.position.set(0, 7, baseZ);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- PARTICLE GRID CREATION ---
    const columns = 65;
    const rows = 65;
    const spacing = 0.8;
    const numParticles = columns * rows;

    const positions = new Float32Array(numParticles * 3);
    const initialPositions = []; // Store base coordinates for dynamic calculations

    let index = 0;
    for (let i = 0; i < columns; i++) {
      const x = (i - columns / 2) * spacing;
      for (let j = 0; j < rows; j++) {
        const z = (j - rows / 2) * spacing;
        positions[index] = x;     // X
        positions[index + 1] = 0; // Y (initial height)
        positions[index + 2] = z; // Z
        initialPositions.push({ x, z });
        index += 3;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Dynamic circle canvas texture for particle sprites (0 asset size footprint)
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.4, 'rgba(16, 185, 129, 0.8)');
        gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const material = new THREE.PointsMaterial({
      size: 0.28,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- LOGIC & ANIMATION ---
    const clock = new THREE.Clock();

    const animateWave = () => {
      const time = clock.getElapsedTime() * 0.7;
      const posAttr = geometry.attributes.position;
      const array = posAttr.array;

      let idx = 0;
      for (let i = 0; i < numParticles; i++) {
        const p = initialPositions[i];
        
        // Multi-frequency mathematical wave math
        const wave1 = Math.sin(p.x * 0.15 + time) * 1.4;
        const wave2 = Math.cos(p.z * 0.12 + time * 1.1) * 1.4;
        const wave3 = Math.sin((p.x + p.z) * 0.07 + time) * 0.8;

        array[idx + 1] = wave1 + wave2 + wave3;
        idx += 3;
      }
      posAttr.needsUpdate = true;
    };

    // Parallax mouse and scroll variables
    const target = {
      mouseX: 0,
      mouseY: 0,
      scrollY: 0,
    };

    // Interactive mouse parallax
    const handleMouseMove = (e) => {
      target.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      target.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

      gsap.to(camera.position, {
        x: target.mouseX * 4,
        y: 7 + target.mouseY * 2,
        duration: 1.5,
        ease: 'power2.out',
      });
      camera.lookAt(0, 0, 0);
    };

    // Responsive scroll parallax
    const handleScroll = () => {
      target.scrollY = window.scrollY;

      gsap.to(camera.position, {
        z: baseZ - target.scrollY * 0.004,
        duration: 1.2,
        ease: 'power1.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Dynamic viewport resize handling
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Render loop ticker
    let reqId;
    const tick = () => {
      animateWave();
      renderer.render(scene, camera);
      reqId = requestAnimationFrame(tick);
    };
    tick();

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      gsap.killTweensOf(camera.position);

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen bg-transparent"
    />
  );
};

export default CanvasMatrix;
