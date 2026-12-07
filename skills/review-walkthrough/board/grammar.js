// @ts-check
// ADAPT THIS FILE FIRST. It is your team's picture of its own project: where each kind of
// module sits on the board. The agent only names a zone for each module it shows
// (`checkout : application`); everything spatial comes from here.
//
//   flow    which way your architecture reads.
//             "right"  left to right: a hexagon, a pipeline, application → domain → spi.
//                      Zones follow each other along x; peer lanes stack downward.
//             "down"   top to bottom: three layers, core above what supports it.
//                      Zones follow each other along y; peer lanes stack rightward.
//
//   zones   the regions of your picture, by the name the agent writes in the scene.
//             at     the zone's wished centre [x, y], in board units. Rough is fine:
//                    boxes land near it and nudge each other off when they overlap.
//             label  what the board writes beside the zone; the zone's name when left out.
//
// Sizes to place zones by: a closed box is about 150 × 64, an open one grows with its code
// (often 600 wide); lanes stack 260 apart. Along the flow, 700 between two zones leaves an
// open box room without pushing its neighbours far.
//
// A three-layer project would read:
//   flow: "down",
//   zones: { api: { at: [0, 0] }, service: { at: [0, 300] }, persistence: { at: [0, 600] } }

/** @type {import("./src/types.js").Grammar} */
export const grammar = {
  flow: "right",
  zones: {
    application: { at: [0, 0], label: "application" },
    domain: { at: [750, 0], label: "domain" },
    spi: { at: [1400, 0], label: "spi" },
  },
};
