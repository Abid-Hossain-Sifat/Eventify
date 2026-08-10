'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Save, User, Ticket, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function UserSettingsPage() {
  const [fullName, setFullName] = useState('Alex Mercer')
  const [email, setEmail] = useState('alex@example.com')

  return (
    <div className="space-y-6 w-full">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Member Center</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Profile Settings</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">Update your login profile details, phone numbers, and notification settings.</p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr] items-start w-full">
        {/* Left Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6 space-y-6"
        >
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <User className="size-5 text-primary" /> Profile Details
            </h2>
          </div>

          <form className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Full Name
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Contact Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-6">
              <div>
                <p className="text-sm font-semibold text-white">Email Notifications</p>
                <p className="text-xs text-zinc-500 mt-0.5">Receive updates on tickets, refunds, and changes to registered events.</p>
              </div>
              <input type="checkbox" defaultChecked className="size-5 accent-primary rounded cursor-pointer" />
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-6">
              <div>
                <p className="text-sm font-semibold text-white">SMS Ticket Delivery</p>
                <p className="text-xs text-zinc-500 mt-0.5">Receive copy of passes and notifications on your mobile number.</p>
              </div>
              <input type="checkbox" className="size-5 accent-primary rounded cursor-pointer" />
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button type="button" className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110">
                <Save className="size-4 mr-2" /> Save Profile
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Visual Member Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Member Card Preview</span>
          
          <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0c0a18] to-[#090714] p-6 shadow-2xl space-y-6 text-center">
            {/* Avatar Circle */}
            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-fuchsia-500 text-3xl font-extrabold text-white shadow-xl relative select-none">
              {fullName ? fullName.split(' ').map(n=>n[0]).join('').toUpperCase() : 'U'}
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">{fullName || 'Guest Member'}</h3>
              <p className="text-xs text-zinc-400 font-sans">{email || 'guest@example.com'}</p>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary select-none mx-auto">
              <Award className="size-3.5" />
              <span>Platinum Attendee</span>
            </div>

            <div className="border-t border-white/5 pt-4 grid grid-cols-2 gap-4 text-left font-sans">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Active Passes</p>
                <p className="text-sm font-bold text-white mt-0.5">3 Active</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Past Events</p>
                <p className="text-sm font-bold text-white mt-0.5">12 Attended</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
