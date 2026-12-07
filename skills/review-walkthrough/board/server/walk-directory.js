// @ts-check
// The walk directory: the two small files the agent writes and the page reads.

import { chmod, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const SCENE_FILE = "scene.txt";
const STEP_FILE = "step.txt";
const OWNER_ONLY = 0o700;

export class WalkDirectory {
  /** @param {string} directory */
  constructor(directory) {
    this.directory = directory;
    this.sceneFile = join(directory, SCENE_FILE);
    this.stepFile = join(directory, STEP_FILE);
  }

  /**
   * @param {string | undefined} directory the walk to reuse; a private one is made when left out
   * @returns {Promise<WalkDirectory>} holding a scene file and a step file, empty unless already written
   */
  static async at(directory) {
    const walk = new WalkDirectory(directory ? await reused(directory) : await madePrivate());
    await Promise.all([createIfMissing(walk.sceneFile), createIfMissing(walk.stepFile)]);
    return walk;
  }

  scene() { return textOf(this.sceneFile); }
  step() { return textOf(this.stepFile); }
}

/** @param {string} directory */
async function reused(directory) {
  const path = resolve(directory);
  await mkdir(path, { recursive: true, mode: OWNER_ONLY });
  return path;
}

async function madePrivate() {
  const path = await mkdtemp(join(tmpdir(), "board-walk-"));
  await chmod(path, OWNER_ONLY);
  return path;
}

/** @param {string} path */
async function createIfMissing(path) {
  await writeFile(path, "", { flag: "a" });
}

/** A file the agent removed reads as empty. @param {string} path */
const textOf = path => readFile(path, "utf8").catch((/** @type {NodeJS.ErrnoException} */ error) => {
  if (error.code === "ENOENT") return "";
  throw error;
});
