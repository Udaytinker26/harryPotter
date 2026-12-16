import { useState } from 'react';
import { HOUSES } from '../theme/houses';
import { WIZARDS } from '../data/wizards';
import Emblem from './Emblem';
import './Wizards.css';

export default function Wizards() {
  const [flipped, setFlipped] = useState(() => new Set());

  const toggle = (id) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section className="section wizards" id="wizards">
      <div className="section-inner">
        <h2 className="section-title">Chocolate Frog cards</h2>
        <p className="section-lede">The frogs have already hopped off. Turn a card over to read the back.</p>

        <ul className="cards">
          {WIZARDS.map((w) => {
            const isFlipped = flipped.has(w.id);
            const { cloth, clothDeep, trim, ink, name } = HOUSES[w.house];
            return (
              <li key={w.id}>
                <button
                  type="button"
                  className={`card ${isFlipped ? 'is-flipped' : ''}`}
                  aria-pressed={isFlipped}
                  style={{ '--cloth': cloth, '--cloth-deep': clothDeep, '--trim': trim, '--ink': ink }}
                  onClick={() => toggle(w.id)}
                >
                  <span className="card-inner">
                    <span className="card-face card-front" aria-hidden={isFlipped}>
                      <span className="card-portrait"><Emblem id={w.id} /></span>
                      <span className="card-name">{w.name}</span>
                      <span className="card-known">{w.known}</span>
                    </span>
                    <span className="card-face card-back" aria-hidden={!isFlipped}>
                      <span className="card-name">{w.name}</span>
                      <span className="card-row"><i>House</i> {name}</span>
                      <span className="card-row"><i>Wand</i> {w.wand}</span>
                      <span className="card-row"><i>Patronus</i> {w.patronus}</span>
                      <span className="card-fact">{w.fact}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
