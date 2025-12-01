import React, { useRef, useEffect } from 'react';

const TestBallpit: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Simple test to see if Three.js works
    try {
      const context = canvas.getContext('webgl');
      if (context) {
        console.log('WebGL is supported and working!');
        // Simple color animation
        let time = 0;
        const animate = () => {
          time += 0.01;
          const red = Math.sin(time) * 0.5 + 0.5;
          const green = Math.sin(time + 2) * 0.5 + 0.5;
          const blue = Math.sin(time + 4) * 0.5 + 0.5;
          
          context.clearColor(red * 0.2, green * 0.4, blue * 0.3, 0.3);
          context.clear(context.COLOR_BUFFER_BIT);
          
          requestAnimationFrame(animate);
        };
        animate();
      } else {
        console.error('WebGL not supported');
      }
    } catch (error) {
      console.error('Three.js error:', error);
    }
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full opacity-50"
      style={{ background: 'transparent' }}
    />
  );
};

export default TestBallpit;