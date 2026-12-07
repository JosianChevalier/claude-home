// @ts-check
// Where a module would like to sit: near its zone of the grammar, in its lane across the flow
// (or between the lanes it serves), or just below the module it folds under.

import { mean } from "./geometry.js";

/** @typedef {import("./types.js").Point} Point */
/** @typedef {import("./types.js").Grammar} Grammar */
/** @typedef {import("./types.js").Step} Step */
/** @typedef {import("./types.js").Module} Module */
/**
 * The whole scene at once: lanes in order of first appearance, each module's lane, every link.
 * @typedef {{ lanes: string[], laneOf: Map<string, string>, links: [string, string][] }} SceneOverview
 */

const LANE_STEP = 260;
const UNDER_STEP = 120;

/**
 * @param {Step[]} steps
 * @returns {SceneOverview}
 */
export function overviewOf(steps) {
  /** @type {SceneOverview} */
  const overview = { lanes: [], laneOf: new Map(), links: [] };
  for (const statement of steps.flatMap(step => step.statements)) {
    if (statement.kind === "link") overview.links.push([statement.from, statement.to]);
    if (statement.kind !== "module" || !statement.lane) continue;
    if (!overview.lanes.includes(statement.lane)) overview.lanes.push(statement.lane);
    if (!overview.laneOf.has(statement.name)) overview.laneOf.set(statement.name, statement.lane);
  }
  return overview;
}

/**
 * @param {Grammar} grammar
 * @param {SceneOverview} overview
 * @returns {(name: string, modules: Map<string, Module>, wishes: Map<string, Point>) => Point}
 *   the wish of a module, given the wishes already decided
 */
export function wishing(grammar, overview) {
  const laneIndex = (/** @type {string} */ lane) => overview.lanes.indexOf(lane);
  const linkedTo = (/** @type {string} */ name) =>
    overview.links.flatMap(([from, to]) => from === name ? [to] : to === name ? [from] : []);

  /** @returns {Point} */
  const acrossFlow = (/** @type {Point} */ [x, y], /** @type {number} */ lanes) =>
    grammar.flow === "down" ? [x + lanes * LANE_STEP, y] : [x, y + lanes * LANE_STEP];

  /** A shared module sits between the lanes of what it is linked to. */
  const sharedLane = (/** @type {string} */ name) => {
    const lanes = linkedTo(name).flatMap(other => overview.laneOf.get(other) ?? []).map(laneIndex);
    return lanes.length ? lanes.reduce((sum, lane) => sum + lane, 0) / lanes.length : 0;
  };

  /** Outside the grammar: between what it is linked to, else amid the zones. */
  const amidItsLinks = (/** @type {string} */ name, /** @type {Map<string, Point>} */ wishes) =>
    mean(linkedTo(name).flatMap(other => wishes.has(other) ? [/** @type {Point} */ (wishes.get(other))] : []))
    ?? mean(Object.values(grammar.zones).map(zone => zone.at))
    ?? /** @type {Point} */ ([0, 0]);

  return (name, modules, wishes) => {
    const module = /** @type {Module} */ (modules.get(name));
    const host = module.under ? wishes.get(module.under) : undefined;
    if (host) return [host[0], host[1] + UNDER_STEP];
    const zone = module.zone ? grammar.zones[module.zone] : undefined;
    if (!zone) return acrossFlow(amidItsLinks(name, wishes), module.lane ? laneIndex(module.lane) : 0);
    return acrossFlow(zone.at, module.lane ? laneIndex(module.lane) : sharedLane(name));
  };
}
