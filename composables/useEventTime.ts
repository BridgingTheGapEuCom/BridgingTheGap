import type { DateTime } from 'luxon'
import type { Event } from '~/Types/Event'
import { EVENT_ZONE, eventDateDetails, eventEnd, eventStart, isOnlineEvent } from '~/utils/events'

/**
 * Event times for display. Online events are shown in the visitor's timezone, in-person
 * events in the venue's. The server can't know the visitor's timezone, so the first render
 * uses EVENT_ZONE and switches once mounted.
 */
export function useEventTime() {
  const viewerZone = useState('viewer-zone', () => EVENT_ZONE)

  onMounted(() => {
    viewerZone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || EVENT_ZONE
  })

  function inDisplayZone(event: Event, date: DateTime): DateTime {
    return isOnlineEvent(event) ? date.setZone(viewerZone.value) : date
  }

  function displayStart(event: Event): DateTime {
    return inDisplayZone(event, eventStart(event))
  }

  /** e.g. "19:00–21:00 CET" */
  function displayTimeRange(event: Event): string {
    const start = displayStart(event)
    const end = eventDateDetails(event).endTime
      ? `–${inDisplayZone(event, eventEnd(event)).toFormat('HH:mm')}`
      : ''
    // en-GB abbreviates European zones (CET); other locales may print GMT+1
    return `${start.toFormat('HH:mm')}${end} ${start.setLocale('en-GB').offsetNameShort}`
  }

  return { displayStart, displayTimeRange }
}
