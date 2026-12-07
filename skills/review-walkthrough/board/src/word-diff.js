// @ts-check
// Between a removed line and the added line that replaces it, the words that changed.

/** @typedef {import("./types.js").CharacterRange} CharacterRange */
/** @typedef {import("./types.js").LineKind} LineKind */

const SIGN_KINDS = /** @type {Record<string, LineKind>} */ ({ "+": "add", "-": "del" });
const SIGN_WIDTH = 2;

/**
 * A line as written under `open`: a sign column (`+`, `-` or blank), a space, the code.
 * @param {string} signed
 * @returns {{ kind: LineKind, code: string, marks?: CharacterRange[] }}
 */
export const signedLine = signed => ({ kind: SIGN_KINDS[signed[0]] ?? "ctx", code: signed.slice(SIGN_WIDTH) });

/**
 * @template {{ kind: LineKind, code: string, marks?: CharacterRange[] }} Line
 * @param {Line[]} lines
 * @returns {Line[]} the lines, each replaced one carrying the ranges of its changed words
 */
export function withChangedWords(lines) {
  const marked = lines.map(line => ({ ...line }));
  for (const [removed, added] of replacements(lines)) {
    const changed = changedWords(lines[removed].code, lines[added].code);
    if (!changed) continue;
    marked[removed].marks = changed.before;
    marked[added].marks = changed.after;
  }
  return marked;
}

/**
 * Each run of removed lines pairs, line by line, with the run of added lines right after it.
 * @param {{ kind: LineKind }[]} lines
 * @returns {[number, number][]} [removed index, added index]
 */
function replacements(lines) {
  /** @type {[number, number][]} */
  const pairs = [];
  let index = 0;
  while (index < lines.length) {
    if (lines[index].kind !== "del") { index++; continue; }
    const removedEnd = endOfRun(lines, index, "del");
    const addedEnd = endOfRun(lines, removedEnd, "add");
    const paired = Math.min(removedEnd - index, addedEnd - removedEnd);
    for (let k = 0; k < paired; k++) pairs.push([index + k, removedEnd + k]);
    index = addedEnd;
  }
  return pairs;
}

/**
 * @param {{ kind: LineKind }[]} lines
 * @param {number} start
 * @param {LineKind} kind
 */
function endOfRun(lines, start, kind) {
  let end = start;
  while (end < lines.length && lines[end].kind === kind) end++;
  return end;
}

/**
 * @param {string} before
 * @param {string} after
 * @returns {{ before: CharacterRange[], after: CharacterRange[] } | null}
 *   null when the lines share too little for the marks to help
 */
export function changedWords(before, after) {
  const beforeTokens = tokensOf(before), afterTokens = tokensOf(after);
  const common = commonLengths(beforeTokens, afterTokens);
  const shareTooLittle = 2 * common[0][0] < Math.max(beforeTokens.length, afterTokens.length);
  return shareTooLittle ? null : changedRanges(beforeTokens, afterTokens, common);
}

const tokensOf = (/** @type {string} */ line) => line.match(/\w+|\s+|[^\w\s]/g) ?? [];

/**
 * @param {string[]} a
 * @param {string[]} b
 * @returns {number[][]} at [i][j], the length of the longest common subsequence of a from i and b from j
 */
function commonLengths(a, b) {
  const lengths = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      lengths[i][j] = a[i] === b[j] ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
  return lengths;
}

/**
 * @param {string[]} beforeTokens
 * @param {string[]} afterTokens
 * @param {number[][]} common
 */
function changedRanges(beforeTokens, afterTokens, common) {
  const before = new MarkedLine(), after = new MarkedLine();
  let i = 0, j = 0;
  while (i < beforeTokens.length || j < afterTokens.length) {
    const bothLeft = i < beforeTokens.length && j < afterTokens.length;
    const onlyAfterLeft = i === beforeTokens.length;
    if (bothLeft && beforeTokens[i] === afterTokens[j]) { before.keep(beforeTokens[i++]); after.keep(afterTokens[j++]); }
    else if (j < afterTokens.length && (onlyAfterLeft || common[i][j + 1] >= common[i + 1][j])) after.change(afterTokens[j++]);
    else before.change(beforeTokens[i++]);
  }
  return { before: before.ranges, after: after.ranges };
}

/** A line read token by token, remembering which stretches changed. */
class MarkedLine {
  /** @type {CharacterRange[]} */ ranges = [];
  position = 0;

  /** @param {string} token */
  keep(token) {
    this.position += token.length;
  }

  /** @param {string} token */
  change(token) {
    const last = this.ranges.at(-1), end = this.position + token.length;
    if (last && last.to === this.position) last.to = end;
    else this.ranges.push({ from: this.position, to: end });
    this.position = end;
  }
}
