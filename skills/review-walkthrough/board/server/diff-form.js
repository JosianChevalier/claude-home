// @ts-check
// A file whole, in diff form: every line of it, each marked added, removed or context, numbered
// on both sides.

/** @typedef {import("../src/types.js").FileLine} FileLine */
/** @typedef {import("../src/types.js").LineKind} LineKind */

const HUNK_HEADER = "@@";
const NO_NEWLINE_NOTE = "\\";
const KINDS = /** @type {Record<string, LineKind>} */ ({ "+": "add", "-": "del" });

/** Enough context lines for `git diff -U` to give any file whole, as one hunk. */
export const WHOLE_FILE_CONTEXT = 1_000_000;

export const hasChanges = (/** @type {string} */ unifiedDiff) => linesOf(unifiedDiff).some(isHunkHeader);

/**
 * @param {string} unifiedDiff of one file, with enough context to hold it whole
 * @returns {FileLine[]}
 */
export function diffForm(unifiedDiff) {
  const lines = linesOf(unifiedDiff);
  const body = lines.slice(lines.findIndex(isHunkHeader) + 1).filter(line => !line.startsWith(NO_NEWLINE_NOTE));
  return numbered(body.map(line => ({ kind: KINDS[line[0]] ?? "ctx", code: line.slice(1) })));
}

/**
 * @param {string} text
 * @param {LineKind} kind "ctx" for an unchanged file, "add" for one the base does not have
 * @returns {FileLine[]}
 */
export const wholeFile = (text, kind) => numbered(linesOf(text).map(code => ({ kind, code })));

/**
 * @param {{ kind: LineKind, code: string }[]} lines
 * @returns {FileLine[]}
 */
function numbered(lines) {
  let old = 0, now = 0;
  return lines.map(({ kind, code }) => ({
    kind,
    code,
    old: kind === "add" ? null : ++old,
    now: kind === "del" ? null : ++now,
  }));
}

const isHunkHeader = (/** @type {string} */ line) => line.startsWith(HUNK_HEADER);

/** @param {string} text */
function linesOf(text) {
  const lines = text.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines;
}
