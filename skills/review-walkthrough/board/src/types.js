// @ts-check
// The shapes the board's modules pass to each other. Types only: nothing runs here.

/** @typedef {[number, number]} Point */

/**
 * The team's picture of its project (grammar.js).
 * @typedef {{ at: Point, label?: string }} Zone
 * @typedef {{ flow: "right" | "down", zones: Record<string, Zone> }} Grammar
 */

/**
 * One line of the scene, read.
 * @typedef {"heart" | "ripple" | "context"} Role
 * @typedef {{ kind: "module", name: string, zone?: string, lane?: string, under?: string, role?: Role, symbol?: string }} ModuleStatement
 * @typedef {{ kind: "place", name: string, at: Point }} PlaceStatement
 * @typedef {{ kind: "file", name: string, path: string }} FileStatement
 * @typedef {{ kind: "link", from: string, to: string, label?: string }} LinkStatement
 * @typedef {{ kind: "remove", name: string }} RemoveStatement
 * @typedef {{ kind: "frame", names: string[] }} FrameStatement
 * @typedef {ModuleStatement | PlaceStatement | FileStatement | LinkStatement | RemoveStatement | FrameStatement} Statement
 */

/**
 * A step of the walk as written: its statements, and for each module it opens, the core lines shown.
 * @typedef {{ title: string, statements: Statement[], open: Map<string, string[]> }} Step
 */

/**
 * A module as the walk knows it at one step.
 * @typedef {{ zone?: string, lane?: string, under?: string, role: Role, symbol?: string }} Module
 * @typedef {{ from: string, to: string, label?: string }} Link
 */

/**
 * What the board draws at one step. `chips` are the numbers of the steps about the box;
 * a link's `offset` is where its label settled, from the link's middle.
 * @typedef {{ name: string, x: number, y: number, width: number, height: number, zone?: string, role: Role, symbol?: string, hunk?: string[], chips: number[] }} PlacedBox
 * @typedef {Link & { offset: Point }} PlacedLink
 * @typedef {{ boxes: PlacedBox[], links: PlacedLink[] }} Layout
 * @typedef {{ title: string, layout: Layout, added: Set<string>, spot: Set<string> }} State
 */

/**
 * A file whole, in diff form against the base. `old` and `now` are its line numbers on each side.
 * @typedef {"add" | "del" | "ctx"} LineKind
 * @typedef {{ from: number, to: number }} CharacterRange
 * @typedef {{ kind: LineKind, code: string, old: number | null, now: number | null, marks?: CharacterRange[] }} FileLine
 * @typedef {{ path: string, lines: FileLine[] }} BoardFile
 * @typedef {{ first: number, count: number }} LineRange
 */

export {};
