import { defineSitemapEventHandler } from '#imports'
import articles from '~/articles.json'

export default defineSitemapEventHandler(() => {
  return articles.map((article) => ({
    loc: `/articles/${article.name}`,
    lastmod: article.lastUpdate || article.publishDate
  }))
})
