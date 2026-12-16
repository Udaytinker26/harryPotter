const EMBLEMS = {
  harry: (
    <>
      <circle cx="29" cy="58" r="18" />
      <circle cx="71" cy="58" r="18" />
      <path d="M47 55q3-4 6 0M11 54 4 48M89 54l7-6" />
      <path className="solid" d="M54 8 41 25h8l-4 13 15-18h-8l5-12Z" />
    </>
  ),
  hermione: (
    <>
      <circle cx="50" cy="52" r="36" />
      <circle cx="50" cy="52" r="27" />
      <path d="M50 16V4M50 88v8M14 52H6M86 52h8M38 34h24M38 70h24" />
      <path className="solid" d="M40 35h20c0 9-7 12-8 17 1 5 8 8 8 17H40c0-9 7-12 8-17-1-5-8-8-8-17Z" />
    </>
  ),
  ron: (
    <>
      <path className="solid" d="M30 78c0-16 14-22 16-36-8 4-12 11-20 10-7-1-9-8-5-13 7-9 13-21 25-26l1-9 9 8c18 4 25 20 24 38-1 12-5 18-5 28Z" />
      <path d="M26 84h52M20 94h64" />
      <circle className="hole" cx="45" cy="28" r="3" />
    </>
  ),
  luna: (
    <>
      <path className="solid" d="M43 50C30 38 24 18 31 6c10 4 16 22 18 38h2C53 28 59 10 69 6c7 12 1 32-12 44 14 5 20 17 18 28-2 12-13 18-25 18S27 90 25 78c-2-11 4-23 18-28Z" />
      <circle className="hole" cx="39" cy="69" r="3.6" />
      <circle className="hole" cx="61" cy="69" r="3.6" />
      <path className="hole" d="m46 80 4 4 4-4Z" />
    </>
  ),
  dumbledore: (
    <>
      <path d="M8 40h34c0 13-7 21-17 21S8 53 8 40ZM58 40h34c0 13-7 21-17 21s-17-8-17-21ZM42 43q8-7 16 0M8 41 2 34M92 41l6-7" />
      <path className="solid" d="M50 66c-7 0-14 5-22 2 4 12 14 15 22 28 8-13 18-16 22-28-8 3-15-2-22-2Z" />
      <path className="solid" d="m50 6 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
    </>
  ),
  mcgonagall: (
    <>
      <path className="solid" d="M18 10 38 26c8-2 16-2 24 0l20-16c4 16 6 30 4 44-3 22-18 36-36 36S17 76 14 54c-2-14 0-28 4-44Z" />
      <path className="cut" d="M25 44h19v14H25ZM56 44h19v14H56ZM44 49h12" />
      <path className="hole" d="m45 67 5 5 5-5Z" />
      <path className="cut" d="M50 72v5M50 77q-6 5-11 1M50 77q6 5 11 1" />
    </>
  ),
  snape: (
    <>
      <path d="M38 8h24M42 8v28L20 76c-5 10 0 16 10 16h40c10 0 15-6 10-16L58 36V8" />
      <path className="solid" d="M31 64q10-6 19 0t19 0l8 14c3 6 0 10-7 10H30c-7 0-10-4-7-10Z" />
      <circle cx="47" cy="50" r="3.4" />
      <circle cx="56" cy="40" r="2.4" />
    </>
  ),
  voldemort: (
    <>
      <path className="thick" d="M62 28C40 22 24 34 34 46s38 8 38 24-30 20-50 10" />
      <path className="solid" d="M56 20c8-10 26-10 34 2l-9 9c-9 5-20 5-27 1Z" />
      <path d="m90 22 8-5M90 22l9 2" />
      <circle className="hole" cx="74" cy="20" r="2.8" />
    </>
  ),
};

export default function Emblem({ id }) {
  return (
    <svg viewBox="0 0 100 100" className="emblem" aria-hidden="true">
      {EMBLEMS[id]}
    </svg>
  );
}
