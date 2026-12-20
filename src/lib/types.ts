export interface Category {
  id: string
  name: string
  slug: string
  isDeleted?: boolean
  createdAt?: string
  updatedAt?: string
}

export interface ReviewItem {
  id: string
  rating: number
  comment?: string | null
  userId: string
  eventId: string
  user?: {
    id: string
    name: string
  }
  event?: {
    id: string
    title: string
  }
  createdAt: string
  updatedAt?: string
}

export interface EventItem {
  id: string
  title: string
  description?: string | null
  location: string
  eventDate: string
  startTime?: string | null
  endTime?: string | null
  price: number
  totalSeats: number
  availableSeats: number
  image?: string | null
  categoryId: string
  category: Category
  organizerId: string
  organizer: {
    id: string
    name: string
    email: string
  }
  isDeleted: boolean
  reviews?: ReviewItem[]
  createdAt: string
  updatedAt: string
}

export interface PaginationMeta {
  currentPage: number
  pageSize: number
  totalEvents?: number
  totalBookings?: number
  totalPages: number
}

export interface BookingItem {
  id: string
  quantity: number
  total: number
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | string
  isDeleted?: boolean
  userId: string
  eventId: string
  createdAt: string
  updatedAt?: string
  user?: {
    id: string
    name: string
    email: string
  }
  event?: {
    id: string
    title: string
    eventDate: string
    location?: string
    price?: number
    organizerId?: string
  }
}

export interface User {
  id: string
  name: string
  email: string
  role: 'USER' | 'ORGANIZER' | 'ADMIN' | string
  profileImage?: string | null
  isSuspended: boolean
  isDeleted?: boolean
  createdAt?: string
  updatedAt?: string
}
