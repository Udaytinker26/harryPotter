// Each answer adds points to one or two houses.
export const QUESTIONS = [
  {
    ask: 'A staircase swings away mid-climb and leaves you facing a door nobody has ever mentioned. Well?',
    answers: [
      { text: 'Open it. Obviously.', points: { gryffindor: 2, ravenclaw: 1 } },
      { text: 'Remember exactly where it is, and tell no one.', points: { slytherin: 2, ravenclaw: 1 } },
      { text: 'Study the carvings first. Doors like that explain themselves.', points: { ravenclaw: 2, hufflepuff: 1 } },
      { text: 'Go back for your friends. They would hate to miss it.', points: { hufflepuff: 2, gryffindor: 1 } },
    ],
  },
  {
    ask: 'Four bottles on a shelf. You may drink one.',
    answers: [
      { text: 'Gold, spitting sparks at the cork.', points: { gryffindor: 2, hufflepuff: 1 } },
      { text: 'Silver, so still it could be a mirror.', points: { slytherin: 2, gryffindor: 1 } },
      { text: 'Deep blue, with something like stars turning in it.', points: { ravenclaw: 2, slytherin: 1 } },
      { text: 'Amber, warm in the hand, smelling of toast.', points: { hufflepuff: 2, ravenclaw: 1 } },
    ],
  },
  {
    ask: 'A classmate is copying your Potions essay. Badly.',
    answers: [
      { text: 'Tell them to stop, to their face.', points: { gryffindor: 2, slytherin: 1 } },
      { text: 'Let them. They owe you now.', points: { slytherin: 2, gryffindor: 1 } },
      { text: 'Point out the three mistakes they copied too.', points: { ravenclaw: 2, slytherin: 1 } },
      { text: 'Sit down and help them write their own.', points: { hufflepuff: 2, gryffindor: 1 } },
    ],
  },
  {
    ask: 'Last one. In a hundred years, what should they say about you?',
    answers: [
      { text: 'That I stood up when it counted.', points: { gryffindor: 2, hufflepuff: 1 } },
      { text: 'That I got everything I set out to get.', points: { slytherin: 2, ravenclaw: 1 } },
      { text: 'That I worked out something nobody else had.', points: { ravenclaw: 2, slytherin: 1 } },
      { text: 'That I never once let a friend down.', points: { hufflepuff: 2, gryffindor: 1 } },
    ],
  },
];

// Returns every house sharing the top score, best first.
export function topHouses(answers) {
  const scores = {};
  answers.forEach(({ points }) => {
    Object.entries(points).forEach(([id, n]) => {
      scores[id] = (scores[id] ?? 0) + n;
    });
  });
  const best = Math.max(...Object.values(scores));
  return Object.keys(scores).filter((id) => scores[id] === best);
}
