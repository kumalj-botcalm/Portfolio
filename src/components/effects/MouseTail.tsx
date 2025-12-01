import React, { useEffect, useRef, useState } from 'react';

interface Trail {
  x: number;
  y: number;
  id: number;
  opacity: number;
  scale: number;
  colorIndex: number;
  createdAt?: number;
}

const MouseTail: React.FC = () => {
  const [trails, setTrails] = useState<Trail[]>([]);
  const [isMouseMoving, setIsMouseMoving] = useState(false);
  const trailIdRef = useRef(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Enhanced vibrant gradient colors for the trail
  const colors = [
    'trail-hot-pink-violet',
    'trail-violet-purple',
    'trail-purple-indigo',
    'trail-indigo-blue',
    'trail-blue-cyan',
    'trail-cyan-teal',
    'trail-teal-emerald',
    'trail-emerald-green',
    'trail-green-lime',
    'trail-lime-yellow',
    'trail-yellow-orange',
    'trail-orange-red',
    'trail-red-pink',
    'trail-magenta-rose',
    'trail-rose-fuchsia',
    'trail-fuchsia-purple',
    'trail-neon-blue',
    'trail-electric-green',
    'trail-bright-orange',
    'trail-vivid-pink',
  ];

  useEffect(() => {
    let animationFrameId: number;

    // Fade out and remove old trails
    const updateTrails = () => {
      setTrails(prevTrails => 
        prevTrails
          .map(trail => ({
            ...trail,
            opacity: trail.opacity - 0.025,
            scale: trail.scale * 0.97
          }))
          .filter(trail => trail.opacity > 0)
      );
      animationFrameId = requestAnimationFrame(updateTrails);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setIsMouseMoving(true);
      
      // Clear the timeout if mouse is moving
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set timeout to stop showing trails when mouse stops
      timeoutRef.current = setTimeout(() => {
        setIsMouseMoving(false);
      }, 150);

      // Add new trail point
      const newTrail: Trail = {
        x: e.clientX,
        y: e.clientY,
        id: trailIdRef.current++,
        opacity: 1,
        scale: 1.2, // Increased initial scale
        colorIndex: Math.floor(Math.random() * colors.length)
      };

      setTrails(prevTrails => [...prevTrails.slice(-18), newTrail]); // Keep last 18 trails for longer effect
    };



    document.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(updateTrails);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!isMouseMoving) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Regular mouse trail */}
      {trails.map((trail) => (
        <div
          key={trail.id}
          className={`absolute w-6 h-6 rounded-full ${colors[trail.colorIndex]} blur-sm mouse-trail-dot`}
          style={{
            '--trail-x': `${trail.x}px`,
            '--trail-y': `${trail.y}px`,
            '--trail-opacity': trail.opacity,
            '--trail-scale': trail.scale,
          } as React.CSSProperties}
        />
      ))}
      
      {/* Enhanced sparkle effects */}
      {trails.slice(-5).map((trail, index) => (
        <div
          key={`sparkle-${trail.id}`}
          className={`absolute w-2 h-2 bg-white rounded-full animate-ping mouse-trail-sparkle mouse-trail-sparkle-${index + 1}`}
          style={{
            '--sparkle-x': `${trail.x + (Math.random() - 0.5) * 30}px`,
            '--sparkle-y': `${trail.y + (Math.random() - 0.5) * 30}px`,
            '--sparkle-opacity': trail.opacity * 0.8,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default MouseTail;