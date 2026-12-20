import type { Metadata } from 'next'
import DashboardPortalClient from '@/components/dashboard/DashboardPortalClient'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Access your Eventify attendee, organizer, or admin workspace.',
}

export default function DashboardPage() {
  return <DashboardPortalClient />
}
