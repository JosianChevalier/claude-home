// @ts-check
// The step in the address: #N is step N, no hash the map, so a reload lands on the same step.
// A letter after it (#3f) opens something at load: see BoardView.openAtLoad.

/** @returns {{ step: number, flag: string }} */
export function readHash() {
  const [, step, flag] = location.hash.match(/^#(\d+)([fmc]?)$/) ?? [];
  return { step: step ? Number(step) : 0, flag: flag ?? "" };
}

/** The flag stays while the step does. @param {number} step */
export function keepInHash(step) {
  if (readHash().step !== step) location.replace(`#${step}`);
}
