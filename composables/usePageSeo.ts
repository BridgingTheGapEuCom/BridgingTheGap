import { absoluteUrl, DEFAULT_OG_IMAGE, truncateDescription } from '~/utils/seo'

interface PageSeoOptions {
  title?: string
  description: string
  path?: string
  ogImage?: string
}

export function usePageSeo(options: PageSeoOptions) {
  const ogImage = useShareImage()(options.ogImage ?? DEFAULT_OG_IMAGE)
  const description = truncateDescription(options.description)
  const ogUrl = options.path ? absoluteUrl(options.path) : undefined

  useHead({
    ...(options.title && { title: options.title }),
    ...(ogUrl && {
      link: [{ rel: 'canonical', href: ogUrl }]
    })
  })

  useSeoMeta({
    ...(options.title && {
      title: options.title,
      ogTitle: options.title
    }),
    description,
    ogDescription: description,
    ogImage,
    ogUrl
  })
}
