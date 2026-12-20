import type { Metadata } from 'next'
import AdminTransactionsClient from '@/components/dashboard/AdminTransactionsClient'

export const metadata: Metadata = {
  title: 'Transactions',
}

export default function AdminTransactionsPage() {
  return <AdminTransactionsClient />
}
