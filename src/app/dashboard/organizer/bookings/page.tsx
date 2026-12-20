import type { Metadata } from 'next'
import OrganizerBookingsClient from '@/components/dashboard/OrganizerBookingsClient'

export const metadata: Metadata = {
  title: 'Tickets & Bookings',
}

export default function OrganizerBookingsPage() {
  return <OrganizerBookingsClient />
}
