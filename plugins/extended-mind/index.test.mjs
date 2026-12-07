import assert from "node:assert/strict"
import { test } from "node:test"
import plugin from "./index.js"

const reminder = '<system-reminder>\nFollow "extended mind" style and creative ascii visuals first\n</system-reminder>'

async function hooks() {
  const registered = {}
  await plugin.setup({
    session: {
      async hook(name, handler) {
        registered[name] = handler
      },
    },
  })
  assert.deepEqual(Object.keys(registered), ["prompt", "context"])
  return registered
}

test("marks admission without modifying prompt text, attachments or delivery", async () => {
  const registered = await hooks()
  for (const text of ["Explain this code", ""]) {
    const event = {
      prompt: { text, files: [{ uri: "file:///example.txt" }] },
      metadata: { source: "test" },
      delivery: "steer",
    }
    const expected = structuredClone(event)
    expected.metadata["extended-mind.prompt"] = true
    registered.prompt(event)
    assert.deepEqual(event, expected)
  }
})

test("adds a separate reminder part to each admitted prompt without mutating source messages", async () => {
  const registered = await hooks()
  const messages = []
  for (const text of ["Explain this code", "Draw the flow"]) {
    const admission = { prompt: { text } }
    registered.prompt(admission)
    messages.push({
      role: "user",
      metadata: admission.metadata,
      content: [{ type: "text", text }],
    })
  }
  const original = structuredClone(messages)
  const event = { messages }
  registered.context(event)
  assert.deepEqual(messages, original)
  assert.deepEqual(event.messages, original.map((message) => ({
    ...message,
    content: [...message.content, { type: "text", text: reminder }],
  })))
  const once = structuredClone(event)
  registered.context(event)
  assert.deepEqual(event, once)
})

test("leaves automated messages, assistant replies and tool results untouched", async () => {
  const registered = await hooks()
  const event = {
    messages: [
      { role: "user", content: [{ type: "text", text: "Automated notification" }] },
      { role: "assistant", content: [{ type: "text", text: "Answer" }] },
      { role: "tool", content: [] },
    ],
  }
  const original = structuredClone(event)
  registered.context(event)
  assert.deepEqual(event, original)
})
