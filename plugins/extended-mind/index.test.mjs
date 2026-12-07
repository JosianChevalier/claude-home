import assert from "node:assert/strict"
import { test } from "node:test"
import plugin from "./index.js"

const reminder = 'Follow "extended mind" style and creative ascii visuals first'

async function promptHook() {
  let callback
  await plugin.setup({
    session: {
      async hook(name, handler) {
        assert.equal(name, "prompt")
        callback = handler
      },
    },
  })
  assert.equal(typeof callback, "function")
  return callback
}

test("appends the exact reminder to each prompt without changing attachments", async () => {
  const hook = await promptHook()
  for (const text of ["Explain this code", "Draw the flow", ""]) {
    const event = {
      prompt: { text, files: [{ uri: "file:///example.txt", mention: { start: 0, end: 0 } }] },
      metadata: { source: "test" },
      delivery: "steer",
    }
    const expected = structuredClone(event)
    expected.prompt.text = `${text}\n\n${reminder}`
    hook(event)
    assert.deepEqual(event, expected)
  }
})

test("does not duplicate a reminder already at the end", async () => {
  const hook = await promptHook()
  const event = { prompt: { text: `Explain this code\n\n${reminder}` } }
  hook(event)
  hook(event)
  assert.equal(event.prompt.text, `Explain this code\n\n${reminder}`)
})
