// @ts-check
// Where, in a whole file, the lines to scroll to sit: the core an open box shows, or the
// declaration of a symbol. Found by matching, never by line number.

import { declarationKeywords } from "../language.js";

/** @typedef {import("./types.js").FileLine} FileLine */
/** @typedef {import("./types.js").LineRange} LineRange */

const SIGNS = { add: "+", del: "-", ctx: " " };

/**
 * @param {FileLine[]} lines
 * @param {string[]} hunk the core lines as written under `open`
 * @returns {LineRange | null}
 */
export function findCore(lines, hunk) {
  const signed = lines.map(line => SIGNS[line.kind] + line.code);
  for (let first = 0; first + hunk.length <= signed.length; first++)
    if (hunk.every((line, offset) => sameLine(line, signed[first + offset]))) return { first, count: hunk.length };
  return null;
}

const sameLine = (/** @type {string} */ a, /** @type {string} */ b) =>
  a[0] === b[0] && a.slice(1).trim() === b.slice(1).trim();

/**
 * @param {FileLine[]} lines
 * @param {string} symbol a name, or `Owner.member`: the member is looked for after its owner
 * @returns {LineRange | null} the declaration, down to where it ends
 */
export function findSymbol(lines, symbol) {
  const path = symbol.split("."), member = /** @type {string} */ (path.at(-1));
  const searchFrom = path.length > 1 ? Math.max(0, declarationOf(path[0], lines, 0)) : 0;
  const first = declarationOf(member, lines, searchFrom);
  if (first < 0) return null;
  return { first, count: endOfDeclaration(lines, first) - first };
}

/**
 * @param {string} name
 * @param {FileLine[]} lines
 * @param {number} searchFrom
 */
function declarationOf(name, lines, searchFrom) {
  const declaration = new RegExp(`\\b(${declarationKeywords.join("|")})\\s+(\\w+\\.)?${escaped(name)}\\b`);
  return lines.findIndex((line, index) => index >= searchFrom && declaration.test(line.code));
}

/**
 * @param {FileLine[]} lines
 * @param {number} first
 */
function endOfDeclaration(lines, first) {
  return lines[first].code.includes("{") ? afterClosingBrace(lines, first) : afterDeeperIndent(lines, first);
}

/**
 * @param {FileLine[]} lines
 * @param {number} first
 */
function afterClosingBrace(lines, first) {
  let depth = 0;
  for (let index = first; index < lines.length; index++) {
    depth += count(lines[index].code, "{") - count(lines[index].code, "}");
    if (depth <= 0) return index + 1;
  }
  return first + 1;
}

/**
 * @param {FileLine[]} lines
 * @param {number} first
 */
function afterDeeperIndent(lines, first) {
  const base = indentOf(lines[first].code);
  let end = first + 1;
  while (end < lines.length && lines[end].code.trim() && indentOf(lines[end].code) > base) end++;
  return end;
}

const count = (/** @type {string} */ text, /** @type {string} */ character) => text.split(character).length - 1;
const indentOf = (/** @type {string} */ code) => code.length - code.trimStart().length;
const escaped = (/** @type {string} */ name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
