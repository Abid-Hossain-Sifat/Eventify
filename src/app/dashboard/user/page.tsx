import type { Metadata } from 'next'
import UserDashboardClient from '@/components/dashboard/UserDashboardClient'

export const metadata: Metadata = {
  title: 'Overview',
}

export default function UserDashboardPage() {
  return <UserDashboardClient />
}
