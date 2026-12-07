import { chmodSync, lstatSync, mkdirSync } from "node:fs"

const root = "/tmp/opencode"

export default {
  id: "private-tmpdir",
  async setup(ctx) {
    try {
      mkdirSync(root, { mode: 0o700 })
    } catch (error) {
      if (error.code !== "EEXIST") throw error
    }
    const info = lstatSync(root)
    if (!info.isDirectory() || info.uid !== process.getuid?.()) {
      throw new Error(`unsafe temporary directory: ${root}`)
    }
    chmodSync(root, 0o700)
    process.env.TMPDIR = root

    await ctx.shell.hook("create.before", (event) => {
      event.env.TMPDIR = root
    })
  },
}
