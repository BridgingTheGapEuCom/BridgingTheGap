import { resolveShareImage } from '~/utils/seo'

/** Returns a resolver from image path to og:image object with known dimensions. */
export function useShareImage() {
  const { shareImageSizes } = useAppConfig()
  return (image: string) => resolveShareImage(image, shareImageSizes)
}
