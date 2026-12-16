export const KNUTS_PER_SICKLE = 29;
export const KNUTS_PER_GALLEON = 17 * KNUTS_PER_SICKLE;

const price = (galleons, sickles = 0, knuts = 0) =>
  galleons * KNUTS_PER_GALLEON + sickles * KNUTS_PER_SICKLE + knuts;

export const VAULT = price(50);

export const ITEMS = [
  { id: 'wand', name: 'Holly wand', shop: 'Ollivanders', price: price(7), text: 'Eleven inches, phoenix feather, nice and supple. It picked you.' },
  { id: 'owl', name: 'Snowy owl', shop: 'Eeylops Owl Emporium', price: price(13, 8), text: 'Carries letters, accepts bacon rind, judges silently.' },
  { id: 'broom', name: 'Nimbus Two Thousand', shop: 'Quality Quidditch Supplies', price: price(34, 5, 12), text: 'First-years are not allowed one. We did not see you.' },
  { id: 'robes', name: 'Plain black robes', shop: "Madam Malkin's", price: price(4, 11), text: 'Three sets, with name tags. The lining turns your house colour.' },
  { id: 'book', name: 'Book of Spells, Grade 1', shop: 'Flourish and Blotts', price: price(1, 6, 10), text: 'By Miranda Goshawk. Does not bite, unlike some on the shelf.' },
  { id: 'cauldron', name: 'Pewter cauldron', shop: 'The Cauldron Shop', price: price(2, 14, 3), text: 'Standard size 2. Thick bottomed, which Percy will want to discuss.' },
];

export function splitCoins(total) {
  const galleons = Math.floor(total / KNUTS_PER_GALLEON);
  const rest = total % KNUTS_PER_GALLEON;
  return { galleons, sickles: Math.floor(rest / KNUTS_PER_SICKLE), knuts: rest % KNUTS_PER_SICKLE };
}
