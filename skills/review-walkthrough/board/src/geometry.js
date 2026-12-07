// @ts-check
/** @typedef {import("./types.js").Point} Point */
/** @typedef {{ x: number, y: number, width: number, height: number }} Rectangle centred on x, y */

const LINK_GAP = 8;

/**
 * @param {Point[]} points
 * @returns {Point | null} null when there is no point
 */
export function mean(points) {
  if (!points.length) return null;
  const sum = points.reduce(([sumX, sumY], [x, y]) => [sumX + x, sumY + y], [0, 0]);
  return [sum[0] / points.length, sum[1] / points.length];
}

/**
 * Where the segment from the rectangle's centre toward a point leaves the rectangle, a small gap out.
 * @param {Rectangle} rectangle
 * @param {{ x: number, y: number }} toward
 * @returns {Point}
 */
export function edgePoint(rectangle, toward) {
  const dx = toward.x - rectangle.x, dy = toward.y - rectangle.y;
  const untilSide = dx ? (rectangle.width / 2 + LINK_GAP) / Math.abs(dx) : Infinity;
  const untilTopOrBottom = dy ? (rectangle.height / 2 + LINK_GAP) / Math.abs(dy) : Infinity;
  const fraction = Math.min(untilSide, untilTopOrBottom, 1);
  return [rectangle.x + dx * fraction, rectangle.y + dy * fraction];
}

/**
 * @param {Rectangle} from
 * @param {Rectangle} to
 * @returns {Point}
 */
export const linkMiddle = (from, to) =>
  /** @type {Point} */ (mean([edgePoint(from, to), edgePoint(to, from)]));

export const lerp = (/** @type {number} */ from, /** @type {number} */ to, /** @type {number} */ progress) =>
  from + (to - from) * progress;

export const easeInOutCubic = (/** @type {number} */ progress) =>
  progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
