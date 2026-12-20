import type { Metadata } from 'next'
import { EventFormPanel } from '@/components/dashboard/EventFormPanel'

export const metadata: Metadata = {
  title: 'Edit Event',
}

export default async function OrganizerEditEventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <EventFormPanel mode="edit" eventId={id} />
}
