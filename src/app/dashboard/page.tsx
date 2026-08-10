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
import { motion, Variants } from 'framer-motion'

const sidebarVariants: Variants = {
  initial: { x: -260 },
  animate: { 
    x: 0,
    transition: { type: "spring", stiffness: 260, damping: 26 }
  }
}

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06
    }
  }
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export default function DashboardPage() {
  const [menu, setMenu] = useState(false)

  return (
    <main className="min-h-[calc(100vh-80px)] bg-muted/30 w-full flex overflow-hidden">
      <div className="flex w-full">
        {/* Mobile menu overlay */}
        {menu && (
          <div 
            onClick={() => setMenu(false)} 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          />
        )}

        <aside
          className={`${
            menu ? 'fixed inset-y-0 left-0 z-50 flex' : 'hidden'
          } w-64 flex-col border-r border-border bg-background p-5 md:sticky md:top-20 md:flex md:h-[calc(100vh-80px)]`}
        >
          <div className="flex items-center justify-between md:hidden">
            <span className="font-semibold text-white">Menu</span>
            <button onClick={() => setMenu(false)} className="text-zinc-400 hover:text-white cursor-pointer">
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
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm cursor-pointer transition-colors ${
                  label === 'Overview'
                    ? 'bg-primary/10 font-semibold text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-white'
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
        
        <section className="min-w-0 flex-1 p-5 lg:p-10 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-muted-foreground font-sans">Tuesday, October 6, 2026</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Good morning, Alex.</h1>
            </div>
            <button
              aria-label="Open dashboard menu"
              onClick={() => setMenu(true)}
              className="rounded-lg p-2 hover:bg-muted md:hidden cursor-pointer text-zinc-400 hover:text-white"
            >
              <Menu />
            </button>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {dashboardStats.map((stat, index) => (
              <motion.div 
                key={stat.label} 
                variants={staggerItem}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-2xl border border-border bg-background p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground font-sans">{stat.label}</p>
                  {[Users, CalendarDays, Ticket, DollarSign][index] && (() => {
                    const Icon = [Users, CalendarDays, Ticket, DollarSign][index]
                    return <Icon className="size-4 text-primary" />
                  })()}
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-xs font-medium text-primary font-sans">
                  {stat.change} <span className="font-normal text-muted-foreground">from last month</span>
                </p>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-8 rounded-2xl border border-border bg-background"
          >
            <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">Manage events</h2>
                <p className="mt-1 text-sm text-muted-foreground font-sans">
                  Keep your upcoming experiences moving.
                </p>
              </div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button size="sm" className="cursor-pointer">
                  <Plus data-icon="inline-start" />
                  Create event
                </Button>
              </motion.div>
            </div>
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Search className="size-4 text-muted-foreground" />
              <input placeholder="Search events" className="bg-transparent text-sm outline-none text-white placeholder-zinc-500" />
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
                    <tr key={event.id} className="border-t border-border hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-4 font-medium text-white">{event.title}</td>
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
          </motion.div>
          
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="rounded-2xl border border-border bg-background p-5"
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="size-5 text-primary" />
                <h2 className="font-semibold text-white">Booking activity</h2>
              </div>
              <div className="mt-8 flex h-36 items-end gap-2">
                {[35, 52, 44, 68, 58, 78, 64, 92, 74, 84, 66, 98].map((height, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.6, delay: i * 0.03 + 0.3, ease: "easeOut" }}
                    className="flex-1 rounded-t-md bg-primary/80 origin-bottom" 
                    style={{ height: `${height}%` }} 
                  />
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="rounded-2xl border border-border bg-background p-5"
            >
              <h2 className="font-semibold text-white">Manage categories</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Technology', 'Music', 'Business', 'Design', 'Wellness', 'Food & drink'].map((category) => (
                  <motion.span 
                    key={category} 
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.15)", color: "#a855f7" }}
                    className="rounded-full bg-muted px-3 py-2 text-xs font-medium font-sans text-zinc-300 cursor-default transition-colors"
                  >
                    {category}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  )
}
