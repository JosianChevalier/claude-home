// @ts-check
// What the page asks serve.mjs: the scene and the directed step as the agent last wrote them,
// and each module's file whole, in diff form against the base.

import { withChangedWords } from "./word-diff.js";

/** @typedef {import("./types.js").BoardFile} BoardFile */

export const readScene = () => textAt("scene");
export const readStepFile = () => textAt("step");

/**
 * @param {Map<string, string>} paths module name -> path from the repository root
 * @returns {Promise<Map<string, BoardFile>>} by module name; a file the server could not give is left out
 */
export async function readFiles(paths) {
  const read = await Promise.all([...paths].map(async ([module, path]) => ({ module, file: await readFile(path) })));
  return new Map(read.flatMap(({ module, file }) => file ? [[module, file]] : []));
}

/**
 * @param {string} path
 * @returns {Promise<BoardFile | null>}
 */
async function readFile(path) {
  const response = await fetch(`file?path=${encodeURIComponent(path)}`);
  if (!response.ok) {
    console.warn(`board: no file for ${path}: ${await response.text()}`);
    return null;
  }
  const file = /** @type {BoardFile} */ (await response.json());
  return { ...file, lines: withChangedWords(file.lines) };
}

/** @param {string} route */
async function textAt(route) {
  const response = await fetch(route, { cache: "no-store" });
  if (!response.ok) throw new Error(`board: ${route} answered ${response.status}`);
  return response.text();
}
