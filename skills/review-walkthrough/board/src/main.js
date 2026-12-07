// @ts-check
// The board: a whiteboard the agent drives. Every second it re-reads the scene and the directed
// step the agent wrote; the reviewer only walks the steps.

import { grammar } from "../grammar.js";
import { BoardView } from "./board-view.js";
import { directedMove, directedStep } from "./direction.js";
import { FileSheet } from "./file-sheet.js";
import { readHash } from "./hash.js";
import { layoutWith } from "./layout.js";
import { Navigation } from "./navigation.js";
import { filePaths, parseScene } from "./scene.js";
import { readFiles, readScene, readStepFile } from "./server.js";
import { walkStates } from "./walk.js";

const POLL_MS = 1000;

const sheet = new FileSheet(/** @type {HTMLElement} */ (document.getElementById("file")));
const board = new BoardView(/** @type {Element} */ (document.getElementById("board")), grammar, {
  goToStep: step => navigation.go(step),
  showCore: (module, hunk) => sheet.showCore(module, hunk),
  showSymbol: (module, symbol) => sheet.showSymbol(module, symbol),
});
const navigation = new Navigation(board, sheet);

/** @type {string | null} */
let shownScene = null;
/** @type {number | null} */
let lastDirected = null;

async function refresh() {
  const [scene, stepFile] = await Promise.all([readScene(), readStepFile()]);
  const directed = directedStep(stepFile);
  const move = directedMove(lastDirected, directed);
  if (scene !== shownScene) await showScene(scene, move);
  else if (move !== null) navigation.go(move);
  lastDirected = directed;
}

/**
 * @param {string} scene
 * @param {number | null} move where the agent directs the board, if it just did
 */
async function showScene(scene, move) {
  const isFirstLook = shownScene === null;
  const steps = parseScene(scene);
  const files = await readFiles(filePaths(steps));
  sheet.files = files;
  const states = walkStates(steps, grammar, layoutWith(files));
  if (isFirstLook) openWalk(states, files, move);
  else navigation.walk(states, files, { step: move ?? navigation.position, instant: false });
  shownScene = scene;
}

/**
 * The agent's directed step wins over the address; the address holds when the agent wrote none.
 * @param {import("./types.js").State[]} states
 * @param {Map<string, import("./types.js").BoardFile>} files
 * @param {number | null} directed
 */
function openWalk(states, files, directed) {
  const { step, flag } = readHash();
  navigation.walk(states, files, { step: directed ?? step, instant: true });
  board.openAtLoad(flag);
}

async function poll() {
  try {
    await refresh();
  } catch (error) {
    // The server may be away for a moment: the board keeps what it shows and looks again.
    console.warn(error);
  }
  setTimeout(poll, POLL_MS);
}

poll();
