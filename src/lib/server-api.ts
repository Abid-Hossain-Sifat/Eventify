import { cache } from 'react'
import type { Category, EventItem, PaginationMeta, ReviewItem } from './types'

const DEFAULT_EVENTS_URL = 'http://localhost:5000/api/v1/events'

function getEventsBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL_EVENTS || DEFAULT_EVENTS_URL
}

function getCategoriesBaseUrl(): string {
  return getEventsBaseUrl().replace('/events', '/categories')
}

function getReviewsBaseUrl(): string {
  return getEventsBaseUrl().replace('/events', '/reviews')
}

/**
 * Verified category slugs matching Backend/src/scripts/seed.ts.
 * Used only as a structural fallback if the backend API is unreachable during build.
 */
export const SEEDED_CATEGORIES_FALLBACK: Category[] = [
  { id: 'seed-music', name: 'Music', slug: 'music' },
  { id: 'seed-technology', name: 'Technology', slug: 'technology' },
  { id: 'seed-concert', name: 'Concert', slug: 'concert' },
  { id: 'seed-business', name: 'Business', slug: 'business' },
  { id: 'seed-design', name: 'Design', slug: 'design' },
  { id: 'seed-arts-culture', name: 'Arts & Culture', slug: 'arts-culture' },
  { id: 'seed-food-drink', name: 'Food & Drink', slug: 'food-drink' },
  { id: 'seed-sports', name: 'Sports', slug: 'sports' },
  { id: 'seed-wellness', name: 'Wellness', slug: 'wellness' },
  { id: 'seed-education', name: 'Education', slug: 'education' },
  { id: 'seed-health-fitness', name: 'Health & Fitness', slug: 'health-fitness' },
]

export interface ServerEventsParams {
  category?: string
  search?: string
  page?: number
  limit?: number
  sortBy?: string
  order?: 'asc' | 'desc' | string
  organizerId?: string
}

export interface ServerEventsResult {
  ok: boolean
  events: EventItem[]
  pagination: PaginationMeta
}

export async function fetchEventsServer(
  params?: ServerEventsParams,
  revalidateSeconds: number | false = 60
): Promise<ServerEventsResult> {
  const baseUrl = getEventsBaseUrl()
  const urlParams = new URLSearchParams()
  if (params?.category) urlParams.set('category', params.category)
  if (params?.search) urlParams.set('search', params.search)
  if (params?.page) urlParams.set('page', String(params.page))
  if (params?.limit) urlParams.set('limit', String(params.limit))
  if (params?.sortBy) urlParams.set('sortBy', params.sortBy)
  if (params?.order) urlParams.set('order', params.order)
  if (params?.organizerId) urlParams.set('organizerId', params.organizerId)

  const query = urlParams.toString()
  const finalUrl = query ? `${baseUrl}?${query}` : baseUrl

  try {
    const fetchOptions: RequestInit =
      revalidateSeconds === 0
        ? { cache: 'no-store' }
        : { next: { revalidate: revalidateSeconds === false ? 60 : revalidateSeconds } }

    const res = await fetch(finalUrl, fetchOptions)
    if (!res.ok) {
      return {
        ok: false,
        events: [],
        pagination: { currentPage: 1, pageSize: params?.limit || 10, totalEvents: 0, totalPages: 0 },
      }
    }
    const json = await res.json()
    const events: EventItem[] = Array.isArray(json?.data) ? json.data : []
    const pagination: PaginationMeta = json?.pagination || {
      currentPage: params?.page || 1,
      pageSize: params?.limit || 10,
      totalEvents: events.length,
      totalPages: events.length > 0 ? 1 : 0,
    }
    return { ok: true, events, pagination }
  } catch {
    return {
      ok: false,
      events: [],
      pagination: { currentPage: 1, pageSize: params?.limit || 10, totalEvents: 0, totalPages: 0 },
    }
  }
}

export async function fetchAllEventsServer(
  params?: Omit<ServerEventsParams, 'page' | 'limit'>,
  revalidateSeconds: number | false = 60
): Promise<{ ok: boolean; events: EventItem[]; totalEvents: number }> {
  const firstPage = await fetchEventsServer({ ...params, page: 1, limit: 100 }, revalidateSeconds)
  if (!firstPage.ok) {
    return { ok: false, events: [], totalEvents: 0 }
  }

  const allEvents = [...firstPage.events]
  const totalPages = firstPage.pagination.totalPages || 1
  const totalEvents = firstPage.pagination.totalEvents ?? allEvents.length

  if (totalPages > 1) {
    const remainingPages = Math.min(totalPages, 10)
    const pageRequests = []
    for (let page = 2; page <= remainingPages; page += 1) {
      pageRequests.push(fetchEventsServer({ ...params, page, limit: 100 }, revalidateSeconds))
    }
    const results = await Promise.all(pageRequests)
    for (const r of results) {
      if (r.ok) {
        allEvents.push(...r.events)
      }
    }
  }

  return { ok: true, events: allEvents, totalEvents }
}

export const fetchCategoriesServer = cache(
  async (revalidateSeconds: number | false = 60): Promise<{ ok: boolean; categories: Category[] }> => {
    try {
      const fetchOptions: RequestInit =
        revalidateSeconds === 0
          ? { cache: 'no-store' }
          : { next: { revalidate: revalidateSeconds === false ? 60 : revalidateSeconds } }

      const res = await fetch(getCategoriesBaseUrl(), fetchOptions)
      if (!res.ok) {
        return { ok: false, categories: [] }
      }
      const json = await res.json()
      const categories: Category[] = Array.isArray(json?.data) ? json.data : []
      return { ok: true, categories }
    } catch {
      return { ok: false, categories: [] }
    }
  }
)

export const fetchEventByIdServer = cache(
  async (
    id: string
  ): Promise<{ ok: boolean; status: number; event: EventItem | null }> => {
    try {
      const res = await fetch(`${getEventsBaseUrl()}/${encodeURIComponent(id)}`, {
        next: { revalidate: 60 },
      })
      if (res.status === 404) {
        return { ok: false, status: 404, event: null }
      }
      if (!res.ok) {
        return { ok: false, status: res.status, event: null }
      }
      const json = await res.json()
      if (json?.success && json?.data) {
        return { ok: true, status: 200, event: json.data as EventItem }
      }
      return { ok: false, status: 404, event: null }
    } catch {
      return { ok: false, status: 503, event: null }
    }
  }
)

export const fetchReviewsByEventServer = cache(
  async (eventId: string): Promise<ReviewItem[]> => {
    try {
      const res = await fetch(
        `${getReviewsBaseUrl()}?eventId=${encodeURIComponent(eventId)}`,
        { next: { revalidate: 60 } }
      )
      if (!res.ok) return []
      const json = await res.json()
      return Array.isArray(json?.data) ? (json.data as ReviewItem[]) : []
    } catch {
      return []
    }
  }
)

