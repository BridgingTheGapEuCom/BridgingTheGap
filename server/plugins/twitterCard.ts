/**
 * X has no Open Graph equivalent for the card type and shows a small thumbnail without it
 * (title, description and image are read from og:*). Added to the rendered HTML here rather
 * than through useSeoMeta, because unhead's validator flags every twitter:* tag as deprecated.
 */
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html) => {
    html.head.push('<meta name="twitter:card" content="summary_large_image">')
  })
})
