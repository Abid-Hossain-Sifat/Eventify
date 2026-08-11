export type EventItem = {
  id: string
  title: string
  description?: string | null
  location: string
  eventDate: string
  price: number
  totalSeats: number
  availableSeats: number
  image?: string | null
  categoryId: string
  category: {
    id: string
    name: string
  }
  organizerId: string
  organizer: {
    id: string
    name: string
    email: string
  }
  isDeleted: boolean
  reviews?: {
    id: string
    rating: number
    comment?: string | null
  }[]
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  name: string
  email: string
  role: string
  profileImage?: string | null
  isSuspended: boolean
}
