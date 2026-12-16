import { useEffect, useState } from 'react';
import { HOUSES } from '../theme/houses';
import { useHouseTheme } from '../theme/useHouseTheme';
import './Navbar.css';

const LINKS = [
  { label: 'Sorting', id: 'sorting' },
  { label: 'Houses', id: 'houses' },
  { label: 'Spells', id: 'spells' },
  { label: 'Wizards', id: 'wizards' },
  { label: 'Seven Years', id: 'years' },
  { label: 'Diagon Alley', id: 'shop' },
];

export default function Navbar() {
  const { house } = useHouseTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const middle = window.innerHeight / 2;
      const current = LINKS.find(({ id }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= middle && rect.bottom > middle;
      });
      setActive(current?.id ?? null);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const links = LINKS.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      className={`navbar-link ${active === id ? 'is-active' : ''}`}
      aria-current={active === id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </a>
  ));

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <a className="navbar-brand" href="#hero" onClick={() => setOpen(false)}>
          {house ? (
            <img className="navbar-crest" src={HOUSES[house].logo} alt="" />
          ) : (
            <svg className="navbar-crest" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 4 40 12v12c0 10-7 17-16 20C15 41 8 34 8 24V12Z" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M27 12 17 26h6l-2 11 11-16h-7l3-9Z" fill="currentColor" />
            </svg>
          )}
          <span className="navbar-brand-text">Hogwarts</span>
        </a>

        <nav className="navbar-links" aria-label="Main">{links}</nav>

        <button
          type="button"
          className={`navbar-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav id="mobile-menu" className={`navbar-mobile ${open ? 'is-open' : ''}`} aria-label="Mobile">
        {links}
      </nav>
    </header>
  );
}
