import { useEffect, useRef, useState } from 'react';
import { HOUSES } from '../theme/houses';
import { useHouseTheme } from '../theme/useHouseTheme';
import { QUESTIONS, topHouses } from '../data/sorting';
import ParticleLayer from './ParticleLayer';
import './SortingHat.css';

const THINKING_MS = 2400;

function Hat({ talking }) {
  return (
    <svg viewBox="0 0 360 400" className={`hat ${talking ? 'is-talking' : ''}`} aria-hidden="true">
      <defs>
        <linearGradient id="hat-leather" x1="0" x2="1" y1="0" y2="0.4">
          <stop offset="0" stopColor="#8a6238" />
          <stop offset="0.45" stopColor="#5f4022" />
          <stop offset="1" stopColor="#2b1a0c" />
        </linearGradient>
        <linearGradient id="hat-brim" x1="0" x2="1">
          <stop offset="0" stopColor="#755029" />
          <stop offset="0.5" stopColor="#543719" />
          <stop offset="1" stopColor="#241509" />
        </linearGradient>
        <linearGradient id="stool-wood" x1="0" x2="1">
          <stop offset="0" stopColor="#6e4a28" />
          <stop offset="1" stopColor="#2a190b" />
        </linearGradient>
      </defs>

      <g className="stool">
        <path d="M122 318 100 398M238 318l22 80M180 322v66M112 362h136" stroke="#3d2712" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M92 300h176c6 0 8 22 0 22H92c-8 0-6-22 0-22Z" fill="url(#stool-wood)" />
      </g>

      <g className="hat-body">
        <path d="M22 280c18-30 70-34 92-40 40-8 96-6 130 2 34 6 78 14 92 36 8 16-50 34-154 34S14 298 22 280Z" fill="url(#hat-brim)" />
        <path d="M34 284c40 18 240 24 292-2" stroke="#8f6a3e" strokeWidth="2" fill="none" opacity="0.5" />
        <path
          d="M92 270c8-44 18-76 34-108 10-22 12-44 26-72 14-30 42-60 84-64 26-2 46 12 56 30-20-8-34-8-46 0-14 10-12 26-8 46 6 26 14 46 20 78 5 28 10 60 14 88-50 18-130 18-180 2Z"
          fill="url(#hat-leather)"
        />
        <path d="M92 270c46 16 130 16 180-2l-4-24c-50 16-124 16-170 2Z" fill="#23140a" opacity="0.75" />
        <g stroke="#23140a" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M150 96c20 10 56 10 86-2" />
          <path d="M140 122c30 14 70 12 100-2" opacity="0.6" />
          <path d="M246 56c-16 4-30 14-36 26" opacity="0.6" />
        </g>
        {/* worn leather: shaded side, lit edge, creases, a patch */}
        <path d="M204 34c22 40 10 120 26 242 16-1 30-4 42-8-4-28-9-60-14-88-6-32-14-52-20-78-4-20-6-36 8-46Z" fill="#170c04" opacity="0.32" />
        <path d="M152 92c12-28 36-58 72-66M112 208c6-18 14-34 20-48" stroke="#c0935c" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
        <path d="M108 250c10-8 18-10 28-8M236 246c-8-8-18-10-26-8M152 148c16 6 40 6 58-2M254 206c-8 2-14 6-18 12" stroke="#23140a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
        <path d="m212 112 22-5 5 22-22 6Z" fill="#7d5a35" stroke="#2a180a" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M126 168c14-14 34-10 44 6-14 4-32 6-44-6Z" fill="#120a04" />
        <path d="M194 174c10-16 32-20 46-8-10 12-30 14-46 8Z" fill="#120a04" />
        <path d="M120 156c16-16 38-14 54 6M190 162c14-20 38-24 56-8" stroke="#a37a49" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
        <path className="hat-mouth" d="M122 218c18-14 34-6 58-8 26-2 46-8 66 4-14 20-38 26-64 26s-48-6-60-22Z" fill="#0d0703" />
      </g>
    </svg>
  );
}

export default function SortingHat() {
  const { house, setHouse } = useHouseTheme();
  const [phase, setPhase] = useState(house ? 'sorted' : 'idle');
  const [answers, setAnswers] = useState([]);
  const [tied, setTied] = useState([]);
  const stageRef = useRef(null);
  const movedRef = useRef(false);

  const go = (next) => {
    movedRef.current = true;
    setPhase(next);
  };

  // Keep keyboard and screen-reader users on the new content.
  useEffect(() => {
    if (movedRef.current) stageRef.current?.focus({ preventScroll: true });
  }, [phase, answers.length]);

  useEffect(() => {
    if (phase !== 'thinking') return;
    const timer = setTimeout(() => {
      const top = topHouses(answers);
      if (top.length > 1) {
        setTied(top);
        setPhase('torn');
      } else {
        setHouse(top[0]);
        setPhase('sorted');
      }
    }, THINKING_MS);
    return () => clearTimeout(timer);
  }, [phase, answers, setHouse]);

  const start = () => {
    setAnswers([]);
    go('asking');
  };

  const answer = (choice) => {
    const next = [...answers, choice];
    setAnswers(next);
    if (next.length === QUESTIONS.length) go('thinking');
    else movedRef.current = true;
  };

  const settle = (id) => {
    setHouse(id);
    go('sorted');
  };

  // The house can also be chosen from the banners below.
  const view = phase === 'idle' && house ? 'sorted' : phase;
  const data = house ? HOUSES[house] : null;
  const question = QUESTIONS[Math.min(answers.length, QUESTIONS.length - 1)];

  return (
    <section className="section sorting" id="sorting">
      <div className="sorting-backdrop" />
      <ParticleLayer kind={data ? data.particle : 'dust'} count={26} />

      <div className="section-inner sorting-inner">
        <div className="sorting-hat">
          <Hat talking={view === 'asking' || view === 'torn'} key={`${view}-${answers.length}`} />
        </div>

        <div className="sorting-stage" ref={stageRef} tabIndex={-1} aria-live="polite" key={`stage-${view}-${answers.length}`}>
          {view === 'idle' && (
            <>
              <h2 className="section-title">The Sorting Hat is waiting</h2>
              <p className="section-lede">
                Four questions. No right answers, whatever your brother told you. The Hat looks at
                how you choose, then paints the whole castle in your colours.
              </p>
              <button type="button" className="btn" onClick={start}>Put on the Hat</button>
            </>
          )}

          {view === 'asking' && (
            <>
              <p className="sorting-count">Question {answers.length + 1} of {QUESTIONS.length}</p>
              <h2 className="sorting-question">{question.ask}</h2>
              <ul className="sorting-answers">
                {question.answers.map((choice) => (
                  <li key={choice.text}>
                    <button type="button" onClick={() => answer(choice)}>{choice.text}</button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {view === 'thinking' && (
            <p className="sorting-thinking">
              <span>Hmm.</span> <span>Difficult.</span> <span>Very difficult.</span>
            </p>
          )}

          {view === 'torn' && (
            <>
              <h2 className="sorting-question">
                You would do well in more than one. When I am torn, I listen. Which will it be?
              </h2>
              <ul className="sorting-answers">
                {tied.map((id) => (
                  <li key={id}>
                    <button type="button" onClick={() => settle(id)}>{HOUSES[id].name}</button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {view === 'sorted' && data && (
            <div className="sorting-result">
              <img src={data.logo} alt={`${data.name} crest`} />
              <div>
                <h2 className="sorting-house">{data.name}!</h2>
                <p className="section-lede">{data.verdict}</p>
                <div className="sorting-actions">
                  <a className="btn" href="#houses">Meet your house</a>
                  <button type="button" className="btn btn--ghost" onClick={start}>Ask the Hat again</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
