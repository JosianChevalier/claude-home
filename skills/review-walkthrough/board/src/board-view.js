// @ts-check
// The board drawn and moved from one state to the next: boxes glide, grow and fade, links follow,
// the camera travels.

import { animate } from "./animation.js";
import { BoxView, GONE_SCALE } from "./box-view.js";
import { frameOf } from "./camera.js";
import { easeInOutCubic, lerp } from "./geometry.js";
import { drawLinks } from "./link-view.js";
import { boxOpacityIn, linkOpacityIn } from "./spotlight.js";
import { drawZoneLabels } from "./zone-labels.js";

/** @typedef {import("./types.js").State} State */
/** @typedef {import("./types.js").PlacedLink} PlacedLink */
/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").BoardFile} BoardFile */
/** @typedef {import("./box-view.js").Pose} Pose */
/** @typedef {import("./camera.js").ViewBox} ViewBox */
/** @typedef {{ box: BoxView, from: Pose, to: Pose, leaving: boolean }} BoxMove */
/** @typedef {{ link: PlacedLink, opacityFrom: number, opacityTo: number, offsetFrom: Point }} LinkMove */

const TRANSITION_MS = 850;

export class BoardView {
  /** @type {Map<string, BoxView>} */ boxes = new Map();
  /** @type {State | null} */ shown = null;
  /** @type {ViewBox | null} */ viewBox = null;
  cancelTransition = () => {};

  /**
   * @param {Element} root the page's svg, holding the #guides, #links and #nodes layers
   * @param {import("./types.js").Grammar} grammar
   * @param {import("./box-view.js").BoardActions} actions
   */
  constructor(root, grammar, actions) {
    this.root = root;
    this.grammar = grammar;
    this.actions = actions;
    this.zoneLayer = layerOf(root, "guides");
    this.linkLayer = layerOf(root, "links");
    this.boxLayer = layerOf(root, "nodes");
    root.addEventListener("click", () => this.closeMenus());
  }

  /**
   * @param {State} state
   * @param {{ step: number, files: Map<string, BoardFile>, instant: boolean }} at
   */
  show(state, { step, files, instant }) {
    drawZoneLabels(this.zoneLayer, this.grammar, state.layout.boxes);
    const boxMoves = [...this.arrivals(state, step, files), ...this.departures(state)];
    const linkMoves = linkMovesBetween(this.shown, state);
    const frame = frameOf(state), startFrame = this.viewBox ?? frame;
    this.shown = state;
    this.cancelTransition();
    this.cancelTransition = animate(instant ? 0 : TRANSITION_MS, progress => {
      for (const move of boxMoves) move.box.strike(poseBetween(move.from, move.to, progress));
      drawLinks(this.linkLayer, linkMoves.map(linkAt(easeInOutCubic(progress))), name => this.boxes.get(name)?.pose);
      this.lookAt(viewBoxBetween(startFrame, frame, easeInOutCubic(progress)));
    }, () => this.settle(boxMoves));
  }

  closeMenus() {
    for (const box of this.boxes.values()) box.closeMenu();
  }

  /**
   * Opens something as soon as the page loads, for a link or a headless screenshot.
   * @param {string} flag "f" the open box's whole file; "m" a context box's menu; "c" its code
   */
  openAtLoad(flag) {
    const boxes = [...this.boxes.values()];
    const contextBox = boxes.find(box => box.role === "context" && box.symbol);
    if (flag === "f") boxes.find(box => box.isOpen)?.showWholeFile();
    if (flag === "m") contextBox?.toggleMenu();
    if (flag === "c") contextBox?.showSymbol();
  }

  /**
   * @param {State} state
   * @param {number} step
   * @param {Map<string, BoardFile>} files
   * @returns {BoxMove[]}
   */
  arrivals(state, step, files) {
    const opacityOf = boxOpacityIn(state);
    return state.layout.boxes.map(placed => {
      const box = this.boxes.get(placed.name) ?? this.newBox(placed);
      const opacity = opacityOf(placed.name), opening = Boolean(placed.hunk);
      box.present(placed, { currentStep: step, file: files.get(placed.name), isNew: state.added.has(placed.name), faded: opacity < 1 });
      const { x, y, width, height } = placed;
      return {
        box, leaving: false,
        from: { ...box.pose, codeOpacity: opening ? 0 : box.pose.codeOpacity },
        to: { x, y, width, height, opacity, scale: 1, codeOpacity: opening ? 1 : 0 },
      };
    });
  }

  /**
   * @param {State} state
   * @returns {BoxMove[]}
   */
  departures(state) {
    const staying = new Set(state.layout.boxes.map(box => box.name));
    return [...this.boxes.values()]
      .filter(box => !staying.has(box.name))
      .map(box => ({ box, leaving: true, from: box.pose, to: { ...box.pose, opacity: 0, scale: GONE_SCALE, codeOpacity: 0 } }));
  }

  /** @param {import("./types.js").PlacedBox} placed */
  newBox(placed) {
    const box = new BoxView(placed, this.boxLayer, this.actions);
    this.boxes.set(placed.name, box);
    return box;
  }

  /** @param {BoxMove[]} moves */
  settle(moves) {
    for (const { box, leaving } of moves) {
      if (leaving) { box.remove(); this.boxes.delete(box.name); }
      else box.forgetCodeUnlessOpen();
    }
  }

  /** @param {ViewBox} viewBox */
  lookAt(viewBox) {
    this.viewBox = viewBox;
    this.root.setAttribute("viewBox", `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
  }
}

/**
 * @param {Element} root
 * @param {string} id
 */
const layerOf = (root, id) => /** @type {Element} */ (root.querySelector(`#${id}`));

/**
 * Code shows once the box has grown, and leaves before it shrinks.
 * @param {Pose} from
 * @param {Pose} to
 * @param {number} progress
 * @returns {Pose}
 */
function poseBetween(from, to, progress) {
  const eased = easeInOutCubic(progress);
  const codeProgress = to.codeOpacity > from.codeOpacity ? Math.max(0, progress * 2 - 1) : Math.min(1, progress * 3);
  return {
    x: lerp(from.x, to.x, eased),
    y: lerp(from.y, to.y, eased),
    width: lerp(from.width, to.width, eased),
    height: lerp(from.height, to.height, eased),
    opacity: lerp(from.opacity, to.opacity, eased),
    scale: lerp(from.scale, to.scale, eased),
    codeOpacity: lerp(from.codeOpacity, to.codeOpacity, codeProgress),
  };
}

/**
 * @param {ViewBox} from
 * @param {ViewBox} to
 * @param {number} eased
 * @returns {ViewBox}
 */
const viewBoxBetween = (from, to, eased) => ({
  x: lerp(from.x, to.x, eased),
  y: lerp(from.y, to.y, eased),
  width: lerp(from.width, to.width, eased),
  height: lerp(from.height, to.height, eased),
});

/**
 * Links that stay keep their label gliding to its new place; new ones fade in, gone ones fade out.
 * @param {State | null} previous
 * @param {State} next
 * @returns {LinkMove[]}
 */
function linkMovesBetween(previous, next) {
  const keyOf = (/** @type {PlacedLink} */ link) => `${link.from}>${link.to}`;
  const before = new Map((previous?.layout.links ?? []).map(link => [keyOf(link), link]));
  const after = new Set(next.layout.links.map(keyOf));
  const opacityBefore = previous ? linkOpacityIn(previous) : () => 0;
  const opacityAfter = linkOpacityIn(next);
  const staying = next.layout.links.map(link => ({
    link,
    opacityFrom: before.has(keyOf(link)) ? opacityBefore(link) : 0,
    opacityTo: opacityAfter(link),
    offsetFrom: before.get(keyOf(link))?.offset ?? link.offset,
  }));
  const leaving = [...before.values()]
    .filter(link => !after.has(keyOf(link)))
    .map(link => ({ link, opacityFrom: opacityBefore(link), opacityTo: 0, offsetFrom: link.offset }));
  return [...staying, ...leaving];
}

/**
 * @param {number} eased
 * @returns {(move: LinkMove) => PlacedLink & { opacity: number }}
 */
const linkAt = eased => ({ link, opacityFrom, opacityTo, offsetFrom }) => ({
  ...link,
  opacity: lerp(opacityFrom, opacityTo, eased),
  offset: [lerp(offsetFrom[0], link.offset[0], eased), lerp(offsetFrom[1], link.offset[1], eased)],
});
