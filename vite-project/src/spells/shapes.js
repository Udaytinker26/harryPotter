// Points every `step` units along a polyline.
export function samplePath(points, step) {
  const out = [points[0]];
  let carry = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const length = Math.hypot(x1 - x0, y1 - y0);
    let d = step - carry;
    while (d <= length) {
      out.push([x0 + ((x1 - x0) * d) / length, y0 + ((y1 - y0) * d) / length]);
      d += step;
    }
    carry = length - (d - step);
  }
  out.push(points[points.length - 1]);
  return out;
}

// Left half of a stag seen head-on, 0-100 square, mirrored around x = 50.
const STAG_HALF = [
  // skull and muzzle
  [[50, 50], [44, 50], [40, 55], [40, 63], [43, 73], [45, 83], [47, 87], [50, 88]],
  // nose
  [[50, 80], [47, 80], [47, 83], [50, 85]],
  // ear
  [[41, 54], [33, 50], [26, 52], [31, 58], [40, 59]],
  // neck
  [[41, 69], [36, 82], [30, 98]],
  [[46, 88], [44, 98]],
  // main antler beam
  [[46, 50], [43, 43], [35, 38], [26, 33], [20, 24], [20, 13], [25, 4]],
  // tines
  [[42, 42], [43, 33], [40, 27]],
  [[33, 37], [34, 25], [31, 18]],
  [[25, 32], [15, 30], [9, 23]],
  [[20, 22], [12, 15], [11, 8]],
];
const STAG_EYE = [[43.5, 62], [45, 61], [46, 62.5]];

export const STAG = [...STAG_HALF, STAG_EYE]
  .flatMap((line) => samplePath(line, 0.75))
  .flatMap(([x, y]) => [[x, y], [100 - x, y]]);
