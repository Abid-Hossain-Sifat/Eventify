import type { Metadata } from 'next'
import { EventFormPanel } from '@/components/dashboard/EventFormPanel'

export const metadata: Metadata = {
  title: 'Create Event',
}

export default function OrganizerCreateEventPage() {
  return <EventFormPanel mode="create" />
}
