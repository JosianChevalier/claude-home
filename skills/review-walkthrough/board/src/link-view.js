// @ts-check
// Links as arrows curving through their label.

import { edgePoint, linkMiddle } from "./geometry.js";
import { isLabelled } from "./layout.js";
import { svg } from "./svg.js";

/** @typedef {import("./types.js").PlacedLink} PlacedLink */
/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./geometry.js").Rectangle} Rectangle */

/**
 * @param {Element} layer
 * @param {(PlacedLink & { opacity: number })[]} links
 * @param {(name: string) => Rectangle | undefined} boxNamed where each box stands right now
 */
export function drawLinks(layer, links, boxNamed) {
  layer.replaceChildren();
  for (const link of links) {
    const from = boxNamed(link.from), to = boxNamed(link.to);
    if (!from || !to || link.opacity <= 0) continue;
    const [middleX, middleY] = linkMiddle(from, to);
    const label = { x: middleX + link.offset[0], y: middleY + link.offset[1] };
    const curve = curveThrough(edgePoint(from, label), label, edgePoint(to, label));
    svg("path", { class: "link", d: curve, opacity: link.opacity, "marker-end": "url(#arrow)" }, layer);
    if (isLabelled(link)) svg("text", { class: "link-label", ...label, opacity: link.opacity }, layer).textContent = link.label ?? "";
  }
}

/**
 * @param {Point} from
 * @param {{ x: number, y: number }} via
 * @param {Point} to
 * @returns {string} the quadratic curve from → to passing through via halfway
 */
function curveThrough(from, via, to) {
  const control = [2 * via.x - (from[0] + to[0]) / 2, 2 * via.y - (from[1] + to[1]) / 2];
  return `M${from} Q${control} ${to}`;
}
