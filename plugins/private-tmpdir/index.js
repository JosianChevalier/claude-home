import { mkdirSync } from "node:fs"

const root = "/tmp/opencode"

export default {
  id: "private-tmpdir",
  async setup(ctx) {
    mkdirSync(root, { recursive: true })
    process.env.TMPDIR = root

    await ctx.shell.hook("create.before", (event) => {
      event.env.TMPDIR = root
    })
  },
}
