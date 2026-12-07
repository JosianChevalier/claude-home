// @ts-check
// Code lines coloured as GitHub draws them. The keywords are the language's own: ../language.js.

import { keywords } from "../language.js";

/** @typedef {import("./types.js").CharacterRange} CharacterRange */
/** @typedef {CharacterRange & { colour: string }} ColouredRange */
/** @typedef {{ text: string, colour?: string, marked: boolean }} Piece */

const COMMENT = String.raw`(?<comment>\/\/.*|\/\*.*|^\s*\*.*)`;
const STRING = String.raw`(?<string>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)')`;
const NUMBER = String.raw`(?<number>\b\d[\d_.]*\b)`;
const ANNOTATION = String.raw`(?<annotation>@\w+)`;
const CALL = String.raw`(?<call>[A-Za-z_]\w*)(?=\s*\()`;
const WORD = String.raw`(?<word>[A-Za-z_]\w*)`;
const TOKEN = new RegExp([COMMENT, STRING, NUMBER, ANNOTATION, CALL, WORD].join("|"), "g");

// The colours are CSS classes of style.css.
const COLOUR = { comment: "cm", string: "st", number: "nu", keyword: "kw", call: "fn", type: "ty" };

/**
 * The line cut wherever a colour or a mark starts or stops.
 * @param {string} code
 * @param {CharacterRange[]} [marks] the changed words
 * @returns {Piece[]}
 */
export function colouredPieces(code, marks = []) {
  const colours = syntaxOf(code);
  const cuts = new Set([0, code.length, ...[...colours, ...marks].flatMap(range => [range.from, range.to])]);
  const stops = [...cuts].sort((a, b) => a - b);
  return stops.slice(0, -1).map((from, index) => {
    const to = stops[index + 1];
    return { text: code.slice(from, to), colour: covering(colours, from, to)?.colour, marked: Boolean(covering(marks, from, to)) };
  });
}

/**
 * @param {string} code
 * @returns {ColouredRange[]}
 */
function syntaxOf(code) {
  return [...code.matchAll(TOKEN)].flatMap(match => {
    const colour = colourOf(/** @type {Record<string, string | undefined>} */ (match.groups));
    return colour ? [{ from: match.index, to: match.index + match[0].length, colour }] : [];
  });
}

/** @param {Record<string, string | undefined>} token */
function colourOf({ comment, string, number, annotation, call, word }) {
  if (comment) return COLOUR.comment;
  if (string) return COLOUR.string;
  if (number) return COLOUR.number;
  if (annotation) return COLOUR.keyword;
  if (keywords.has(call ?? word ?? "")) return COLOUR.keyword;
  if (call) return COLOUR.call;
  if (/^[A-Z]/.test(word ?? "")) return COLOUR.type;
  return null;
}

/**
 * @template {CharacterRange} Range
 * @param {Range[]} ranges
 * @param {number} from
 * @param {number} to
 */
const covering = (ranges, from, to) => ranges.find(range => range.from <= from && to <= range.to);
