// @ts-check
// Text measured as the browser will draw it: boxes and labels are sized before they are drawn.

/** @type {CanvasRenderingContext2D | null} */
let ruler = null;

/**
 * @param {string} text
 * @param {string} font a CSS font, the one style.css gives that text
 */
export function textWidth(text, font) {
  ruler ??= /** @type {CanvasRenderingContext2D} */ (document.createElement("canvas").getContext("2d"));
  ruler.font = font;
  return ruler.measureText(text).width;
}
