// @ts-check
// A step with a spot keeps it and what it links to in full view; the rest fades.

/** @typedef {import("./types.js").State} State */
/** @typedef {import("./types.js").Link} Link */

const FADED_BOX = .22;
const FADED_LINK = FADED_BOX * .6;

/**
 * @param {Set<string>} names
 * @param {Link[]} links
 * @returns {Set<string>} the names and every module linked to one of them
 */
export function withNeighbours(names, links) {
  const near = new Set(names);
  for (const link of links) {
    if (names.has(link.from)) near.add(link.to);
    if (names.has(link.to)) near.add(link.from);
  }
  return near;
}

/**
 * @param {State} state
 * @returns {(name: string) => number}
 */
export function boxOpacityIn(state) {
  const near = withNeighbours(state.spot, state.layout.links);
  return name => !state.spot.size || near.has(name) ? 1 : FADED_BOX;
}

/**
 * @param {State} state
 * @returns {(link: Link) => number}
 */
export const linkOpacityIn = state => link =>
  !state.spot.size || state.spot.has(link.from) || state.spot.has(link.to) ? 1 : FADED_LINK;
