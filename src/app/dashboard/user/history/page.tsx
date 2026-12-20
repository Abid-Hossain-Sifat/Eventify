import type { Metadata } from 'next'
import UserHistoryClient from '@/components/dashboard/UserHistoryClient'

export const metadata: Metadata = {
  title: 'Booking History',
}

export default function UserHistoryPage() {
  return <UserHistoryClient />
}
