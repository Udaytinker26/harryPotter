const ART = {
  wand: (
    <>
      <path d="M30 126 148 26l4 5L40 138Z" fill="#8a5a2e" />
      <path d="M22 130 62 96l12 14-40 34c-8 5-19-7-12-14Z" fill="#4f2f15" />
      <path d="m58 100 10 12M48 108l10 12" stroke="#c99a55" strokeWidth="3" />
      <path d="m152 4 4 15 15 5-15 5-4 15-5-15-15-5 15-5Z" fill="#fff0c2" />
      <path d="m122 18 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM164 54l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#f3d382" />
    </>
  ),
  owl: (
    <>
      <path d="M90 16c34 0 50 26 50 62s-20 64-50 64-50-28-50-64 16-62 50-62Z" fill="#f2f0ea" />
      <path d="M42 70c-10 26-4 52 18 66 6-22 2-48-18-66ZM138 70c10 26 4 52-18 66-6-22-2-48 18-66Z" fill="#cfcdc8" />
      <circle cx="70" cy="56" r="19" fill="#fff" />
      <circle cx="110" cy="56" r="19" fill="#fff" />
      <circle cx="71" cy="57" r="10" fill="#f0b429" />
      <circle cx="109" cy="57" r="10" fill="#f0b429" />
      <circle cx="71" cy="57" r="5" fill="#16100a" />
      <circle cx="109" cy="57" r="5" fill="#16100a" />
      <path d="m84 66 6 14 6-14Z" fill="#3a3430" />
      <path d="M76 94l5 5 5-5M94 94l5 5 5-5M85 108l5 5 5-5M72 112l4 4 4-4M100 112l4 4 4-4" stroke="#8d8a84" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M74 140v8M82 140v8M98 140v8M106 140v8" stroke="#d99a2b" strokeWidth="5" strokeLinecap="round" />
      <path d="M36 148h108" stroke="#6b4522" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  broom: (
    <>
      <path d="M170 14 76 92" stroke="#7a3f1c" strokeWidth="8" strokeLinecap="round" />
      <path d="M170 14 76 92" stroke="#b8713c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M86 82C54 84 26 112 8 146c34-4 74-20 90-50Z" fill="#b98a45" />
      <path d="M80 88C54 98 30 118 12 144M86 92c-18 22-42 38-70 50M90 96c-14 22-34 34-60 42" stroke="#6f4a1c" strokeWidth="2.5" fill="none" />
      <path d="m80 78 20 22M74 82l20 23" stroke="#f3d382" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  robes: (
    <>
      <path d="M70 18 38 36 12 104l24 12 12-24-8 54h100l-8-54 12 24 24-12-26-68-32-18-20 16Z" fill="#20222e" />
      <path d="M70 18 90 34l20-16 8 8-28 120L62 26Z" fill="var(--accent2)" />
      <path d="M76 24 90 36l14-12-14 50Z" fill="#e9e4d8" />
      <path d="m86 38 4-4 4 4 4 44-8 12-8-12Z" fill="var(--accent)" />
      <path d="M48 92c-2 18-5 36-8 54M132 92c2 18 5 36 8 54" stroke="#3a3d4d" strokeWidth="2.5" fill="none" />
    </>
  ),
  book: (
    <>
      <path d="M40 22h92c6 0 10 4 10 10v96H48c-10 0-16 6-16 12V32c0-6 3-10 8-10Z" fill="#5c1f24" />
      <path d="M48 128h94v18H48c-18 0-18-18 0-18Z" fill="#ecdfc0" />
      <path d="M46 134h94M46 140h94" stroke="#b7a67e" strokeWidth="1.5" />
      <path d="M48 22v106" stroke="#3a1014" strokeWidth="4" />
      <path d="M60 34h70v82H60Z" stroke="#e2b659" strokeWidth="2.5" fill="none" />
      <path d="m95 48 6 18 18 6-18 6-6 18-6-18-18-6 18-6Z" fill="#e2b659" />
    </>
  ),
  cauldron: (
    <>
      <path d="M58 138 48 152M122 138l10 14" stroke="#34383f" strokeWidth="9" strokeLinecap="round" />
      <path d="M34 58h112c14 40 2 88-56 88S20 98 34 58Z" fill="#555b66" />
      <path d="M44 70c-6 28 0 52 22 64" stroke="#8b93a1" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="90" cy="56" rx="64" ry="14" fill="#3b4049" />
      <ellipse cx="90" cy="56" rx="54" ry="9" fill="#5ebd8a" />
      <circle cx="74" cy="42" r="8" fill="#5ebd8a" opacity="0.85" />
      <circle cx="102" cy="30" r="6" fill="#5ebd8a" opacity="0.65" />
      <circle cx="84" cy="16" r="4" fill="#5ebd8a" opacity="0.45" />
    </>
  ),
};

export default function ShopArt({ id }) {
  return <svg viewBox="0 0 180 160" aria-hidden="true">{ART[id]}</svg>;
}
