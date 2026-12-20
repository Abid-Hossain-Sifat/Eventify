import type { Metadata } from 'next'
import UserTicketsClient from '@/components/dashboard/UserTicketsClient'

export const metadata: Metadata = {
  title: 'My Tickets',
}

export default function UserTicketsPage() {
  return <UserTicketsClient />
}
