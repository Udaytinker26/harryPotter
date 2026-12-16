import { useEffect, useRef } from 'react';
import { YEARS } from '../data/years';
import './Years.css';

const STEPS = 84;

// Footprints wander down the parchment: `sway` is -1..1 around the path line.
const PRINTS = Array.from({ length: STEPS }, (_, i) => {
  const t = i / (STEPS - 1);
  const phase = t * Math.PI * 7;
  return {
    t,
    sway: Math.sin(phase),
    turn: -Math.cos(phase) * 34,
    side: i % 2 ? 1 : -1,
  };
});

// A slightly ragged edge for the top and bottom of the parchment.
const ragged = (() => {
  const jag = (i, salt) => Math.abs(Math.sin(i * 12.9 + salt) * 43758.5) % 16;
  const steps = Array.from({ length: 41 }, (_, i) => i);
  const top = steps.map((i) => `${i * 2.5}% ${jag(i, 1).toFixed(1)}px`);
  const bottom = steps.map((i) => `${100 - i * 2.5}% calc(100% - ${jag(i, 2).toFixed(1)}px)`);
  return `polygon(${[...top, ...bottom].join(',')})`;
})();

export default function Years() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const prints = track.querySelectorAll('.print');
    const entries = track.querySelectorAll('.year');
    const label = track.querySelector('.map-label');
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - rect.top) / rect.height));
      const walked = Math.round(progress * STEPS);
      prints.forEach((print, i) => {
        print.classList.toggle('is-inked', i < walked);
        print.classList.toggle('is-fresh', i < walked && i >= walked - 8);
      });
      entries.forEach((entry, i) => {
        entry.classList.toggle('is-reached', progress >= (i + 0.15) / YEARS.length);
      });
      const here = PRINTS[Math.min(STEPS - 1, Math.max(0, walked - 1))];
      label.style.top = `${here.t * 100}%`;
      label.style.setProperty('--sway', here.sway);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="years" id="years">
      <div className="parchment" style={{ clipPath: ragged }}>
        <div className="parchment-inner">
          <h2>Seven years, one map</h2>
          <p className="parchment-lede">
            Messrs Moony, Wormtail, Padfoot and Prongs are proud to present the whole story. Keep
            walking and follow the footprints.
          </p>

          <ol className="year-track" ref={trackRef}>
            {YEARS.map((y, i) => (
              <li className="year" key={y.book}>
                <p className="year-term">Year {i + 1}, {y.term}</p>
                <h3>{y.book}</h3>
                <p>{y.text}</p>
                <p className="year-place">{y.place}</p>
                <p className="year-published">Book published {y.published}</p>
              </li>
            ))}

            <li className="prints" role="presentation" aria-hidden="true">
              {PRINTS.map(({ t, sway, turn, side }) => (
                <svg
                  key={t}
                  className="print"
                  viewBox="0 0 20 44"
                  style={{ top: `${t * 100}%`, '--sway': sway, '--side': side, '--turn': `${turn + 180}deg` }}
                >
                  <path d="M10 0c6 0 9 6 8 14-1 6-3 8-3 12H5c0-4-2-6-3-12C1 6 4 0 10 0ZM5 30h10c1 8 0 14-5 14S4 38 5 30Z" />
                </svg>
              ))}
              <span className="map-label">Harry Potter</span>
            </li>
          </ol>

          <p className="parchment-end">Mischief managed.</p>
        </div>
      </div>
    </section>
  );
}
