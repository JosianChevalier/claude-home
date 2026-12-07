// @ts-check
// One module's box on the board: its card, name, step chips, the code it opens on, the button to
// the whole file, and for a context box the menu a click opens.

import {
  BUTTON_HEIGHT, CODE_FONT, HEAD_HEIGHT, LINE_HEIGHT, PADDING,
  buttonWidth, wholeFileButtonWidth, wholeFileLabel,
} from "./box-metrics.js";
import { setAttributes, setVisible, svg } from "./svg.js";
import { colouredPieces } from "./syntax.js";
import { textWidth } from "./text-width.js";
import { signedLine, withChangedWords } from "./word-diff.js";

/** @typedef {import("./types.js").PlacedBox} PlacedBox */
/** @typedef {import("./types.js").BoardFile} BoardFile */
/**
 * How a box stands at one instant of a transition.
 * @typedef {{ x: number, y: number, width: number, height: number, opacity: number, scale: number, codeOpacity: number }} Pose
 */
/**
 * What a click on the board asks for.
 * @typedef {object} BoardActions
 * @property {(step: number) => void} goToStep
 * @property {(module: string, hunk: string[]) => void} showCore the module's whole file, on the core lines its box shows
 * @property {(module: string, symbol: string) => void} showSymbol the module's whole file, on a symbol
 */

export const GONE_SCALE = .7;
const GLOW_MARGIN = 14;
const CHIP_RADIUS = 13;
const CHIP_STEP = 2 * CHIP_RADIUS + 6;
const BUTTON_CORNER = 6;
const BUTTON_TEXT_INSET = 10;
const MENU_LABEL = "show code ⤢";
const MENU_DROP = 14;
const NAME_LIFT_ABOVE_MENU = 12;
const WORD_MARK_CORNER = 3;
const SIGN_COLUMNS = 2;
const SIGNS = { add: "+", del: "−", ctx: "" };

export class BoxView {
  /** @type {PlacedBox["role"]} */ role = "context";
  /** @type {string | undefined} */ symbol;
  /** @type {number[]} */ steps = [];
  /** @type {string[] | undefined} */ hunk;
  /** @type {BoardFile | undefined} */ file;
  /** @type {SVGElement[]} */ lineBackgrounds = [];
  currentStep = 0;
  faded = false;
  menuOpen = false;

  /**
   * @param {PlacedBox} placed
   * @param {Element} layer
   * @param {BoardActions} actions
   */
  constructor(placed, layer, actions) {
    this.name = placed.name;
    this.actions = actions;
    /** @type {Pose} */
    this.pose = { x: placed.x, y: placed.y, width: placed.width, height: placed.height, opacity: 0, scale: GONE_SCALE, codeOpacity: 0 };
    this.group = svg("g", { class: "node" }, layer);
    this.glow = svg("rect", { class: "hl" }, this.group);
    this.card = svg("rect", { class: "box" }, this.group);
    this.title = svg("text", { class: "name" }, this.group);
    this.code = svg("g", { class: "code" }, this.group);
    this.chips = svg("g", { class: "chips" }, this.group);
    this.wholeFileButton = button("more", this.group);
    this.menu = button("menu", this.group);
    this.title.textContent = placed.name;
    this.fillMenu();
    this.group.onclick = event => this.clicked(event);
    this.wholeFileButton.onclick = event => { event.stopPropagation(); this.showWholeFile(); };
  }

  get isOpen() { return this.hunk !== undefined; }
  get hasMenu() { return this.role === "context" && Boolean(this.symbol) && Boolean(this.file); }
  get isClickable() { return this.steps.length > 0 || this.hasMenu; }

  /**
   * What the box is at a step; `strike` then says where and how big.
   * @param {PlacedBox} placed
   * @param {{ currentStep: number, file: BoardFile | undefined, isNew: boolean, faded: boolean }} at
   */
  present(placed, { currentStep, file, isNew, faded }) {
    Object.assign(this, { role: placed.role, symbol: placed.symbol, steps: placed.chips, hunk: placed.hunk, currentStep, file, faded });
    setVisible(this.glow, isNew);
    this.fillChips();
    this.fillWholeFileButton();
    if (placed.hunk) this.fillCode(placed.hunk);
    this.group.setAttribute("class", this.cssClass());
  }

  /** @param {Pose} pose */
  strike(pose) {
    this.pose = pose;
    this.render();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    this.render();
  }

  closeMenu() {
    if (this.menuOpen) this.toggleMenu();
  }

  showWholeFile() {
    if (this.hunk) this.actions.showCore(this.name, this.hunk);
  }

  showSymbol() {
    if (this.symbol) this.actions.showSymbol(this.name, this.symbol);
  }

  forgetCodeUnlessOpen() {
    if (!this.isOpen) this.code.replaceChildren();
  }

  remove() {
    this.group.remove();
  }

  /**
   * A box goes to the first step about it, unless the current step is already about it; a box no
   * step is about opens its menu, if it has code to show; the open code inside a box is read, not clicked.
   * @param {MouseEvent} event
   */
  clicked(event) {
    const target = /** @type {Node} */ (event.target);
    if (this.code.contains(target)) return;
    if (this.steps.length) return this.goToFirstStepAboutIt();
    if (!this.hasMenu) return;
    // The board closes every menu on a click that reaches it.
    event.stopPropagation();
    if (this.menu.contains(target)) this.showSymbol();
    else this.toggleMenu();
  }

  goToFirstStepAboutIt() {
    if (!this.steps.includes(this.currentStep)) this.actions.goToStep(this.steps[0]);
  }

  cssClass() {
    return ["node", this.role, this.isClickable && "clickable", this.isOpen && "open", this.faded && "faded"]
      .filter(Boolean).join(" ");
  }

  /** A row along the box's top edge, ending at its right corner, the first step leftmost. */
  fillChips() {
    const lastIndex = this.steps.length - 1;
    this.chips.replaceChildren(...this.steps.map((step, index) => this.chip(step, (index - lastIndex) * CHIP_STEP)));
  }

  /**
   * @param {number} step
   * @param {number} x
   */
  chip(step, x) {
    const chip = svg("g", { class: step === this.currentStep ? "chip current" : "chip", transform: `translate(${x},0)` });
    svg("circle", { r: CHIP_RADIUS }, chip);
    svg("text", {}, chip).textContent = String(step);
    chip.onclick = event => { event.stopPropagation(); this.actions.goToStep(step); };
    return chip;
  }

  fillWholeFileButton() {
    labelOf(this.wholeFileButton).textContent = wholeFileLabel(this.file);
    setAttributes(backOf(this.wholeFileButton), { width: wholeFileButtonWidth(this.file) });
  }

  fillMenu() {
    const width = buttonWidth(MENU_LABEL);
    setAttributes(backOf(this.menu), { x: -width / 2, width });
    setAttributes(labelOf(this.menu), { x: 0, "text-anchor": "middle" });
    labelOf(this.menu).textContent = MENU_LABEL;
  }

  /** @param {string[]} hunk */
  fillCode(hunk) {
    const characterWidth = textWidth("M", CODE_FONT), codeLeft = PADDING + SIGN_COLUMNS * characterWidth;
    this.code.replaceChildren();
    this.lineBackgrounds = [];
    withChangedWords(hunk.map(signedLine)).forEach(({ kind, code, marks = [] }, index) => {
      const top = HEAD_HEIGHT + index * LINE_HEIGHT, middle = top + LINE_HEIGHT / 2;
      if (kind !== "ctx") this.lineBackgrounds.push(svg("rect", { class: `bg-${kind}`, x: 1, y: top, height: LINE_HEIGHT }, this.code));
      for (const mark of marks)
        svg("rect", {
          class: `mk-${kind}`, rx: WORD_MARK_CORNER,
          x: codeLeft + mark.from * characterWidth, y: top + 1,
          width: (mark.to - mark.from) * characterWidth, height: LINE_HEIGHT - 2,
        }, this.code);
      svg("text", { class: `sign ${kind}`, x: PADDING, y: middle }, this.code).textContent = SIGNS[kind];
      const text = svg("text", { x: codeLeft, y: middle }, this.code);
      for (const piece of colouredPieces(code))
        svg("tspan", piece.colour ? { class: piece.colour } : {}, text).textContent = piece.text;
    });
  }

  /** Card, glow, name, code, chips and buttons follow the live pose. */
  render() {
    const { x, y, width, height, opacity, scale, codeOpacity } = this.pose;
    const left = -width / 2, top = -height / 2;
    setAttributes(this.group, { transform: `translate(${x},${y}) scale(${scale})`, opacity });
    setAttributes(this.card, { x: left, y: top, width, height });
    setAttributes(this.glow, { x: left - GLOW_MARGIN, y: top - GLOW_MARGIN, width: width + 2 * GLOW_MARGIN, height: height + 2 * GLOW_MARGIN });
    setAttributes(this.title, { y: this.nameHeight(top) });
    for (const background of this.lineBackgrounds) setAttributes(background, { width: Math.max(0, width - 2) });
    setAttributes(this.code, { transform: `translate(${left},${top})`, opacity: codeOpacity });
    setAttributes(this.chips, { transform: `translate(${width / 2},${top})` });
    setVisible(this.menu, this.menuOpen && !this.isOpen);
    setAttributes(this.menu, { transform: `translate(0,${MENU_DROP})` });
    setVisible(this.wholeFileButton, this.isOpen && Boolean(this.file));
    setAttributes(this.wholeFileButton, {
      transform: `translate(${width / 2 - PADDING - wholeFileButtonWidth(this.file)},${top + HEAD_HEIGHT / 2})`,
      opacity: codeOpacity,
    });
    this.wholeFileButton.style.pointerEvents = codeOpacity > .5 ? "" : "none";
  }

  /** @param {number} top */
  nameHeight(top) {
    if (this.isOpen) return top + HEAD_HEIGHT / 2;
    return this.menuOpen ? -NAME_LIFT_ABOVE_MENU : 0;
  }
}

/**
 * @param {string} cssClass
 * @param {Element} parent
 */
function button(cssClass, parent) {
  const group = svg("g", { class: cssClass }, parent);
  svg("rect", { rx: BUTTON_CORNER, height: BUTTON_HEIGHT, y: -BUTTON_HEIGHT / 2 }, group);
  svg("text", { x: BUTTON_TEXT_INSET }, group);
  return group;
}

const backOf = (/** @type {SVGElement} */ button) => /** @type {SVGElement} */ (button.querySelector("rect"));
const labelOf = (/** @type {SVGElement} */ button) => /** @type {SVGElement} */ (button.querySelector("text"));
