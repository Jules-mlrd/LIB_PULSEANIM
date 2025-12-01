import React, { useEffect, useRef } from 'react';

export const BackgroundSphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    // Configuration
    const GLOBE_RADIUS = Math.min(width, height) * 0.35;
    const DOTS_AMOUNT = 600;
    const DOT_RADIUS = 1.5;
    let rotation = 0;

    // Generate points on a sphere
    const points: { x: number, y: number, z: number }[] = [];
    for (let i = 0; i < DOTS_AMOUNT; i++) {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = Math.sqrt(DOTS_AMOUNT * Math.PI) * theta;

      points.push({
        x: GLOBE_RADIUS * Math.sin(theta) * Math.cos(phi),
        y: GLOBE_RADIUS * Math.sin(theta) * Math.sin(phi),
        z: GLOBE_RADIUS * Math.cos(theta)
      });
    }

    const render = () => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid in background
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1;
      const gridSize = 50;
      // Vertical lines
      for(let x=0; x<width; x+=gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      // Horizontal lines
      for(let y=0; y<height; y+=gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(width / 2, height / 2);

      rotation += 0.002;

      // Sort points by Z to draw back-to-front (depth perception)
      const projectedPoints = points.map(p => {
        // Rotate around Y axis
        const x = p.x * Math.cos(rotation) - p.z * Math.sin(rotation);
        const z = p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
        // Rotate slightly around X for tilt
        const y = p.y;
        
        // Perspective projection
        const scale = 300 / (300 + z + GLOBE_RADIUS); 
        const px = x * scale;
        const py = y * scale;
        const alpha = (z + GLOBE_RADIUS) / (2 * GLOBE_RADIUS); // Fade back points

        return { x: px, y: py, z, alpha, scale };
      });

      // Draw connections (optional, keep it sparse for clean look)
      // We will just draw points for the "Void" look, maybe some random lines

      // Draw Points
      projectedPoints.forEach(p => {
        const alpha = Math.max(0.1, Math.min(0.8, p.alpha));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, DOT_RADIUS * p.scale, 0, Math.PI * 2);
        ctx.fill();
        
        // Occasional connecting lines for "Network" feel
        if (Math.random() > 0.995) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(0, 0); // Connect to center
            ctx.stroke();
        }
      });

      ctx.restore();
      
      // Vignette
      const gradient = ctx.createRadialGradient(width/2, height/2, height/3, width/2, height/2, height);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(1, 'rgba(0,0,0,0.8)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
};