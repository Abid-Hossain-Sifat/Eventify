import type { Metadata } from 'next'
import OrganizerEventsClient from '@/components/dashboard/OrganizerEventsClient'

export const metadata: Metadata = {
  title: 'Manage Events',
}

export default function OrganizerEventsPage() {
  return <OrganizerEventsClient />
}
