// @ts-check
// Bodies start on their wish; overlapping ones are pushed apart along the axis where they overlap
// least, the heavier moving less, while a spring, fading round after round, pulls each back toward
// its wish. Deterministic. Physics or a hand drag can take its place.

/** @typedef {import("./types.js").Point} Point */
/**
 * @typedef {object} Body
 * @property {number} width
 * @property {number} height
 * @property {() => Point} wish where it would like its centre; may follow other bodies as they settle
 * @property {number} density its weight per area: a light body gives way to a heavy one
 * @property {number} margin the room it keeps around itself; of two bodies, the smaller margin holds
 * @property {number} x its centre, set by `settle`
 * @property {number} y
 */

const SPRING_ROUNDS = 200;
const SPRING_STRENGTH = .15;
const FINAL_SEPARATION_ROUNDS = 100;
const TOUCHING = .5;

/** @param {Body[]} bodies */
export function settle(bodies) {
  bodies.forEach(startOnWish);
  for (let round = 0; round <= SPRING_ROUNDS; round++) {
    pullTowardWishes(bodies, SPRING_STRENGTH * (1 - round / SPRING_ROUNDS));
    separateOverlaps(bodies);
  }
  for (let round = 0; round < FINAL_SEPARATION_ROUNDS && separateOverlaps(bodies); round++);
}

/** @param {Body} body */
function startOnWish(body) {
  [body.x, body.y] = body.wish();
}

/**
 * @param {Body[]} bodies
 * @param {number} strength
 */
function pullTowardWishes(bodies, strength) {
  for (const body of bodies) {
    const [wishX, wishY] = body.wish();
    body.x += (wishX - body.x) * strength;
    body.y += (wishY - body.y) * strength;
  }
}

/**
 * One pass over every pair.
 * @param {Body[]} bodies
 * @returns {boolean} true while something still overlapped
 */
function separateOverlaps(bodies) {
  let moved = false;
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++)
      moved = pushApart(bodies[i], bodies[j]) || moved;
  return moved;
}

/**
 * @param {Body} a
 * @param {Body} b
 * @returns {boolean} whether they overlapped
 */
function pushApart(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, gap = Math.min(a.margin, b.margin);
  const overlapX = (a.width + b.width) / 2 + gap - Math.abs(dx);
  const overlapY = (a.height + b.height) / 2 + gap - Math.abs(dy);
  if (overlapX <= TOUCHING || overlapY <= TOUCHING) return false;
  const shareOfA = mass(b) / (mass(a) + mass(b)), shareOfB = 1 - shareOfA;
  if (overlapX < overlapY) {
    const direction = dx < 0 ? -1 : 1;
    a.x -= direction * overlapX * shareOfA;
    b.x += direction * overlapX * shareOfB;
  } else {
    const direction = dy < 0 ? -1 : 1;
    a.y -= direction * overlapY * shareOfA;
    b.y += direction * overlapY * shareOfB;
  }
  return true;
}

const mass = (/** @type {Body} */ body) => body.width * body.height * body.density;
