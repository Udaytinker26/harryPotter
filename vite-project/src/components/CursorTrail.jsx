import { useEffect, useRef } from 'react';
import './CursorTrail.css';

const MAX_PARTICLES = 24;
const SPAWN_INTERVAL_MS = 55;

// Spawns plain DOM nodes so moving the mouse never re-renders React.
export default function CursorTrail({ activeKind }) {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const allowed = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    let lastSpawn = 0;

    const handleMove = (e) => {
      const now = performance.now();
      if (!allowed.matches || now - lastSpawn < SPAWN_INTERVAL_MS) return;
      if (layer.childElementCount >= MAX_PARTICLES) return;
      lastSpawn = now;

      const particle = document.createElement('span');
      particle.className = `cursor-particle cursor-particle--${activeKind}`;
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      particle.addEventListener('animationend', () => particle.remove());
      layer.append(particle);
    };

    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      layer.replaceChildren();
    };
  }, [activeKind]);

  return <div className="cursor-trail" aria-hidden="true" ref={layerRef} />;
}
