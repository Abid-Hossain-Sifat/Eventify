import type { BookingItem, EventItem } from './types'

// get auth token
export const getAuthToken = (): string => {
  if (typeof window === 'undefined') return ''
  const match = document.cookie.match(/(^|;)\s*token_raw\s*=\s*([^;]+)/)
  return match ? decodeURIComponent(match[2]) : ''
}

const apiFetch = (url: string, options: RequestInit = {}) => {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    ...((options.headers as Record<string, string>) || {}),
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  return fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  })
}

// get current user
export const getCurrentUser = async () => {
  const url = process.env.NEXT_PUBLIC_API_URL_USERS_ME || ''
  const res = await apiFetch(url)
  return res.json()
}

// logout user
export const logoutUser = async () => {
  const url = process.env.NEXT_PUBLIC_API_URL_AUTH_LOGOUT || ''
  const res = await apiFetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  return res.json()
}

// register user
export const registerUser = async (data: object) => {
  const url = process.env.NEXT_PUBLIC_API_URL_AUTH_REGISTER || ''
  const res = await apiFetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  return res.json()
}

// login user
export const loginUser = async (data: object) => {
  const url = process.env.NEXT_PUBLIC_API_URL_AUTH_LOGIN || ''
  const res = await apiFetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  return res.json()
}

// get users
export const getUsers = async () => {
  const meUrl = process.env.NEXT_PUBLIC_API_URL_USERS_ME || ''
  const url = meUrl.replace('/me', '')
  const res = await apiFetch(url)
  return res.json()
}

// remove user
export const deleteUser = async (id: string) => {
  const meUrl = process.env.NEXT_PUBLIC_API_URL_USERS_ME || ''
  const url = `${meUrl.replace('/me', '')}/${id}`
  const res = await apiFetch(url, {
    method: 'DELETE',
  })
  return res.json()
}

// edit user
export const updateUser = async (
  id: string,
  data: Partial<{
    name: string
    email: string
    password: string
    role: string
    isSuspended: boolean
    profileImage: string | null
  }>
) => {
  const meUrl = process.env.NEXT_PUBLIC_API_URL_USERS_ME || ''
  const url = `${meUrl.replace('/me', '')}/${id}`
  const res = await apiFetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  return res.json()
}

// get events params interface
export interface GetEventsParams {
  category?: string
  search?: string
  page?: number
  limit?: number
  sortBy?: string
  order?: string
  organizerId?: string
  includeDeleted?: boolean
}

// get events
export const getEvents = async (params?: GetEventsParams) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const urlParams = new URLSearchParams()
  if (params?.category) {
    urlParams.append('category', params.category)
  }
  if (params?.search) {
    urlParams.append('search', params.search)
  }
  if (params?.page) {
    urlParams.append('page', params.page.toString())
  }
  if (params?.limit) {
    urlParams.append('limit', params.limit.toString())
  }
  if (params?.sortBy) {
    urlParams.append('sortBy', params.sortBy)
  }
  if (params?.order) {
    urlParams.append('order', params.order)
  }
  if (params?.organizerId) {
    urlParams.append('organizerId', params.organizerId)
  }
  if (params?.includeDeleted) {
    urlParams.append('includeDeleted', 'true')
  }

  const query = urlParams.toString()
  const finalUrl = query ? `${baseUrl}?${query}` : baseUrl
  const res = await apiFetch(finalUrl)
  return res.json()
}

// fetch all events across backend pages (bypasses default 10-item cap)
export const getAllEvents = async (params?: Omit<GetEventsParams, 'page' | 'limit'>) => {
  const firstRes = await getEvents({ ...params, page: 1, limit: 100 })
  if (!firstRes?.success) return firstRes

  const allEvents: EventItem[] = [...(firstRes.data || [])]
  const totalPages = firstRes.pagination?.totalPages || 1

  if (totalPages > 1) {
    const pagesToFetch = Math.min(totalPages, 15)
    const requests = []
    for (let page = 2; page <= pagesToFetch; page += 1) {
      requests.push(getEvents({ ...params, page, limit: 100 }))
    }
    const results = await Promise.all(requests)
    for (const res of results) {
      if (res?.success && Array.isArray(res.data)) {
        allEvents.push(...res.data)
      }
    }
  }

  return {
    ...firstRes,
    data: allEvents,
  }
}

// get event by id
export const getEventById = async (id: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const res = await apiFetch(`${baseUrl}/${id}`)
  const data = await res.json()
  return { ok: res.ok, status: res.status, data }
}

// get categories
export const getCategories = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const categoriesUrl = baseUrl.replace('/events', '/categories')
  const res = await apiFetch(categoriesUrl)
  return res.json()
}

// create category
export const createCategory = async (name: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const categoriesUrl = baseUrl.replace('/events', '/categories')
  const res = await apiFetch(categoriesUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  })
  return res.json()
}

// edit category
export const updateCategory = async (id: string, name: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const categoriesUrl = `${baseUrl.replace('/events', '/categories')}/${id}`
  const res = await apiFetch(categoriesUrl, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  })
  return res.json()
}

// remove category
export const deleteCategory = async (id: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const categoriesUrl = `${baseUrl.replace('/events', '/categories')}/${id}`
  const res = await apiFetch(categoriesUrl, {
    method: 'DELETE',
  })
  return res.json()
}

// create booking
export const createBooking = async (userId: string, eventId: string, quantity: number) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const bookingsUrl = baseUrl.replace('/events', '/bookings')
  const res = await apiFetch(bookingsUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userId, eventId, quantity }),
  })
  return res.json()
}

// create event
export const createEvent = async (eventData: {
  title: string
  description: string
  location: string
  eventDate: string
  price: number
  totalSeats: number
  image?: string
  categoryId: string
  organizerId: string
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const res = await apiFetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  })
  return res.json()
}

// get reviews by event
export const getReviewsByEvent = async (eventId: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const reviewsUrl = `${baseUrl.replace('/events', '/reviews')}?eventId=${eventId}`
  const res = await apiFetch(reviewsUrl)
  return res.json()
}

// create review
export const createReview = async (reviewData: {
  rating: number
  comment: string
  userId: string
  eventId: string
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const reviewsUrl = baseUrl.replace('/events', '/reviews')
  const res = await apiFetch(reviewsUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reviewData),
  })
  return res.json()
}

// remove event
export const deleteEvent = async (id: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const res = await apiFetch(`${baseUrl}/${id}`, {
    method: 'DELETE',
  })
  return res.json()
}

// edit event
export const updateEvent = async (
  id: string,
  eventData: Partial<{
    title: string
    description: string
    location: string
    eventDate: string
    price: number
    totalSeats: number
    image?: string
    categoryId: string
  }>
) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const res = await apiFetch(`${baseUrl}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  })
  return res.json()
}

export interface GetBookingsParams {
  userId?: string
  eventId?: string
  status?: string
  page?: number
  limit?: number
  from?: string
  to?: string
}

// get bookings
export const getBookings = async (params?: GetBookingsParams) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const bookingsUrl = baseUrl.replace('/events', '/bookings')
  const urlParams = new URLSearchParams()
  if (params?.userId) urlParams.append('userId', params.userId)
  if (params?.eventId) urlParams.append('eventId', params.eventId)
  if (params?.status) urlParams.append('status', params.status)
  if (params?.page) urlParams.append('page', params.page.toString())
  if (params?.limit) urlParams.append('limit', params.limit.toString())
  if (params?.from) urlParams.append('from', params.from)
  if (params?.to) urlParams.append('to', params.to)

  const query = urlParams.toString()
  const finalUrl = query ? `${bookingsUrl}?${query}` : bookingsUrl
  const res = await apiFetch(finalUrl)
  return res.json()
}

// fetch all bookings across backend pages (bypasses default 10-item cap)
export const getAllBookings = async (params?: Omit<GetBookingsParams, 'page' | 'limit'>) => {
  const firstRes = await getBookings({ ...params, page: 1, limit: 100 })
  if (!firstRes?.success) return firstRes

  const allBookings: BookingItem[] = [...(firstRes.data || [])]
  const totalPages = firstRes.pagination?.totalPages || 1

  if (totalPages > 1) {
    const pagesToFetch = Math.min(totalPages, 15)
    const requests = []
    for (let page = 2; page <= pagesToFetch; page += 1) {
      requests.push(getBookings({ ...params, page, limit: 100 }))
    }
    const results = await Promise.all(requests)
    for (const res of results) {
      if (res?.success && Array.isArray(res.data)) {
        allBookings.push(...res.data)
      }
    }
  }

  return {
    ...firstRes,
    data: allBookings,
  }
}

// remove booking
export const cancelBooking = async (id: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL_EVENTS || ''
  const bookingsUrl = baseUrl.replace('/events', '/bookings')
  const res = await apiFetch(`${bookingsUrl}/${id}`, {
    method: 'DELETE',
  })
  return res.json()
}
