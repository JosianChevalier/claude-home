#!/usr/bin/env node
// @ts-check
// The board's server. Run it with the reviewed repository as working directory:
//
//   node <skill>/board/serve.mjs [--base <git-ref>] [--walk <dir>] [--port <n>]
//
//   --base  what the working tree is compared to; HEAD when left out
//   --walk  the walk directory to reuse; a private temporary one when left out
//   --port  a free one when left out
//
// It prints where the board is and the two files the agent writes: the scene, and the step
// the board should show.

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { Repository } from "./server/repository.js";
import { WalkDirectory } from "./server/walk-directory.js";

const LOCALHOST = "127.0.0.1";
const BOARD_FOLDER = dirname(fileURLToPath(import.meta.url));
const PAGE_FILE = /^\/(index\.html|style\.css|grammar\.js|language\.js|src\/[\w-]+\.js)$/;
const CONTENT_TYPES = /** @type {Record<string, string>} */ ({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
});
const TEXT = "text/plain; charset=utf-8";
const JSON_TYPE = "application/json; charset=utf-8";
const FILE_REFUSALS = {
  OUTSIDE_REPOSITORY: { status: 403, reason: "outside the repository" },
  NOT_FOUND: { status: 404, reason: "no such file in the working tree or the base" },
};

const { values: options } = parseArgs({
  options: { base: { type: "string", default: "HEAD" }, walk: { type: "string" }, port: { type: "string", default: "0" } },
});
const repository = await Repository.around(process.cwd(), options.base);
const walk = await WalkDirectory.at(options.walk);

/**
 * @typedef {{ status: number, type: string, body: string | Buffer }} Answer
 * @param {number} status
 * @param {string} reason
 * @returns {Answer}
 */
const refusal = (status, reason) => ({ status, type: TEXT, body: reason });

/**
 * @param {string} body
 * @returns {Answer}
 */
const text = body => ({ status: 200, type: TEXT, body });

/**
 * @param {URL} url
 * @returns {Promise<Answer>}
 */
async function answerTo(url) {
  if (url.pathname === "/scene") return text(await walk.scene());
  if (url.pathname === "/step") return text(await walk.step());
  if (url.pathname === "/file") return fileInDiffForm(url.searchParams.get("path") ?? "");
  return pageFile(url.pathname === "/" ? "/index.html" : url.pathname);
}

/**
 * @param {string} path from the repository root
 * @returns {Promise<Answer>}
 */
async function fileInDiffForm(path) {
  const outcome = await repository.file(path);
  if (outcome.result === "FOUND") return { status: 200, type: JSON_TYPE, body: JSON.stringify(outcome.file) };
  const { status, reason } = FILE_REFUSALS[outcome.result];
  return refusal(status, `${path}: ${reason}`);
}

/**
 * @param {string} pathname
 * @returns {Promise<Answer>}
 */
async function pageFile(pathname) {
  if (!PAGE_FILE.test(pathname)) return refusal(404, "not found");
  return { status: 200, type: CONTENT_TYPES[extname(pathname)], body: await readFile(join(BOARD_FOLDER, pathname)) };
}

/**
 * A page from elsewhere reaching this port under another name (DNS rebinding) is not the board.
 * @param {import("node:http").IncomingMessage} request
 * @param {number} port
 */
const isFromTheBoard = (request, port) =>
  request.method === "GET" && [`${LOCALHOST}:${port}`, `localhost:${port}`].includes(request.headers.host ?? "");

const server = createServer(async (request, response) => {
  const port = /** @type {import("node:net").AddressInfo} */ (server.address()).port;
  const answer = isFromTheBoard(request, port)
    ? await answerTo(new URL(request.url ?? "/", `http://${LOCALHOST}`)).catch(error => refusal(500, String(error)))
    : refusal(403, "refused");
  response.writeHead(answer.status, { "Content-Type": answer.type, "Cache-Control": "no-store" });
  response.end(answer.body);
});

server.listen(Number(options.port), LOCALHOST, () => {
  const { port } = /** @type {import("node:net").AddressInfo} */ (server.address());
  console.log(`url:   http://${LOCALHOST}:${port}/`);
  console.log(`scene: ${walk.sceneFile}`);
  console.log(`step:  ${walk.stepFile}`);
  console.log(`walk:  ${walk.directory}`);
});
