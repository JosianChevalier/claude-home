// @ts-check
// The agent drives which step the board shows: it writes one number in the step file, 0 for the map.
// The board follows when that number changes; in between, the reviewer moves freely.

/**
 * @param {string} stepFileText
 * @returns {number | null} null when the file holds no step number
 */
export function directedStep(stepFileText) {
  const text = stepFileText.trim();
  return /^\d+$/.test(text) ? Number(text) : null;
}

/**
 * @param {number | null} lastDirected what the step file held at the previous look
 * @param {number | null} directed what it holds now
 * @returns {number | null} the step to go to, null to stay
 */
export const directedMove = (lastDirected, directed) =>
  directed !== lastDirected ? directed : null;
