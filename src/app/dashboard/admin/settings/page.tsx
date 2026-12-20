import type { Metadata } from 'next'
import AdminSettingsClient from '@/components/dashboard/AdminSettingsClient'

export const metadata: Metadata = {
  title: 'Admin Settings',
}

export default function AdminSettingsPage() {
  return <AdminSettingsClient />
}
