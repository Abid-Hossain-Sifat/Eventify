'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, UserX, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getUsers, deleteUser } from '@/lib/data'
import { toast } from 'react-toastify'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    const fetchUsersList = async () => {
      setLoading(true)
      try {
        const res = await getUsers()
        if (res?.success) {
          setUsers(res.data || [])
        }
      } catch (err) {
        console.error("Admin load users error:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchUsersList()
  }, [refreshTrigger])

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user? This will soft-delete the user's account.")) {
      return
    }

    try {
      const res = await deleteUser(id)
      if (res?.success) {
        toast.success("User soft-deleted successfully.")
        setRefreshTrigger(prev => prev + 1)
      } else {
        toast.error(res?.message || "Failed to delete user.")
      }
    } catch (err: any) {
      toast.error(err?.message || "An error occurred while deleting the user.")
    }
  }

  // Filter users by search term
  const filteredUsers = users.filter(u => {
    const term = searchTerm.toLowerCase()
    return (
      (u.name || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term) ||
      (u.role || '').toLowerCase().includes(term)
    )
  })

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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-zinc-500">
                    <div className="flex items-center justify-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      Loading users...
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-zinc-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const status = u.isDeleted ? 'Deleted' : 'Active'
                  return (
                    <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-white">{u.name}</p>
                          <p className="text-xs text-zinc-500 mt-0.5">{u.email}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 ${
                          u.role === 'ADMIN' 
                            ? 'bg-rose-500/10 text-rose-400' 
                            : u.role === 'ORGANIZER' 
                            ? 'bg-purple-500/10 text-purple-400' 
                            : 'bg-zinc-500/10 text-zinc-400'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-zinc-400">
                        {new Date(u.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex gap-2">
                          <Button variant="outline" size="sm" disabled className="border-white/5 bg-white/[0.02] text-xs cursor-not-allowed text-zinc-500">
                            Edit Role (Soon)
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(u.id)} className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer">
                            <UserX className="size-3.5 mr-1" /> Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
