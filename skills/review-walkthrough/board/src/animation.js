// @ts-check
/**
 * Calls `draw` with a progress from 0 to 1 on each frame, then `onDone`.
 * @param {number} durationMs 0 draws the end at once
 * @param {(progress: number) => void} draw
 * @param {() => void} onDone
 * @returns {() => void} cancels what is left of it
 */
export function animate(durationMs, draw, onDone) {
  if (!durationMs) { draw(1); onDone(); return () => {}; }
  const start = performance.now();
  let frame = requestAnimationFrame(function tick(now) {
    const progress = Math.min(1, (now - start) / durationMs);
    draw(progress);
    if (progress < 1) frame = requestAnimationFrame(tick);
    else onDone();
  });
  return () => cancelAnimationFrame(frame);
}
