import { defineSitemapEventHandler } from '#imports'
import type { Event } from '~/Types/Event'
import events from '~/events.json'
import { eventSummaryText, isStreamRecorded } from '~/utils/events'
import { absoluteUrl, DEFAULT_OG_IMAGE, truncateDescription } from '~/utils/seo'
import { extractYoutubeVideoId } from '~/utils/streamEvent'

export default defineSitemapEventHandler(() => {
  // JSON literal types don't line up with the Event interface (e.g. eventType is a plain string)
  return (events as unknown as Event[])
    .filter((event) => event.YT)
    .map((event) => {
      const videoId = extractYoutubeVideoId(event.YT!)
      return {
        loc: `/streams/${videoId}`,
        lastmod: event.date,
        // Video sitemap entry once the recording exists, so Google can index it
        ...(isStreamRecorded(event) && {
          videos: [
            {
              title: event.name.replace(/^Loosely Coupled\s*-\s*/i, ''),
              description: truncateDescription(eventSummaryText(event), 2000),
              thumbnail_loc: absoluteUrl(event.img || DEFAULT_OG_IMAGE),
              player_loc: `https://www.youtube.com/embed/${videoId}`,
              publication_date: String(event.date)
            }
          ]
        })
      }
    })
})
