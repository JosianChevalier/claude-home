// @ts-check
// The scene the agent writes, read into steps. Syntax: see the reference in the skill.

/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Statement} Statement */
/** @typedef {import("./types.js").ModuleStatement} ModuleStatement */

const STEP_MARK = "---";
const NAME = "[\\w-]+";
const OPEN = new RegExp(`^open\\s+(${NAME})$`);
const FILE = new RegExp(`^(${NAME})\\s*=\\s*(.+)$`);
const LINK = new RegExp(`^(${NAME})\\s*>\\s*(${NAME})\\s*(?::\\s*(.+))?$`);
const PLACE = new RegExp(`^(${NAME})\\s*@\\s*(-?[\\d.]+)\\s*,\\s*(-?[\\d.]+)$`);
const MODULE = new RegExp(`^(${NAME})\\s*:?\\s*(.*)$`);
const ROLES = new Set(["heart", "ripple", "context"]);

/**
 * @param {string} text
 * @returns {Step[]}
 */
export function parseScene(text) {
  /** @type {Step[]} */
  const steps = [];
  /** @type {string[] | null} */
  let openBlock = null;
  for (const raw of text.split("\n")) {
    if (openBlock && isIndented(raw)) { openBlock.push(raw); continue; }
    openBlock = null;
    const line = withoutComment(raw);
    if (!line) continue;
    if (line.startsWith(STEP_MARK)) { steps.push(emptyStep(titleOf(line))); continue; }
    const step = steps.at(-1);
    if (!step) continue;
    const opened = line.match(OPEN);
    if (opened) { openBlock = []; step.open.set(opened[1], openBlock); continue; }
    const statement = parseStatement(line);
    if (statement) step.statements.push(statement);
  }
  return steps.map(withoutCommonIndent);
}

/**
 * The file each module stands for, over the whole scene.
 * @param {Step[]} steps
 * @returns {Map<string, string>} module name -> path from the repository root
 */
export function filePaths(steps) {
  const paths = new Map();
  for (const statement of steps.flatMap(step => step.statements))
    if (statement.kind === "file") paths.set(statement.name, statement.path);
  return paths;
}

/**
 * @param {string} line trimmed, without comment
 * @returns {Statement | null} null when the line reads as nothing
 */
export function parseStatement(line) {
  if (line.startsWith("@")) return { kind: "frame", names: words(line.slice(1).replaceAll(",", " ")) };
  if (line.startsWith("-")) return { kind: "remove", name: line.slice(1).trim() };
  const file = line.match(FILE);
  if (file) return { kind: "file", name: file[1], path: file[2].trim() };
  const link = line.match(LINK);
  if (link) return { kind: "link", from: link[1], to: link[2], label: link[3] };
  const place = line.match(PLACE);
  if (place) return { kind: "place", name: place[1], at: [Number(place[2]), Number(place[3])] };
  const module = line.match(MODULE);
  if (module) return moduleStatement(module[1], module[2]);
  return null;
}

/**
 * `zone [lane L] [under M] [role] [~ symbol]`, in any order.
 * @param {string} name
 * @param {string} description
 * @returns {ModuleStatement}
 */
function moduleStatement(name, description) {
  /** @type {ModuleStatement} */
  const statement = { kind: "module", name };
  const tokens = words(description.replace(/~\s*/, "~"));
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index];
    if (token === "lane") statement.lane = tokens[++index];
    else if (token === "under") statement.under = tokens[++index];
    else if (ROLES.has(token)) statement.role = /** @type {import("./types.js").Role} */ (token);
    else if (token.startsWith("~")) statement.symbol = token.slice(1);
    else statement.zone = token;
  }
  return statement;
}

/** @param {Step} step */
function withoutCommonIndent(step) {
  const open = new Map([...step.open].map(([name, block]) => [name, dedented(block)]));
  return { ...step, open };
}

/** @param {string[]} block */
function dedented(block) {
  const commonIndent = Math.min(...block.map(indentOf));
  return block.map(line => line.slice(commonIndent));
}

/** @returns {Step} */
const emptyStep = (/** @type {string} */ title) => ({ title, statements: [], open: new Map() });
const titleOf = (/** @type {string} */ line) => line.slice(STEP_MARK.length).trim();
const isIndented = (/** @type {string} */ raw) => /^\s+\S/.test(raw);
const withoutComment = (/** @type {string} */ raw) => raw.replace(/#.*/, "").trim();
const indentOf = (/** @type {string} */ line) => line.length - line.trimStart().length;
const words = (/** @type {string} */ text) => text.split(/\s+/).filter(Boolean);
