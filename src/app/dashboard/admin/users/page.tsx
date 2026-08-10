'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, UserX, ShieldAlert, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminUsersPage() {
  const users = [
    { name: 'Sarah Connor', email: 'sarah@example.com', role: 'admin', joined: 'Jan 12, 2026', status: 'Active' },
    { name: 'Alex Mercer', email: 'alex@example.com', role: 'organizer', joined: 'Mar 18, 2026', status: 'Active' },
    { name: 'Bruce Wayne', email: 'bruce@gotham.com', role: 'user', joined: 'Apr 02, 2026', status: 'Active' },
    { name: 'Peter Parker', email: 'spidey@dailybugle.com', role: 'user', joined: 'Jun 20, 2026', status: 'Suspended' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Manage Users</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">View profiles, change authorization roles, and moderate user states.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search users by name, email, or role..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">User Details</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Joined Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.email} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-zinc-300 capitalize">{user.role}</span>
                  </td>
                  <td className="px-5 py-4 text-zinc-400">{user.joined}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs cursor-pointer text-zinc-300">
                        Edit Role
                      </Button>
                      <Button variant="outline" size="sm" className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer">
                        <UserX className="size-3.5 mr-1" /> Suspend
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
