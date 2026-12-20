import type { Metadata } from 'next'
import OrganizerDashboardClient from '@/components/dashboard/OrganizerDashboardClient'

export const metadata: Metadata = {
  title: 'Overview',
}

export default function OrganizerDashboardPage() {
  return <OrganizerDashboardClient />
}
