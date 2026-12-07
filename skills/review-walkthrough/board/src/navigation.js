// @ts-check
// Where the reviewer is in the walk, and what moves them: the nav bar, the keyboard, a click on
// the board, the agent's directed step.

import { keepInHash } from "./hash.js";

/** @typedef {import("./types.js").State} State */
/** @typedef {import("./types.js").BoardFile} BoardFile */

const MAP = 0;
const NEXT_KEYS = ["ArrowRight", " ", "j", "PageDown"];
const PREVIOUS_KEYS = ["ArrowLeft", "k", "PageUp"];
const MAP_KEYS = ["m", "Home"];

export class Navigation {
  /** @type {State[]} the map, then one state per step */ states = [];
  /** @type {Map<string, BoardFile>} */ files = new Map();
  position = MAP;

  /**
   * @param {import("./board-view.js").BoardView} board
   * @param {import("./file-sheet.js").FileSheet} sheet
   */
  constructor(board, sheet) {
    this.board = board;
    this.sheet = sheet;
    this.mapButton = button("map", () => this.go(MAP));
    this.previousButton = button("prev", () => this.go(this.position - 1));
    this.nextButton = button("next", () => this.go(this.position + 1));
    addEventListener("keydown", event => this.keyPressed(event));
  }

  /**
   * A new walk replaces the one shown.
   * @param {State[]} states
   * @param {Map<string, BoardFile>} files
   * @param {{ step: number, instant: boolean }} landing
   */
  walk(states, files, { step, instant }) {
    this.states = states;
    this.files = files;
    this.go(step, instant);
  }

  /**
   * @param {number} step clamped to the walk
   * @param {boolean} [instant]
   */
  go(step, instant = false) {
    if (!this.states.length) return;
    this.sheet.close();
    this.board.closeMenus();
    this.position = Math.max(MAP, Math.min(this.lastStep, step));
    keepInHash(this.position);
    this.showWhere();
    this.board.show(this.states[this.position], { step: this.position, files: this.files, instant });
  }

  get lastStep() { return this.states.length - 1; }

  showWhere() {
    const onMap = this.position === MAP;
    element("count").textContent = onMap ? "map" : `${this.position} / ${this.lastStep}`;
    element("title").textContent = this.states[this.position].title;
    this.mapButton.disabled = onMap;
    this.previousButton.disabled = onMap;
    this.nextButton.disabled = this.position === this.lastStep;
  }

  /** @param {KeyboardEvent} event */
  keyPressed(event) {
    if (this.sheet.isOpen) return this.keyPressedOverSheet(event.key);
    if (NEXT_KEYS.includes(event.key)) { event.preventDefault(); this.go(this.position + 1); }
    if (PREVIOUS_KEYS.includes(event.key)) { event.preventDefault(); this.go(this.position - 1); }
    if (MAP_KEYS.includes(event.key)) this.go(MAP);
    if (event.key === "End") this.go(this.lastStep);
  }

  /** The sheet scrolls natively with the other keys. @param {string} key */
  keyPressedOverSheet(key) {
    if (key === "Escape") this.sheet.close();
    if (key === "ArrowRight") this.go(this.position + 1);
    if (key === "ArrowLeft") this.go(this.position - 1);
  }
}

/**
 * @param {string} id
 * @param {() => void} onClick
 */
function button(id, onClick) {
  const button = /** @type {HTMLButtonElement} */ (element(id));
  button.onclick = onClick;
  return button;
}

const element = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));
