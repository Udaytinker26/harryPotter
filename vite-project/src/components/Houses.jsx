import { useState } from 'react';
import { HOUSES, HOUSE_IDS } from '../theme/houses';
import { useHouseTheme } from '../theme/useHouseTheme';
import ParticleLayer from './ParticleLayer';
import './Houses.css';

export default function Houses() {
  const { house, setHouse } = useHouseTheme();
  // A manual pick only counts until the visitor's house changes.
  const [pick, setPick] = useState(null);
  const openId = pick && pick.during === house ? pick.id : house ?? 'gryffindor';

  return (
    <section className="section houses" id="houses">
      <div className="section-inner">
        <h2 className="section-title">Four tables, four banners</h2>
        <p className="section-lede">Pull one down to see who founded it, who haunts it, and how to get through the door.</p>

        <div className="banners">
          {HOUSE_IDS.map((id) => {
            const data = HOUSES[id];
            const open = id === openId;
            return (
              <article
                key={id}
                className={`banner ${open ? 'is-open' : ''}`}
                style={{
                  '--cloth': data.cloth,
                  '--cloth-deep': data.clothDeep,
                  '--trim': data.trim,
                  '--ink': data.ink,
                  '--particle-color': data.ink,
                }}
              >
                {open && <ParticleLayer kind={data.particle} count={16} />}
                <h3 className="banner-head">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`banner-${id}`}
                    onClick={() => setPick({ id, during: house })}
                  >
                    <img src={data.logo} alt="" />
                    <span>{data.name}</span>
                  </button>
                </h3>

                <div className="banner-body" id={`banner-${id}`} hidden={!open}>
                  <p className="banner-tagline">{data.tagline}</p>
                  <p className="banner-traits">{data.traits.join(', ')}.</p>
                  <dl>
                    {data.facts.map(([term, value]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="banner-room">{data.room}</p>
                  <button
                    type="button"
                    className="btn banner-btn"
                    disabled={house === id}
                    onClick={() => setHouse(id)}
                  >
                    {house === id ? 'You wear these colours' : `Wear ${data.name} colours`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
