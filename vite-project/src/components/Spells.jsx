import { useEffect, useRef, useState } from 'react';
import { SPELLS } from '../data/spells';
import { createSpellStage } from '../spells/engine';
import './Spells.css';

export default function Spells() {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState('ready');
  const [mastered, setMastered] = useState(() => new Set());
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const spell = SPELLS[index];

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const stage = createSpellStage(canvas, {
      onCast: (id) => {
        setStatus('cast');
        setMastered((prev) => new Set(prev).add(id));
      },
      onEnd: () => setStatus('ready'),
      onLight: (x, y, strength) => {
        frame.style.setProperty('--light-x', `${x}px`);
        frame.style.setProperty('--light-y', `${y}px`);
        frame.style.setProperty('--light', strength);
      },
    });
    stageRef.current = stage;

    const sizes = new ResizeObserver(() => stage.resize());
    sizes.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => (entry.isIntersecting ? stage.play() : stage.pause()));
    visible.observe(canvas);

    return () => {
      stage.pause();
      sizes.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    stageRef.current.setSpell(SPELLS[index]);
  }, [index]);

  const choose = (i) => {
    setStatus('ready');
    setIndex(i);
  };

  const at = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return [e.clientX - rect.left, e.clientY - rect.top];
  };

  return (
    <section className="section spells" id="spells">
      <div className="section-inner">
        <h2 className="section-title">Raise your wand</h2>
        <p className="section-lede">
          Pick a spell, then press and trace the dotted path from the glowing point. Finish the
          movement and the spell goes off.
        </p>

        <div className="spells-layout">
          <ul className="spellbook" aria-label="Spells">
            {SPELLS.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={i === index ? 'is-active' : ''}
                  aria-pressed={i === index}
                  onClick={() => choose(i)}
                >
                  <span className="spellbook-name">{s.name}</span>
                  <span className="spellbook-does">{s.does}</span>
                  {mastered.has(s.id) && <span className="spellbook-done">Cast</span>}
                </button>
              </li>
            ))}
          </ul>

          <div className="spell-stage">
            <div className="spell-frame" ref={frameRef}>
              <div className="spell-lit" />
              <canvas
                ref={canvasRef}
                aria-label={`Trace the wand movement for ${spell.name}`}
                role="img"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  stageRef.current.begin(...at(e));
                }}
                onPointerMove={(e) => stageRef.current.moveTo(...at(e), e.buttons > 0)}
              />
              <p className={`spell-call ${status === 'cast' ? 'is-cast' : ''}`} aria-live="polite">
                {status === 'cast' ? `${spell.name}!` : ''}
              </p>
            </div>
            <div className="spell-foot">
              <p>{spell.note}</p>
              <button
                type="button"
                className="btn btn--ghost"
                disabled={status === 'cast'}
                onClick={() => stageRef.current.castForMe()}
              >
                Cast it for me
              </button>
            </div>
          </div>
        </div>

        {mastered.size === SPELLS.length && (
          <p className="spells-all" role="status">
            All six. Professor Flitwick has fallen off his pile of books.
          </p>
        )}
      </div>
    </section>
  );
}
