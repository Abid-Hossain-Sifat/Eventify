import type { Metadata } from 'next'
import {
  CalendarDays,
  LayoutDashboard,
  Receipt,
  Settings,
  Tag,
  Users,
} from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/DashboardShell'

export const metadata: Metadata = {
  title: {
    default: 'Admin Control',
    template: '%s · Admin | Eventify',
  },
  description: 'Manage Eventify users, events, categories, and transactions across Dhaka.',
}

const navLinks = [
  { name: 'Overview', href: '/dashboard/admin', icon: <LayoutDashboard className="size-4.5" aria-hidden="true" /> },
  { name: 'Manage Users', href: '/dashboard/admin/users', icon: <Users className="size-4.5" aria-hidden="true" /> },
  { name: 'Manage Categories', href: '/dashboard/admin/categories', icon: <Tag className="size-4.5" aria-hidden="true" /> },
  { name: 'Manage Events', href: '/dashboard/admin/events', icon: <CalendarDays className="size-4.5" aria-hidden="true" /> },
  { name: 'Transactions', href: '/dashboard/admin/transactions', icon: <Receipt className="size-4.5" aria-hidden="true" /> },
  { name: 'Settings', href: '/dashboard/admin/settings', icon: <Settings className="size-4.5" aria-hidden="true" /> },
]

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardShell requiredRole="ADMIN" roleLabel="Administrator" navLinks={navLinks}>
      {children}
    </DashboardShell>
  )
}
