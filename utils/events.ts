import { DateTime } from 'luxon'
import type { Event, EventDetailsDate, EventDetailsLink } from '~/Types/Event'
import { EventDetailTypes, EventType } from '~/Types/Event'
import { truncateDescription } from '~/utils/seo'

/** Times in events.json are Polish local time (CET/CEST) unless an event sets its own timezone. */
export const EVENT_ZONE = 'Europe/Warsaw'

export function eventDateDetails(event: Event): EventDetailsDate {
  return event.details[EventDetailTypes.Date] as EventDetailsDate
}

export function eventStart(event: Event): DateTime {
  const details = eventDateDetails(event)
  const startTime = details.startTime.padStart(5, '0')

  return DateTime.fromISO(`${details.startDate}T${startTime}`, {
    zone: eventZone(details)
  })
}

export function eventAnchor(event: Event): string {
  const titleSlug = event.name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return `event-${eventDateDetails(event).startDate}-${titleSlug || 'untitled'}`
}

export function chronologicalEvents(events: Event[]): Event[] {
  return [...events].sort((first, second) => {
    const difference = eventStart(first).toMillis() - eventStart(second).toMillis()
    return difference || first.name.localeCompare(second.name)
  })
}

export function normalizeExternalUrl(url: string): string {
  const trimmed = url.trim()
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed)) return trimmed
  if (trimmed.startsWith('//')) return `https:${trimmed}`
  return `https://${trimmed}`
}

function eventZone(details: EventDetailsDate): string {
  return details.timezone?.replace(/^GMT(?=[+-]\d{1,2}$)/, 'UTC') || EVENT_ZONE
}

export function eventEnd(event: Event): DateTime {
  const details = eventDateDetails(event)
  const endTime = (details.endTime || details.startTime).padStart(5, '0')

  return DateTime.fromISO(`${details.endDate || details.startDate}T${endTime}`, {
    zone: eventZone(details)
  })
}

/**
 * Event summary (or description) as a single line. Some descriptions repeat their
 * opening paragraph, so each paragraph is kept once.
 */
export function eventSummaryText(event: Event): string {
  const paragraphs = (event.summary || event.description).split(/\n+/).map((text) => text.trim())
  return [...new Set(paragraphs)].filter(Boolean).join(' ')
}

/** A stream has a recording once it has ended. */
export function isStreamRecorded(event: Event): boolean {
  return eventEnd(event).toMillis() < Date.now()
}

const ONLINE_PLACE = /online|live stream|virtual|webinar/i

export function isOnlineEvent(event: Event): boolean {
  const place = typeof event.details.place === 'string' ? event.details.place : ''
  return ONLINE_PLACE.test(place) || event.eventType === EventType.Stream || !place
}

/**
 * schema.org Event for search engines (Google event rich results).
 * Online events get a VirtualLocation; anything else is treated as an in-person Place.
 */
export function eventSchema(event: Event, pageUrl: string, siteUrl: string, organizer: object) {
  const place = typeof event.details.place === 'string' ? event.details.place : ''
  const isOnline = isOnlineEvent(event)
  const registrationLink = (event.details.eventLink as EventDetailsLink | undefined)?.link
  const onlineUrl = event.LN || event.YT || registrationLink || pageUrl
  const absolute = (path: string) =>
    /^https?:/i.test(path) ? path : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`
  const performers = (event.speakers ?? []).filter((speaker) => !speaker.isHost)

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: truncateDescription(eventSummaryText(event), 300),
    image: event.img ? [absolute(event.img)] : undefined,
    startDate: eventStart(event).toISO({ suppressMilliseconds: true }),
    endDate: eventEnd(event).toISO({ suppressMilliseconds: true }),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: isOnline
      ? 'https://schema.org/OnlineEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    location: isOnline
      ? { '@type': 'VirtualLocation', url: normalizeExternalUrl(onlineUrl) }
      : { '@type': 'Place', name: place },
    url: pageUrl,
    ...(event.eventType === EventType.Stream && { organizer }),
    ...(performers.length && {
      performer: performers.map((speaker) => ({ '@type': 'Person', name: speaker.name }))
    })
  }
}
