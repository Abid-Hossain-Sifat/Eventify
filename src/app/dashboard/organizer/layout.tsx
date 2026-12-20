import type { Metadata } from 'next'
import {
  CalendarDays,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Ticket,
} from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/DashboardShell'

export const metadata: Metadata = {
  title: {
    default: 'Organizer Studio',
    template: '%s · Organizer | Eventify',
  },
  description: 'Create events, monitor BDT ticket sales, and manage attendee bookings on Eventify.',
}

const navLinks = [
  { name: 'Overview', href: '/dashboard/organizer', icon: <LayoutDashboard className="size-4.5" aria-hidden="true" /> },
  { name: 'Create Event', href: '/dashboard/organizer/create-event', icon: <PlusCircle className="size-4.5" aria-hidden="true" /> },
  { name: 'Manage Events', href: '/dashboard/organizer/events', icon: <CalendarDays className="size-4.5" aria-hidden="true" /> },
  { name: 'Bookings', href: '/dashboard/organizer/bookings', icon: <Ticket className="size-4.5" aria-hidden="true" /> },
  { name: 'Profile Settings', href: '/dashboard/organizer/settings', icon: <Settings className="size-4.5" aria-hidden="true" /> },
]

export default function OrganizerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardShell requiredRole="ORGANIZER" roleLabel="Organizer" navLinks={navLinks}>
      {children}
    </DashboardShell>
  )
}
