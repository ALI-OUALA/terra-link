import React, { useEffect, useRef } from 'react';

export const CanvasMatrix = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId;
    let width, height;

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    init();
    window.addEventListener('resize', init);

    // Create 3D points in a spherical/torus matrix
    const points = [];
    const numPoints = 120;
    for (let i = 0; i < numPoints; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 300 + Math.random() * 100;
      points.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseX: r * Math.sin(phi) * Math.cos(theta),
        baseY: r * Math.sin(phi) * Math.sin(theta),
        baseZ: r * Math.cos(phi)
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX - width / 2) * 0.5;
      mouseY = (e.clientY - height / 2) * 0.5;
    };
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Dynamic rotation based on time, scroll, and mouse
      angleY += 0.002;
      angleX = (mouseY * 0.005) + (scrollY * 0.0005);
      const currentAngleY = angleY + (mouseX * 0.005);

      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);
      const sinY = Math.sin(currentAngleY);
      const cosY = Math.cos(currentAngleY);

      const projected = [];

      for (let i = 0; i < numPoints; i++) {
        const p = points[i];
        
        // Rotate Y
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;
        
        // Rotate X
        const y2 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective projection
        const fov = 800;
        const scale = fov / (fov + z2);
        
        const projX = (x1 * scale) + (width / 2);
        const projY = (y2 * scale) + (height / 2);
        
        projected.push({ x: projX, y: projY, z: z2, scale });
      }

      // Draw lines between close points
      ctx.lineWidth = 0.5;
      for (let i = 0; i < numPoints; i++) {
        const p1 = projected[i];
        if (p1.z < -400) continue; // Don't render points behind camera
        
        ctx.fillStyle = `rgba(16, 185, 129, ${p1.scale * 0.8})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.scale * 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < numPoints; j++) {
          const p2 = projected[j];
          if (p2.z < -400) continue;
          
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - dist / 150) * 0.15})`;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen"
    />
  );
};

export default CanvasMatrix;
