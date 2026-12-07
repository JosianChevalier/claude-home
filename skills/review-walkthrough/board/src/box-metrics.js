// @ts-check
// How big a box is, closed or open on its code. The fonts repeat style.css: text is measured
// here before it is drawn there.

import { textWidth } from "./text-width.js";

/** @typedef {import("./types.js").BoardFile} BoardFile */

export const NAME_FONT = "600 20px system-ui, sans-serif";
export const CODE_FONT = "15px ui-monospace, Menlo, monospace";
export const BUTTON_FONT = "13px system-ui, sans-serif";

export const HEAD_HEIGHT = 48;
export const LINE_HEIGHT = 22;
export const PADDING = 18;
export const BUTTON_HEIGHT = 26;
const CLOSED_HEIGHT = 64;
const CLOSED_MIN_WIDTH = 150;
const NAME_ROOM = 56;
const HEAD_ROOM = 24;
const BUTTON_ROOM = 20;

/**
 * @param {string} name
 * @param {string[] | undefined} hunk the core lines when the box is open
 * @param {BoardFile | undefined} file
 */
export function boxSize(name, hunk, file) {
  const closedWidth = Math.max(CLOSED_MIN_WIDTH, textWidth(name, NAME_FONT) + NAME_ROOM);
  if (!hunk) return { width: closedWidth, height: CLOSED_HEIGHT };
  const codeWidth = Math.max(0, ...hunk.map(line => textWidth(line, CODE_FONT))) + 2 * PADDING;
  return {
    width: Math.max(closedWidth, codeWidth, headWidth(name, file)),
    height: HEAD_HEIGHT + hunk.length * LINE_HEIGHT + PADDING,
  };
}

/** The name stays centred while the whole-file button sits right: room for the button on both sides. */
const headWidth = (/** @type {string} */ name, /** @type {BoardFile | undefined} */ file) =>
  textWidth(name, NAME_FONT) + 2 * (wholeFileButtonWidth(file) + PADDING) + HEAD_ROOM;

export const wholeFileLabel = (/** @type {BoardFile | undefined} */ file) => file ? `⤢ ${file.lines.length} lines` : "";
export const wholeFileButtonWidth = (/** @type {BoardFile | undefined} */ file) => file ? buttonWidth(wholeFileLabel(file)) : 0;
export const buttonWidth = (/** @type {string} */ label) => textWidth(label, BUTTON_FONT) + BUTTON_ROOM;
