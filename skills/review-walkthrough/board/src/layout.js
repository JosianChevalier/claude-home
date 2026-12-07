// @ts-check
// Each box starts on its wish and each link label on its link's middle, then the solver settles
// them together: a label is a light body that gives way to the boxes.

import { boxSize } from "./box-metrics.js";
import { linkMiddle } from "./geometry.js";
import { settle } from "./solver.js";
import { textWidth } from "./text-width.js";

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").Module} Module */
/** @typedef {import("./types.js").Link} Link */
/** @typedef {import("./types.js").PlacedLink} PlacedLink */
/** @typedef {import("./types.js").BoardFile} BoardFile */
/** @typedef {import("./solver.js").Body} Body */
/** @typedef {Body & { name: string }} BoxBody */
/** @typedef {Body & { link: Link, from: BoxBody, to: BoxBody }} LabelBody */

const BOX_MARGIN = 44;
const LABEL_MARGIN = 12;
const LABEL_DENSITY = .05;
const LABEL_FONT = "14px system-ui, sans-serif";
const LABEL_HEIGHT = 22;
const LABEL_PADDING = 6;

/**
 * @param {Map<string, BoardFile>} files by module name: an open box makes room for its whole-file button
 * @returns {import("./walk.js").LayOut}
 */
export const layoutWith = files => (modules, links, wishes, open) => {
  const boxes = [...modules.keys()].map(name =>
    boxBody(name, /** @type {Point} */ (wishes.get(name)), boxSize(name, open.get(name), files.get(name))));
  const labels = labelBodies(links.filter(isLabelled), boxes);
  settle([...boxes, ...labels]);
  return {
    boxes: boxes.map(({ name, x, y, width, height }) => {
      const { zone, role, symbol } = /** @type {Module} */ (modules.get(name));
      return { name, x, y, width, height, zone, role, symbol, hunk: open.get(name), chips: [] };
    }),
    links: [...labels.map(linkWithSettledLabel), ...links.filter(link => !isLabelled(link)).map(straightLink)],
  };
};

export const isLabelled = (/** @type {Link} */ link) => link.label !== undefined;

/**
 * @param {string} name
 * @param {Point} wish
 * @param {{ width: number, height: number }} size
 * @returns {BoxBody}
 */
const boxBody = (name, wish, size) => ({ name, ...size, wish: () => wish, density: 1, margin: BOX_MARGIN, x: 0, y: 0 });

/**
 * @param {Link[]} links
 * @param {BoxBody[]} boxes
 * @returns {LabelBody[]}
 */
function labelBodies(links, boxes) {
  const byName = new Map(boxes.map(box => [box.name, box]));
  return links.map(link => {
    const from = /** @type {BoxBody} */ (byName.get(link.from)), to = /** @type {BoxBody} */ (byName.get(link.to));
    return {
      link, from, to,
      width: textWidth(link.label ?? "", LABEL_FONT) + 2 * LABEL_PADDING,
      height: LABEL_HEIGHT,
      wish: () => linkMiddle(from, to),
      density: LABEL_DENSITY,
      margin: LABEL_MARGIN,
      x: 0, y: 0,
    };
  });
}

/**
 * The label kept as an offset from its link's middle, so it rides along as the boxes move.
 * @param {LabelBody} label
 * @returns {PlacedLink}
 */
function linkWithSettledLabel(label) {
  const [middleX, middleY] = linkMiddle(label.from, label.to);
  return { ...label.link, offset: [label.x - middleX, label.y - middleY] };
}

/** @returns {PlacedLink} */
const straightLink = (/** @type {Link} */ link) => ({ ...link, offset: [0, 0] });
