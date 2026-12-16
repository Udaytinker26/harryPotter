// path: the wand movement to trace, in a 0-100 square.
const arc = (cx, cy, r, from, to, steps = 22) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });

const spiral = Array.from({ length: 49 }, (_, i) => {
  const a = (i / 48) * Math.PI * 4.5 - Math.PI / 2;
  const r = 4 + (i / 48) * 38;
  return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
});

export const SPELLS = [
  {
    id: 'lumos',
    name: 'Lumos',
    does: 'Lights the tip of your wand.',
    note: 'Nox puts it out again. Move around while it burns.',
    path: [[22, 78], [50, 20], [78, 78]],
  },
  {
    id: 'leviosa',
    name: 'Wingardium Leviosa',
    does: 'Makes an object fly.',
    note: 'Swish and flick. And mind the long, clear "gar".',
    path: [...arc(46, 34, 32, 170, 20), [88, 14]],
  },
  {
    id: 'alohomora',
    name: 'Alohomora',
    does: 'Unlocks doors and windows.',
    note: 'The reason a certain third-floor corridor was not as secure as it looked.',
    path: [...arc(50, 34, 20, 90, 450, 30), [50, 88]],
  },
  {
    id: 'expelliarmus',
    name: 'Expelliarmus',
    does: "Knocks the wand from an opponent's hand.",
    note: 'Roughly "drive out weapon" in Latin. Harry’s signature, to the despair of his friends.',
    path: [[12, 32], [56, 28], [40, 66], [88, 62]],
  },
  {
    id: 'incendio',
    name: 'Incendio',
    does: 'Conjures fire.',
    note: 'Handy against cold fireplaces and Devil’s Snare.',
    path: [[16, 80], [34, 34], [47, 62], [60, 16], [84, 80]],
  },
  {
    id: 'patronum',
    name: 'Expecto Patronum',
    does: 'Summons a guardian made of light.',
    note: 'Roughly "I await a guardian". Hold on to your happiest memory. Harry’s takes the shape of a stag.',
    path: spiral,
  },
];
