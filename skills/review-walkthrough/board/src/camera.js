// @ts-check
// What the camera frames at a step: the spot with what it links to, so its links and labels stay
// in view; the whole board when the step has no spot.

import { withNeighbours } from "./spotlight.js";

/** @typedef {import("./types.js").State} State */
/** @typedef {{ x: number, y: number, width: number, height: number }} ViewBox its top-left corner and size */

const EMPTY_BOARD = { x: 0, y: 0, width: 1400, height: 800 };
// The bottom room is the deeper one: the nav bar sits there.
const CLOSE_UP_ROOM = { sides: 200, top: 140, bottom: 200 };
const WHOLE_BOARD_ROOM = { sides: 90, top: 110, bottom: 150 };

/**
 * @param {State} state
 * @returns {ViewBox}
 */
export function frameOf(state) {
  const all = state.layout.boxes;
  const near = withNeighbours(state.spot, state.layout.links);
  const spotted = all.filter(box => near.has(box.name));
  if (!all.length) return EMPTY_BOARD;
  return spotted.length ? around(spotted, CLOSE_UP_ROOM) : around(all, WHOLE_BOARD_ROOM);
}

/**
 * @param {import("./types.js").PlacedBox[]} boxes
 * @param {{ sides: number, top: number, bottom: number }} room
 * @returns {ViewBox}
 */
function around(boxes, room) {
  const left = Math.min(...boxes.map(box => box.x - box.width / 2));
  const right = Math.max(...boxes.map(box => box.x + box.width / 2));
  const top = Math.min(...boxes.map(box => box.y - box.height / 2));
  const bottom = Math.max(...boxes.map(box => box.y + box.height / 2));
  return {
    x: left - room.sides,
    y: top - room.top,
    width: right - left + 2 * room.sides,
    height: bottom - top + room.top + room.bottom,
  };
}
