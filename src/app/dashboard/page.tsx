'use client'

import { useState } from 'react'
import {
  BarChart3,
  CalendarDays,
  DollarSign,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  Ticket,
  Users,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { dashboardStats, events } from '@/lib/mock-events'

export default function DashboardPage() {
  const [menu, setMenu] = useState(false)

  return (
    <main className="min-h-[calc(100vh-80px)] bg-muted/30 w-full flex">
      <div className="flex w-full">
        <aside
          className={`${
            menu ? 'fixed inset-y-0 left-0 z-50 flex' : 'hidden'
          } w-64 flex-col border-r border-border bg-background p-5 md:sticky md:top-20 md:flex md:h-[calc(100vh-80px)]`}
        >
          <div className="flex items-center justify-between md:hidden">
            <span className="font-semibold">Menu</span>
            <button onClick={() => setMenu(false)}>
              <X />
            </button>
          </div>
          <nav className="mt-8 flex flex-col gap-1">
            {[
              [LayoutDashboard, 'Overview'],
              [CalendarDays, 'Events'],
              [Ticket, 'Bookings'],
              [Users, 'Users'],
              [Settings, 'Settings'],
            ].map(([Icon, label]) => (
              <button
                key={String(label)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm cursor-pointer ${
                  label === 'Overview'
                    ? 'bg-primary/10 font-semibold text-primary'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {(Icon as any) && <Icon className="size-4" />}
                {label as string}
              </button>
            ))}
          </nav>
          <button className="mt-auto flex items-center gap-3 px-3 py-3 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
            <LogOut className="size-4" />
            Log out
          </button>
        </aside>
        
        <section className="min-w-0 flex-1 p-5 lg:p-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-sans">Tuesday, October 6, 2026</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">Good morning, Alex.</h1>
            </div>
            <button
              aria-label="Open dashboard menu"
              onClick={() => setMenu(true)}
              className="rounded-lg p-2 hover:bg-muted md:hidden cursor-pointer"
            >
              <Menu />
            </button>
          </div>
          
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardStats.map((stat, index) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground font-sans">{stat.label}</p>
                  {[Users, CalendarDays, Ticket, DollarSign][index] && (() => {
                    const Icon = [Users, CalendarDays, Ticket, DollarSign][index]
                    return <Icon className="size-4 text-primary" />
                  })()}
                </div>
                <p className="mt-4 text-3xl font-semibold">{stat.value}</p>
                <p className="mt-2 text-xs font-medium text-primary font-sans">
                  {stat.change} <span className="font-normal text-muted-foreground">from last month</span>
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 rounded-2xl border border-border bg-background">
            <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold">Manage events</h2>
                <p className="mt-1 text-sm text-muted-foreground font-sans">
                  Keep your upcoming experiences moving.
                </p>
              </div>
              <Button size="sm">
                <Plus data-icon="inline-start" />
                Create event
              </Button>
            </div>
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Search className="size-4 text-muted-foreground" />
              <input placeholder="Search events" className="bg-transparent text-sm outline-none" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm font-sans">
                <thead className="bg-muted/50 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-medium">Event</th>
                    <th className="px-5 py-3 font-medium">Category</th>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium">Bookings</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {events.slice(0, 5).map((event) => (
                    <tr key={event.id} className="border-t border-border">
                      <td className="px-5 py-4 font-medium">{event.title}</td>
                      <td className="px-5 py-4 text-muted-foreground">{event.category}</td>
                      <td className="px-5 py-4 text-muted-foreground">{event.date}</td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {event.capacity - event.seats}/{event.capacity}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          Published
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center gap-3">
                <BarChart3 className="size-5 text-primary" />
                <h2 className="font-semibold">Booking activity</h2>
              </div>
              <div className="mt-8 flex h-36 items-end gap-2">
                {[35, 52, 44, 68, 58, 78, 64, 92, 74, 84, 66, 98].map((height, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-primary/80" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-background p-5">
              <h2 className="font-semibold">Manage categories</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Technology', 'Music', 'Business', 'Design', 'Wellness', 'Food & drink'].map((category) => (
                  <span key={category} className="rounded-full bg-muted px-3 py-2 text-xs font-medium font-sans">
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
