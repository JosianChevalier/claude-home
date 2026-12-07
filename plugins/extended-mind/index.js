const reminder = '<system-reminder>\nFollow "extended mind" style and creative ascii visuals first\n</system-reminder>'
const promptMarker = "extended-mind.prompt"

export default {
  id: "extended-mind",
  async setup(ctx) {
    await ctx.session.hook("prompt", (event) => {
      event.metadata = { ...event.metadata, [promptMarker]: true }
    })
    await ctx.session.hook("context", (event) => {
      event.messages = event.messages.map(withReminder)
    })
  },
}

function withReminder(message) {
  if (message.role !== "user" || message.metadata?.[promptMarker] !== true) return message
  if (message.content.some((part) => part.type === "text" && part.text === reminder)) return message
  return { ...message, content: [...message.content, { type: "text", text: reminder }] }
}
