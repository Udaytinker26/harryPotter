import './ParticleLayer.css';

// Fixed pseudo-random spread: looks scattered, stays stable between renders.
const spread = (i, salt) => {
  const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export default function ParticleLayer({ kind = 'dust', count = 24 }) {
  return (
    <div className={`particle-layer particle-layer--${kind}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${spread(i, 1) * 100}%`,
            '--y': `${spread(i, 2) * 100}cqh`,
            animationDelay: `${spread(i, 3) * -9}s`,
            animationDuration: `${5 + spread(i, 4) * 6}s`,
            scale: 0.5 + spread(i, 5) * 0.9,
          }}
        />
      ))}
    </div>
  );
}
