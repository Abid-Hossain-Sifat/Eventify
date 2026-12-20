import type { Metadata } from 'next'
import AdminEventsClient from '@/components/dashboard/AdminEventsClient'

export const metadata: Metadata = {
  title: 'Manage Events',
}

export default function AdminEventsPage() {
  return <AdminEventsClient />
}
