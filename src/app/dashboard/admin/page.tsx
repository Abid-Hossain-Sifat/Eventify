'use client'

import React from 'react'
import { motion, Variants } from 'framer-motion'
import {
  Users,
  CalendarDays,
  ShieldAlert,
  DollarSign,
  CheckCircle,
  XCircle,
  FileSpreadsheet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Total Users', value: '12,482', change: '+12.5%', icon: Users },
    { label: 'Live Events', value: '284', change: '+8.2%', icon: CalendarDays },
    { label: 'Pending Approvals', value: '14', change: '-4', icon: ShieldAlert, alert: true },
    { label: 'Platform Revenue', value: '$284,600', change: '+21.7%', icon: DollarSign },
  ]

  const pendingApprovals = [
    { id: '1', title: 'Decentralized Finance Summit', organizer: 'TechNode', date: 'Oct 30, 2026', category: 'Technology' },
    { id: '2', title: 'Sunset Acoustics Rooftop', organizer: 'Melody Labs', date: 'Nov 12, 2026', category: 'Music' },
    { id: '3', title: 'UX Masterclass & Dinner', organizer: 'Pixel Guild', date: 'Nov 18, 2026', category: 'Design' },
  ]

  const recentLogs = [
    { time: '10 mins ago', action: 'User registration bulk import', status: 'Success', admin: 'Sarah Connor' },
    { time: '24 mins ago', action: 'Approved event "Founders Table"', status: 'Success', admin: 'Sarah Connor' },
    { time: '1 hour ago', action: 'Database backup automatic', status: 'Success', admin: 'System' },
    { time: '2 hours ago', action: 'Flagged review deleted', status: 'Removed', admin: 'Alex Mercer' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">System Command</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">
          Overview of platform health, event approvals, and admin activity log.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={{ y: -4, scale: 1.01 }}
              className="rounded-2xl border border-white/5 bg-[#090714] p-5 shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-400 font-sans">{stat.label}</span>
                <Icon className={`size-5 ${stat.alert ? 'text-rose-500 animate-pulse' : 'text-primary'}`} />
              </div>
              <p className="mt-4 text-3xl font-bold text-white tracking-tight">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold text-primary font-sans">
                {stat.change} <span className="font-normal text-zinc-500">from last week</span>
              </p>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
        {/* Approvals Queue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Pending Approvals Queue</h2>
              <p className="text-xs text-zinc-400 font-sans mt-0.5">Events waiting for admin review.</p>
            </div>
            <span className="rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-400 font-sans">
              Action Required
            </span>
          </div>

          <div className="space-y-4">
            {pendingApprovals.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border border-white/5 rounded-xl p-4 bg-white/[0.01]"
              >
                <div>
                  <h3 className="font-semibold text-white">{event.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-sans mt-1">
                    <span>By {event.organizer}</span>
                    <span className="size-1 rounded-full bg-zinc-600" />
                    <span>{event.date}</span>
                    <span className="size-1 rounded-full bg-zinc-600" />
                    <span className="text-primary font-medium">{event.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs cursor-pointer">
                    <CheckCircle className="size-3.5 mr-1" /> Approve
                  </Button>
                  <Button variant="outline" size="sm" className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer">
                    <XCircle className="size-3.5 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <FileSpreadsheet className="size-5 text-primary" />
            <div>
              <h2 className="text-lg font-bold text-white">System Actions Log</h2>
              <p className="text-xs text-zinc-400 font-sans mt-0.5">Real-time platform logs.</p>
            </div>
          </div>

          <div className="space-y-4">
            {recentLogs.map((log, index) => (
              <div key={index} className="flex justify-between items-start gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0 font-sans">
                <div>
                  <p className="text-sm font-medium text-zinc-200">{log.action}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">By {log.admin} • {log.time}</p>
                </div>
                <span className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                  log.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
