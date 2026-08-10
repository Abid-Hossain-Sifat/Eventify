'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Save, Sparkles, Building, CheckCircle, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function OrganizerSettingsPage() {
  const [brandName, setBrandName] = useState('Alex Mercer Studios')
  const [phone, setPhone] = useState('+1 (555) 019-2831')
  const [stripeId, setStripeId] = useState('acct_1N89K0J9M2Z8Pq')
  const [desc, setDesc] = useState('Hosting visual arts workshops, synthwave concerts, and tech networking events for curious builders and makers.')

  return (
    <div className="space-y-6 w-full">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Identity Settings</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Organizer Settings</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">Set up your brand profile, configure ticket payout channels, and add social connections.</p>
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
              <Building className="size-5 text-primary" /> Brand Profile Details
            </h2>
          </div>

          <form className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Host / Brand Name
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Contact Phone
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Payout Account (Stripe Connect ID)
              <input
                type="text"
                value={stripeId}
                onChange={(e) => setStripeId(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal font-mono"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              About Brand Description
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={4}
                className="mt-1 p-4 w-full rounded-xl border border-white/10 bg-white/5 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
              />
            </label>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button type="button" className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110">
                <Save className="size-4 mr-2" /> Save Brand Details
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Visual Brand Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Brand Card Preview</span>
          
          <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0c0a18] to-[#090714] p-6 shadow-2xl space-y-6 text-center">
            {/* Avatar Circle */}
            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-fuchsia-500 text-3xl font-extrabold text-white shadow-xl relative select-none">
              {brandName ? brandName.charAt(0).toUpperCase() : 'A'}
              <span className="absolute bottom-0 right-0 rounded-full bg-emerald-500 p-1 text-white border-2 border-[#0c0a18]">
                <CheckCircle className="size-3" />
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">{brandName || 'Untitled Brand'}</h3>
              <p className="text-xs text-primary font-sans font-semibold inline-flex items-center gap-1">
                <Shield className="size-3" /> Verified Organizer
              </p>
            </div>

            <p className="text-xs text-zinc-400 font-sans leading-relaxed text-center px-2 line-clamp-3">
              {desc || 'No description provided yet.'}
            </p>

            <div className="border-t border-white/5 pt-4 grid grid-cols-2 gap-4 text-left font-sans">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Hosted Events</p>
                <p className="text-sm font-bold text-white mt-0.5">8 Live</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Earnings Status</p>
                <p className="text-sm font-bold text-emerald-400 mt-0.5">Active Payouts</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
