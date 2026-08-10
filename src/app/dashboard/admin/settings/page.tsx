'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Save, ShieldCheck, Cpu, HardDrive, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminSettingsPage() {
  const [platformFee, setPlatformFee] = useState(5)
  const [supportEmail, setSupportEmail] = useState('support@eventify.com')
  const [maintenance, setMaintenance] = useState(false)
  const [requireReview, setRequireReview] = useState(true)

  return (
    <div className="space-y-6 w-full">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">System Config</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">System Settings</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">Configure platform fee rates, global payment methods, and user access policies.</p>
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
              <ShieldCheck className="size-5 text-primary" /> General Platform Configuration
            </h2>
          </div>

          <form className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Platform Fee (%)
                <input
                  type="number"
                  value={platformFee}
                  onChange={(e) => setPlatformFee(Number(e.target.value))}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Support Email
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-6">
              <div>
                <p className="text-sm font-semibold text-white">Maintenance Mode</p>
                <p className="text-xs text-zinc-500 mt-0.5">Offline status for scheduled maintenance updates.</p>
              </div>
              <input 
                type="checkbox" 
                checked={maintenance}
                onChange={(e) => setMaintenance(e.target.checked)}
                className="size-5 accent-primary rounded cursor-pointer" 
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-6">
              <div>
                <p className="text-sm font-semibold text-white">Require Event Review</p>
                <p className="text-xs text-zinc-500 mt-0.5">Manually review all hosted events before they appear in public search.</p>
              </div>
              <input 
                type="checkbox" 
                checked={requireReview}
                onChange={(e) => setRequireReview(e.target.checked)}
                className="size-5 accent-primary rounded cursor-pointer" 
              />
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button type="button" className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110">
                <Save className="size-4 mr-2" /> Save Config
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Visual System Health Diagnostics Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">System Diagnostics</span>
          
          <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0c0a18] to-[#090714] p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <Cpu className="size-4 text-primary animate-pulse" /> Core Server Status
              </span>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 rounded-full px-2 py-0.5">
                Healthy
              </span>
            </div>

            <div className="space-y-4 font-sans text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between text-zinc-400">
                  <span>Server Commission Rate</span>
                  <span className="text-white font-bold">{platformFee}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-300" style={{ width: `${platformFee * 10}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-zinc-400">
                  <span>Pending Event Approvals</span>
                  <span className="text-white font-bold">{requireReview ? '14 Pending' : 'Auto-Approved'}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-fuchsia-500" style={{ width: '45%' }} />
                </div>
              </div>

              <div className="flex justify-between border-t border-white/5 pt-4 text-zinc-450">
                <span>Maintenance Mode</span>
                <span className={`font-semibold ${maintenance ? 'text-rose-400' : 'text-emerald-450'}`}>
                  {maintenance ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>

              <div className="flex justify-between text-zinc-450">
                <span>Database Connection</span>
                <span className="font-semibold text-emerald-450">ESTABLISHED</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
