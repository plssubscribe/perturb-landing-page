import React, { useEffect, useRef } from 'react';

export const AsciiBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });
  const time = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Removed { alpha: false } to ensure canvas is transparent. 
    // This fixes the issue where the background turned black/opaque.
    const ctx = canvas.getContext('2d'); 
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    
    // Configuration
    const fontSize = 30; // Scaled up from 24 (approx 125%)
    const fontName = 'monospace';
    const activeChars = "10"; 
    const passiveChar = "+";   
    
    // Resize handler
    const resize = () => {
      if (containerRef.current) {
        width = containerRef.current.offsetWidth;
        height = containerRef.current.offsetHeight;
        
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    // Mouse handler
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouse.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const draw = () => {
      time.current += 0.05;
      
      // Smooth mouse interpolation
      smoothMouse.current.x = lerp(smoothMouse.current.x, mouse.current.x, 0.08);
      smoothMouse.current.y = lerp(smoothMouse.current.y, mouse.current.y, 0.08);

      // Clear with transparency
      ctx.clearRect(0, 0, width, height);
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cols = Math.ceil(width / fontSize);
      const rows = Math.ceil(height / fontSize);
      
      const mouseX = smoothMouse.current.x;
      const mouseY = smoothMouse.current.y;
      
      const radius = 350;
      const radiusSq = radius * radius; // Pre-calculate squared radius for performance

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * fontSize + fontSize / 2;
          const y = j * fontSize + fontSize / 2;
          
          const dx = x - mouseX;
          const dy = y - mouseY;
          const distSq = dx * dx + dy * dy;

          // Performance: Check squared distance first to avoid expensive Math.sqrt calls
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const intensity = 1 - dist / radius; 
            
            const charIndex = Math.floor((Math.abs(Math.sin(x * y + time.current))) * activeChars.length);
            const char = activeChars[charIndex % activeChars.length];
            
            const alpha = 0.1 + (intensity * 0.5);
            // Round size to reduce sub-pixel rendering overhead
            const size = Math.round(fontSize * (0.8 + intensity * 0.4));
            
            // Performance: Set properties directly without save/restore or translate
            if (intensity > 0.6) {
                ctx.fillStyle = `rgba(16, 89, 162, ${alpha})`;
                ctx.font = `bold ${size}px ${fontName}`;
            } else {
                ctx.fillStyle = `rgba(100, 116, 139, ${alpha})`;
                ctx.font = `${size}px ${fontName}`;
            }
            
            ctx.fillText(char, x, y);
            
          } else {
            // Draw background passive characters sparsely
            // Simplified check for pattern
            if ((i + j) % 4 === 0) { 
               // Lighter passive color to ensure background feels "light"
               ctx.fillStyle = 'rgba(160, 174, 192, 0.15)';
               ctx.font = `${fontSize}px ${fontName}`;
               ctx.fillText(passiveChar, x, y);
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Removed mix-blend-multiply which can darken the result on some backgrounds
  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-60">
      <canvas ref={canvasRef} />
    </div>
  );
};