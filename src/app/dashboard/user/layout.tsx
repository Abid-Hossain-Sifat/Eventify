import type { Metadata } from 'next'
import { CalendarDays, History, LayoutDashboard, Settings, Ticket } from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/DashboardShell'

export const metadata: Metadata = {
  title: {
    default: 'Attendee Dashboard',
    template: '%s · Attendee | Eventify',
  },
  description: 'View your Eventify tickets, booking history, and attendee profile settings.',
}

const navLinks = [
  { name: 'Overview', href: '/dashboard/user', icon: <LayoutDashboard className="size-4.5" aria-hidden="true" /> },
  { name: 'My Tickets', href: '/dashboard/user/tickets', icon: <Ticket className="size-4.5" aria-hidden="true" /> },
  { name: 'Booking History', href: '/dashboard/user/history', icon: <History className="size-4.5" aria-hidden="true" /> },
  { name: 'Profile Settings', href: '/dashboard/user/settings', icon: <Settings className="size-4.5" aria-hidden="true" /> },
  { name: 'Browse Events', href: '/events', icon: <CalendarDays className="size-4.5" aria-hidden="true" /> },
]

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardShell requiredRole="USER" roleLabel="Attendee" navLinks={navLinks}>
      {children}
    </DashboardShell>
  )
}
