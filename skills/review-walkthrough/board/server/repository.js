// @ts-check
// The reviewed repository: each of its files whole, the working tree in diff form against a base.

import { execFile } from "node:child_process";
import { readFile, realpath } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
import { WHOLE_FILE_CONTEXT, diffForm, hasChanges, wholeFile } from "./diff-form.js";

/** @typedef {import("../src/types.js").BoardFile} BoardFile */
/**
 * @typedef {{ result: "FOUND", file: BoardFile }
 *   | { result: "OUTSIDE_REPOSITORY" }
 *   | { result: "NOT_FOUND" }} FileOutcome
 */

const run = promisify(execFile);
const GIT_OUTPUT_LIMIT = 256 * 1024 * 1024;

export class Repository {
  /**
   * @param {string} root
   * @param {string} base a commit: the diff is the working tree against it
   */
  constructor(root, base) {
    this.root = root;
    this.base = base;
  }

  /**
   * @param {string} directory inside the repository
   * @param {string} base any git ref
   * @returns {Promise<Repository>} rejects when the directory is in no repository or the ref names no commit
   */
  static async around(directory, base) {
    const root = (await git(directory, ["rev-parse", "--show-toplevel"])).trim();
    const commit = (await git(root, ["rev-parse", "--verify", "--end-of-options", `${base}^{commit}`])).trim();
    return new Repository(await realpath(root), commit);
  }

  /**
   * @param {string} requested a path from the repository root
   * @returns {Promise<FileOutcome>}
   */
  async file(requested) {
    const path = await this.pathInside(requested);
    if (!path) return { result: "OUTSIDE_REPOSITORY" };
    const lines = await this.changedLines(path) ?? await this.unchangedOrNewLines(path);
    return lines ? { result: "FOUND", file: { path, lines } } : { result: "NOT_FOUND" };
  }

  /**
   * @param {string} requested
   * @returns {Promise<string | null>} the path from the root, null when it leaves the repository
   */
  async pathInside(requested) {
    const lexical = resolve(this.root, requested);
    const real = await realpath(lexical).catch(() => lexical);
    const fromRoot = relative(this.root, real);
    const leaves = fromRoot === "" || fromRoot === ".." || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot);
    return leaves ? null : relative(this.root, lexical);
  }

  /** @param {string} path */
  async changedLines(path) {
    const diff = await git(this.root, [
      "--literal-pathspecs", "diff", "--no-color", "--no-ext-diff", `-U${WHOLE_FILE_CONTEXT}`, this.base, "--", path,
    ]);
    return hasChanges(diff) ? diffForm(diff) : null;
  }

  /** @param {string} path */
  async unchangedOrNewLines(path) {
    const text = await readFile(resolve(this.root, path), "utf8").catch(() => null);
    if (text === null) return null;
    return wholeFile(text, await this.baseHas(path) ? "ctx" : "add");
  }

  /** @param {string} path */
  baseHas(path) {
    const inBase = `${this.base}:${path.split(sep).join("/")}`;
    return git(this.root, ["cat-file", "-e", inBase]).then(() => true, () => false);
  }
}

/**
 * @param {string} directory
 * @param {string[]} parameters
 */
async function git(directory, parameters) {
  const { stdout } = await run("git", parameters, { cwd: directory, maxBuffer: GIT_OUTPUT_LIMIT });
  return stdout;
}
