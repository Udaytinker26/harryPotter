import { useState } from 'react';
import { ITEMS, VAULT, splitCoins } from '../data/shop';
import { HOUSES } from '../theme/houses';
import { useHouseTheme } from '../theme/useHouseTheme';
import ShopArt from './ShopArt';
import './DiagonAlley.css';

const UNITS = [
  ['galleons', 'Galleon'],
  ['sickles', 'Sickle'],
  ['knuts', 'Knut'],
];

function Coins({ total }) {
  const coins = splitCoins(total);
  const parts = UNITS.filter(([key]) => coins[key] > 0);
  if (!parts.length) return <span className="coins">Nothing yet</span>;
  return (
    <span className="coins">
      {parts.map(([key, label]) => (
        <span key={key} className={`coin coin--${key}`}>
          {coins[key]} {label}{coins[key] === 1 ? '' : 's'}
        </span>
      ))}
    </span>
  );
}

export default function DiagonAlley() {
  const { house } = useHouseTheme();
  const [name, setName] = useState('');
  const [trunk, setTrunk] = useState(() => new Set());

  const spent = ITEMS.reduce((sum, item) => (trunk.has(item.id) ? sum + item.price : sum), 0);
  const left = VAULT - spent;
  const toggle = (id) =>
    setTrunk((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section className="section shop" id="shop">
      <div className="section-inner">
        <h2 className="section-title">Diagon Alley</h2>
        <p className="section-lede">
          Tap the bricks, three up and two across. There are fifty Galleons in your Gringotts vault
          and not quite enough for everything.
        </p>

        <div className="shop-layout">
          <aside className="letter" aria-label="Your Hogwarts letter">
            <p className="letter-school">Hogwarts School of Witchcraft and Wizardry</p>
            <label className="letter-name">
              <span>Dear</span>
              <input
                type="text"
                value={name}
                maxLength={28}
                placeholder="write your name"
                autoComplete="off"
                aria-label="Your name"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <p>
              There is a place for you at Hogwarts
              {house ? `, and a chair at the ${HOUSES[house].name} table` : ''}. Term begins on 1
              September. Please bring:
            </p>
            <ul className="letter-list">
              {ITEMS.map((item) => (
                <li key={item.id} className={trunk.has(item.id) ? 'is-packed' : ''}>
                  <span>{item.name}</span>
                  {trunk.has(item.id) && <span className="visually-hidden"> (packed)</span>}
                </li>
              ))}
            </ul>
            <dl className="letter-sums" aria-live="polite">
              <div><dt>Spent</dt><dd><Coins total={spent} /></dd></div>
              <div><dt>Left in the vault</dt><dd><Coins total={left} /></dd></div>
            </dl>
            <svg className="seal" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M40 3c8 0 10 5 17 7s12 5 14 12 7 10 6 18-5 10-7 17-5 12-12 14-10 6-18 6-10-5-17-7-12-5-14-12-6-10-6-18 5-10 7-17S15 11 22 9 32 3 40 3Z" fill="#8e1420" />
              <circle cx="40" cy="40" r="25" fill="none" stroke="#5d0a13" strokeWidth="3" />
              <path d="M30 27v26M50 27v26M30 40h20" stroke="#5d0a13" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </aside>

          <ul className="stalls">
            {ITEMS.map((item) => {
              const packed = trunk.has(item.id);
              const tooDear = !packed && item.price > left;
              return (
                <li key={item.id} className={`stall ${packed ? 'is-packed' : ''}`}>
                  <ShopArt id={item.id} />
                  <div className="stall-text">
                    <h3>{item.name}</h3>
                    <p className="stall-shop">{item.shop}</p>
                    <p>{item.text}</p>
                  </div>
                  <div className="stall-buy">
                    <Coins total={item.price} />
                    <button
                      type="button"
                      className={`btn ${packed ? 'btn--ghost' : ''}`}
                      disabled={tooDear}
                      aria-label={`${packed ? 'Put back' : 'Buy'} ${item.name}`}
                      onClick={() => toggle(item.id)}
                    >
                      {packed ? 'Put back' : tooDear ? 'Too dear' : 'Buy'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
