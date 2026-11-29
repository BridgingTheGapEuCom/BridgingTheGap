export const SITE_URL = 'https://bridgingthegap.eu.com'
export const SITE_NAME = 'BridgingTheGap.eu.com'
export const SITE_LOGO = `${SITE_URL}/logo.webp`
// 1200x630 share card for pages without their own image
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`

// Brand identity used in schema.org structured data (page titles keep using SITE_NAME)
export const BRAND_NAME = 'Bridging the Gap'
export const BRAND_ALTERNATE_NAMES = ['BridgingTheGap', 'bridgingthegap.eu.com']
export const BRAND_URL = `${SITE_URL}/`

export const PUBLISHER_SCHEMA = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: BRAND_URL,
  logo: { '@type': 'ImageObject', url: SITE_LOGO }
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) {
    return path
  }

  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export function getArticleOgImage(articleName: string): string {
  return absoluteUrl(`/articles/${articleName}/image.webp`)
}

export function getYoutubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
}

/**
 * Shortens text for meta descriptions: collapses whitespace and, when too long,
 * cuts at the last word boundary and appends an ellipsis.
 */
export function truncateDescription(text: string, maxLength = 155): string {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLength) return normalized

  const cut = normalized.slice(0, maxLength - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const trimmed = (lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).replace(
    /[\s,;:.\-–—]+$/,
    ''
  )
  return `${trimmed}…`
}

/**
 * Builds the <title>: appends the site name unless the page title already contains it
 * or the result would exceed what search engines display (~60 characters).
 */
export function formatPageTitle(title?: string, maxLength = 60): string {
  if (!title || title.includes(SITE_NAME)) return title || SITE_NAME
  const full = `${title} | ${SITE_NAME}`
  return full.length > maxLength ? title : full
}

export interface ShareImage {
  url: string
  width?: number
  height?: number
}

/**
 * Resolves a share image (public path or absolute URL on this site) to an og:image
 * object, adding its pixel size when known (see appConfig.shareImageSizes).
 */
export function resolveShareImage(
  image: string,
  sizes: Record<string, readonly number[]>
): ShareImage {
  const url = absoluteUrl(image)
  const size = sizes[url.replace(SITE_URL, '')]
  return size ? { url, width: size[0], height: size[1] } : { url }
}
