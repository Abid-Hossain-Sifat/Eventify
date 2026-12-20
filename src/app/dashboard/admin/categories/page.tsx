import type { Metadata } from 'next'
import AdminCategoriesClient from '@/components/dashboard/AdminCategoriesClient'

export const metadata: Metadata = {
  title: 'Manage Categories',
}

export default function AdminCategoriesPage() {
  return <AdminCategoriesClient />
}
