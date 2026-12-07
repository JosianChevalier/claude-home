const reminder = 'Follow "extended mind" style and creative ascii visuals first'

export default {
  id: "extended-mind",
  async setup(ctx) {
    await ctx.session.hook("prompt", (event) => {
      if (event.prompt.text.endsWith(reminder)) return
      event.prompt.text += `\n\n${reminder}`
    })
  },
}
